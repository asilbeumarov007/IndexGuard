"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Plus,
  RotateCcw,
  Send,
  Trash2,
} from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import type { IndexCurrency } from "@/lib/opendata/cbu-stat";

interface CbuRate {
  code: string;
  rate: number;
  date: string;
}

const SHOCK_OPTIONS = [0, 5, 10, 15];

function fmtMln(v: number): string {
  return `${(v / 1_000_000).toFixed(1)} mln`;
}

function monthsElapsed(startDate: string): number {
  const s = new Date(startDate);
  if (Number.isNaN(s.getTime())) return 6;
  return Math.max(1, Math.round((Date.now() - s.getTime()) / (1000 * 60 * 60 * 24 * 30.44)));
}

export default function PortfolioPage() {
  const hydrated = useHydrated();
  const { contracts, addContract, removeContract, resetDemoContracts } = usePortfolioStore();

  const [shockPct, setShockPct] = useState(0);
  const [showAdd, setShowAdd] = useState(false);
  const [tgSending, setTgSending] = useState(false);
  const [tgMsg, setTgMsg] = useState<{ sent: boolean; text: string; needsStart?: boolean } | null>(null);
  const [latestRates, setLatestRates] = useState<Record<string, number>>({});
  const [histRates, setHistRates] = useState<Record<string, Record<string, number>>>({});
  const [annualCpi, setAnnualCpi] = useState(9.8);

  // Add form state
  const [contractNumber, setContractNumber] = useState("SH-2026/510");
  const [counterpartyName, setCounterpartyName] = useState("");
  const [counterpartyStir, setCounterpartyStir] = useState("308112233");
  const [sector, setSector] = useState("Import / Distribyutsiya");
  const [amountMln, setAmountMln] = useState(600);
  const [startDate, setStartDate] = useState("2026-01-15");
  const [baseMarginPct, setBaseMarginPct] = useState(18);
  const [currency, setCurrency] = useState<IndexCurrency>("CNY");
  const [fxSharePct, setFxSharePct] = useState(65);

  useEffect(() => {
    fetch("/api/opendata/cbu", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        const map: Record<string, number> = {};
        for (const r of (d.latest?.rates ?? []) as CbuRate[]) map[r.code] = r.rate;
        setLatestRates(map);
        if (d.statUz?.annualCpiPct) setAnnualCpi(d.statUz.annualCpiPct);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!hydrated || contracts.length === 0) return;
    const uniqueDates = [...new Set(contracts.map((c) => c.startDate))];
    uniqueDates.forEach((dateIso) => {
      if (histRates[dateIso]) return;
      fetch(`/api/opendata/cbu?date=${encodeURIComponent(dateIso)}`, { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => {
          const map: Record<string, number> = {};
          for (const r of (d.historical?.rates ?? []) as CbuRate[]) map[r.code] = r.rate;
          setHistRates((prev) => ({ ...prev, [dateIso]: map }));
        })
        .catch(() => {});
    });
  }, [hydrated, contracts, histRates]);

  const rows = useMemo(() => {
    if (!hydrated) return [];
    const fallback: Record<string, number> = { USD: 12118.67, CNY: 1807.7, EUR: 13890, TRY: 235.69 };
    return contracts.map((c) => {
      const baseLive = latestRates[c.currency] ?? fallback[c.currency] ?? 12000;
      const effectiveRate = baseLive * (1 + shockPct / 100);
      const startRate = histRates[c.startDate]?.[c.currency] ?? baseLive * 0.94;
      const months = monthsElapsed(c.startDate);
      const fxPct = startRate > 0 ? ((effectiveRate - startRate) / startRate) * 100 : 0;
      const cpiPct = annualCpi * (months / 12);
      const costInc = (c.fxSharePct / 100) * fxPct + (c.localCpiSharePct / 100) * cpiPct;

      const baseCostRatio = 1 - c.baseMarginPct / 100;
      const baseCost = c.contractAmountUzs * baseCostRatio;
      const newCost = baseCost * (1 + costInc / 100);
      const baseProfit = c.contractAmountUzs - baseCost;
      const realProfit = c.contractAmountUzs - newCost;
      const realMarginPct = c.contractAmountUzs > 0 ? (realProfit / c.contractAmountUzs) * 100 : 0;
      const recommended = Math.max(
        c.contractAmountUzs,
        Math.ceil(newCost / baseCostRatio / 1000) * 1000
      );
      const deltaUzs = recommended - c.contractAmountUzs;
      const lossUzs = Math.max(0, baseProfit - realProfit);

      let status: "LOSS" | "CRITICAL" | "WARNING" | "SAFE" = "SAFE";
      if (realProfit < 0) status = "LOSS";
      else if (realMarginPct < c.minSafeMarginPct) status = "CRITICAL";
      else if (deltaUzs > 0) status = "WARNING";

      return {
        ...c,
        startRate,
        effectiveRate,
        realMarginPct,
        lossUzs,
        deltaUzs,
        recommended,
        status,
      };
    });
  }, [hydrated, contracts, latestRates, histRates, shockPct, annualCpi]);

  const totalLoss = rows.reduce((s, r) => s + r.lossUzs, 0);
  const totalDelta = rows.reduce((s, r) => s + r.deltaUzs, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!counterpartyName.trim()) return;
    addContract({
      contractNumber: contractNumber.trim() || `SH-${Date.now().toString().slice(-4)}`,
      counterpartyName: counterpartyName.trim(),
      counterpartyStir: counterpartyStir.trim() || "000000000",
      sector: sector.trim() || "B2B Savdo",
      contractAmountUzs: Math.max(10_000_000, Math.round(amountMln * 1_000_000)),
      startDate,
      baseMarginPct: Math.max(5, Math.min(80, baseMarginPct)),
      minSafeMarginPct: Math.max(1, baseMarginPct - 6),
      currency,
      fxSharePct,
      localCpiSharePct: 100 - fxSharePct,
    });
    setCounterpartyName("");
    setShowAdd(false);
  };

  const handleExportCsv = () => {
    const header = [
      "Shartnoma",
      "Kontragent",
      "STIR",
      "Soha",
      "Summa (UZS)",
      "Valyuta",
      "FX Ulush (%)",
      "Boshlangich marja (%)",
      "Real marja (%)",
      "Yoqotish (UZS)",
      "Indeksatsiya qoshimcha (UZS)",
      "Holat",
    ];
    const lines = [
      header.join(","),
      ...rows.map((r) =>
        [
          `"${r.contractNumber}"`,
          `"${r.counterpartyName.replace(/"/g, '""')}"`,
          `"${r.counterpartyStir}"`,
          `"${r.sector}"`,
          r.contractAmountUzs,
          r.currency,
          r.fxSharePct,
          r.baseMarginPct,
          r.realMarginPct.toFixed(2),
          Math.round(r.lossUzs),
          Math.round(r.deltaUzs),
          r.status,
        ].join(",")
      ),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `IndexGuard_CFO_Portfel_shock_${shockPct}pct.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendPortfolioAlert = async () => {
    setTgSending(true);
    setTgMsg(null);
    try {
      const risky = rows
        .filter((r) => r.status !== "SAFE")
        .slice(0, 5)
        .map(
          (r) =>
            `• ${r.counterpartyName} (${r.currency}): ${r.baseMarginPct}% → ${r.realMarginPct.toFixed(1)}% (+${fmtMln(r.deltaUzs)} so‘m)`
        );
      const res = await fetch("/api/telegram/alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Portfel Risk Alert (Shok: +${shockPct}%)`,
          lines: [
            `Faol shartnomalar: ${rows.length} ta`,
            `Jami yo‘qotish xavfi: -${fmtMln(totalLoss)} so‘m`,
            `Indeksatsiya salohiyati: +${fmtMln(totalDelta)} so‘m`,
            ...(risky.length > 0 ? ["", "Eng xavfli shartnomalar:", ...risky] : ["✅ Barcha shartnomalar barqaror."]),
          ],
        }),
      });
      const json = await res.json();
      setTgMsg({
        sent: Boolean(json.sent),
        needsStart: Boolean(json.needsStart),
        text: json.sent
          ? `Telegram Alert @${json.botUsername} ga yuborildi!`
          : json.reason || "Yuborib bo‘lmadi",
      });
    } catch {
      setTgMsg({ sent: false, text: "Tarmoq xatosi" });
    } finally {
      setTgSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1A38]">
            Shartnomalar portfeli
          </h1>
          <p className="mt-1 text-sm text-[#52607A]">
            Barcha faol B2B shartnomalaringizni bir vaqtda valyuta va inflyatsiya shokiga tekshiring
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={tgSending}
            onClick={handleSendPortfolioAlert}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#10966B] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0d7f5a] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{tgSending ? "Yuborilmoqda..." : "Telegram Alert"}</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F1A38] hover:bg-[#F1F5F9]"
          >
            <Download className="h-4 w-4" />
            <span>CFO CSV yuklab olish</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D5BFF] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1E47E0]"
          >
            <Plus className="h-4 w-4" />
            <span>Shartnoma qo‘shish</span>
          </button>
        </div>
      </div>

      {/* Stress-Test Strip */}
      {tgMsg && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-xs font-semibold ${
            tgMsg.sent
              ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
              : "border-[#FCD34D] bg-[#FFFBEB] text-[#92400E]"
          }`}
        >
          {tgMsg.text}{" "}
          {tgMsg.needsStart && (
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
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] mr-1">
            Portfel kurs shoki:
          </span>
          {SHOCK_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setShockPct(opt)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                shockPct === opt
                  ? "bg-[#0F1A38] text-white"
                  : "bg-[#F1F5F9] text-[#52607A] hover:bg-[#E2E8F0]"
              }`}
            >
              {opt === 0 ? "Real bugun (0%)" : `+${opt}%`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs tabular-nums">
          <span>
            Jami yo‘qotish:{" "}
            <strong className="text-[#E5484D] text-sm">-{fmtMln(totalLoss)} so‘m</strong>
          </span>
          <span>
            Indeksatsiya salohiyati:{" "}
            <strong className="text-[#2D5BFF] text-sm">+{fmtMln(totalDelta)} so‘m</strong>
          </span>
        </div>
      </div>

      {/* Inline Add Contract Form */}
      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border-2 border-[#2D5BFF]/30 bg-white p-5 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-[#0F1A38]">
            Yangi B2B shartnoma qo‘shish
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              required
              placeholder="Kontragent nomi (MChJ)"
              value={counterpartyName}
              onChange={(e) => setCounterpartyName(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              placeholder="Shartnoma raqami"
              value={contractNumber}
              onChange={(e) => setContractNumber(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              placeholder="STIR (9 raqam)"
              value={counterpartyStir}
              onChange={(e) => setCounterpartyStir(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm tabular-nums focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              placeholder="Soha"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              type="number"
              min={10}
              placeholder="Summa (mln so‘m)"
              value={amountMln}
              onChange={(e) => setAmountMln(Number(e.target.value))}
              className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm tabular-nums focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as IndexCurrency)}
              className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm font-semibold focus:border-[#2D5BFF] focus:outline-none"
            >
              <option value="CNY">CNY (Xitoy yuani)</option>
              <option value="USD">USD (AQSH dollari)</option>
              <option value="EUR">EUR (Evro)</option>
              <option value="TRY">TRY (Turkiya lirasi)</option>
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                min={5}
                max={80}
                title="Boshlang‘ich marja %"
                value={baseMarginPct}
                onChange={(e) => setBaseMarginPct(Number(e.target.value))}
                className="w-1/2 rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm tabular-nums"
              />
              <input
                type="number"
                min={0}
                max={100}
                title="FX ulushi %"
                value={fxSharePct}
                onChange={(e) => setFxSharePct(Number(e.target.value))}
                className="w-1/2 rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm tabular-nums"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#52607A]"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#2D5BFF] px-5 py-2 text-xs font-semibold text-white"
            >
              Portfelga qo‘shish
            </button>
          </div>
        </form>
      )}

      {/* Portfolio Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs font-semibold text-[#64748B] border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3">Kontragent</th>
                <th className="px-4 py-3 text-right">Summa</th>
                <th className="px-4 py-3 text-center">Valyuta / Ulush</th>
                <th className="px-4 py-3 text-right">Marja (eski → real)</th>
                <th className="px-4 py-3 text-right">Tavsiya qo‘shimcha</th>
                <th className="px-4 py-3 text-center">Holat</th>
                <th className="px-5 py-3 text-right">Harakat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#0F1A38]">{r.counterpartyName}</p>
                      {r.signedDocId && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#065F46]">
                          <CheckCircle2 className="h-3 w-3" /> {r.signedDocId}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] tabular-nums">
                      {r.contractNumber} · STIR {r.counterpartyStir} · {r.startDate}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold tabular-nums">
                    {fmtMln(r.contractAmountUzs)} so‘m
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="rounded-md bg-[#EEF2FF] px-2 py-0.5 text-xs font-bold text-[#2D5BFF]">
                      {r.currency} · {r.fxSharePct}%
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right text-xs tabular-nums">
                    <span className="text-[#64748B]">{r.baseMarginPct}%</span>
                    <span className="mx-1">→</span>
                    <span
                      className={`font-bold ${
                        r.status === "LOSS" || r.status === "CRITICAL"
                          ? "text-[#E5484D]"
                          : r.status === "WARNING"
                            ? "text-[#B45309]"
                            : "text-[#10966B]"
                      }`}
                    >
                      {r.realMarginPct.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold tabular-nums text-[#2D5BFF]">
                    {r.deltaUzs > 0 ? `+${fmtMln(r.deltaUzs)} so‘m` : "0 mln"}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    {r.status === "LOSS" ? (
                      <span className="rounded-full bg-[#FEE2E2] px-2.5 py-1 text-[11px] font-bold text-[#B91C1C]">
                        ZARARDA
                      </span>
                    ) : r.status === "CRITICAL" ? (
                      <span className="rounded-full bg-[#FEF2F2] px-2.5 py-1 text-[11px] font-bold text-[#E5484D]">
                        KRITIK
                      </span>
                    ) : r.status === "WARNING" ? (
                      <span className="rounded-full bg-[#FFFBEB] px-2.5 py-1 text-[11px] font-bold text-[#B45309]">
                        DIQQAT
                      </span>
                    ) : (
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#065F46]">
                        BARQAROR
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/indeksatsiya?contractId=${encodeURIComponent(r.id)}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F1A38] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2D5BFF]"
                      >
                        Dalolatnoma <ArrowRight className="h-3 w-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeContract(r.id)}
                        className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#E5484D]"
                        title="O‘chirish"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-xs text-[#64748B]">
          <span>Ma’lumotlar brauzerda xavfsiz saqlanadi (localStorage).</span>
          <button
            type="button"
            onClick={resetDemoContracts}
            className="inline-flex items-center gap-1 font-semibold text-[#52607A] hover:text-[#0F1A38]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Namuna portfelni tiklash
          </button>
        </div>
      </div>
    </div>
  );
}
