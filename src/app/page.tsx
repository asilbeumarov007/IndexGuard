"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FileCheck2,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import type { IndexCurrency } from "@/lib/opendata/cbu-stat";

interface CbuRate {
  code: string;
  nameUz: string;
  rate: number;
  diff: number;
  date: string;
}

interface CbuApiResponse {
  latest: {
    source: string;
    rateDate: string;
    rates: CbuRate[];
  };
  statUz: {
    annualCpiPct: number;
  };
}

function fmtMln(v: number): string {
  return `${(v / 1_000_000).toFixed(1)} mln so‘m`;
}

function fmtMlrd(v: number): string {
  if (Math.abs(v) >= 1_000_000_000) return `${(v / 1_000_000_000).toFixed(2)} mlrd`;
  return `${Math.round(v / 1_000_000)} mln`;
}

function monthsElapsed(startDate: string): number {
  const s = new Date(startDate);
  if (Number.isNaN(s.getTime())) return 6;
  return Math.max(1, Math.round((Date.now() - s.getTime()) / (1000 * 60 * 60 * 24 * 30.44)));
}

export default function HomePage() {
  const hydrated = useHydrated();
  const contracts = usePortfolioStore((s) => s.contracts);
  const [cbuData, setCbuData] = useState<CbuApiResponse | null>(null);
  const [histRates, setHistRates] = useState<Record<string, Record<string, number>>>({});

  useEffect(() => {
    fetch("/api/opendata/cbu", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: CbuApiResponse) => setCbuData(d))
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
          for (const rate of d.historical?.rates ?? []) {
            map[rate.code] = rate.rate;
          }
          setHistRates((prev) => ({ ...prev, [dateIso]: map }));
        })
        .catch(() => {});
    });
  }, [hydrated, contracts, histRates]);

  const annualCpi = cbuData?.statUz?.annualCpiPct ?? 9.8;

  const evaluated = useMemo(() => {
    if (!hydrated) return [];
    return contracts.map((c) => {
      const liveRate =
        cbuData?.latest?.rates?.find((r) => r.code === c.currency)?.rate ??
        ({ USD: 12118.67, CNY: 1807.7, EUR: 13890, TRY: 235.69 } as Record<IndexCurrency, number>)[c.currency];
      const startRate = histRates[c.startDate]?.[c.currency] ?? liveRate * 0.94;
      const months = monthsElapsed(c.startDate);
      const fxPct = startRate > 0 ? ((liveRate - startRate) / startRate) * 100 : 0;
      const cpiPct = annualCpi * (months / 12);
      const costInc = (c.fxSharePct / 100) * fxPct + (c.localCpiSharePct / 100) * cpiPct;

      const baseCostRatio = 1 - c.baseMarginPct / 100;
      const baseCost = c.contractAmountUzs * baseCostRatio;
      const newCost = baseCost * (1 + costInc / 100);
      const baseProfit = c.contractAmountUzs - baseCost;
      const realProfit = c.contractAmountUzs - newCost;
      const marginLossUzs = Math.max(0, baseProfit - realProfit);
      const realMarginPct = c.contractAmountUzs > 0 ? (realProfit / c.contractAmountUzs) * 100 : 0;
      const needsAction = realMarginPct < c.minSafeMarginPct || marginLossUzs > c.contractAmountUzs * 0.03;

      return {
        ...c,
        months,
        realMarginPct,
        marginLossUzs,
        needsAction,
      };
    });
  }, [hydrated, contracts, cbuData, histRates, annualCpi]);

  const totalVolume = evaluated.reduce((s, c) => s + c.contractAmountUzs, 0);
  const totalMarginAtRisk = evaluated.reduce((s, c) => s + c.marginLossUzs, 0);
  const breachedCount = evaluated.filter((c) => c.needsAction).length;

  return (
    <div className="space-y-8">
      {/* Executive Deep Navy Hero */}
      <section className="relative overflow-hidden rounded-[24px] bg-[#0F1A38] p-6 sm:p-9 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#2D5BFF]/30 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-24 -bottom-20 h-56 w-56 rounded-full bg-[#10966B]/25 blur-2xl"
        />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6E90FF]">
              IndexGuard UZ · B2B Revenue Protection
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-[42px] font-extrabold leading-[1.1] tracking-tight">
              Shartnomangizni shunchaki tuzmang.{" "}
              <span className="text-[#6E90FF]">Himoyalang.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm sm:text-[15.5px] leading-relaxed text-[#CBD5E1]">
              So‘mdagi B2B shartnomalar marjasini jonli <strong>cbu.uz</strong> arxiv/joriy
              kurslari va <strong>siat.stat.uz</strong> inflyatsiya indeksi bilan kuzating hamda
              soxtalashtirib bo‘lmaydigan <strong>HMAC-SHA256</strong> dalolatnoma chiqaring.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/indeksatsiya"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2D5BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E47E0]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Dalolatnoma yaratish</span>
              </Link>
              <Link
                href="/portfel"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Briefcase className="h-4 w-4" />
                <span>Portfelni tekshirish</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#283E7A] bg-[#192954]/85 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-[#6E90FF]">
                  Jonli CBU.uz kurslari
                </span>
                <span className="text-[#94A3C4] tabular-nums">
                  {cbuData?.latest?.rateDate || "Yuklanmoqda..."}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {(cbuData?.latest?.rates ?? []).slice(0, 4).map((r) => {
                  const up = r.diff >= 0;
                  return (
                    <div key={r.code} className="rounded-xl bg-[#0F1A38]/80 px-3 py-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{r.code}</span>
                        <span
                          className={`inline-flex items-center gap-0.5 text-[10px] font-semibold tabular-nums ${
                            up ? "text-[#FCA5A5]" : "text-[#6EE7B7]"
                          }`}
                        >
                          {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {up ? "+" : ""}
                          {r.diff.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-white tabular-nums">
                        {r.rate.toLocaleString("ru-RU")}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#94A3C4]">
                Rasmiy inflyatsiya (siat.stat.uz):{" "}
                <strong className="text-white">{annualCpi}% / yil</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Live Portfolio KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Jami portfel hajmi</p>
          <p className="mt-2 font-display text-2xl font-bold text-[#0F1A38] tabular-nums">
            {hydrated ? `${fmtMlrd(totalVolume)} so‘m` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#64748B] tabular-nums">
            {hydrated ? `${contracts.length} ta faol B2B shartnoma` : "Yuklanmoqda"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Xavf ostidagi marja</p>
          <p className="mt-2 font-display text-2xl font-bold text-[#E5484D] tabular-nums">
            {hydrated ? fmtMln(totalMarginAtRisk) : "—"}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Indeksatsiya qilinmasa yo‘qotiladi</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Chora talab qiluvchi</p>
          <p className="mt-2 font-display text-2xl font-bold text-[#2D5BFF] tabular-nums">
            {hydrated ? `${breachedCount} / ${contracts.length} ta` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Marja xavfsiz chegaradan pastda</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Makroiqtisodiy fon</p>
          <p className="mt-2 font-display text-2xl font-bold text-[#10966B] tabular-nums">
            {annualCpi}% INI
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Manba: siat.stat.uz &amp; cbu.uz API
          </p>
        </div>
      </section>

      {/* Active Contracts Preview Table */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F1A38]">
              Shartnomalar portfeli — tezkor nazorat
            </h2>
            <p className="text-xs text-[#64748B]">
              Har bir shartnoma uchun 1 klikda HMAC-SHA256 imzoli dalolatnoma yarating
            </p>
          </div>
          <Link
            href="/portfel"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#2D5BFF] hover:underline"
          >
            <span>Barchasini boshqarish</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs font-semibold text-[#64748B] border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3">Kontragent / Shartnoma</th>
                <th className="px-4 py-3 text-right">Summa</th>
                <th className="px-4 py-3 text-center">Valyuta</th>
                <th className="px-4 py-3 text-right">Marja (eski → real)</th>
                <th className="px-4 py-3 text-right">Yo‘qotish</th>
                <th className="px-5 py-3 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {evaluated.slice(0, 4).map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-[#0F1A38]">{c.counterpartyName}</p>
                    <p className="text-xs text-[#64748B] tabular-nums">
                      {c.contractNumber} · STIR {c.counterpartyStir} · {c.sector}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold tabular-nums">
                    {fmtMln(c.contractAmountUzs)}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="rounded-md bg-[#EEF2FF] px-2 py-0.5 text-xs font-bold text-[#2D5BFF]">
                      {c.currency} ({c.fxSharePct}%)
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-xs">
                    <span className="text-[#64748B]">{c.baseMarginPct}%</span>
                    <span className="mx-1">→</span>
                    <span
                      className={`font-bold ${
                        c.realMarginPct < c.minSafeMarginPct
                          ? "text-[#E5484D]"
                          : "text-[#10966B]"
                      }`}
                    >
                      {c.realMarginPct.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold tabular-nums text-[#E5484D]">
                    {c.marginLossUzs > 0 ? `-${fmtMln(c.marginLossUzs)}` : "0 mln"}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      href={`/indeksatsiya?contractId=${encodeURIComponent(c.id)}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0F1A38] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2D5BFF]"
                    >
                      Dalolatnoma <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Why B2B Companies Pay */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#E5484D]">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-[#0F1A38]">
            Portfel risk nazorati
          </h3>
          <p className="text-xs leading-relaxed text-[#52607A]">
            Bitta 1 mlrd so‘mlik import shartnomasida 80–120 mln so‘m foydani yo‘qotmaslik uchun
            barcha shartnomalarni bir ekranda stress-test qiling.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#10966B]">
            <FileCheck2 className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-[#0F1A38]">
            Kriptografik isbot (/verify)
          </h3>
          <p className="text-xs leading-relaxed text-[#52607A]">
            ChatGPT yozgan matnni tahrirlash oson. Bizning HMAC-SHA256 imzoli dalolatnomamizda 1 ta
            belgi o‘zgarsa ham soxtalashtirish darhol fosh bo‘ladi.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#2D5BFF]">
            <Code2 className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-[#0F1A38]">
            1C / Didox REST API
          </h3>
          <p className="text-xs leading-relaxed text-[#52607A]">
            Tayyor JSON endpointlar orqali buxgalteriya autsorsing firmalari va EDO tizimlari
            avtomatik indeksatsiya dalolatnomasini ulay oladi.
          </p>
        </div>
      </section>
    </div>
  );
}
