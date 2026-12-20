"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { BUSINESS_DIRECTIONS } from "@/data/businesses";
import { calculateFinancials } from "@/lib/calculations/financial";
import { formatNumber, formatUzs } from "@/lib/formatting/uzbek";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

export default function BusinessDirectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const dir = BUSINESS_DIRECTIONS.find((d) => d.slug === slug);

  const [unitPrice, setUnitPrice] = useState(dir?.exampleModel.unitPrice ?? 20000);
  const [variableCost, setVariableCost] = useState(dir?.exampleModel.variableCost ?? 12000);
  const [fixedCosts, setFixedCosts] = useState(dir?.exampleModel.fixedCosts ?? 25000000);

  const scenarios = useMemo(() => {
    if (!dir) return [];
    const base = [
      { key: "Pesimistik", units: dir.exampleModel.pessimisticUnits },
      { key: "Bazaviy", units: dir.exampleModel.baselineUnits },
      { key: "Optimistik", units: dir.exampleModel.optimisticUnits },
    ];
    return base.map((s) => ({
      ...s,
      result: calculateFinancials({
        sellingPrice: unitPrice,
        variableCostPerUnit: variableCost,
        fixedCosts,
        salesVolume: s.units,
      }),
    }));
  }, [dir, unitPrice, variableCost, fixedCosts]);

  if (!dir) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/businesses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#68756F] hover:text-[#103D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Biznes yo‘nalishlari</span>
      </Link>

      <header className="rounded-2xl border border-[#E4E9E5] bg-white p-6 sm:p-8">
        <DataSourceBadge status="educational" />
        <h1 className="mt-3 font-display text-2xl font-bold text-[#18201D] sm:text-3xl">
          {dir.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#68756F]">
          {dir.whatItDoes}
        </p>
        <p className="mt-3 rounded-xl bg-[#F6F7F5] p-3 text-xs text-[#18201D]">
          <strong>Operatsion zanjir:</strong> {dir.operationalStructure}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E4E9E5] bg-white p-5">
          <h2 className="font-display text-sm font-bold text-[#18201D]">Kerakli ko‘nikmalar</h2>
          <ul className="mt-3 space-y-1.5 text-xs text-[#68756F]">
            {dir.requiredSkills.map((s) => (
              <li key={s} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15805D]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E4E9E5] bg-white p-5">
          <h2 className="font-display text-sm font-bold text-[#18201D]">Asosiy xarajat moddalari</h2>
          <ul className="mt-3 space-y-1.5 text-xs text-[#68756F]">
            {dir.costCategories.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5">
          <h2 className="font-display text-sm font-bold text-[#92400E] flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4" />
            Ko‘p uchraydigan xatolar
          </h2>
          <ul className="mt-3 space-y-1.5 text-xs text-[#92400E]">
            {dir.commonMistakes.map((m) => (
              <li key={m}>• {m}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Editable 3-scenario educational model */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#18201D]">
              3 ssenariyli shartli o‘quv kalkulyatori
            </h2>
            <p className="text-xs text-[#68756F]">{dir.exampleModel.assumptions}</p>
          </div>
          <DataSourceBadge status="derived" compact />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-3 text-xs">
            <span className="text-[#68756F]">O‘rtacha sotuv narxi (so‘m)</span>
            <input
              type="number"
              min={0}
              value={unitPrice}
              onChange={(e) => setUnitPrice(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-lg border border-[#E4E9E5] bg-white px-2.5 py-1.5 font-semibold text-[#18201D] tabular-nums"
            />
          </label>
          <label className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-3 text-xs">
            <span className="text-[#68756F]">Birlik o‘zgaruvchan tannarx (so‘m)</span>
            <input
              type="number"
              min={0}
              value={variableCost}
              onChange={(e) => setVariableCost(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-lg border border-[#E4E9E5] bg-white px-2.5 py-1.5 font-semibold text-[#18201D] tabular-nums"
            />
          </label>
          <label className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-3 text-xs">
            <span className="text-[#68756F]">Oylik doimiy xarajat (so‘m)</span>
            <input
              type="number"
              min={0}
              step={1000000}
              value={fixedCosts}
              onChange={(e) => setFixedCosts(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-lg border border-[#E4E9E5] bg-white px-2.5 py-1.5 font-semibold text-[#18201D] tabular-nums"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {scenarios.map((s) => (
            <div
              key={s.key}
              className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-4"
            >
              <p className="text-xs font-bold text-[#103D32]">{s.key}</p>
              <p className="text-[11px] text-[#68756F] tabular-nums">
                Hajm: {formatNumber(s.units)} dona/oy
              </p>
              <p className="mt-2 text-[11px] text-[#68756F]">Oylik operatsion natija</p>
              <p
                className={`font-display text-lg font-bold tabular-nums ${
                  s.result.operatingProfit >= 0 ? "text-[#15805D]" : "text-[#DC462F]"
                }`}
              >
                {formatUzs(s.result.operatingProfit)}
              </p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#68756F]">
          Bu kafolatlangan daromad yoki o‘zini oqlash muddati emas — faqat kiritilgan
          farazlar asosidagi matematik o‘quv hisob-kitobi.
        </p>
      </section>
    </div>
  );
}
