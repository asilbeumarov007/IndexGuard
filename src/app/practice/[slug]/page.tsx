"use client";

import { use, useEffect, useMemo, useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import { OPEN_DATASETS } from "@/data/datasets";
import { useSimulationStore } from "@/store/simulation-store";
import { useProgressStore } from "@/store/progress-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";
import { FinancialCalculator } from "@/components/simulation/FinancialCalculator";
import { formatMillionUzs, formatNumber } from "@/lib/formatting/uzbek";
import type { SimulationMetrics } from "@/types/simulation";

function MetricBar({
  label,
  valueText,
  percent,
  delta,
  invertColor = false,
}: {
  label: string;
  valueText: string;
  percent: number;
  delta?: number;
  invertColor?: boolean;
}) {
  const safePercent = Math.max(0, Math.min(100, percent));
  const isPositiveDelta =
    delta !== undefined && delta !== 0
      ? invertColor
        ? delta < 0
        : delta > 0
      : null;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#68756F]">{label}</span>
        <span className="flex items-center gap-1.5 font-semibold text-[#18201D] tabular-nums">
          <span>{valueText}</span>
          {delta !== undefined && delta !== 0 && (
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                isPositiveDelta
                  ? "bg-[#DCF5E8] text-[#15805D]"
                  : "bg-[#FEE2E2] text-[#DC462F]"
              }`}
            >
              {delta > 0 ? `+${delta}` : delta}
            </span>
          )}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E4E9E5]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            invertColor && safePercent > 60
              ? "bg-[#DC462F]"
              : "bg-[#15805D]"
          }`}
          style={{ width: `${safePercent}%` }}
        />
      </div>
    </div>
  );
}

export default function SimulationRunnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const simulation =
    slug === SAFIA_FOUNDER_SIMULATION.slug ? SAFIA_FOUNDER_SIMULATION : null;

  const mounted = useHydrated();
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedMissing, setSelectedMissing] = useState<string[]>([]);
  const [reasoningNote, setReasoningNote] = useState("");
  const [calcInputs, setCalcInputs] = useState({
    sellingPrice: 20000,
    variableCost: 12000,
    fixedCosts: 40000000,
    salesVolume: 6000,
  });

  const attempts = useSimulationStore((s) => s.attempts);
  const ensureAttempt = useSimulationStore((s) => s.ensureAttempt);
  const submitDecision = useSimulationStore((s) => s.submitDecision);
  const setCurrentStepIndex = useSimulationStore((s) => s.setCurrentStepIndex);
  const restartSimulation = useSimulationStore((s) => s.restartSimulation);

  const recordSimulationEvidence = useProgressStore((s) => s.recordSimulationEvidence);
  const clearSimulationEvidence = useProgressStore((s) => s.clearSimulationEvidence);

  useEffect(() => {
    if (simulation) {
      ensureAttempt(simulation);
    }
  }, [simulation, ensureAttempt]);

  if (!simulation) {
    notFound();
  }

  const attempt = attempts[simulation.id];
  const stepIndex = attempt ? Math.min(attempt.currentStepIndex, simulation.steps.length - 1) : 0;
  const currentStep = simulation.steps[stepIndex];
  const existingRecord = attempt?.decisions.find((d) => d.stepId === currentStep.id);

  const chosenOption = useMemo(() => {
    const id = existingRecord?.optionId ?? selectedOptionId;
    return currentStep.options.find((o) => o.id === id) ?? null;
  }, [currentStep, existingRecord, selectedOptionId]);

  const regionsDataset = OPEN_DATASETS.find((d) => d.id === "ds-regions-demo");

  const handleConfirmDecision = () => {
    if (!selectedOptionId || existingRecord) return;
    const opt = currentStep.options.find((o) => o.id === selectedOptionId);
    if (!opt) return;

    submitDecision(simulation, {
      stepId: currentStep.id,
      optionId: opt.id,
      missingDataSelected: selectedMissing,
      reasoningNote: reasoningNote.trim() || undefined,
      calculatorInputs:
        currentStep.type === "financial_calculator" ? calcInputs : undefined,
    });

    recordSimulationEvidence(
      opt.competencyScores.map((cs) => ({
        sourceType: "simulation" as const,
        sourceId: simulation.id,
        stepId: currentStep.id,
        competencyId: cs.competencyId,
        earned: cs.earned,
        available: cs.available,
        reason: cs.reason,
      }))
    );
  };

  const handleNext = () => {
    setSelectedOptionId(null);
    setSelectedMissing([]);
    setReasoningNote("");
    if (stepIndex < simulation.steps.length - 1) {
      setCurrentStepIndex(simulation.id, stepIndex + 1);
    }
  };

  const handleRestart = () => {
    restartSimulation(simulation);
    clearSimulationEvidence(simulation.id);
    setSelectedOptionId(null);
    setSelectedMissing([]);
    setReasoningNote("");
  };

  const displayMetrics: SimulationMetrics =
    attempt?.metrics ?? simulation.initialMetrics;

  const getDelta = (key: keyof SimulationMetrics) => {
    if (!existingRecord) return undefined;
    return (
      Math.round((existingRecord.metricsAfter[key] - existingRecord.metricsBefore[key]) * 10) /
      10
    );
  };

  if (!mounted || !attempt) {
    return (
      <div className="rounded-2xl border border-[#E4E9E5] bg-white p-8 text-sm text-[#68756F]">
        Simulyator yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/practice"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#68756F] hover:text-[#103D32]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Amaliyot laboratoriyasi</span>
          </Link>
          <h1 className="mt-1 font-display text-xl font-bold text-[#18201D] sm:text-2xl">
            {simulation.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <DataSourceBadge status="educational" compact />
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E9E5] bg-white px-3 py-1.5 text-xs font-medium text-[#68756F] hover:text-[#18201D]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Qayta boshlash</span>
          </button>
        </div>
      </div>

      {/* Explicit Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2.5 text-xs text-[#92400E]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{simulation.disclaimer}</span>
      </div>

      {/* Connected Step Journey */}
      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-[540px] items-center justify-between rounded-2xl border border-[#E1E7E3] bg-white p-2 gap-1.5">
          {simulation.steps.map((step, idx) => {
            const isDone = attempt.decisions.some((d) => d.stepId === step.id);
            const isCurrent = idx === stepIndex;
            const stageNames = ["Quvvat", "Jamoa", "Narxlash", "Hudud", "Masshtab"];
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setSelectedOptionId(null);
                  setCurrentStepIndex(simulation.id, idx);
                }}
                className={`flex flex-1 items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                  isCurrent
                    ? "bg-[#103D32] text-white"
                    : isDone
                      ? "bg-[#DCF5E8]/80 text-[#103D32] hover:bg-[#DCF5E8]"
                      : "text-[#5E6C66] hover:bg-[#F4F6F4] hover:text-[#161D1A]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                    isCurrent
                      ? "bg-[#DCF5E8] text-[#103D32]"
                      : isDone
                        ? "bg-[#15805D] text-white"
                        : "bg-[#E8EDE9] text-[#5E6C66]"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <span className="truncate font-semibold">
                  {stageNames[idx] ?? `${idx + 1}-qaror`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 65 / 35 Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Scenario Column (65% -> 8 cols) */}
        <section className="space-y-5 lg:col-span-8">
          <div className="rounded-2xl border border-[#E4E9E5] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-lg bg-[#DCF5E8] px-2.5 py-1 text-xs font-semibold text-[#103D32]">
                {currentStep.order}-bosqich / {simulation.steps.length}
              </span>
              <DataSourceBadge status={currentStep.evidenceStatus} compact />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#18201D]">
                {currentStep.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#15805D]">
                Maqsad: {currentStep.objective}
              </p>
            </div>

            <p className="text-sm leading-7 text-[#18201D]/90">
              {currentStep.context}
            </p>

            <div className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] px-4 py-3 text-xs text-[#68756F]">
              <strong className="text-[#18201D]">Asosiy dalil:</strong>{" "}
              {currentStep.evidenceNote}
            </div>

            {/* Decision 3: Interactive Financial Sensitivity Calculator */}
            {currentStep.type === "financial_calculator" && (
              <FinancialCalculator
                onChange={(inp) =>
                  setCalcInputs({
                    sellingPrice: inp.sellingPrice,
                    variableCost: inp.variableCostPerUnit,
                    fixedCosts: inp.fixedCosts,
                    salesVolume: inp.salesVolume,
                  })
                }
              />
            )}

            {/* Decision 4: Open Data Table */}
            {currentStep.type === "open_data_decision" && regionsDataset?.regions && (
              <div className="space-y-3 rounded-2xl border border-[#C7DAFF] bg-[#F4F8FF] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    Shartli demo hududlar taqqoslamasi (rasmiy statistika emas)
                  </p>
                  <DataSourceBadge status="demo" compact />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#C7DAFF] text-[#475569]">
                        <th className="py-2 pr-3 font-semibold">Hudud</th>
                        <th className="py-2 px-3 font-semibold">Aholi (ming)</th>
                        <th className="py-2 px-3 font-semibold">Ish haqi (ming so‘m)</th>
                        <th className="py-2 px-3 font-semibold">O‘sish</th>
                        <th className="py-2 px-3 font-semibold">Raqobatchilar</th>
                        <th className="py-2 pl-3 font-semibold">Ijara indeksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE8FF] tabular-nums">
                      {regionsDataset.regions.map((r) => (
                        <tr key={r.regionId} className="text-[#18201D]">
                          <td className="py-2 pr-3 font-semibold">{r.regionName}</td>
                          <td className="py-2 px-3">{formatNumber(r.populationThousands)}</td>
                          <td className="py-2 px-3">{formatNumber(r.avgMonthlyWageThousandUzs)}</td>
                          <td className="py-2 px-3 text-[#15805D] font-medium">
                            +{r.wageGrowthPercent}%
                          </td>
                          <td className="py-2 px-3">{r.activeFoodBusinesses}</td>
                          <td className="py-2 pl-3">{r.estimatedRentIndex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {currentStep.missingDataOptions && !existingRecord && (
                  <div className="border-t border-[#C7DAFF] pt-3">
                    <p className="mb-2 text-xs font-semibold text-[#18201D]">
                      Qarordan oldin qaysi yetishmayotgan ma’lumotni joyida tekshirgan bo‘lardingiz?
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {currentStep.missingDataOptions.map((opt) => {
                        const checked = selectedMissing.includes(opt.id);
                        return (
                          <label
                            key={opt.id}
                            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                              checked
                                ? "border-[#3566D8] bg-white text-[#1D4ED8]"
                                : "border-[#DCE8FF] bg-white/60 text-[#475569]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setSelectedMissing((prev) =>
                                  prev.includes(opt.id)
                                    ? prev.filter((id) => id !== opt.id)
                                    : [...prev, opt.id]
                                )
                              }
                              className="accent-[#3566D8]"
                            />
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Option Cards */}
            {!existingRecord && (
              <div className="space-y-3 pt-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#68756F]">
                  Variantlardan birini tanlang
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {currentStep.options.map((opt) => {
                    const selected = selectedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedOptionId(opt.id)}
                        className={`rounded-2xl border p-4 text-left transition ${
                          selected
                            ? "border-[#15805D] bg-[#DCF5E8]/40 ring-1 ring-[#15805D]"
                            : "border-[#E4E9E5] bg-white hover:border-[#15805D]/50 hover:bg-[#F6F7F5]"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                              selected
                                ? "bg-[#103D32] text-white"
                                : "bg-[#F6F7F5] text-[#18201D]"
                            }`}
                          >
                            {opt.label}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-display text-sm font-semibold text-[#18201D]">
                              {opt.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#68756F]">
                              {opt.description}
                            </p>
                            <p className="mt-1.5 text-[11px] text-[#92400E]">
                              <strong>Muqobil xarajat:</strong> {opt.opportunityCost}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <textarea
                  value={reasoningNote}
                  onChange={(e) => setReasoningNote(e.target.value)}
                  rows={2}
                  placeholder="Ixtiyoriy: nima uchun aynan shu qarorni tanladingiz?"
                  className="w-full rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-3 text-xs text-[#18201D] placeholder:text-[#68756F] focus:border-[#15805D] focus:bg-white focus:outline-none"
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={!selectedOptionId}
                    onClick={handleConfirmDecision}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#106B4D] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span>Qarorni tasdiqlash</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Immediate Feedback & Socratic Mentor Analysis */}
            {existingRecord && chosenOption && (
              <div className="space-y-4 border-t border-[#E4E9E5] pt-5">
                <div className="rounded-xl border border-[#B6E6CD] bg-[#DCF5E8]/40 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#103D32]">
                    Sizning qaroringiz
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#103D32]">
                    {chosenOption.label}. {chosenOption.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#103D32]/90">
                    {chosenOption.feedback.outcomeSummary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E4E9E5] bg-white p-4">
                    <p className="text-xs font-semibold text-[#15805D]">
                      Afzalliklari
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#18201D]/90">
                      {chosenOption.feedback.pros.map((pro, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15805D]" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#E4E9E5] bg-white p-4">
                    <p className="text-xs font-semibold text-[#DC462F]">
                      Xavflari va cheklovlar
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#18201D]/90">
                      {chosenOption.feedback.risks.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC462F]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Socratic Mentor Panel (Deterministic educational feedback) */}
                <div className="rounded-2xl border border-[#103D32]/20 bg-[#F6F7F5] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#103D32]">
                      <Compass className="h-4 w-4" />
                      <h3 className="font-display text-sm font-bold">
                        Mentor tahlili (Sokratik savol)
                      </h3>
                    </div>
                    <DataSourceBadge status="educational" compact />
                  </div>

                  <p className="text-xs text-[#18201D]/90">
                    <strong>Kuchli tomoningiz:</strong>{" "}
                    {chosenOption.feedback.mentorStrength}
                  </p>

                  <div>
                    <p className="text-xs font-semibold text-[#18201D]">
                      E’tibordan chetda qolishi mumkin bo‘lgan omillar:
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-[#68756F]">
                      {chosenOption.feedback.mentorMissingFactors.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-[#103D32] border border-[#E4E9E5]">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#15805D]" />
                    <p>
                      <strong>Sizga savol:</strong>{" "}
                      {chosenOption.feedback.mentorQuestion}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E9E5] bg-white p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#103D32]">
                    <Sparkles className="h-3.5 w-3.5 text-[#15805D]" />
                    <span>
                      Yangi o‘rgangan tushunchangiz: {chosenOption.feedback.conceptLearned}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#68756F]">
                    {chosenOption.feedback.conceptExplanation}
                  </p>
                  <p className="mt-2 text-xs text-[#68756F]">
                    <strong className="text-[#18201D]">Real biznes tajribasi:</strong>{" "}
                    {chosenOption.feedback.realBusinessNote}
                  </p>
                </div>

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  {stepIndex < simulation.steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#106B4D]"
                    >
                      <span>Keyingi vaziyat</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <Link
                      href="/results"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#103D32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15805D]"
                    >
                      <BarChart3 className="h-4 w-4" />
                      <span>Business DNA natijalarini ko‘rish</span>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Live Metrics Sidebar (35% -> 4 cols) */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="sticky top-[88px] overflow-hidden rounded-[20px] border border-[#E1E7E3] bg-white shadow-[0_1px_3px_rgba(16,61,50,0.04)]">
            <div className="bg-[#0F392F] p-5 text-white">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-semibold text-[#DCF5E8]">
                  Biznes holati (shartli model)
                </h2>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#DCF5E8] tabular-nums">
                  {attempt.decisions.length}/{simulation.steps.length}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.08] p-3">
                  <p className="text-[11px] text-[#DCF5E8]/70">Bo‘sh kapital</p>
                  <p className="mt-1 font-display text-lg font-bold text-white tabular-nums">
                    {formatMillionUzs(displayMetrics.capitalMillionUzs)}
                  </p>
                  {getDelta("capitalMillionUzs") ? (
                    <p
                      className={`mt-0.5 text-[11px] font-semibold tabular-nums ${
                        (getDelta("capitalMillionUzs") ?? 0) >= 0
                          ? "text-[#86EFAC]"
                          : "text-[#FCA5A5]"
                      }`}
                    >
                      {(getDelta("capitalMillionUzs") ?? 0) > 0 ? "+" : ""}
                      {getDelta("capitalMillionUzs")} mln
                    </p>
                  ) : null}
                </div>

                <div className="rounded-xl bg-white/[0.08] p-3">
                  <p className="text-[11px] text-[#DCF5E8]/70">Oylik foyda</p>
                  <p className="mt-1 font-display text-lg font-bold text-white tabular-nums">
                    {formatMillionUzs(displayMetrics.monthlyProfitMillionUzs)}
                  </p>
                  {getDelta("monthlyProfitMillionUzs") ? (
                    <p
                      className={`mt-0.5 text-[11px] font-semibold tabular-nums ${
                        (getDelta("monthlyProfitMillionUzs") ?? 0) >= 0
                          ? "text-[#86EFAC]"
                          : "text-[#FCA5A5]"
                      }`}
                    >
                      {(getDelta("monthlyProfitMillionUzs") ?? 0) > 0 ? "+" : ""}
                      {getDelta("monthlyProfitMillionUzs")} mln
                    </p>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="space-y-4 p-5">

            <div className="space-y-3 pt-1">
              <MetricBar
                label="Ishlab chiqarish bandligi"
                valueText={`${displayMetrics.capacityPercent}%`}
                percent={displayMetrics.capacityPercent}
                delta={getDelta("capacityPercent")}
                invertColor
              />
              <MetricBar
                label="Mahsulot sifati"
                valueText={`${displayMetrics.qualityScore}/100`}
                percent={displayMetrics.qualityScore}
                delta={getDelta("qualityScore")}
              />
              <MetricBar
                label="Xodimlar mamnunligi"
                valueText={`${displayMetrics.employeeSatisfaction}/100`}
                percent={displayMetrics.employeeSatisfaction}
                delta={getDelta("employeeSatisfaction")}
              />
              <MetricBar
                label="Operatsion tayyorgarlik"
                valueText={`${displayMetrics.operationalReadiness}/100`}
                percent={displayMetrics.operationalReadiness}
                delta={getDelta("operationalReadiness")}
              />
              <MetricBar
                label="Risk darajasi"
                valueText={`${displayMetrics.riskLevel}/100`}
                percent={displayMetrics.riskLevel}
                delta={getDelta("riskLevel")}
                invertColor
              />
            </div>

            {attempt.decisions.length > 0 && (
              <div className="border-t border-[#E4E9E5] pt-3">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#68756F]">
                  Qabul qilingan qarorlar
                </p>
                <ul className="space-y-1.5 text-xs">
                  {attempt.decisions.map((d) => {
                    const step = simulation.steps.find((s) => s.id === d.stepId);
                    const opt = step?.options.find((o) => o.id === d.optionId);
                    return (
                      <li
                        key={d.stepId}
                        className="flex items-center justify-between gap-2 rounded-lg bg-[#F6F7F5] px-2.5 py-1.5"
                      >
                        <span className="truncate text-[#18201D]">
                          {d.stepOrder}. {opt?.title ?? d.optionId}
                        </span>
                        <span className="shrink-0 font-bold text-[#103D32]">
                          {opt?.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {attempt.isCompleted && (
              <Link
                href="/results"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#103D32] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15805D]"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Business DNA hisoboti</span>
              </Link>
            )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
