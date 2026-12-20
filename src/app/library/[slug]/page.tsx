"use client";

import { use, useEffect } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  FlaskConical,
  Lightbulb,
} from "lucide-react";
import { CONTENT_ITEMS } from "@/data/content";
import { LEARNING_TOPICS } from "@/data/topics";
import { CONTENT_TYPE_LABELS, DIFFICULTY_LABELS } from "@/lib/formatting/uzbek";
import { useProgressStore } from "@/store/progress-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

export default function ContentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const item = CONTENT_ITEMS.find((c) => c.slug === slug);

  const mounted = useHydrated();
  const markContentStarted = useProgressStore((s) => s.markContentStarted);
  const toggleContentCompleted = useProgressStore((s) => s.toggleContentCompleted);
  const completedIds = useProgressStore((s) => s.completedContentIds);
  const bookmarks = useProgressStore((s) => s.bookmarks);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);

  useEffect(() => {
    if (item) {
      markContentStarted(item.id);
    }
  }, [item, markContentStarted]);

  if (!item) {
    notFound();
  }

  const isCompleted = mounted && completedIds.includes(item.id);
  const isSaved = mounted && bookmarks.some((b) => b.itemSlug === item.slug);
  const related = CONTENT_ITEMS.filter(
    (other) =>
      other.id !== item.id &&
      other.topicIds.some((t) => item.topicIds.includes(t))
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/library"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#68756F] hover:text-[#103D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kutubxonaga qaytish</span>
      </Link>

      <article className="rounded-2xl border border-[#E4E9E5] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#DCF5E8] px-2.5 py-1 text-xs font-semibold text-[#103D32]">
            {CONTENT_TYPE_LABELS[item.type]}
          </span>
          <span className="rounded-md bg-[#F6F7F5] px-2.5 py-1 text-xs font-medium text-[#68756F]">
            {DIFFICULTY_LABELS[item.difficulty]}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#F6F7F5] px-2.5 py-1 text-xs text-[#68756F] tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            {item.durationMinutes} daqiqa
          </span>
          <DataSourceBadge status={item.sourceStatus} />
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold leading-snug text-[#18201D] sm:text-3xl">
          {item.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#68756F]">
          {item.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-3 border-y border-[#E4E9E5] py-4">
          <button
            type="button"
            onClick={() => toggleContentCompleted(item.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              isCompleted
                ? "bg-[#DCF5E8] text-[#103D32]"
                : "bg-[#15805D] text-white hover:bg-[#106B4D]"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {isCompleted ? "Tugallangan" : "O‘qib bo‘ldim deb belgilash"}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              toggleBookmark({
                itemType: "content",
                itemSlug: item.slug,
                title: item.title,
              })
            }
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
              isSaved
                ? "border-[#15805D] bg-[#DCF5E8]/50 text-[#103D32]"
                : "border-[#E4E9E5] bg-white text-[#18201D] hover:bg-[#F6F7F5]"
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isSaved ? "currentColor" : "none"}
            />
            <span>{isSaved ? "Saqlangan" : "Saqlash"}</span>
          </button>
        </div>

        {item.sections && (
          <div className="mt-6 space-y-6">
            <section>
              <h2 className="font-display text-lg font-semibold text-[#18201D]">
                1. Bu nima?
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#18201D]/90">
                {item.sections.whatIsIt}
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-[#18201D]">
                2. Nima uchun muhim?
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#18201D]/90">
                {item.sections.whyItMatters}
              </p>
            </section>

            <section className="rounded-2xl border border-[#B6E6CD] bg-[#DCF5E8]/35 p-5">
              <div className="flex items-center gap-2 text-[#103D32]">
                <Lightbulb className="h-4 w-4" />
                <h2 className="font-display text-base font-semibold">
                  3. Sodda misol
                </h2>
              </div>
              <p className="mt-2 text-sm leading-7 text-[#103D32]">
                {item.sections.example}
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-[#18201D]">
                4. Amalda qanday qo‘llaniladi?
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#18201D]/90">
                {item.sections.application}
              </p>
            </section>

            <section className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-5">
              <div className="flex items-center gap-2 text-[#92400E]">
                <AlertTriangle className="h-4 w-4" />
                <h2 className="font-display text-base font-semibold">
                  5. Ko‘p uchraydigan xato
                </h2>
              </div>
              <p className="mt-2 text-sm leading-7 text-[#92400E]">
                {item.sections.commonMistake}
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-[#18201D]">
                Asosiy xulosalar
              </h2>
              <ul className="mt-3 space-y-2">
                {item.sections.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#18201D]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15805D]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          {item.topicIds.map((topicId) => {
            const topic = LEARNING_TOPICS.find((t) => t.id === topicId);
            if (!topic) return null;
            return (
              <Link
                key={topic.id}
                href={`/library?topic=${topic.id}`}
                className="rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-2.5 py-1 text-xs font-medium text-[#68756F] hover:border-[#15805D] hover:text-[#103D32]"
              >
                #{topic.title}
              </Link>
            );
          })}
        </div>
      </article>

      {item.relatedExerciseRoute && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#103D32] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DCF5E8]">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Amaliy mashq</span>
            </div>
            <h3 className="mt-1 font-display text-lg font-semibold">
              Ushbu bilimni real vaziyatda sinab ko‘ring
            </h3>
          </div>
          <Link
            href={item.relatedExerciseRoute}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#DCF5E8] px-4 py-2.5 text-sm font-semibold text-[#103D32] hover:bg-white"
          >
            <span>Mashqqa o‘tish</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="mb-3 font-display text-lg font-semibold text-[#18201D]">
            Bog‘liq materiallar
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/library/${r.slug}`}
                className="rounded-2xl border border-[#E4E9E5] bg-white p-4 transition hover:border-[#15805D]/60"
              >
                <p className="text-xs text-[#68756F]">{r.durationMinutes} daq</p>
                <h3 className="mt-1 font-display text-sm font-semibold text-[#18201D]">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
