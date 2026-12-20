"use client";

import { use, useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DATA_CHALLENGES, OPEN_DATASETS } from "@/data/datasets";
import { useProgressStore } from "@/store/progress-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";
import { formatNumber } from "@/lib/formatting/uzbek";

export default function DataChallengeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const challenge = DATA_CHALLENGES.find((c) => c.slug === slug);

  const mounted = useHydrated();
  const [selectedMetric, setSelectedMetric] = useState<
    "populationThousands" | "avgMonthlyWageThousandUzs" | "activeFoodBusinesses" | "estimatedRentIndex"
  >("populationThousands");
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [checkedMissing, setCheckedMissing] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const completedChallenges = useProgressStore((s) => s.completedChallenges);
  const recordChallengeCompletion = useProgressStore(
    (s) => s.recordChallengeCompletion
  );


  if (!challenge) {
    notFound();
  }

  const dataset = OPEN_DATASETS.find((d) => d.id === challenge.datasetId);
  const previous = mounted
    ? completedChallenges.find((c) => c.challengeId === challenge.id)
    : undefined;

  const activeOptionId = selectedOptionId ?? previous?.selectedOptionId ?? null;
  const activeOption = challenge.options.find((o) => o.id === activeOptionId) ?? null;

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    const opt = challenge.options.find((o) => o.id === selectedOptionId);
    if (!opt) return;

    recordChallengeCompletion(
      {
        challengeId: challenge.id,
        selectedOptionId: opt.id,
        selectedMissingInfo: checkedMissing,
        completedAt: new Date().toISOString(),
      },
      opt.competencyScores.map((cs) => ({
        sourceType: "data_challenge" as const,
        sourceId: challenge.id,
        stepId: challenge.id,
        competencyId: cs.competencyId,
        earned: cs.earned,
        available: cs.available,
        reason: cs.reason,
      }))
    );
    setSubmitted(true);
  };

  const metricOptions = [
    { key: "populationThousands" as const, label: "Aholi (ming kishi)" },
    { key: "avgMonthlyWageThousandUzs" as const, label: "O‘rtacha ish haqi (ming so‘m)" },
    { key: "activeFoodBusinesses" as const, label: "Faol raqobatchilar (dona)" },
    { key: "estimatedRentIndex" as const, label: "Ijara indeksi (100 = tayanch)" },
  ];

  const showResult = submitted || Boolean(previous);

  return (
    <div className="space-y-6">
      <Link
        href="/data-lab"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#68756F] hover:text-[#103D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Open Data Lab</span>
      </Link>

      <header className="rounded-2xl border border-[#E4E9E5] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBF2FF] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]">
            <Database className="h-3.5 w-3.5" />
            Data Challenge
          </span>
          {dataset && <DataSourceBadge status={dataset.source.status} />}
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold text-[#18201D]">
          {challenge.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#68756F]">
          {challenge.context}
        </p>
      </header>

      {/* Interactive Chart Section */}
      {dataset && (
        <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-[#18201D]">
                {dataset.title}
              </h2>
              <p className="text-xs text-[#68756F]">
                Davr: {dataset.source.referencePeriod} · Birlik: {dataset.source.unit}
              </p>
            </div>
            {dataset.regions && (
              <div className="flex flex-wrap gap-1.5">
                {metricOptions.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setSelectedMetric(m.key)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      selectedMetric === m.key
                        ? "border-[#3566D8] bg-[#EBF2FF] text-[#1D4ED8]"
                        : "border-[#E4E9E5] bg-[#F6F7F5] text-[#68756F] hover:text-[#18201D]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-[280px] w-full">
            {dataset.regions ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataset.regions} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E9E5" />
                  <XAxis dataKey="regionName" tick={{ fontSize: 12, fill: "#18201D" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#68756F" }} />
                  <Tooltip
                    formatter={(val) => formatNumber(Number(val))}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E4E9E5",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey={selectedMetric} fill="#3566D8" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : dataset.inflationSeries ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dataset.inflationSeries} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E9E5" />
                  <XAxis dataKey="period" tick={{ fontSize: 12, fill: "#18201D" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#68756F" }} unit="%" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E4E9E5",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line
                    type="monotone"
                    dataKey="generalInflationPercent"
                    name="Umumiy INI (%)"
                    stroke="#3566D8"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="foodInflationPercent"
                    name="Oziq-ovqat (%)"
                    stroke="#15805D"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="sugarFlourIndexPercent"
                    name="Shakar/un indeksi (%)"
                    stroke="#D97706"
                    strokeWidth={2.5}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : null}
          </div>

          {/* Data Table */}
          {dataset.regions && (
            <div className="overflow-x-auto border-t border-[#E4E9E5] pt-4">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E4E9E5] text-[#68756F]">
                    <th className="py-2 pr-3 font-semibold">Hudud</th>
                    <th className="py-2 px-3 font-semibold">Aholi (ming)</th>
                    <th className="py-2 px-3 font-semibold">Ish haqi (ming so‘m)</th>
                    <th className="py-2 px-3 font-semibold">O‘sish</th>
                    <th className="py-2 px-3 font-semibold">Raqobatchilar</th>
                    <th className="py-2 pl-3 font-semibold">Ijara indeksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F3] tabular-nums">
                  {dataset.regions.map((r) => (
                    <tr key={r.regionId}>
                      <td className="py-2 pr-3 font-semibold text-[#18201D]">{r.regionName}</td>
                      <td className="py-2 px-3">{formatNumber(r.populationThousands)}</td>
                      <td className="py-2 px-3">{formatNumber(r.avgMonthlyWageThousandUzs)}</td>
                      <td className="py-2 px-3 font-medium text-[#15805D]">+{r.wageGrowthPercent}%</td>
                      <td className="py-2 px-3">{r.activeFoodBusinesses}</td>
                      <td className="py-2 pl-3">{r.estimatedRentIndex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Source & Limitations Panel */}
          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-xs text-[#92400E] space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4" />
                Cheklovlar va manba izohi
              </strong>
              <a
                href={dataset.source.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium underline"
              >
                <span>Rasmiy portal</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <ul className="list-disc pl-5 space-y-0.5">
              {dataset.limitations.map((lim, i) => (
                <li key={i}>{lim}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Decision Section */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 space-y-5">
        <h2 className="font-display text-lg font-bold text-[#18201D]">
          {challenge.question}
        </h2>

        <div className="space-y-2.5">
          {challenge.options.map((opt) => {
            const isSelected = activeOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedOptionId(opt.id);
                  setSubmitted(false);
                }}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? "border-[#3566D8] bg-[#F4F8FF] ring-1 ring-[#3566D8]"
                    : "border-[#E4E9E5] bg-white hover:bg-[#F6F7F5]"
                }`}
              >
                <p className="font-display text-sm font-semibold text-[#18201D]">
                  {opt.label}
                </p>
                <p className="mt-1 text-xs text-[#68756F]">{opt.description}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-4 space-y-2.5">
          <p className="text-xs font-semibold text-[#18201D]">
            {challenge.missingInformationPrompt}
          </p>
          {challenge.missingInfoChecklist.map((item) => {
            const checked = checkedMissing.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#E4E9E5] bg-white p-2.5 text-xs"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setCheckedMissing((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((id) => id !== item.id)
                        : [...prev, item.id]
                    )
                  }
                  className="mt-0.5 accent-[#3566D8]"
                />
                <span>
                  <strong className="text-[#18201D]">{item.label}</strong>
                  <span className="block text-[#68756F]">{item.explanation}</span>
                </span>
              </label>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            disabled={!selectedOptionId}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-[#3566D8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2952B8] disabled:opacity-45"
          >
            <span>Tahlilni tasdiqlash</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {showResult && activeOption && (
          <div className="rounded-2xl border border-[#B6E6CD] bg-[#DCF5E8]/40 p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#103D32]">
              <CheckCircle2 className="h-5 w-5 text-[#15805D]" />
              <h3 className="font-display text-base font-bold">
                Ta’limiy tahlil natijasi
              </h3>
            </div>
            <p className="text-sm text-[#103D32]">{activeOption.feedback}</p>
            <p className="text-xs text-[#103D32]/90">
              <strong>Asosiy xulosa:</strong> {challenge.educationalTakeaway}
            </p>
            <div className="pt-2">
              <Link
                href="/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15805D] hover:underline"
              >
                <span>Business DNA natijalariga o‘tish</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
