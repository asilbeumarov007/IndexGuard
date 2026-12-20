"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Calculator, RotateCcw, TrendingUp } from "lucide-react";
import {
  applyCostInflation,
  calculateFinancials,
  type FinancialInputs,
} from "@/lib/calculations/financial";
import { formatNumber, formatPercent, formatUzs } from "@/lib/formatting/uzbek";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

const DEFAULT_INPUTS: FinancialInputs = {
  sellingPrice: 20000,
  variableCostPerUnit: 12000,
  fixedCosts: 40000000,
  salesVolume: 6000,
};

interface FinancialCalculatorProps {
  onChange?: (inputs: FinancialInputs) => void;
}

export function FinancialCalculator({ onChange }: FinancialCalculatorProps) {
  const [inputs, setInputs] = useState<FinancialInputs>(DEFAULT_INPUTS);
  const [inflationApplied, setInflationApplied] = useState(false);

  const result = useMemo(() => calculateFinancials(inputs), [inputs]);

  const updateField = (key: keyof FinancialInputs, rawValue: string) => {
    const parsed = Number(rawValue);
    const next: FinancialInputs = {
      ...inputs,
      [key]: Number.isFinite(parsed) ? parsed : 0,
    };
    setInputs(next);
    onChange?.(next);
  };

  const handleInflation15 = () => {
    const next = applyCostInflation(DEFAULT_INPUTS, 15);
    setInputs(next);
    setInflationApplied(true);
    onChange?.(next);
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setInflationApplied(false);
    onChange?.(DEFAULT_INPUTS);
  };

  return (
    <div className="rounded-2xl border border-[#E4E9E5] bg-[#F6F7F5] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#103D32] text-[#DCF5E8]">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-[#18201D]">
              Jonli moliyaviy sezgirlik kalkulyatori
            </h3>
            <p className="text-[11px] text-[#68756F]">
              Qiymatlarni o‘zgartirib, foyda va zararsizlik nuqtasini darhol kuzating
            </p>
          </div>
        </div>
        <DataSourceBadge status="derived" compact />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleInflation15}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            inflationApplied
              ? "bg-[#D97706] text-white"
              : "border border-[#D97706]/50 bg-[#FFFBEB] text-[#92400E] hover:bg-[#FEF3C7]"
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Xomashyo +15% oshirish</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E9E5] bg-white px-3 py-1.5 text-xs font-medium text-[#68756F] hover:text-[#18201D]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Asl holat (20 000 / 12 000)</span>
        </button>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <span className="text-xs font-medium text-[#68756F]">
            Sotuv narxi (1 dona, so‘m)
          </span>
          <input
            type="number"
            min={0}
            step={500}
            value={inputs.sellingPrice}
            onChange={(e) => updateField("sellingPrice", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-1.5 text-sm font-semibold text-[#18201D] tabular-nums focus:border-[#15805D] focus:bg-white focus:outline-none"
          />
        </label>

        <label className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <span className="text-xs font-medium text-[#68756F]">
            O‘zgaruvchan tannarx (1 dona, so‘m)
          </span>
          <input
            type="number"
            min={0}
            step={500}
            value={inputs.variableCostPerUnit}
            onChange={(e) => updateField("variableCostPerUnit", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-1.5 text-sm font-semibold text-[#18201D] tabular-nums focus:border-[#15805D] focus:bg-white focus:outline-none"
          />
        </label>

        <label className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <span className="text-xs font-medium text-[#68756F]">
            Oylik doimiy xarajatlar (so‘m)
          </span>
          <input
            type="number"
            min={0}
            step={1000000}
            value={inputs.fixedCosts}
            onChange={(e) => updateField("fixedCosts", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-1.5 text-sm font-semibold text-[#18201D] tabular-nums focus:border-[#15805D] focus:bg-white focus:outline-none"
          />
        </label>

        <label className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <span className="text-xs font-medium text-[#68756F]">
            Oylik savdo hajmi (dona)
          </span>
          <input
            type="number"
            min={0}
            step={250}
            value={inputs.salesVolume}
            onChange={(e) => updateField("salesVolume", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-1.5 text-sm font-semibold text-[#18201D] tabular-nums focus:border-[#15805D] focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      {/* Live Outputs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <p className="text-[11px] text-[#68756F]">Oylik tushum</p>
          <p className="mt-1 text-sm font-bold text-[#18201D] tabular-nums">
            {formatUzs(result.revenue)}
          </p>
        </div>

        <div className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <p className="text-[11px] text-[#68756F]">Birlik marja (contribution)</p>
          <p
            className={`mt-1 text-sm font-bold tabular-nums ${
              result.contributionPerUnit > 0 ? "text-[#15805D]" : "text-[#DC462F]"
            }`}
          >
            {formatUzs(result.contributionPerUnit)}
          </p>
        </div>

        <div className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <p className="text-[11px] text-[#68756F]">Operatsion foyda</p>
          <p
            className={`mt-1 text-sm font-bold tabular-nums ${
              result.operatingProfit >= 0 ? "text-[#103D32]" : "text-[#DC462F]"
            }`}
          >
            {formatUzs(result.operatingProfit)}
          </p>
          <p className="text-[10px] text-[#68756F] tabular-nums">
            Marja: {formatPercent(result.operatingMarginPercent)} · Ustama:{" "}
            {formatPercent(result.markupPercent)}
          </p>
        </div>

        <div className="rounded-xl border border-[#E4E9E5] bg-white p-3">
          <p className="text-[11px] text-[#68756F]">Zararsizlik nuqtasi</p>
          <p className="mt-1 text-sm font-bold text-[#18201D] tabular-nums">
            {result.isBreakEvenAchievable && result.breakEvenUnits !== null
              ? `${formatNumber(result.breakEvenUnits)} dona`
              : "Erishib bo‘lmaydi"}
          </p>
        </div>
      </div>

      <div
        className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
          result.isBreakEvenAchievable
            ? "border-[#B6E6CD] bg-[#DCF5E8]/40 text-[#103D32]"
            : "border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]"
        }`}
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{result.breakEvenNote}</span>
      </div>

      {result.validationErrors.length > 0 && (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs text-[#991B1B]">
          {result.validationErrors.join(" ")}
        </div>
      )}
    </div>
  );
}
