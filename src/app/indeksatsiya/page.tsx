"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  FileCheck2,
  Printer,
  RefreshCw,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useHydrated } from "@/lib/hooks/use-hydrated";

type IndexCurrency = "USD" | "CNY" | "EUR" | "TRY";

interface CbuRateEntry {
  code: string;
  nameUz: string;
  rate: number;
  diff: number;
  date: string;
}

interface CbuFetchPayload {
  source: "LIVE_CBU_API" | "FALLBACK_SNAPSHOT";
  requestedDate: string | null;
  rateDate: string;
  rates: CbuRateEntry[];
}

interface SignedAnnexResponse {
  documentId: string;
  issuedAt: string;
  verifyPath: string;
  signature: string;
  cbuStartDate: string;
  cbuCurrentDate: string;
  cbuStartSource: string;
  cbuCurrentSource: string;
  payload: {
    id: string;
    cn: string;
    cp: string;
    st: string;
    sd: string;
    cur: IndexCurrency;
    sr: number;
    cr: number;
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
  };
  calculation: {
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
  };
}

function fmtUzs(value: number): string {
  return `${Math.round(value).toLocaleString("ru-RU")} so‘m`;
}

function fmtShortMln(value: number): string {
  return `${(value / 1_000_000).toFixed(1)} mln`;
}

const PRESETS = [
  {
    id: "cny-import",
    label: "Xitoydan import (CNY, 1 mlrd, 12 oy)",
    contractNumber: "SH-2025/402",
    counterpartyName: "“Tashkent Build Trade” MChJ",
    counterpartyStir: "305841920",
    contractAmountUzs: 1_000_000_000,
    startDate: "2025-12-19",
    baseMarginPct: 18,
    currency: "CNY" as IndexCurrency,
    fxSharePct: 60,
    localCpiSharePct: 40,
  },
  {
    id: "usd-equipment",
    label: "Uskuna yetkazish (USD, 520 mln, 18 oy)",
    contractNumber: "SH-2025/118",
    counterpartyName: "“Samarkand Agro Tech” XK",
    counterpartyStir: "307119405",
    contractAmountUzs: 520_000_000,
    startDate: "2025-06-20",
    baseMarginPct: 20,
    currency: "USD" as IndexCurrency,
    fxSharePct: 70,
    localCpiSharePct: 30,
  },
];

function IndeksatsiyaContent() {
  const searchParams = useSearchParams();
  const contractIdParam = searchParams.get("contractId");
  const hydrated = useHydrated();
  const contracts = usePortfolioStore((s) => s.contracts);
  const markContractSigned = usePortfolioStore((s) => s.markContractSigned);

  const [linkedContractId, setLinkedContractId] = useState<string | null>(null);
  const [contractNumber, setContractNumber] = useState("SH-2025/402");
  const [counterpartyName, setCounterpartyName] = useState("“Tashkent Build Trade” MChJ");
  const [counterpartyStir, setCounterpartyStir] = useState("305841920");
  const [contractAmountUzs, setContractAmountUzs] = useState(1_000_000_000);
  const [startDate, setStartDate] = useState("2025-12-19");
  const [baseMarginPct, setBaseMarginPct] = useState(18);
  const [currency, setCurrency] = useState<IndexCurrency>("CNY");
  const [fxSharePct, setFxSharePct] = useState(60);
  const [localCpiSharePct, setLocalCpiSharePct] = useState(40);

  const [latestCbu, setLatestCbu] = useState<CbuFetchPayload | null>(null);
  const [startCbu, setStartCbu] = useState<CbuFetchPayload | null>(null);
  const [annualCpiPct, setAnnualCpiPct] = useState(9.8);
  const [loadingRates, setLoadingRates] = useState(true);

  const [signing, setSigning] = useState(false);
  const [signError, setSignError] = useState<string | null>(null);
  const [signedAnnex, setSignedAnnex] = useState<SignedAnnexResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedClause, setCopiedClause] = useState(false);

  // Hybrid AI states (zero hallucinations on math!)
  const [rawContractText, setRawContractText] = useState("");
  const [analyzingAi, setAnalyzingAi] = useState(false);
  const [aiAuditResult, setAiAuditResult] = useState<{
    mode: "GEMINI_LIVE" | "DETERMINISTIC_FALLBACK";
    riskAudit: { title: string; status: "HIGH" | "MEDIUM" | "OK"; detail: string }[];
    note?: string;
  } | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [letterLoading, setLetterLoading] = useState(false);
  const [letterResult, setLetterResult] = useState<{
    mode: "GEMINI_LIVE" | "DETERMINISTIC_FALLBACK";
    language: "uz" | "ru";
    letter: string;
    note?: string;
  } | null>(null);
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [tgSending, setTgSending] = useState(false);
  const [tgStatus, setTgStatus] = useState<{
    sent: boolean;
    message: string;
    needsStart?: boolean;
  } | null>(null);

  // Auto-load contract from portfolio if ?contractId=... is passed
  useEffect(() => {
    if (!hydrated || !contractIdParam) return;
    const found = contracts.find((c) => c.id === contractIdParam);
    if (!found) return;
    setLinkedContractId(found.id);
    setContractNumber(found.contractNumber);
    setCounterpartyName(found.counterpartyName);
    setCounterpartyStir(found.counterpartyStir);
    setContractAmountUzs(found.contractAmountUzs);
    setStartDate(found.startDate);
    setBaseMarginPct(found.baseMarginPct);
    setCurrency(found.currency);
    setFxSharePct(found.fxSharePct);
    setLocalCpiSharePct(found.localCpiSharePct);
  }, [hydrated, contractIdParam, contracts]);

  const fetchRates = useCallback(async (dateIso: string) => {
    setLoadingRates(true);
    try {
      const res = await fetch(`/api/opendata/cbu?date=${encodeURIComponent(dateIso)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const json = await res.json();
      setLatestCbu(json.latest);
      setStartCbu(json.historical);
      if (json.statUz?.annualCpiPct) {
        setAnnualCpiPct(json.statUz.annualCpiPct);
      }
    } finally {
      setLoadingRates(false);
    }
  }, []);

  useEffect(() => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      fetchRates(startDate);
    }
  }, [startDate, fetchRates]);

  const startRate = useMemo(
    () => startCbu?.rates.find((r) => r.code === currency)?.rate ?? 0,
    [startCbu, currency]
  );

  const currentRate = useMemo(
    () => latestCbu?.rates.find((r) => r.code === currency)?.rate ?? 0,
    [latestCbu, currency]
  );

  const calc = useMemo(() => {
    const start = new Date(startDate);
    const diffDays = Number.isNaN(start.getTime())
      ? 180
      : (Date.now() - start.getTime()) / (1000 * 60 * 60 * 24);
    const monthsElapsed = Math.max(1, Math.round(diffDays / 30.44));

    const safeStart = startRate > 0 ? startRate : currentRate || 1;
    const safeCurrent = currentRate > 0 ? currentRate : safeStart;

    const fxChangePct = ((safeCurrent - safeStart) / safeStart) * 100;
    const cpiPeriodPct = annualCpiPct * (monthsElapsed / 12);
    const weightedCostIncreasePct =
      (fxSharePct / 100) * fxChangePct + (localCpiSharePct / 100) * cpiPeriodPct;

    const amount = Math.max(0, contractAmountUzs);
    const baseMarginRatio = Math.max(0, Math.min(0.85, baseMarginPct / 100));
    const baseCostRatio = 1 - baseMarginRatio;

    const baseCostUzs = Math.round(amount * baseCostRatio);
    const newCostUzs = Math.max(0, Math.round(baseCostUzs * (1 + weightedCostIncreasePct / 100)));
    const baseProfitUzs = amount - baseCostUzs;
    const erodedProfitUzs = amount - newCostUzs;
    const realMarginPct = amount > 0 ? (erodedProfitUzs / amount) * 100 : 0;
    const marginDropPct = baseMarginPct - realMarginPct;

    const rawRec = baseCostRatio > 0 ? Math.ceil(newCostUzs / baseCostRatio / 1000) * 1000 : amount;
    const recommendedAmountUzs = Math.max(amount, rawRec);
    const adjustmentDeltaUzs = recommendedAmountUzs - amount;
    const adjustmentPct = amount > 0 ? (adjustmentDeltaUzs / amount) * 100 : 0;

    let status: "LOSS" | "CRITICAL" | "WARNING" | "SAFE" = "SAFE";
    if (erodedProfitUzs < 0) status = "LOSS";
    else if (realMarginPct < baseMarginPct * 0.5 || marginDropPct >= 6) status = "CRITICAL";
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
  }, [
    startDate,
    startRate,
    currentRate,
    annualCpiPct,
    fxSharePct,
    localCpiSharePct,
    contractAmountUzs,
    baseMarginPct,
  ]);

  const legalClauseText = `4.3. Narxni indeksatsiya qilish sharti. Tomonlar ushbu shartnoma bo‘yicha hisob-kitoblar O‘zbekiston so‘mida (UZS) amalga oshirilishini tasdiqlaydi. Shartnoma tuzilgan sanadan (${startDate}) boshlab O‘zbekiston Respublikasi Markaziy Banki (cbu.uz) tomonidan belgilangan ${currency}/UZS rasmiy kursi yoki Statistika agentligi (siat.stat.uz) tomonidan e’lon qilingan iste’mol narxlari indeksi (INI) o‘zgarishi oqibatida mahsulot tannarxining ${fxSharePct}% ${currency} ulushi va ${localCpiSharePct}% mahalliy inflyatsiya ulushi kesimida 3% dan ortiq o‘sishi kuzatilganda, tomonlar IndexGuard kriptografik tasdiqlangan (HMAC-SHA256) indeksatsiya dalolatnomasi asosida shartnoma summasini qayta ko‘rib chiqish majburiyatini oladilar.`;

  const chartData = useMemo(
    () => [
      {
        name: "Boshlang‘ich foyda",
        value: Math.round(calc.baseProfitUzs / 1_000_000),
        color: "#10966B",
      },
      {
        name: "Real qolgan foyda",
        value: Math.round(calc.erodedProfitUzs / 1_000_000),
        color: calc.erodedProfitUzs < 0 ? "#E5484D" : "#C48426",
      },
      {
        name: "Himoya qo‘shimcha",
        value: Math.round(calc.adjustmentDeltaUzs / 1_000_000),
        color: "#2D5BFF",
      },
    ],
    [calc]
  );

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setLinkedContractId(null);
    setContractNumber(preset.contractNumber);
    setCounterpartyName(preset.counterpartyName);
    setCounterpartyStir(preset.counterpartyStir);
    setContractAmountUzs(preset.contractAmountUzs);
    setStartDate(preset.startDate);
    setBaseMarginPct(preset.baseMarginPct);
    setCurrency(preset.currency);
    setFxSharePct(preset.fxSharePct);
    setLocalCpiSharePct(preset.localCpiSharePct);
    setSignedAnnex(null);
  };

  const handleGenerateAnnex = async () => {
    setSigning(true);
    setSignError(null);
    try {
      const res = await fetch("/api/annex/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractNumber,
          counterpartyName,
          counterpartyStir,
          contractAmountUzs,
          startDate,
          baseMarginPct,
          currency,
          fxSharePct,
          localCpiSharePct,
        }),
      });
      const json = (await res.json()) as SignedAnnexResponse & { error?: string };
      if (!res.ok) {
        setSignError(json.error || "Dalolatnoma yaratishda xatolik yuz berdi");
        return;
      }
      setSignedAnnex(json);
      if (linkedContractId) {
        markContractSigned(linkedContractId, json.documentId, json.verifyPath, json.issuedAt);
      }
    } catch {
      setSignError("Server bilan bog‘lanib bo‘lmadi");
    } finally {
      setSigning(false);
    }
  };

  const handleCopyVerifyUrl = async () => {
    if (!signedAnnex || typeof window === "undefined") return;
    const url = `${window.location.origin}${signedAnnex.verifyPath}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyClause = async () => {
    await navigator.clipboard.writeText(legalClauseText);
    setCopiedClause(true);
    setTimeout(() => setCopiedClause(false), 2000);
  };

  const SAMPLE_CONTRACT_TEXT = `Shartnoma № SH-2025/778, tuzilgan sana: 15.11.2025.
Yetkazib beruvchi va xaridor «Orion Build Group» MChJ (STIR: 306781234) o‘rtasida 850 mln so‘m miqdorida qurilish materiallari yetkazib berish to‘g‘risida.
Tovar tannarxining 65% import CNY valyutasiga bog‘langan. Hisob-kitoblar faqat so‘mda amalga oshiriladi.`;

  const handleAnalyzeContractAi = async () => {
    if (rawContractText.trim().length < 15) {
      setAiError("Tahlil uchun kamida 15 ta belgidan iborat shartnoma matnini kiriting.");
      return;
    }
    setAnalyzingAi(true);
    setAiError(null);
    try {
      const res = await fetch("/api/ai/analyze-contract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawText: rawContractText }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAiError(json.error || "Tahlil qilishda xatolik");
        return;
      }
      const ex = json.extracted ?? {};
      if (ex.contractNumber) setContractNumber(ex.contractNumber);
      if (ex.counterpartyName) setCounterpartyName(ex.counterpartyName);
      if (ex.counterpartyStir) setCounterpartyStir(ex.counterpartyStir);
      if (ex.contractAmountUzs) setContractAmountUzs(ex.contractAmountUzs);
      if (ex.startDate) setStartDate(ex.startDate);
      if (ex.currency) setCurrency(ex.currency);
      if (typeof ex.fxSharePct === "number") {
        setFxSharePct(ex.fxSharePct);
        setLocalCpiSharePct(100 - ex.fxSharePct);
      }
      setAiAuditResult({
        mode: json.mode,
        riskAudit: json.riskAudit ?? [],
        note: json.note,
      });
    } catch {
      setAiError("Server bilan bog‘lanib bo‘lmadi");
    } finally {
      setAnalyzingAi(false);
    }
  };

  const handleGenerateLetter = async (language: "uz" | "ru") => {
    if (!signedAnnex || typeof window === "undefined") return;
    setLetterLoading(true);
    try {
      const verifyUrl = `${window.location.origin}${signedAnnex.verifyPath}`;
      const res = await fetch("/api/ai/negotiation-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentId: signedAnnex.documentId,
          contractNumber: signedAnnex.payload.cn,
          counterpartyName: signedAnnex.payload.cp,
          currency: signedAnnex.payload.cur,
          startDate: signedAnnex.payload.sd,
          startRate: signedAnnex.payload.sr,
          currentRate: signedAnnex.payload.cr,
          annualCpiPct: signedAnnex.payload.cpi,
          oldAmountUzs: signedAnnex.payload.oa,
          newAmountUzs: signedAnnex.payload.na,
          deltaUzs: signedAnnex.payload.dlt,
          deltaPct: signedAnnex.payload.pct,
          verifyUrl,
          language,
        }),
      });
      const json = await res.json();
      if (res.ok && json.letter) {
        setLetterResult({
          mode: json.mode,
          language,
          letter: json.letter,
          note: json.note,
        });
      }
    } finally {
      setLetterLoading(false);
    }
  };

  const handleCopyLetter = async () => {
    if (!letterResult) return;
    await navigator.clipboard.writeText(letterResult.letter);
    setCopiedLetter(true);
    setTimeout(() => setCopiedLetter(false), 2000);
  };

  const handleSendAnnexToTelegram = async () => {
    if (!signedAnnex || typeof window === "undefined") return;
    setTgSending(true);
    setTgStatus(null);
    try {
      const verifyUrl = `${window.location.origin}${signedAnnex.verifyPath}`;
      const res = await fetch("/api/telegram/alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Indeksatsiya dalolatnomasi — ${signedAnnex.documentId}`,
          lines: [
            `Shartnoma: ${signedAnnex.payload.cn} (${signedAnnex.payload.cp})`,
            `Valyuta (${signedAnnex.payload.cur}): ${signedAnnex.payload.sr.toLocaleString("ru-RU")} → ${signedAnnex.payload.cr.toLocaleString("ru-RU")} so‘m`,
            `stat.uz yillik INI: ${signedAnnex.payload.cpi}%`,
            `Asl summa: ${fmtUzs(signedAnnex.payload.oa)}`,
            `Indeksatsiya: +${fmtUzs(signedAnnex.payload.dlt)} (+${signedAnnex.payload.pct}%)`,
            `Yangi summa: ${fmtUzs(signedAnnex.payload.na)}`,
          ],
          verifyUrl,
        }),
      });
      const json = await res.json();
      if (json.sent) {
        setTgStatus({
          sent: true,
          message: `Telegramga (@${json.botUsername}) muvaffaqiyatli yuborildi!`,
        });
      } else {
        setTgStatus({
          sent: false,
          needsStart: Boolean(json.needsStart),
          message: json.reason || "Telegramga yuborib bo‘lmadi.",
        });
      }
    } catch {
      setTgStatus({ sent: false, message: "Server bilan bog‘lanib bo‘lmadi." });
    } finally {
      setTgSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="print:hidden flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#2D5BFF]">
            <ShieldCheck className="h-3.5 w-3.5" />
            IndexGuard UZ — Jonli Ochiq Ma’lumotlar Dvigateli
          </div>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1A38]">
            Shartnoma Indeksatsiya va Dalolatnoma
          </h1>
          <p className="mt-1 text-sm text-[#52607A]">
            <strong>cbu.uz</strong> arxiv/jonli kurslari va <strong>siat.stat.uz INI ({annualCpiPct}%)</strong> asosida
            marjani hisoblang hamda <strong>HMAC-SHA256 imzoli dalolatnoma</strong> yarating.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchRates(startDate)}
          disabled={loadingRates}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1A38] hover:bg-[#F1F5F9] disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loadingRates ? "animate-spin" : ""}`} />
          <span>Kurslarni yangilash</span>
        </button>
      </div>

      {/* Live CBU Ticker Bar */}
      <div className="print:hidden rounded-2xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                latestCbu?.source === "LIVE_CBU_API"
                  ? "bg-[#ECFDF5] text-[#065F46]"
                  : "bg-amber-50 text-amber-800"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  latestCbu?.source === "LIVE_CBU_API" ? "bg-[#10B981]" : "bg-amber-500"
                }`}
              />
              {latestCbu?.source === "LIVE_CBU_API"
                ? `JONLI CBU.UZ API (${latestCbu.rateDate})`
                : `CBU.UZ SNAPSHOT (${latestCbu?.rateDate || "19.12.2026"})`}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#0F1A38]">
              <Database className="h-3.5 w-3.5 text-[#52607A]" />
              siat.stat.uz INI: {annualCpiPct}% / yil
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a
              href="https://cbu.uz/uz/arkhiv-kursov-valyut/json/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#2D5BFF] hover:underline"
            >
              cbu.uz JSON <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://siat.stat.uz"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#2D5BFF] hover:underline"
            >
              siat.stat.uz <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {(latestCbu?.rates ?? []).map((r) => {
            const up = r.diff >= 0;
            return (
              <div
                key={r.code}
                className={`rounded-xl border px-3 py-2 ${
                  r.code === currency
                    ? "border-[#2D5BFF] bg-[#EEF2FF]/70"
                    : "border-[#E2E8F0] bg-[#F8FAFC]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F1A38]">{r.code}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums ${
                      up ? "text-[#E5484D]" : "text-[#10966B]"
                    }`}
                  >
                    {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {up ? "+" : ""}
                    {r.diff.toFixed(2)}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-bold text-[#0F1A38] tabular-nums">
                  {r.rate.toLocaleString("ru-RU")}
                </p>
                <p className="truncate text-[10px] text-[#64748B]">{r.nameUz}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hybrid AI Contract Scanner & Risk Audit */}
      <div className="print:hidden rounded-2xl border border-[#2D5BFF]/25 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2D5BFF]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold text-[#0F1A38]">
                AI Shartnoma Skanyer &amp; Risk Auditi
              </h2>
              <p className="text-[11px] text-[#64748B]">
                Shartnoma matnini tashlang — AI maydonlarni to‘ldiradi va himoyasiz bandlarni topadi (hisob-kitob 100% deterministik qoladi)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setRawContractText(SAMPLE_CONTRACT_TEXT);
              setAiError(null);
            }}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-semibold text-[#2D5BFF] hover:bg-[#EEF2FF]"
          >
            Namuna matnni yuklash
          </button>
        </div>

        <textarea
          rows={3}
          value={rawContractText}
          onChange={(e) => setRawContractText(e.target.value)}
          placeholder="Shartnoma matnini bu yerga joylashtiring (masalan: Shartnoma № SH-2025/778, «Orion Build Group» MChJ, STIR 306781234, 850 mln so‘m, 15.11.2025, 65% CNY)..."
          className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#2D5BFF] focus:bg-white focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={analyzingAi}
            onClick={handleAnalyzeContractAi}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F1A38] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2D5BFF] disabled:opacity-60"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{analyzingAi ? "Tahlil qilinmoqda..." : "AI bilan tahlil qilish va formani to‘ldirish"}</span>
          </button>
          {aiError && <p className="text-xs font-semibold text-[#E5484D]">{aiError}</p>}
        </div>

        {aiAuditResult && (
          <div className="space-y-2.5 pt-2 border-t border-[#F1F5F9]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span
                className={`rounded-full px-2.5 py-0.5 font-bold ${
                  aiAuditResult.mode === "GEMINI_LIVE"
                    ? "bg-[#ECFDF5] text-[#065F46]"
                    : "bg-[#EEF2FF] text-[#2D5BFF]"
                }`}
              >
                {aiAuditResult.mode === "GEMINI_LIVE"
                  ? "Gemini 2.5 Flash — Jonli AI"
                  : "Deterministik NLP skaner (zaxira rejim)"}
              </span>
              {aiAuditResult.note && (
                <span className="text-[#64748B] truncate max-w-md" title={aiAuditResult.note}>
                  {aiAuditResult.note}
                </span>
              )}
            </div>
            <div className="grid gap-2.5 md:grid-cols-3">
              {aiAuditResult.riskAudit.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-xl border p-3 text-xs ${
                    item.status === "HIGH"
                      ? "border-[#FCA5A5] bg-[#FEF2F2]"
                      : item.status === "MEDIUM"
                        ? "border-[#FCD34D] bg-[#FFFBEB]"
                        : "border-[#A7F3D0] bg-[#ECFDF5]"
                  }`}
                >
                  <p className="font-bold text-[#0F1A38]">{item.title}</p>
                  <p className="mt-1 text-[#334155] leading-snug">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Split: Form + Results */}
      <div className="print:hidden grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F1A38]">
              Shartnoma parametrlari
            </h2>
            {linkedContractId && (
              <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[10px] font-bold text-[#2D5BFF]">
                Portfeldan yuklandi
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className="rounded-lg border border-[#2D5BFF]/25 bg-[#EEF2FF] px-2.5 py-1.5 text-[11px] font-semibold text-[#2D5BFF] hover:bg-[#dce4ff]"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">
                Shartnoma raqami
              </label>
              <input
                value={contractNumber}
                onChange={(e) => setContractNumber(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">
                Kontragent STIR
              </label>
              <input
                value={counterpartyStir}
                onChange={(e) => setCounterpartyStir(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm tabular-nums focus:border-[#2D5BFF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] mb-1">
              Kontragent (mijoz) nomi
            </label>
            <input
              value={counterpartyName}
              onChange={(e) => setCounterpartyName(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">
                Shartnoma summasi (so‘m)
              </label>
              <input
                type="number"
                min={1_000_000}
                step={10_000_000}
                value={contractAmountUzs}
                onChange={(e) => setContractAmountUzs(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm font-semibold tabular-nums focus:border-[#2D5BFF] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">
                Tuzilgan sana (CBU arxiv)
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">
                Bog‘langan valyuta
              </label>
              <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#F1F5F9] p-1">
                {(["CNY", "USD", "EUR", "TRY"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`rounded-lg py-1.5 text-xs font-bold ${
                      currency === c ? "bg-[#0F1A38] text-white" : "text-[#52607A]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">
                Boshlang‘ich marja (%)
              </label>
              <input
                type="number"
                min={1}
                max={80}
                value={baseMarginPct}
                onChange={(e) => setBaseMarginPct(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm font-semibold tabular-nums focus:border-[#2D5BFF] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#64748B] mb-1">
                <span>Valyuta ulushi</span>
                <span className="text-[#0F1A38] tabular-nums">{fxSharePct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={fxSharePct}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setFxSharePct(v);
                  setLocalCpiSharePct(100 - v);
                }}
                className="w-full accent-[#2D5BFF]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#64748B] mb-1">
                <span>Mahalliy INI ulushi</span>
                <span className="text-[#0F1A38] tabular-nums">{localCpiSharePct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={localCpiSharePct}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setLocalCpiSharePct(v);
                  setFxSharePct(100 - v);
                }}
                className="w-full accent-[#2D5BFF]"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs text-[#52607A] space-y-1">
            <div className="flex justify-between tabular-nums">
              <span>Arxiv kurs ({startCbu?.rateDate || startDate}):</span>
              <strong className="text-[#0F1A38]">
                1 {currency} = {startRate.toLocaleString("ru-RU")} so‘m
              </strong>
            </div>
            <div className="flex justify-between tabular-nums">
              <span>Bugungi kurs ({latestCbu?.rateDate || "—"}):</span>
              <strong className="text-[#0F1A38]">
                1 {currency} = {currentRate.toLocaleString("ru-RU")} so‘m
              </strong>
            </div>
            <div className="flex justify-between tabular-nums">
              <span>Davr ({calc.monthsElapsed} oy) INI ta’siri:</span>
              <strong className="text-[#0F1A38]">+{calc.cpiPeriodPct.toFixed(2)}%</strong>
            </div>
          </div>
        </div>

        {/* Right: Results + Chart + Sign Action */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-xs font-medium text-[#64748B]">Marja yemirilishi (Eski → Real)</p>
              <p
                className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                  calc.status === "LOSS" || calc.status === "CRITICAL"
                    ? "text-[#E5484D]"
                    : calc.status === "WARNING"
                      ? "text-[#B45309]"
                      : "text-[#10966B]"
                }`}
              >
                {baseMarginPct}% → {calc.realMarginPct.toFixed(2)}%
              </p>
              <p className="mt-1 text-xs text-[#64748B] tabular-nums">
                Tannarx o‘sishi:{" "}
                <strong className="text-[#0F1A38]">
                  {calc.weightedCostIncreasePct >= 0 ? "+" : ""}
                  {calc.weightedCostIncreasePct.toFixed(2)}%
                </strong>
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-xs font-medium text-[#64748B]">
                Marjani tiklash uchun tavsiya narx
              </p>
              <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#10966B]">
                {fmtUzs(calc.recommendedAmountUzs)}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#2D5BFF] tabular-nums">
                +{fmtUzs(calc.adjustmentDeltaUzs)} (+{calc.adjustmentPct.toFixed(2)}%)
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base font-bold text-[#0F1A38]">
                Foyda yemirilishi va himoya taqqoslamasi (mln so‘m)
              </h3>
              {calc.status === "LOSS" || calc.status === "CRITICAL" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-2.5 py-1 text-xs font-semibold text-[#E5484D]">
                  <ShieldAlert className="h-3.5 w-3.5" /> Kritik xavf
                </span>
              ) : calc.status === "WARNING" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                  <AlertTriangle className="h-3.5 w-3.5" /> Indeksatsiya kerak
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#065F46]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Barqaror
                </span>
              )}
            </div>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} unit=" mln" />
                  <Tooltip
                    formatter={(val) => [`${val} mln so‘m`, "Summa"]}
                    contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0" }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Primary Sign Strip */}
          <div className="rounded-2xl bg-[#0F1A38] p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-wide text-[#6E90FF]">
              Kriptografik verifikatsiyali dalolatnoma
            </p>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Server <strong>cbu.uz</strong> arxiv va jonli kurslarini hamda{" "}
              <strong>stat.uz</strong> INI indeksini tekshirib, <strong>HMAC-SHA256 imzoli</strong>{" "}
              rasmiy Qo‘shimcha kelishuv yaratadi.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={signing}
                onClick={handleGenerateAnnex}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2D5BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E47E0] disabled:opacity-60"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>
                  {signing
                    ? "Imzolanmoqda..."
                    : "Rasmiy Verifikatsiyali Dalolatnoma yaratish"}
                </span>
              </button>
              <Link
                href="/verify"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Verifikatsiya portali</span>
              </Link>
            </div>
            {signError && (
              <p className="mt-3 text-xs font-semibold text-[#FCA5A5]">{signError}</p>
            )}
          </div>
        </div>
      </div>

      {/* Ready-to-copy Legal Contract Clause */}
      <div className="print:hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#2D5BFF]" />
            <h3 className="font-display text-sm sm:text-base font-bold text-[#0F1A38]">
              Shartnomaga qo‘shiladigan 4.3-Indeksatsiya bandi (yuristlar uchun tayyor matn)
            </h3>
          </div>
          <button
            type="button"
            onClick={handleCopyClause}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#0F1A38] hover:bg-[#F1F5F9]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copiedClause ? "Nusxalandi!" : "Matnni nusxalash"}</span>
          </button>
        </div>
        <p className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs sm:text-[13px] leading-relaxed text-[#334155]">
          {legalClauseText}
        </p>
      </div>

      {/* Signed Printable Annex Document */}
      {signedAnnex && (
        <div className="rounded-2xl border-2 border-[#10966B] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#065F46]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                HMAC-SHA256 BILAN IMZOLANGAN RASMIY DALOLATNOMA
              </span>
              <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#0F1A38]">
                Shartnoma narxini indeksatsiya qilish bo‘yicha Qo‘shimcha Kelishuv
              </h2>
              <p className="text-xs text-[#64748B] mt-1 tabular-nums">
                Hujjat ID: <strong>{signedAnnex.documentId}</strong> • Sana:{" "}
                {new Date(signedAnnex.issuedAt).toLocaleString("uz-UZ")}
              </p>
            </div>

            <div className="print:hidden flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyVerifyUrl}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1A38] hover:bg-[#F1F5F9]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? "Nusxalandi!" : "Havolani nusxalash"}</span>
              </button>
              <Link
                href={signedAnnex.verifyPath}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D5BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E47E0]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Tekshirish (/verify)</span>
              </Link>
              <button
                type="button"
                disabled={tgSending}
                onClick={handleSendAnnexToTelegram}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#10966B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0d7f5a] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{tgSending ? "Yuborilmoqda..." : "Telegramga yuborish"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1A38] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Chop etish / PDF</span>
              </button>
            </div>
          </div>

          {tgStatus && (
            <div
              className={`print:hidden rounded-xl border px-4 py-2.5 text-xs font-semibold ${
                tgStatus.sent
                  ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                  : "border-[#FCD34D] bg-[#FFFBEB] text-[#92400E]"
              }`}
            >
              {tgStatus.message}{" "}
              {tgStatus.needsStart && (
                <a
                  href="https://t.me/shartnomaAIbot"
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-bold"
                >
                  @shartnomaAIbot ni ochish →
                </a>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#64748B]">Shartnoma ma’lumotlari</p>
              <p><strong>Raqam:</strong> {signedAnnex.payload.cn}</p>
              <p><strong>Kontragent:</strong> {signedAnnex.payload.cp}</p>
              <p><strong>STIR:</strong> <span className="tabular-nums">{signedAnnex.payload.st}</span></p>
              <p><strong>Tuzilgan sana:</strong> {signedAnnex.payload.sd}</p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#64748B]">Rasmiy ochiq ma’lumotlar asosi</p>
              <p className="tabular-nums">
                <strong>cbu.uz ({signedAnnex.cbuStartDate}):</strong> 1 {signedAnnex.payload.cur} ={" "}
                {signedAnnex.payload.sr.toLocaleString("ru-RU")} so‘m
              </p>
              <p className="tabular-nums">
                <strong>cbu.uz ({signedAnnex.cbuCurrentDate}):</strong> 1 {signedAnnex.payload.cur} ={" "}
                {signedAnnex.payload.cr.toLocaleString("ru-RU")} so‘m
              </p>
              <p className="tabular-nums">
                <strong>siat.stat.uz yillik INI:</strong> {signedAnnex.payload.cpi}%
              </p>
              <p className="tabular-nums">
                <strong>Ulushlar:</strong> {signedAnnex.payload.fxS}% {signedAnnex.payload.cur} /{" "}
                {signedAnnex.payload.cpiS}% UZS INI
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E2E8F0] p-4">
              <p className="text-xs text-[#64748B]">Asl shartnoma summasi</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#0F1A38]">
                {fmtShortMln(signedAnnex.payload.oa)} so‘m
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] p-4">
              <p className="text-xs text-[#64748B]">Indeksatsiya miqdori</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#2D5BFF]">
                +{fmtUzs(signedAnnex.payload.dlt)} (+{signedAnnex.payload.pct}%)
              </p>
            </div>
            <div className="rounded-xl border border-[#10966B] bg-[#ECFDF5] p-4">
              <p className="text-xs font-semibold text-[#065F46]">Yangi kelishilgan summa</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#065F46]">
                {fmtUzs(signedAnnex.payload.na)}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0F1A38] p-4 text-xs text-slate-200 font-mono space-y-1">
            <p className="text-[#6E90FF] font-bold">KRIPTOGRAFIK IMZO (HMAC-SHA256):</p>
            <p className="break-all">{signedAnnex.signature}</p>
            <p className="text-slate-400 pt-1">
              Istalgan havolaning 1 ta harfi o‘zgartirilsa, /verify portali darhol soxtalashtirishni aniqlaydi.
            </p>
          </div>

          {/* Grounded AI Negotiation Letter Generator */}
          <div className="print:hidden rounded-xl border border-[#2D5BFF]/25 bg-[#F8FAFC] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#2D5BFF]" />
                <span className="text-sm font-bold text-[#0F1A38]">
                  Kontragentga rasmiy muzokara xati (faqat tasdiqlangan raqamlar bilan)
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={letterLoading}
                  onClick={() => handleGenerateLetter("uz")}
                  className="rounded-lg bg-[#2D5BFF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E47E0] disabled:opacity-60"
                >
                  {letterLoading ? "Yozilmoqda..." : "O‘zbek tilida yozish"}
                </button>
                <button
                  type="button"
                  disabled={letterLoading}
                  onClick={() => handleGenerateLetter("ru")}
                  className="rounded-lg border border-[#2D5BFF]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#2D5BFF] hover:bg-[#EEF2FF] disabled:opacity-60"
                >
                  Rus tilida yozish
                </button>
              </div>
            </div>

            {letterResult && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#52607A]">
                    Rejim:{" "}
                    {letterResult.mode === "GEMINI_LIVE"
                      ? "Gemini 2.5 Flash (Jonli AI)"
                      : "Shablon-deterministik (zaxira)"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyLetter}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-semibold text-[#0F1A38]"
                  >
                    <Copy className="h-3 w-3" />
                    {copiedLetter ? "Nusxalandi!" : "Xatni nusxalash"}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-white p-4 text-xs sm:text-[13px] leading-relaxed text-[#0F1A38] font-sans">
                  {letterResult.letter}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function IndeksatsiyaPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-[#64748B]">
          Yuklanmoqda...
        </div>
      }
    >
      <IndeksatsiyaContent />
    </Suspense>
  );
}
