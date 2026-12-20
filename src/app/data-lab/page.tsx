"use client";

import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Database } from "lucide-react";
import { DATA_CHALLENGES, OPEN_DATASETS } from "@/data/datasets";
import { useProgressStore } from "@/store/progress-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

export default function DataLabPage() {
  const mounted = useHydrated();
  const completedChallenges = useProgressStore((s) => s.completedChallenges);


  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
            Ma’lumotlardan qaror qabul qilishni o‘rganing
          </h1>
          <p className="mt-1 text-sm text-[#68756F]">
            Hududiy ko‘rsatkichlar va inflyatsiya misollarida biznes qarorlarini dalillar bilan asoslashni mashq qiling.
          </p>
        </div>
        <DataSourceBadge status="demo" />
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border-2 border-[#15805D]/30 bg-[#E9F7F1] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#15805D]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            JONLI OCHIQ MA’LUMOTLAR ULANDI (cbu.uz + siat.stat.uz)
          </span>
          <h2 className="mt-2 font-display text-lg font-bold text-[#18201D]">
            IndexGuard UZ — B2B Shartnoma Indeksatsiya va HMAC-SHA256 Verifikatsiya
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#18201D]/80">
            Real O‘zbekiston Markaziy Banki arxiv/jonli valyuta kurslari va Stat.uz inflyatsiya
            (INI) asosida marja yemirilishini hisoblang va kriptografik imzoli dalolatnoma yarating.
          </p>
        </div>
        <Link
          href="/indeksatsiya"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#15805D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#11694c]"
        >
          <span>Qalqonni ochish</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DATA_CHALLENGES.map((ch) => {
          const isDone =
            mounted && completedChallenges.some((c) => c.challengeId === ch.id);
          const ds = OPEN_DATASETS.find((d) => d.id === ch.datasetId);
          return (
            <article
              key={ch.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E9E5] bg-white p-5 transition hover:border-[#3566D8]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#EBF2FF] px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                    <Database className="h-3 w-3" />
                    Data Challenge
                  </span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15805D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Bajarilgan
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[#68756F]">
                      <Clock className="h-3 w-3" />
                      {ch.estimatedMinutes} daq
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#18201D]">
                  {ch.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#68756F]">
                  {ch.subtitle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E4E9E5] pt-3">
                {ds && <DataSourceBadge status={ds.source.status} compact />}
                <Link
                  href={`/data-lab/${ch.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#3566D8] hover:underline"
                >
                  <span>{isDone ? "Ko‘rish" : "Boshlash"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
