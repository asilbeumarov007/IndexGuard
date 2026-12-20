"use client";

import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { ArrowRight, Clock, Database, FlaskConical, Play } from "lucide-react";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import { DATA_CHALLENGES } from "@/data/datasets";
import { useSimulationStore } from "@/store/simulation-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

export default function PracticePage() {
  const mounted = useHydrated();
  const attempt = useSimulationStore((s) => s.attempts[SAFIA_FOUNDER_SIMULATION.id]);


  const answered = mounted ? (attempt?.decisions.length ?? 0) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
          Amaliyot laboratoriyasi
        </h1>
        <p className="mt-1 text-sm text-[#68756F]">
          Real pul yo‘qotmasdan, qaror qabul qilish va ma’lumot tahlilini amalda mashq qiling.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <article className="flex flex-col justify-between rounded-2xl bg-[#103D32] p-6 text-white sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-[#DCF5E8]">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>Founder Mode</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#DCF5E8]/80">
                <Clock className="h-3.5 w-3.5" />
                {SAFIA_FOUNDER_SIMULATION.estimatedMinutes} daqiqa
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold leading-snug">
              {SAFIA_FOUNDER_SIMULATION.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#DCF5E8]/85">
              {SAFIA_FOUNDER_SIMULATION.subtitle}
            </p>

            {answered > 0 && (
              <div className="mt-4 rounded-xl bg-white/10 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span>Progress</span>
                  <span className="font-semibold tabular-nums">
                    {answered} / {SAFIA_FOUNDER_SIMULATION.steps.length} qaror
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-[#DCF5E8]"
                    style={{
                      width: `${(answered / SAFIA_FOUNDER_SIMULATION.steps.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <Link
              href={`/practice/${SAFIA_FOUNDER_SIMULATION.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#DCF5E8] px-5 py-2.5 text-sm font-semibold text-[#103D32] hover:bg-white"
            >
              <Play className="h-4 w-4" />
              <span>
                {attempt?.isCompleted
                  ? "Natijalarni ko‘rish / Qayta boshlash"
                  : answered > 0
                    ? "Davom ettirish"
                    : "Simulyatsiyani boshlash"}
              </span>
            </Link>
          </div>
        </article>

        <section className="flex flex-col justify-between rounded-2xl border border-[#E4E9E5] bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBF2FF] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]">
                <Database className="h-3.5 w-3.5" />
                <span>Data Challenge</span>
              </span>
              <DataSourceBadge status="demo" compact />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-[#18201D]">
              Ochiq ma’lumotlar bilan qaror qabul qilish
            </h2>
            <div className="mt-4 space-y-2.5">
              {DATA_CHALLENGES.map((ch) => (
                <Link
                  key={ch.id}
                  href={`/data-lab/${ch.slug}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-3 text-sm font-medium text-[#18201D] transition hover:border-[#3566D8] hover:bg-[#F4F8FF]"
                >
                  <span>{ch.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#68756F]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
