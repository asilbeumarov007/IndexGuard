"use client";

import { useMemo, useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Clock,
  Database,
  Flame,
  FlaskConical,
  Layers,
  TrendingUp,
} from "lucide-react";
import { CONTENT_ITEMS } from "@/data/content";
import { BUSINESS_CASES } from "@/data/cases/safia";
import { COMPETENCIES, LEARNING_TOPICS } from "@/data/topics";
import { DATA_CHALLENGES } from "@/data/datasets";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import { useProgressStore } from "@/store/progress-store";
import { useSimulationStore } from "@/store/simulation-store";
import {
  calculateCompetencyResults,
  getStrongestCompetencies,
} from "@/lib/scoring/competencies";
import { CONTENT_TYPE_LABELS, DIFFICULTY_LABELS } from "@/lib/formatting/uzbek";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";
import type { ContentType } from "@/types/content";

const LIBRARY_TABS: { key: "all" | ContentType; label: string }[] = [
  { key: "all", label: "Barchasi" },
  { key: "dars", label: "Dars" },
  { key: "maqola", label: "Maqola" },
  { key: "tadqiqot", label: "Tadqiqot" },
];

const LEARNING_LOOP = [
  { num: "01", title: "Topish", desc: "Real keys va darslar", href: "/library" },
  { num: "02", title: "O‘rganish", desc: "Tizimli bilim", href: "/cases/safia" },
  { num: "03", title: "Mashq", desc: "Founder Mode qarorlari", href: "/practice/safia-founder" },
  { num: "04", title: "Tahlil", desc: "Open Data ko‘rsatkichlari", href: "/data-lab" },
  { num: "05", title: "Rivojlanish", desc: "Business DNA natija", href: "/results" },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"all" | ContentType>("all");
  const mounted = useHydrated();

  const completedContentIds = useProgressStore((s) => s.completedContentIds);
  const startedContentIds = useProgressStore((s) => s.startedContentIds);
  const completedCaseIds = useProgressStore((s) => s.completedCaseIds);
  const completedChallenges = useProgressStore((s) => s.completedChallenges);
  const scoreEvidence = useProgressStore((s) => s.scoreEvidence);
  const learnerName = useProgressStore((s) => s.preferences.learnerName);
  const bookmarks = useProgressStore((s) => s.bookmarks);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);
  const attempt = useSimulationStore((s) => s.attempts[SAFIA_FOUNDER_SIMULATION.id]);

  const totalExercises =
    (mounted ? completedChallenges.length : 0) +
    (mounted && attempt ? attempt.decisions.length : 0);

  const overallProgressPercent = useMemo(() => {
    if (!mounted) return 0;
    const total =
      CONTENT_ITEMS.length + SAFIA_FOUNDER_SIMULATION.steps.length + DATA_CHALLENGES.length;
    const done =
      completedContentIds.length +
      (attempt?.decisions.length ?? 0) +
      completedChallenges.length;
    return Math.min(100, Math.round((done / total) * 100));
  }, [mounted, completedContentIds, attempt, completedChallenges]);

  const strongest = useMemo(() => {
    if (!mounted || scoreEvidence.length === 0) return null;
    const results = calculateCompetencyResults(COMPETENCIES, scoreEvidence);
    return getStrongestCompetencies(results, 1)[0] ?? null;
  }, [mounted, scoreEvidence]);

  const continueItems = useMemo(() => {
    if (!mounted || startedContentIds.length === 0) {
      return CONTENT_ITEMS.slice(0, 3);
    }
    const items = startedContentIds
      .map((id) => CONTENT_ITEMS.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
    return items.slice(0, 3);
  }, [mounted, startedContentIds]);

  const filteredLibrary = useMemo(() => {
    if (activeTab === "all") return CONTENT_ITEMS.slice(0, 6);
    return CONTENT_ITEMS.filter((item) => item.type === activeTab).slice(0, 6);
  }, [activeTab]);

  const simCapital = mounted && attempt ? attempt.metrics.capitalMillionUzs : 100;
  const simCapacity = mounted && attempt ? attempt.metrics.capacityPercent : 80;
  const simQuality = mounted && attempt ? attempt.metrics.qualityScore : 90;
  const simDone = mounted && attempt ? attempt.decisions.length : 0;

  return (
    <div className="space-y-9">
      {/* Greeting Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-[#161D1A] sm:text-[32px]">
            {mounted && learnerName ? `Xush kelibsiz, ${learnerName}` : "Xush kelibsiz"}
          </h1>
          <p className="mt-1 max-w-[60ch] text-sm text-[#5E6C66] sm:text-[15px]">
            Bugun qanday biznes bilimini rivojlantiramiz?
          </p>
        </div>
        <p className="hidden text-xs font-medium text-[#5E6C66] sm:block">
          Boshqalarning tajribasi. Sizning qarorlaringiz. Haqiqiy bilim.
        </p>
      </div>

      {/* Hero Row: Memorable Split Deep Forest Hero + Clean Progress Panel */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="relative overflow-hidden rounded-[22px] bg-[#0F392F] p-6 text-white sm:p-8 lg:col-span-8">
          {/* Subtle structural grid lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #DCF5E8 1px, transparent 1px), linear-gradient(to bottom, #DCF5E8 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-[#DCF5E8]">
                <Flame className="h-3.5 w-3.5" />
                <span>IndexGuard UZ · Open Data Challenge 2026</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold leading-[1.2] tracking-[-0.02em] sm:text-[29px]">
                Shartnomangizni shunchaki tuzmang. Himoyalang.
              </h2>

              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#DCF5E8]/82">
                Jonli <strong>cbu.uz</strong> arxiv/joriy valyuta kurslari va{" "}
                <strong>siat.stat.uz</strong> INI (9.8%) orqali marjani himoyalang
                hamda HMAC-SHA256 imzoli dalolatnoma yarating.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/indeksatsiya"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#DCF5E8] px-5 py-2.5 text-sm font-semibold text-[#0F392F] transition hover:bg-white"
                >
                  <span>IndexGuard Qalqonni ochish</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/12"
                >
                  <span>Hujjat tekshirish (/verify)</span>
                </Link>
                <a
                  href="/taqdimot.html"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/12"
                >
                  <span>Taqdimot</span>
                </a>
              </div>
            </div>

            {/* Live Miniature Scenario Preview */}
            <div className="md:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#0A2921]/75 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between text-[11px] text-[#DCF5E8]/75">
                  <span className="font-medium">Founder Mode holati</span>
                  <span className="tabular-nums font-semibold text-[#DCF5E8]">
                    {simDone} / 5 qaror
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white/[0.06] p-3">
                    <p className="text-[11px] text-[#DCF5E8]/65">Bo‘sh kapital</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-white tabular-nums">
                      {simCapital} mln
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/[0.06] p-3">
                    <p className="text-[11px] text-[#DCF5E8]/65">Sifat indeksi</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#DCF5E8] tabular-nums">
                      {simQuality}/100
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#DCF5E8]/70">Ishlab chiqarish bandligi</span>
                    <span className="font-semibold text-white tabular-nums">
                      {simCapacity}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        simCapacity >= 80 ? "bg-[#F59E0B]" : "bg-[#DCF5E8]"
                      }`}
                      style={{ width: `${Math.min(100, simCapacity)}%` }}
                    />
                  </div>
                </div>

                <p className="mt-3 border-t border-white/10 pt-2.5 text-[11px] text-[#DCF5E8]/65">
                  Shartli o‘quv modeli · Real kompaniya hisoboti emas
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Editorial Progress Summary */}
        <aside className="surface-card flex flex-col justify-between rounded-[22px] p-6 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#161D1A]">
                Mening progressim
              </h2>
              <span className="rounded-lg bg-[#DCF5E8] px-2.5 py-0.5 text-xs font-bold text-[#103D32] tabular-nums">
                {overallProgressPercent}%
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8EDE9]">
              <div
                className="h-full rounded-full bg-[#15805D] transition-all duration-300"
                style={{ width: `${overallProgressPercent}%` }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 divide-x divide-[#E1E7E3] rounded-xl bg-[#F4F6F4]">
              <div className="p-3.5">
                <p className="text-xs text-[#5E6C66]">Mashqlar</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#161D1A] tabular-nums">
                  {totalExercises}
                </p>
              </div>
              <div className="p-3.5">
                <p className="text-xs text-[#5E6C66]">O‘qilgan darslar</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#161D1A] tabular-nums">
                  {mounted ? completedContentIds.length : 0}
                </p>
              </div>
            </div>

            <div className="mt-3.5 rounded-xl border border-[#E1E7E3] px-3.5 py-3">
              <p className="text-[11px] font-medium text-[#5E6C66]">
                Eng kuchli kompetensiya
              </p>
              {strongest ? (
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#103D32]">
                    {strongest.meta.title}
                  </span>
                  <span className="text-xs font-bold text-[#15805D] tabular-nums">
                    {strongest.score}%
                  </span>
                </div>
              ) : (
                <p className="mt-1 text-xs text-[#5E6C66]">
                  Hali baholanmagan — birinchi qarorni sinab ko‘ring.
                </p>
              )}
            </div>
          </div>

          <Link
            href="/results"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4DDD7] bg-white px-4 py-2.5 text-sm font-semibold text-[#103D32] transition-colors hover:border-[#15805D] hover:bg-[#DCF5E8]/40"
          >
            <span>Business DNA natijalari</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>

      {/* Earned Sequence Strip: Discover -> Learn -> Practice -> Analyze -> Improve */}
      <section aria-label="Ta’lim jarayoni">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E1E7E3] bg-white sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E1E7E3]">
          {LEARNING_LOOP.map((step) => (
            <Link
              key={step.num}
              href={step.href}
              className="group flex flex-col gap-1 p-4 transition-colors hover:bg-[#F4F6F4]"
            >
              <span className="text-[11px] font-bold text-[#15805D] tabular-nums">
                {step.num}
              </span>
              <span className="font-display text-sm font-bold text-[#161D1A] group-hover:text-[#103D32]">
                {step.title}
              </span>
              <span className="text-[11.5px] text-[#5E6C66]">{step.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Continue Learning — Hairline List Layout (Breaks uniform card rhythm) */}
      <section className="space-y-3.5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-lg font-bold tracking-[-0.015em] text-[#161D1A]">
              {mounted && startedContentIds.length > 0
                ? "O‘rganishni davom ettiring"
                : "Boshlang‘ich tavsiyalar"}
            </h2>
            <p className="text-xs text-[#5E6C66]">
              {mounted && completedCaseIds.length > 0
                ? `${completedCaseIds.length} ta biznes keys o‘rganilgan`
                : "Biznes asoslarini tushunish uchun eng muhim 3 ta dars"}
            </p>
          </div>
          <Link
            href="/learning-paths"
            className="text-sm font-medium text-[#15805D] hover:underline"
          >
            O‘quv yo‘li
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E1E7E3] bg-white divide-y divide-[#E1E7E3]">
          {continueItems.map((item) => {
            const done = mounted && completedContentIds.includes(item.id);
            return (
              <Link
                key={item.id}
                href={`/library/${item.slug}`}
                className="group flex flex-col gap-3 p-5 transition-colors hover:bg-[#F7F9F7] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#5E6C66]">
                    <span className="font-semibold text-[#103D32]">
                      {DIFFICULTY_LABELS[item.difficulty]}
                    </span>
                    <span>•</span>
                    <span className="tabular-nums">{item.durationMinutes} daqiqa</span>
                    {done && (
                      <>
                        <span>•</span>
                        <span className="font-semibold text-[#15805D]">Tugallangan</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-[15.5px] font-semibold text-[#161D1A] group-hover:text-[#15805D]">
                    {item.title}
                  </h3>
                  <p className="max-w-[70ch] truncate text-xs text-[#5E6C66]">
                    {item.summary}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#15805D]">
                  <span>{done ? "Qayta o‘qish" : "Boshlash"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flagship Business Case + Open Data Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {BUSINESS_CASES.map((bc) => (
          <section
            key={bc.id}
            className="surface-card flex flex-col justify-between rounded-[20px] p-6 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCF5E8] px-2.5 py-1 text-xs font-semibold text-[#103D32]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Real biznes keysi</span>
                </span>
                <DataSourceBadge status={bc.sourceStatus} compact />
              </div>

              <h2 className="mt-4 font-display text-xl font-bold tracking-[-0.015em] text-[#161D1A] sm:text-2xl">
                {bc.title}
              </h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#5E6C66]">
                {bc.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#5E6C66]">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F6F4] px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {bc.readingTimeMinutes} daqiqa
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F6F4] px-3 py-1.5">
                  <FlaskConical className="h-3.5 w-3.5" />
                  {bc.decisionCount} ta interaktiv qaror
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F6F4] px-3 py-1.5">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {bc.industry}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E1E7E3] pt-5">
              <Link
                href={`/cases/${bc.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#106B4D]"
              >
                <span>Keysni ochish</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/practice/${bc.simulationSlug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4DDD7] px-4 py-2.5 text-sm font-medium text-[#161D1A] transition hover:bg-[#F4F6F4]"
              >
                <span>Founder Mode</span>
              </Link>
            </div>
          </section>
        ))}

        {/* Open Data Learning Surface */}
        <section className="flex flex-col justify-between rounded-[20px] border border-[#C9DAFB] bg-[#F2F6FE] p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E4ECFD] px-2.5 py-1 text-xs font-semibold text-[#1E4BB8]">
                <Database className="h-3.5 w-3.5" />
                <span>Open Data Lab</span>
              </span>
              <DataSourceBadge status="demo" compact />
            </div>

            <h2 className="mt-4 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-[#161D1A]">
              Statistikani o‘qishni emas, undan qaror qabul qilishni o‘rganing.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#42526B]">
              Aholi soni, o‘rtacha ish haqi, raqobat va inflyatsiya ko‘rsatkichlarini
              taqqoslab, qaysi ma’lumotlar yetishmayotganini aniqlang.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/data-lab/hudud-tanlash"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2D5FD3] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#224EB3]"
            >
              <span>Hudud tanlash mashqi</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Knowledge Library Preview — Open tonal section */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold tracking-[-0.015em] text-[#161D1A]">
              Bilimlar kutubxonasi
            </h2>
            <p className="text-xs text-[#5E6C66]">
              Oddiy va aniq o‘zbek tilida tayyorlangan biznes tushunchalari
            </p>
          </div>
          <Link
            href="/library"
            className="text-sm font-medium text-[#15805D] hover:underline"
          >
            Barchasini ko‘rish
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-[#E1E7E3] pb-3">
          {LIBRARY_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-[#103D32] text-white"
                  : "text-[#5E6C66] hover:bg-[#E8EDE9] hover:text-[#161D1A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredLibrary.map((item) => {
            const saved =
              mounted && bookmarks.some((b) => b.itemSlug === item.slug);
            return (
              <div
                key={item.id}
                className="surface-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#EDF1ED] px-2 py-0.5 text-[11px] font-medium text-[#103D32]">
                      <BookOpen className="h-3 w-3 text-[#15805D]" />
                      {CONTENT_TYPE_LABELS[item.type]}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          itemType: "content",
                          itemSlug: item.slug,
                          title: item.title,
                        })
                      }
                      aria-label={saved ? "Saqlangandan olib tashlash" : "Saqlash"}
                      className={`rounded-lg p-1.5 transition-colors ${
                        saved
                          ? "bg-[#DCF5E8] text-[#15805D]"
                          : "text-[#7A8781] hover:bg-[#F4F6F4]"
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <Link href={`/library/${item.slug}`} className="mt-3 block">
                    <h3 className="font-display text-[15px] font-semibold leading-snug text-[#161D1A] hover:text-[#15805D]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5E6C66]">
                      {item.summary}
                    </p>
                  </Link>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EDF1ED] pt-3">
                  <DataSourceBadge status={item.sourceStatus} compact />
                  <span className="text-xs text-[#5E6C66] tabular-nums">
                    {item.durationMinutes} daq
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Topics — Quiet index band */}
      <section className="border-t border-[#E1E7E3] pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-sm font-bold text-[#161D1A]">
            Ommabop o‘quv mavzulari
          </h2>
          <div className="flex flex-wrap gap-2">
            {LEARNING_TOPICS.map((topic) => (
              <Link
                key={topic.id}
                href={`/library?topic=${topic.id}`}
                className="rounded-lg border border-[#DCE3DE] bg-white px-3 py-1.5 text-xs font-medium text-[#161D1A] transition-colors hover:border-[#15805D] hover:bg-[#DCF5E8]/60 hover:text-[#103D32]"
              >
                {topic.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
