"use client";

import { use, useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  FlaskConical,
  Play,
} from "lucide-react";
import { BUSINESS_CASES } from "@/data/cases/safia";
import { CONTENT_ITEMS } from "@/data/content";
import { useProgressStore } from "@/store/progress-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

type CaseTab =
  | "overview"
  | "model"
  | "production"
  | "people"
  | "marketing"
  | "strategy";

const CASE_TABS: { key: CaseTab; label: string }[] = [
  { key: "overview", label: "Umumiy ma’lumot" },
  { key: "model", label: "Biznes modeli" },
  { key: "production", label: "Ishlab chiqarish" },
  { key: "people", label: "Xodimlar" },
  { key: "marketing", label: "Marketing" },
  { key: "strategy", label: "Strategiya" },
];

export default function BusinessCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const bc = BUSINESS_CASES.find((c) => c.slug === slug);

  const mounted = useHydrated();
  const [activeTab, setActiveTab] = useState<CaseTab>("overview");
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [startSeconds, setStartSeconds] = useState(0);

  const bookmarks = useProgressStore((s) => s.bookmarks);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);
  const checkedMap = useProgressStore((s) => s.checkedChecklistIds);
  const toggleChecklistItem = useProgressStore((s) => s.toggleChecklistItem);
  const markCaseCompleted = useProgressStore((s) => s.markCaseCompleted);


  if (!bc) {
    notFound();
  }

  const isSaved = mounted && bookmarks.some((b) => b.itemSlug === bc.slug);
  const checkedIds = mounted ? (checkedMap[bc.id] ?? []) : [];

  const handleTimestampClick = (seconds: number) => {
    setStartSeconds(seconds);
    setVideoLoaded(true);
  };

  const tabContent: Record<CaseTab, string> = {
    overview: bc.overview,
    model: bc.businessModel,
    production: bc.production,
    people: bc.people,
    marketing: bc.marketing,
    strategy: bc.strategy,
  };

  const relatedLessons = CONTENT_ITEMS.filter((c) =>
    bc.relatedContentIds.includes(c.id)
  );

  const handleToggleChecklist = (itemId: string) => {
    toggleChecklistItem(bc.id, itemId);
    const nextCount = checkedIds.includes(itemId)
      ? checkedIds.length - 1
      : checkedIds.length + 1;
    if (nextCount >= bc.checklist.length) {
      markCaseCompleted(bc.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#68756F]">
        <Link href="/cases" className="inline-flex items-center gap-1 hover:text-[#103D32]">
          <ArrowLeft className="h-3.5 w-3.5" />
          Real biznes keyslari
        </Link>
        <span>/</span>
        <span className="font-medium text-[#18201D]">{bc.companyName}</span>
      </div>

      {/* Case Header */}
      <header className="rounded-2xl border border-[#E4E9E5] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#DCF5E8] px-2.5 py-1 text-xs font-semibold text-[#103D32]">
            {bc.industry}
          </span>
          <DataSourceBadge status={bc.sourceStatus} />
          <span className="inline-flex items-center gap-1 text-xs text-[#68756F]">
            <Clock className="h-3.5 w-3.5" />
            {bc.readingTimeMinutes} daqiqa
          </span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#18201D] sm:text-3xl">
          {bc.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#68756F] sm:text-base">
          {bc.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href={`/practice/${bc.simulationSlug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#106B4D]"
          >
            <FlaskConical className="h-4 w-4" />
            <span>Amaliyotni boshlash (Founder Mode)</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              toggleBookmark({
                itemType: "case",
                itemSlug: bc.slug,
                title: bc.title,
              })
            }
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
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

          {bc.youtubeUrl && (
            <a
              href={bc.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E9E5] px-4 py-2.5 text-sm font-medium text-[#18201D] hover:bg-[#F6F7F5]"
            >
              <span>Original podkast</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#68756F]" />
            </a>
          )}
        </div>

        {/* Verification Notice */}
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#92400E]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{bc.disclaimer}</p>
        </div>
      </header>

      {/* Metrics Row — Bloomberg-style hairline grid */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold tracking-[-0.015em] text-[#161D1A]">
            Asosiy ishchi ko‘rsatkichlar
          </h2>
          <DataSourceBadge status="pending_verification" compact />
        </div>
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E1E7E3] bg-white divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x divide-[#E1E7E3]">
          {bc.metrics.map((m) => (
            <div
              key={m.id}
              className="flex flex-col justify-between p-5 transition-colors hover:bg-[#F7F9F7]"
            >
              <div>
                <p className="font-display text-[26px] font-bold tracking-tight text-[#0F392F] tabular-nums">
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#161D1A]">{m.label}</p>
                <p className="mt-1 text-[11px] leading-snug text-[#5E6C66]">
                  {m.explanation}
                </p>
              </div>
              {m.timestamp && (
                <button
                  type="button"
                  onClick={() => handleTimestampClick(m.timestampSeconds ?? 0)}
                  className="mt-3 inline-flex w-fit items-center gap-1 rounded-md bg-[#DCF5E8]/70 px-2 py-0.5 text-[11px] font-semibold text-[#103D32] hover:bg-[#DCF5E8]"
                >
                  <Play className="h-3 w-3" />
                  <span className="tabular-nums">{m.timestamp}</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Video Player + Interactive Timestamps */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E4E9E5] bg-white p-5 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#18201D]">
              Asosiy podkast manbasi (YouTube)
            </h2>
            {bc.youtubeUrl && (
              <a
                href={`${bc.youtubeUrl}&t=${startSeconds}s`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#15805D] hover:underline"
              >
                <span>YouTube’da ochish</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#E4E9E5] bg-[#103D32]">
            {videoLoaded && bc.youtubeVideoId ? (
              <iframe
                key={startSeconds}
                src={`https://www.youtube.com/embed/${bc.youtubeVideoId}?start=${startSeconds}&autoplay=1&rel=0`}
                title="Safia biznes podkasti"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center text-white">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCF5E8] text-[#103D32]">
                  <Play className="h-7 w-7 fill-current" />
                </div>
                <p className="font-display text-base font-semibold">
                  Rasmiy YouTube pleyerini yuklash
                </p>
                <p className="mt-1 max-w-sm text-xs text-[#DCF5E8]/80">
                  Maxfiylik va tez yuklanish uchun video faqat tugmani bosganingizda
                  YouTube’dan yuklanadi.
                </p>
                <button
                  type="button"
                  onClick={() => setVideoLoaded(true)}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#DCF5E8] px-4 py-2 text-sm font-semibold text-[#103D32] hover:bg-white"
                >
                  <Play className="h-4 w-4" />
                  <span>Videoni shu yerda ochish</span>
                </button>
              </div>
            )}
          </div>
          <p className="mt-2.5 text-[11px] text-[#68756F]">
            Eslatma: Tashqi YouTube pleyeri yuklanganda uchinchi tomon tarmoq so‘rovlari yuborilishi mumkin.
          </p>
        </section>

        <section className="rounded-2xl border border-[#E4E9E5] bg-white p-5 lg:col-span-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#18201D]">
              Interaktiv taymstemlar
            </h2>
            <DataSourceBadge status="pending_verification" compact />
          </div>
          <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
            {bc.timestamps.map((ts) => (
              <button
                key={ts.id}
                type="button"
                onClick={() => handleTimestampClick(ts.seconds)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                  startSeconds === ts.seconds && videoLoaded
                    ? "border-[#15805D] bg-[#DCF5E8]/40"
                    : "border-[#E4E9E5] bg-[#F6F7F5]/60 hover:border-[#15805D]/50 hover:bg-white"
                }`}
              >
                <span className="shrink-0 rounded-md bg-[#103D32] px-2 py-0.5 text-[11px] font-semibold text-[#DCF5E8] tabular-nums">
                  {ts.time}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#18201D]">
                    {ts.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#68756F]">
                    {ts.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Educational Sections Tabs */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6">
        <div className="flex flex-wrap gap-2 border-b border-[#E4E9E5] pb-4">
          {CASE_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                activeTab === tab.key
                  ? "bg-[#103D32] text-white"
                  : "bg-[#F6F7F5] text-[#68756F] hover:text-[#18201D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-7 text-[#18201D]/90">
          {tabContent[activeTab]}
        </p>
      </section>

      {/* Timeline */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-[#18201D]">
          Rivojlanish bosqichlari
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
          {bc.timeline.map((ev) => (
            <div
              key={ev.id}
              className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#15805D]">
                  {ev.phase}
                </span>
                <DataSourceBadge status={ev.sourceStatus} compact />
              </div>
              <h3 className="mt-2 font-display text-sm font-semibold text-[#18201D]">
                {ev.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#68756F]">
                {ev.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Lessons */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-[#18201D]">
          Asosiy biznes saboqlari
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {bc.lessons.map((lesson) => (
            <article
              key={lesson.id}
              className="rounded-2xl border border-[#E4E9E5] bg-white p-5 space-y-3"
            >
              <h3 className="font-display text-base font-semibold text-[#103D32]">
                {lesson.title}
              </h3>
              <div className="space-y-2 text-xs leading-relaxed">
                <p>
                  <strong className="text-[#18201D]">Tamoyil:</strong>{" "}
                  <span className="text-[#68756F]">{lesson.principle}</span>
                </p>
                <p>
                  <strong className="text-[#18201D]">Nima uchun muhim:</strong>{" "}
                  <span className="text-[#68756F]">{lesson.whyImportant}</span>
                </p>
                <p>
                  <strong className="text-[#18201D]">Kichik biznesda qo‘llash:</strong>{" "}
                  <span className="text-[#68756F]">{lesson.smallBusinessApplication}</span>
                </p>
                <p className="rounded-lg bg-[#FFFBEB] p-2 text-[#92400E]">
                  <strong>Cheklov:</strong> {lesson.limitations}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Checklist + Related Lessons */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 lg:col-span-6">
          <h2 className="font-display text-base font-semibold text-[#18201D]">
            O‘rganish chek-listi
          </h2>
          <div className="mt-4 space-y-2.5">
            {bc.checklist.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleChecklist(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition ${
                    checked
                      ? "border-[#15805D] bg-[#DCF5E8]/40 text-[#103D32]"
                      : "border-[#E4E9E5] bg-white text-[#18201D] hover:bg-[#F6F7F5]"
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      checked ? "text-[#15805D]" : "text-[#CBD5E1]"
                    }`}
                  />
                  <span className={checked ? "font-medium" : ""}>{item.text}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 lg:col-span-6">
          <h2 className="font-display text-base font-semibold text-[#18201D]">
            Bog‘liq darslar
          </h2>
          <div className="mt-4 space-y-2.5">
            {relatedLessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/library/${lesson.slug}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E4E9E5] p-3 transition hover:border-[#15805D]/60 hover:bg-[#F6F7F5]"
              >
                <span className="text-sm font-medium text-[#18201D]">
                  {lesson.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#68756F]" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Prominent CTA to Founder Mode */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#103D32] p-7 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold sm:text-2xl">
            Endi o‘zingiz qaror qabul qiling
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-[#DCF5E8]/85">
            Ushbu biznes tajribasidan ilhomlangan 5 ta shartli vaziyatda o‘z
            qarorlaringizni sinab ko‘ring va Business DNA hisobotingizni oling.
          </p>
        </div>
        <Link
          href={`/practice/${bc.simulationSlug}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#DCF5E8] px-5 py-3 text-sm font-semibold text-[#103D32] transition hover:bg-white"
        >
          <span>Founder Mode’ni boshlash</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
