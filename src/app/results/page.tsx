"use client";

import { useMemo } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  FlaskConical,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { COMPETENCIES } from "@/data/topics";
import { CONTENT_ITEMS } from "@/data/content";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import { useProgressStore } from "@/store/progress-store";
import { useSimulationStore } from "@/store/simulation-store";
import {
  calculateCompetencyResults,
  getRecommendedTopicIds,
  getStrongestCompetencies,
  getWeakestCompetencies,
} from "@/lib/scoring/competencies";
import { EmptyState } from "@/components/shared/EmptyState";

export default function ResultsPage() {
  const mounted = useHydrated();

  const scoreEvidence = useProgressStore((s) => s.scoreEvidence);
  const completedContentIds = useProgressStore((s) => s.completedContentIds);
  const completedChallenges = useProgressStore((s) => s.completedChallenges);
  const setDemoPersona = useProgressStore((s) => s.setDemoPersona);
  const attempt = useSimulationStore((s) => s.attempts[SAFIA_FOUNDER_SIMULATION.id]);


  const results = useMemo(
    () => calculateCompetencyResults(COMPETENCIES, mounted ? scoreEvidence : []),
    [mounted, scoreEvidence]
  );

  const assessedResults = results.filter((r) => r.score !== null);
  const strongest = useMemo(() => getStrongestCompetencies(results, 2), [results]);
  const weakest = useMemo(() => getWeakestCompetencies(results, 2), [results]);
  const recTopicIds = useMemo(() => getRecommendedTopicIds(results), [results]);

  const recommendedLessons = useMemo(() => {
    if (recTopicIds.length === 0) return CONTENT_ITEMS.slice(0, 3);
    const matches = CONTENT_ITEMS.filter((c) =>
      c.topicIds.some((t) => recTopicIds.includes(t))
    );
    return (matches.length > 0 ? matches : CONTENT_ITEMS).slice(0, 4);
  }, [recTopicIds]);

  const radarData = results.map((r) => ({
    subject: r.meta.shortTitle,
    score: r.score ?? 0,
    fullMark: 100,
  }));

  if (!mounted) {
    return (
      <div className="rounded-2xl border border-[#E4E9E5] bg-white p-8 text-sm text-[#68756F]">
        Natijalar yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
            Mening biznes kompetensiyalarim
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#68756F]">
            Bu shaxsiy tashxis yoki muvaffaqiyat bashorati emas. Faqat bajargan
            mashqlaringizda namoyon qilgan dalillarga asoslangan shaffof o‘quv natijasi.
          </p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E4E9E5] bg-white px-4 py-2 text-sm font-medium text-[#18201D] hover:bg-[#F6F7F5]"
          >
            <Printer className="h-4 w-4" />
            <span>Chop etish / PDF</span>
          </button>
          <Link
            href="/practice/safia-founder"
            className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#106B4D]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Mashqqa qaytish</span>
          </Link>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-4">
          <p className="text-xs text-[#68756F]">Baholangan kompetensiyalar</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#103D32] tabular-nums">
            {assessedResults.length} / {COMPETENCIES.length}
          </p>
        </div>
        <div className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-4">
          <p className="text-xs text-[#68756F]">To‘plangan dalillar</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#103D32] tabular-nums">
            {scoreEvidence.length}
          </p>
        </div>
        <div className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-4">
          <p className="text-xs text-[#68756F]">Simulyator qarorlari</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#103D32] tabular-nums">
            {attempt?.decisions.length ?? 0} / {SAFIA_FOUNDER_SIMULATION.steps.length}
          </p>
        </div>
        <div className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-4">
          <p className="text-xs text-[#68756F]">O‘rganilgan dars / Data mashq</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#103D32] tabular-nums">
            {completedContentIds.length} / {completedChallenges.length}
          </p>
        </div>
      </div>

      {assessedResults.length === 0 ? (
        <div className="space-y-4">
          <EmptyState
            icon={BarChart3}
            title="Hali baholangan kompetensiyalar yo‘q"
            description="Business DNA grafikingiz paydo bo‘lishi uchun Founder Mode simulyatori yoki Open Data mashqlaridan birini bajaring."
            actionLabel="Founder Mode’ni boshlash"
            actionHref="/practice/safia-founder"
          />
          <div className="no-print text-center">
            <button
              type="button"
              onClick={() => setDemoPersona(true)}
              className="text-xs font-medium text-[#15805D] hover:underline"
            >
              Namoyish uchun to‘liq Demo profilni vaqtincha ko‘rish →
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Radar Chart + Accessible Bars */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-base font-semibold text-[#18201D]">
                Kompetensiya profili
              </h2>
              <p className="mt-1 text-xs text-[#68756F]">
                Formula: <code>100 × yig‘ilgan ball / mavjud ball</code>
              </p>

              {assessedResults.length >= 3 ? (
                <div className="mt-4 h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#E4E9E5" />
                      <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fontSize: 11, fill: "#18201D" }}
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 100]}
                        tick={{ fontSize: 10, fill: "#68756F" }}
                      />
                      <Radar
                        name="Ko‘rsatkich"
                        dataKey="score"
                        stroke="#15805D"
                        fill="#15805D"
                        fillOpacity={0.28}
                      />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="mt-6 rounded-xl bg-[#F6F7F5] p-5 text-xs text-[#68756F]">
                  Radar diagrammasi kamida 3 ta kompetensiya baholanganda to‘liq
                  shakllanadi. Hozir {assessedResults.length} ta kompetensiya mavjud.
                </div>
              )}
            </section>

            <section className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-base font-semibold text-[#18201D]">
                8 ta kompetensiya kesimida natijalar
              </h2>
              <div className="mt-4 space-y-4">
                {results.map((r) => (
                  <div key={r.meta.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#18201D]">
                        {r.meta.title}
                      </span>
                      <span className="tabular-nums text-[#68756F]">
                        {r.score !== null ? (
                          <>
                            <strong className="text-[#103D32]">{r.score}%</strong> ·{" "}
                            {r.earnedPoints}/{r.availablePoints} ball · {r.evidenceCount} dalil
                          </>
                        ) : (
                          "Hali baholanmagan"
                        )}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E4E9E5]">
                      <div
                        className="h-full rounded-full bg-[#15805D] transition-all"
                        style={{ width: `${r.score ?? 0}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#68756F]">{r.levelLabel}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Strongest / Needs Focus */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="print-card rounded-2xl border border-[#B6E6CD] bg-[#DCF5E8]/35 p-5">
              <h3 className="font-display text-sm font-bold text-[#103D32]">
                Eng kuchli namoyon etilgan yo‘nalishlar
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {strongest.map((s) => (
                  <li
                    key={s.meta.id}
                    className="flex items-center justify-between rounded-xl bg-white p-3"
                  >
                    <span className="font-semibold text-[#18201D]">
                      {s.meta.title}
                    </span>
                    <span className="font-bold text-[#15805D] tabular-nums">
                      {s.score}%
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="print-card rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5">
              <h3 className="font-display text-sm font-bold text-[#92400E]">
                Chuqurroq mashq tavsiya etiladigan yo‘nalishlar
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {weakest.map((w) => (
                  <li
                    key={w.meta.id}
                    className="flex items-center justify-between rounded-xl bg-white p-3"
                  >
                    <span className="font-semibold text-[#18201D]">
                      {w.meta.title}
                    </span>
                    <span className="font-bold text-[#D97706] tabular-nums">
                      {w.score}%
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}

      {/* Recommended Next Lessons */}
      <section className="print-card rounded-2xl border border-[#E4E9E5] bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-[#18201D]">
              Tavsiya etilgan keyingi darslar
            </h2>
            <p className="text-xs text-[#68756F]">
              Kutubxonadagi real o‘quv materiallar bilan bog‘langan
            </p>
          </div>
          <FlaskConical className="h-5 w-5 text-[#15805D]" />
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {recommendedLessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/library/${lesson.slug}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-4 transition hover:border-[#15805D] hover:bg-[#DCF5E8]/40"
            >
              <div className="flex items-center gap-3 min-w-0">
                <BookOpen className="h-4 w-4 shrink-0 text-[#15805D]" />
                <span className="truncate text-sm font-medium text-[#18201D]">
                  {lesson.title}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#68756F]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
