"use client";

import { Suspense, useMemo, useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
} from "lucide-react";
import { CONTENT_ITEMS } from "@/data/content";
import { LEARNING_TOPICS } from "@/data/topics";
import { CONTENT_TYPE_LABELS, DIFFICULTY_LABELS } from "@/lib/formatting/uzbek";
import { matchProblemTopics, normalizeUzbekText } from "@/lib/search/normalize";
import { useProgressStore } from "@/store/progress-store";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import type { ContentType, Difficulty } from "@/types/content";

function LibraryContent() {
  const searchParams = useSearchParams();
  const initialTopic = searchParams.get("topic") ?? "all";

  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | ContentType>("all");
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | Difficulty>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const mounted = useHydrated();

  const bookmarks = useProgressStore((s) => s.bookmarks);
  const completedIds = useProgressStore((s) => s.completedContentIds);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);

  const filtered = useMemo(() => {
    const norm = normalizeUzbekText(query);
    const problemTopics = new Set(matchProblemTopics(query));

    return CONTENT_ITEMS.filter((item) => {
      if (selectedType !== "all" && item.type !== selectedType) return false;
      if (selectedTopic !== "all" && !item.topicIds.includes(selectedTopic)) return false;
      if (selectedDifficulty !== "all" && item.difficulty !== selectedDifficulty) return false;

      if (!norm) return true;

      const haystack = normalizeUzbekText(`${item.title} ${item.summary}`);
      if (haystack.includes(norm)) return true;
      if (item.topicIds.some((t) => problemTopics.has(t))) return true;
      if (
        item.problemKeywords.some((kw) => {
          const nkw = normalizeUzbekText(kw);
          return nkw.includes(norm) || norm.includes(nkw);
        })
      ) {
        return true;
      }

      return false;
    });
  }, [query, selectedType, selectedTopic, selectedDifficulty]);

  const hasFilters =
    query !== "" ||
    selectedType !== "all" ||
    selectedTopic !== "all" ||
    selectedDifficulty !== "all";

  const resetFilters = () => {
    setQuery("");
    setSelectedType("all");
    setSelectedTopic("all");
    setSelectedDifficulty("all");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
            Bilimlar kutubxonasi
          </h1>
          <p className="mt-1 text-sm text-[#68756F]">
            Asosiy biznes tushunchalari, amaliy darslar va tahliliy materiallar to‘plami.
          </p>
        </div>
        <div className="inline-flex items-center gap-1 rounded-xl border border-[#E4E9E5] bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`rounded-lg p-1.5 ${
              viewMode === "grid"
                ? "bg-[#DCF5E8] text-[#103D32]"
                : "text-[#68756F] hover:bg-[#F6F7F5]"
            }`}
            aria-label="Katakcha ko‘rinish"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`rounded-lg p-1.5 ${
              viewMode === "list"
                ? "bg-[#DCF5E8] text-[#103D32]"
                : "text-[#68756F] hover:bg-[#F6F7F5]"
            }`}
            aria-label="Ro‘yxat ko‘rinish"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-[#E4E9E5] bg-white p-4 space-y-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68756F]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Masalan: «Savdo bor lekin foyda yo‘q»"
              className="w-full rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] py-2 pl-9 pr-3 text-sm text-[#18201D] placeholder:text-[#68756F] focus:border-[#15805D] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as "all" | ContentType)}
            className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-2 text-sm text-[#18201D] focus:border-[#15805D] focus:bg-white focus:outline-none md:col-span-2"
            aria-label="Kontent turi"
          >
            <option value="all">Barcha turlar</option>
            <option value="dars">Dars</option>
            <option value="maqola">Maqola</option>
            <option value="tadqiqot">Tadqiqot</option>
          </select>

          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-2 text-sm text-[#18201D] focus:border-[#15805D] focus:bg-white focus:outline-none md:col-span-3"
            aria-label="Mavzu"
          >
            <option value="all">Barcha mavzular</option>
            {LEARNING_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as "all" | Difficulty)}
            className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] px-3 py-2 text-sm text-[#18201D] focus:border-[#15805D] focus:bg-white focus:outline-none md:col-span-2"
            aria-label="Murakkablik darajasi"
          >
            <option value="all">Barcha darajalar</option>
            <option value="boshlangich">Boshlang‘ich</option>
            <option value="orta">O‘rta</option>
            <option value="yuqori">Yuqori</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#68756F]">
          <span className="tabular-nums">
            Topildi: <strong className="text-[#18201D]">{filtered.length}</strong> ta material
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-medium text-[#15805D] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Filtrlarni tozalash
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="Mos materiallar topilmadi"
          description="Qidiruv so‘zini o‘zgartiring yoki tanlangan filtrlarni tozalab ko‘ring."
          actionLabel="Filtrlarni tozalash"
          onAction={resetFilters}
        />
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col gap-3"
          }
        >
          {filtered.map((item) => {
            const saved =
              mounted && bookmarks.some((b) => b.itemSlug === item.slug);
            const done = mounted && completedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className={`surface-interactive rounded-2xl p-5 ${
                  viewMode === "list"
                    ? "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                    : "flex flex-col justify-between"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#DCF5E8] px-2 py-0.5 text-[11px] font-medium text-[#103D32]">
                      <BookOpen className="h-3 w-3" />
                      {CONTENT_TYPE_LABELS[item.type]}
                    </span>
                    <span className="rounded-md bg-[#F6F7F5] px-2 py-0.5 text-[11px] font-medium text-[#68756F]">
                      {DIFFICULTY_LABELS[item.difficulty]}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#DCF5E8] px-2 py-0.5 text-[11px] font-medium text-[#15805D]">
                        <CheckCircle2 className="h-3 w-3" />
                        O‘qilgan
                      </span>
                    )}
                  </div>

                  <Link href={`/library/${item.slug}`} className="mt-3 block">
                    <h2 className="font-display text-base font-semibold leading-snug text-[#18201D] hover:text-[#15805D]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#68756F]">
                      {item.summary}
                    </p>
                  </Link>
                </div>

                <div
                  className={`flex items-center gap-3 ${
                    viewMode === "list"
                      ? "shrink-0 border-t border-[#E4E9E5] pt-3 sm:border-t-0 sm:pt-0"
                      : "mt-4 justify-between border-t border-[#E4E9E5] pt-3"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <DataSourceBadge status={item.sourceStatus} compact />
                    <span className="inline-flex items-center gap-1 text-xs text-[#68756F] tabular-nums">
                      <Clock className="h-3 w-3" />
                      {item.durationMinutes} daq
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        itemType: "content",
                        itemSlug: item.slug,
                        title: item.title,
                      })
                    }
                    className={`rounded-lg p-1.5 transition ${
                      saved
                        ? "bg-[#DCF5E8] text-[#15805D]"
                        : "text-[#68756F] hover:bg-[#F6F7F5]"
                    }`}
                    aria-label={saved ? "Saqlangandan olib tashlash" : "Saqlash"}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={saved ? "currentColor" : "none"}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function LibraryPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E4E9E5] bg-white p-8 text-sm text-[#68756F]">
          Kutubxona yuklanmoqda...
        </div>
      }
    >
      <LibraryContent />
    </Suspense>
  );
}
