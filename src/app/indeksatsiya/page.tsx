"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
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
  ShieldAlert,
  ShieldCheck,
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
    label: "Uskuna yetkazish (USD, 500 mln, 18 oy)",
    contractNumber: "SH-2025/118",
    counterpartyName: "“Samarkand Agro Tech” XK",
    counterpartyStir: "307119405",
    contractAmountUzs: 500_000_000,
    startDate: "2025-06-20",
    baseMarginPct: 20,
    currency: "USD" as IndexCurrency,
    fxSharePct: 70,
    localCpiSharePct: 30,
  },
];

export default function IndeksatsiyaPage() {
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

  const startRate = useMemo(() => {
    return startCbu?.rates.find((r) => r.code === currency)?.rate ?? 0;
  }, [startCbu, currency]);

  const currentRate = useMemo(() => {
    return latestCbu?.rates.find((r) => r.code === currency)?.rate ?? 0;
  }, [latestCbu, currency]);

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

  const chartData = useMemo(
    () => [
      {
        name: "Boshlang‘ich foyda",
        value: Math.round(calc.baseProfitUzs / 1_000_000),
        color: "#15805D",
      },
      {
        name: "Real qolgan foyda",
        value: Math.round(calc.erodedProfitUzs / 1_000_000),
        color: calc.erodedProfitUzs < 0 ? "#B91C1C" : "#D97706",
      },
      {
        name: "Himoya qo‘shimcha",
        value: Math.round(calc.adjustmentDeltaUzs / 1_000_000),
        color: "#2563EB",
      },
    ],
    [calc]
  );

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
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
      const json = await res.json();
      if (!res.ok) {
        setSignError(json.error || "Dalolatnoma yaratishda xatolik yuz berdi");
        return;
      }
      setSignedAnnex(json);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="print:hidden flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7F1] px-3 py-1 text-xs font-semibold text-[#15805D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            IndexGuard UZ — Jonli Ochiq Ma’lumotlar Dvigateli
          </div>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18201D]">
            B2B Shartnoma Indeksatsiya va Verifikatsiya Qalqoni
          </h1>
          <p className="mt-1 text-sm text-[#68756F]">
            O‘zbekiston so‘mdagi shartnomalar marjasini <strong>cbu.uz arxiv/jonli kurslari</strong> va{" "}
            <strong>siat.stat.uz INI ({annualCpiPct}%)</strong> orqali himoyalash hamda{" "}
            <strong>HMAC-SHA256 tasdiqlangan rasmiy dalolatnoma</strong> yaratish.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchRates(startDate)}
          disabled={loadingRates}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E4E9E5] bg-white px-4 py-2.5 text-sm font-semibold text-[#18201D] hover:bg-[#F4F6F4] disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loadingRates ? "animate-spin" : ""}`} />
          <span>Kurslarni yangilash</span>
        </button>
      </div>

      {/* Live CBU Ticker Bar */}
      <div className="print:hidden rounded-2xl border border-[#E4E9E5] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F4F6F4]">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                latestCbu?.source === "LIVE_CBU_API"
                  ? "bg-[#E9F7F1] text-[#15805D]"
                  : "bg-amber-50 text-amber-800"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  latestCbu?.source === "LIVE_CBU_API" ? "bg-[#15805D]" : "bg-amber-500"
                }`}
              />
              {latestCbu?.source === "LIVE_CBU_API"
                ? `JONLI CBU.UZ API (${latestCbu.rateDate})`
                : `CBU.UZ SNAPSHOT (${latestCbu?.rateDate || "19.12.2026"})`}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F6F4] px-2.5 py-1 text-xs font-semibold text-[#18201D]">
              <Database className="h-3.5 w-3.5 text-[#68756F]" />
              siat.stat.uz INI: {annualCpiPct}% / yil
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#68756F]">
            <a
              href="https://cbu.uz/uz/arkhiv-kursov-valyut/json/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#15805D] hover:underline"
            >
              cbu.uz JSON <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://siat.stat.uz"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#15805D] hover:underline"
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
                    ? "border-[#15805D] bg-[#E9F7F1]/60"
                    : "border-[#E4E9E5] bg-[#FAFBF9]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#18201D]">{r.code}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums ${
                      up ? "text-[#B91C1C]" : "text-[#15805D]"
                    }`}
                  >
                    {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {up ? "+" : ""}
                    {r.diff.toFixed(2)}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-bold text-[#18201D] tabular-nums">
                  {r.rate.toLocaleString("ru-RU")}
                </p>
                <p className="truncate text-[10px] text-[#68756F]">{r.nameUz}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split: Form + Results */}
      <div className="print:hidden grid gap-6 lg:grid-cols-12">
        {/* Left: Contract Inputs */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E4E9E5] bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#18201D]">
              Shartnoma parametrlari
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className="rounded-lg border border-[#15805D]/30 bg-[#E9F7F1] px-2.5 py-1.5 text-[11px] font-semibold text-[#15805D] hover:bg-[#d8efe5]"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#68756F] mb-1">
                Shartnoma raqami
              </label>
              <input
                value={contractNumber}
                onChange={(e) => setContractNumber(e.target.value)}
                className="w-full rounded-xl border border-[#E4E9E5] px-3 py-2 text-sm focus:border-[#15805D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#68756F] mb-1">
                Kontragent STIR
              </label>
              <input
                value={counterpartyStir}
                onChange={(e) => setCounterpartyStir(e.target.value)}
                className="w-full rounded-xl border border-[#E4E9E5] px-3 py-2 text-sm tabular-nums focus:border-[#15805D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#68756F] mb-1">
              Kontragent (mijoz) nomi
            </label>
            <input
              value={counterpartyName}
              onChange={(e) => setCounterpartyName(e.target.value)}
              className="w-full rounded-xl border border-[#E4E9E5] px-3 py-2 text-sm focus:border-[#15805D] focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#68756F] mb-1">
                Shartnoma summasi (so‘m)
              </label>
              <input
                type="number"
                min={1_000_000}
                step={10_000_000}
                value={contractAmountUzs}
                onChange={(e) => setContractAmountUzs(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#E4E9E5] px-3 py-2 text-sm font-semibold tabular-nums focus:border-[#15805D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#68756F] mb-1">
                Tuzilgan sana (CBU arxiv)
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-[#E4E9E5] px-3 py-2 text-sm focus:border-[#15805D] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#68756F] mb-1">
                Bog‘langan valyuta
              </label>
              <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#F4F6F4] p-1">
                {(["CNY", "USD", "EUR", "TRY"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`rounded-lg py-1.5 text-xs font-bold ${
                      currency === c ? "bg-[#15805D] text-white" : "text-[#68756F]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#68756F] mb-1">
                Boshlang‘ich marja (%)
              </label>
              <input
                type="number"
                min={1}
                max={80}
                value={baseMarginPct}
                onChange={(e) => setBaseMarginPct(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#E4E9E5] px-3 py-2 text-sm font-semibold tabular-nums focus:border-[#15805D] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#68756F] mb-1">
                <span>Valyuta tannarx ulushi</span>
                <span className="text-[#18201D] tabular-nums">{fxSharePct}%</span>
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
                className="w-full accent-[#15805D]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#68756F] mb-1">
                <span>Mahalliy INI ulushi</span>
                <span className="text-[#18201D] tabular-nums">{localCpiSharePct}%</span>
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
                className="w-full accent-[#15805D]"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#FAFBF9] border border-[#E4E9E5] p-3 text-xs text-[#68756F] space-y-1">
            <div className="flex justify-between tabular-nums">
              <span>Arxiv kurs ({startCbu?.rateDate || startDate}):</span>
              <strong className="text-[#18201D]">
                1 {currency} = {startRate.toLocaleString("ru-RU")} so‘m
              </strong>
            </div>
            <div className="flex justify-between tabular-nums">
              <span>Bugungi kurs ({latestCbu?.rateDate || "—"}):</span>
              <strong className="text-[#18201D]">
                1 {currency} = {currentRate.toLocaleString("ru-RU")} so‘m
              </strong>
            </div>
            <div className="flex justify-between tabular-nums">
              <span>Davr ({calc.monthsElapsed} oy) INI ta’siri:</span>
              <strong className="text-[#18201D]">+{calc.cpiPeriodPct.toFixed(2)}%</strong>
            </div>
          </div>
        </div>

        {/* Right: Deterministic Audit + Chart + Sign Action */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E4E9E5] bg-white p-4">
              <p className="text-xs font-medium text-[#68756F]">Marja yemirilishi (Eski → Real)</p>
              <p
                className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                  calc.status === "LOSS" || calc.status === "CRITICAL"
                    ? "text-[#B91C1C]"
                    : calc.status === "WARNING"
                      ? "text-amber-700"
                      : "text-[#15805D]"
                }`}
              >
                {baseMarginPct}% → {calc.realMarginPct.toFixed(2)}%
              </p>
              <p className="mt-1 text-xs text-[#68756F] tabular-nums">
                Tannarx o‘sishi:{" "}
                <strong className="text-[#18201D]">
                  {calc.weightedCostIncreasePct >= 0 ? "+" : ""}
                  {calc.weightedCostIncreasePct.toFixed(2)}%
                </strong>
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4E9E5] bg-white p-4">
              <p className="text-xs font-medium text-[#68756F]">
                Marjani tiklash uchun tavsiya narx
              </p>
              <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#15805D]">
                {fmtUzs(calc.recommendedAmountUzs)}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#1D4ED8] tabular-nums">
                +{fmtUzs(calc.adjustmentDeltaUzs)} (+{calc.adjustmentPct.toFixed(2)}%)
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E9E5] bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base font-bold text-[#18201D]">
                Foyda yemirilishi va himoya taqqoslamasi (mln so‘m)
              </h3>
              {calc.status === "LOSS" || calc.status === "CRITICAL" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#B91C1C]">
                  <ShieldAlert className="h-3.5 w-3.5" /> Kritik xavf
                </span>
              ) : calc.status === "WARNING" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5" /> Indeksatsiya kerak
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7F1] px-2.5 py-1 text-xs font-semibold text-[#15805D]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Barqaror
                </span>
              )}
            </div>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E9E5" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#68756F" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#68756F" }} unit=" mln" />
                  <Tooltip
                    formatter={(val) => [`${val} mln so‘m`, "Summa"]}
                    contentStyle={{ borderRadius: 12, borderColor: "#E4E9E5" }}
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

          {/* ChatGPT-Killer Action Strip */}
          <div className="rounded-2xl border border-[#15805D]/30 bg-[#E9F7F1] p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-[#15805D]">
              ChatGPT buni qila olmaydi — Kriptografik verifikatsiyali hujjat
            </p>
            <p className="mt-1 text-sm text-[#18201D]">
              Server <strong>cbu.uz</strong> arxiv va jonli kurslarini hamda{" "}
              <strong>stat.uz</strong> INI indeksini tekshirib, <strong>HMAC-SHA256 imzoli</strong>{" "}
              va istalgan kontragent tekshira oladigan rasmiy dalolatnoma yaratadi.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={signing}
                onClick={handleGenerateAnnex}
                className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#11694c] disabled:opacity-60"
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
                className="inline-flex items-center gap-2 rounded-xl border border-[#15805D]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#15805D] hover:bg-[#F4F6F4]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Verifikatsiya portali</span>
              </Link>
            </div>
            {signError && (
              <p className="mt-3 text-xs font-semibold text-[#B91C1C]">{signError}</p>
            )}
          </div>
        </div>
      </div>

      {/* Signed Printable Annex Document */}
      {signedAnnex && (
        <div className="rounded-2xl border-2 border-[#15805D] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E9E5] pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7F1] px-3 py-1 text-xs font-bold text-[#15805D]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                HMAC-SHA256 BILAN IMZOLANGAN RASMIY DALOLATNOMA
              </span>
              <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#18201D]">
                Shartnoma narxini indeksatsiya qilish bo‘yicha Qo‘shimcha Kelishuv
              </h2>
              <p className="text-xs text-[#68756F] mt-1 tabular-nums">
                Hujjat ID: <strong>{signedAnnex.documentId}</strong> • Sana:{" "}
                {new Date(signedAnnex.issuedAt).toLocaleString("uz-UZ")}
              </p>
            </div>

            <div className="print:hidden flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyVerifyUrl}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E9E5] bg-white px-3.5 py-2 text-xs font-semibold text-[#18201D] hover:bg-[#F4F6F4]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? "Nusxalandi!" : "Havolani nusxalash"}</span>
              </button>
              <Link
                href={signedAnnex.verifyPath}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15805D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#11694c]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Tekshirish sahifasi (/verify)</span>
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E9E5] bg-[#18201D] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Chop etish / PDF</span>
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-xl bg-[#FAFBF9] border border-[#E4E9E5] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#68756F]">Shartnoma ma’lumotlari</p>
              <p><strong>Raqam:</strong> {signedAnnex.payload.cn}</p>
              <p><strong>Kontragent:</strong> {signedAnnex.payload.cp}</p>
              <p><strong>STIR:</strong> <span className="tabular-nums">{signedAnnex.payload.st}</span></p>
              <p><strong>Tuzilgan sana:</strong> {signedAnnex.payload.sd}</p>
            </div>

            <div className="rounded-xl bg-[#FAFBF9] border border-[#E4E9E5] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#68756F]">Rasmiy ochiq ma’lumotlar asosi</p>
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
            <div className="rounded-xl border border-[#E4E9E5] p-4">
              <p className="text-xs text-[#68756F]">Asl shartnoma summasi</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#18201D]">
                {fmtShortMln(signedAnnex.payload.oa)} so‘m
              </p>
            </div>
            <div className="rounded-xl border border-[#E4E9E5] p-4">
              <p className="text-xs text-[#68756F]">Indeksatsiya miqdori</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#1D4ED8]">
                +{fmtUzs(signedAnnex.payload.dlt)} (+{signedAnnex.payload.pct}%)
              </p>
            </div>
            <div className="rounded-xl border border-[#15805D] bg-[#E9F7F1] p-4">
              <p className="text-xs font-semibold text-[#15805D]">Yangi kelishilgan summa</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#15805D]">
                {fmtUzs(signedAnnex.payload.na)}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0F172A] p-4 text-xs text-slate-200 font-mono space-y-1">
            <p className="text-[#D9F99D] font-bold">KRIPTOGRAFIK IMZO (HMAC-SHA256):</p>
            <p className="break-all">{signedAnnex.signature}</p>
            <p className="text-slate-400 pt-1">
              Istalgan havolaning 1 ta harfi o‘zgartirilsa, /verify portali darhol soxtalashtirishni aniqlaydi.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
