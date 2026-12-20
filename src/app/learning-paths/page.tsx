"use client";

import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Route } from "lucide-react";
import { LEARNING_PATHS } from "@/data/learning-paths";
import { CONTENT_ITEMS } from "@/data/content";
import { useProgressStore } from "@/store/progress-store";

export default function LearningPathsPage() {
  const mounted = useHydrated();
  const completedContentIds = useProgressStore((s) => s.completedContentIds);


  const path = LEARNING_PATHS[0];
  const completedModules = mounted
    ? path.modules.filter((m) =>
        m.readingContentIds.every((id) => completedContentIds.includes(id))
      ).length
    : 0;

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-[#103D32] p-6 text-white sm:p-8">
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-[#DCF5E8]">
          <Route className="h-3.5 w-3.5" />
          <span>Tizimlashtirilgan o‘quv yo‘li</span>
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
          {path.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#DCF5E8]/85">
          {path.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#DCF5E8]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            Taxminan {path.estimatedHours} soat
          </span>
          <span className="tabular-nums font-semibold">
            Progress: {completedModules} / {path.modules.length} modul
          </span>
        </div>
      </header>

      <div className="space-y-3">
        {path.modules.map((mod) => {
          const isDone =
            mounted &&
            mod.readingContentIds.every((id) => completedContentIds.includes(id));
          const readings = CONTENT_ITEMS.filter((c) =>
            mod.readingContentIds.includes(c.id)
          );

          return (
            <div
              key={mod.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#E4E9E5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums ${
                    isDone
                      ? "bg-[#DCF5E8] text-[#15805D]"
                      : "bg-[#F6F7F5] text-[#103D32]"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-5 w-5" /> : mod.order}
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#18201D]">
                    {mod.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#68756F]">{mod.objective}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {readings.map((r) => (
                      <Link
                        key={r.id}
                        href={`/library/${r.slug}`}
                        className="rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-2.5 py-1 text-[11px] font-medium text-[#103D32] hover:border-[#15805D] hover:bg-[#DCF5E8]"
                      >
                        {r.title.split(":")[0]}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {mod.exerciseRoute && (
                <Link
                  href={mod.exerciseRoute}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E4E9E5] bg-white px-4 py-2 text-xs font-semibold text-[#15805D] hover:border-[#15805D] hover:bg-[#DCF5E8]/40"
                >
                  <span>Amaliyot</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
