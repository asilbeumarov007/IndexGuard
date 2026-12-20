import { createHmac, timingSafeEqual } from "crypto";

export type IndexCurrency = "USD" | "CNY" | "EUR" | "TRY";

export interface CbuRateEntry {
  code: string;
  nameUz: string;
  rate: number;
  diff: number;
  date: string;
}

export interface CbuFetchPayload {
  source: "LIVE_CBU_API" | "FALLBACK_SNAPSHOT";
  requestedDate: string | null;
  rateDate: string;
  rates: CbuRateEntry[];
}

export const STAT_UZ_INDEX = {
  period: "2026",
  annualCpiPct: 9.8,
  monthlyCpiPct: 0.78,
  industrialPpiPct: 8.6,
  sources: {
    cbuLiveUrl: "https://cbu.uz/uz/arkhiv-kursov-valyut/json/",
    cbuArchiveBase: "https://cbu.uz/uz/arkhiv-kursov-valyut/json/all/",
    siatUrl: "https://siat.stat.uz",
    dataEgovUrl: "https://data.egov.uz",
  },
  regions: [
    { id: "toshkent_sh", nameUz: "Toshkent shahri", avgWageUzs: 8_650_000 },
    { id: "navoiy", nameUz: "Navoiy viloyati", avgWageUzs: 6_920_000 },
    { id: "toshkent_vil", nameUz: "Toshkent viloyati", avgWageUzs: 5_240_000 },
    { id: "buxoro", nameUz: "Buxoro viloyati", avgWageUzs: 4_680_000 },
    { id: "samarqand", nameUz: "Samarqand viloyati", avgWageUzs: 4_390_000 },
    { id: "xorazm", nameUz: "Xorazm viloyati", avgWageUzs: 4_310_000 },
    { id: "andijon", nameUz: "Andijon viloyati", avgWageUzs: 4_250_000 },
    { id: "fargona", nameUz: "Farg‘ona viloyati", avgWageUzs: 4_120_000 },
    { id: "namangan", nameUz: "Namangan viloyati", avgWageUzs: 4_090_000 },
    { id: "qashqadaryo", nameUz: "Qashqadaryo viloyati", avgWageUzs: 4_050_000 },
  ],
};

const TARGET_CODES = ["USD", "CNY", "EUR", "TRY", "RUB"] as const;

const FALLBACK_TODAY: CbuRateEntry[] = [
  { code: "USD", nameUz: "AQSH dollari", rate: 12118.67, diff: -49.67, date: "19.12.2026" },
  { code: "CNY", nameUz: "Xitoy yuani", rate: 1807.7, diff: -6.85, date: "19.12.2026" },
  { code: "EUR", nameUz: "EVRO", rate: 13890.0, diff: 12.4, date: "19.12.2026" },
  { code: "TRY", nameUz: "Turkiya lirasi", rate: 235.69, diff: -1.48, date: "19.12.2026" },
  { code: "RUB", nameUz: "Rossiya rubli", rate: 122.4, diff: -0.35, date: "19.12.2026" },
];

interface RawCbuRow {
  Ccy?: string;
  CcyNm_UZ?: string;
  Rate?: string;
  Diff?: string;
  Date?: string;
}

const CACHE_TTL_MS = 10 * 60 * 1000;
const cbuMemoryCache = new Map<string, { expiresAt: number; data: CbuFetchPayload }>();

function monthsBetween(startIso: string, endDate = new Date()): number {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) return 6;
  const diffDays = (endDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  return Math.max(1, Math.round(diffDays / 30.44));
}

function formatDateDdMmYyyy(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export async function fetchCbuRatesByDate(dateIso?: string | null): Promise<CbuFetchPayload> {
  const cleanDate =
    dateIso && /^\d{4}-\d{2}-\d{2}$/.test(dateIso.trim()) ? dateIso.trim() : null;
  const cacheKey = cleanDate ?? "LATEST";

  const hit = cbuMemoryCache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.data;
  }

  const url = cleanDate
    ? `${STAT_UZ_INDEX.sources.cbuArchiveBase}${cleanDate}/`
    : STAT_UZ_INDEX.sources.cbuLiveUrl;

  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`CBU HTTP ${res.status}`);

    const rows = (await res.json()) as RawCbuRow[];
    if (!Array.isArray(rows) || rows.length === 0) {
      throw new Error("CBU empty payload");
    }

    const parsed: CbuRateEntry[] = [];
    for (const code of TARGET_CODES) {
      const row = rows.find((r) => r.Ccy === code);
      if (!row) continue;
      const rate = Number.parseFloat(String(row.Rate ?? ""));
      const diff = Number.parseFloat(String(row.Diff ?? "0"));
      if (!Number.isFinite(rate) || rate <= 0) continue;
      parsed.push({
        code,
        nameUz: row.CcyNm_UZ || code,
        rate,
        diff: Number.isFinite(diff) ? diff : 0,
        date: row.Date || (cleanDate ? formatDateDdMmYyyy(cleanDate) : "19.12.2026"),
      });
    }

    if (parsed.length < 3) throw new Error("CBU incomplete rates");

    const payload: CbuFetchPayload = {
      source: "LIVE_CBU_API",
      requestedDate: cleanDate,
      rateDate: parsed[0].date,
      rates: parsed,
    };
    cbuMemoryCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, data: payload });
    return payload;
  } catch {
    const scale = cleanDate ? Math.max(0.82, 1 - monthsBetween(cleanDate) * 0.0055) : 1;
    const fallbackRates: CbuRateEntry[] = FALLBACK_TODAY.map((r) => ({
      ...r,
      rate: Number((r.rate * scale).toFixed(2)),
      date: cleanDate ? formatDateDdMmYyyy(cleanDate) : r.date,
    }));

    return {
      source: "FALLBACK_SNAPSHOT",
      requestedDate: cleanDate,
      rateDate: fallbackRates[0].date,
      rates: fallbackRates,
    };
  }
}

export interface IndexationInput {
  contractNumber: string;
  counterpartyName: string;
  counterpartyStir: string;
  contractAmountUzs: number;
  startDate: string;
  baseMarginPct: number;
  currency: IndexCurrency;
  fxSharePct: number;
  localCpiSharePct: number;
  startRate: number;
  currentRate: number;
  annualCpiPct?: number;
}

export interface IndexationResult {
  monthsElapsed: number;
  fxChangePct: number;
  cpiPeriodPct: number;
  weightedCostIncreasePct: number;
  baseCostUzs: number;
  newCostUzs: number;
  baseProfitUzs: number;
  erodedProfitUzs: number;
  realMarginPct: number;
  marginDropPct: number;
  recommendedAmountUzs: number;
  adjustmentDeltaUzs: number;
  adjustmentPct: number;
  status: "LOSS" | "CRITICAL" | "WARNING" | "SAFE";
}

export function computeContractIndexation(input: IndexationInput): IndexationResult {
  const annualCpiPct = input.annualCpiPct ?? STAT_UZ_INDEX.annualCpiPct;
  const monthsElapsed = monthsBetween(input.startDate);
  const safeStartRate = input.startRate > 0 ? input.startRate : input.currentRate;

  const fxChangePct = Number(
    (((input.currentRate - safeStartRate) / safeStartRate) * 100).toFixed(2)
  );
  const cpiPeriodPct = Number((annualCpiPct * (monthsElapsed / 12)).toFixed(2));
  const weightedCostIncreasePct = Number(
    (
      (input.fxSharePct / 100) * fxChangePct +
      (input.localCpiSharePct / 100) * cpiPeriodPct
    ).toFixed(2)
  );

  const amount = Math.max(0, input.contractAmountUzs);
  const baseMarginRatio = Math.max(0, Math.min(0.85, input.baseMarginPct / 100));
  const baseCostRatio = 1 - baseMarginRatio;

  const baseCostUzs = Math.round(amount * baseCostRatio);
  const newCostUzs = Math.max(0, Math.round(baseCostUzs * (1 + weightedCostIncreasePct / 100)));
  const baseProfitUzs = amount - baseCostUzs;
  const erodedProfitUzs = amount - newCostUzs;

  const realMarginPct = amount > 0 ? Number(((erodedProfitUzs / amount) * 100).toFixed(2)) : 0;
  const marginDropPct = Number((input.baseMarginPct - realMarginPct).toFixed(2));

  const rawRecommended =
    baseCostRatio > 0 ? Math.ceil(newCostUzs / baseCostRatio / 1000) * 1000 : amount;
  const recommendedAmountUzs = Math.max(amount, rawRecommended);
  const adjustmentDeltaUzs = recommendedAmountUzs - amount;
  const adjustmentPct =
    amount > 0 ? Number(((adjustmentDeltaUzs / amount) * 100).toFixed(2)) : 0;

  let status: IndexationResult["status"] = "SAFE";
  if (erodedProfitUzs < 0) status = "LOSS";
  else if (realMarginPct < input.baseMarginPct * 0.5 || marginDropPct >= 6) status = "CRITICAL";
  else if (adjustmentDeltaUzs > 0) status = "WARNING";

  return {
    monthsElapsed,
    fxChangePct,
    cpiPeriodPct,
    weightedCostIncreasePct,
    baseCostUzs,
    newCostUzs,
    baseProfitUzs,
    erodedProfitUzs,
    realMarginPct,
    marginDropPct,
    recommendedAmountUzs,
    adjustmentDeltaUzs,
    adjustmentPct,
    status,
  };
}

export interface SignedAnnexPayload {
  id: string;
  ts: string;
  cn: string;
  cp: string;
  st: string;
  sd: string;
  cur: IndexCurrency;
  sr: number;
  cr: number;
  src: "LIVE_CBU_API" | "FALLBACK_SNAPSHOT";
  cpi: number;
  fxS: number;
  cpiS: number;
  bm: number;
  rm: number;
  oa: number;
  na: number;
  dlt: number;
  pct: number;
  ep: number;
}

function getSignSecret(): string {
  return process.env.ANNEX_SIGN_SECRET || "negiz-indexguard-odc2026-verify-key";
}

function computeHmac(encodedData: string): string {
  return createHmac("sha256", getSignSecret())
    .update(encodedData)
    .digest("hex")
    .slice(0, 32);
}

export function signAnnexPayload(payload: SignedAnnexPayload): {
  documentId: string;
  d: string;
  s: string;
  verifyPath: string;
} {
  const json = JSON.stringify(payload);
  const d = Buffer.from(json, "utf8").toString("base64url");
  const s = computeHmac(d);
  return {
    documentId: payload.id,
    d,
    s,
    verifyPath: `/verify?d=${encodeURIComponent(d)}&s=${encodeURIComponent(s)}`,
  };
}

export function verifyAnnexPayload(
  d: string,
  s: string
): { valid: boolean; reason?: string; data?: SignedAnnexPayload } {
  if (!d || !s) {
    return { valid: false, reason: "Verifikatsiya parametrlari (d yoki s) yetishmayapti." };
  }
  const expected = computeHmac(d);
  const providedBuf = Buffer.from(s, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (providedBuf.length !== expectedBuf.length || !timingSafeEqual(providedBuf, expectedBuf)) {
    return {
      valid: false,
      reason: "HMAC-SHA256 imzo mos kelmadi! Hujjat ma’lumotlari o‘zgartirilgan yoki soxtalashtirilgan.",
    };
  }
  try {
    const raw = Buffer.from(d, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as SignedAnnexPayload;
    if (!parsed?.id || !parsed?.cn || typeof parsed.na !== "number") {
      return { valid: false, reason: "Hujjat tuzilmasi noto‘g‘ri." };
    }
    return { valid: true, data: parsed };
  } catch {
    return { valid: false, reason: "Hujjat ma’lumotlarini o‘qishda xatolik yuz berdi." };
  }
}

export function makeDocumentId(): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `IG-2026-${rand}`;
}
