"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  Database,
  Play,
  Search,
  Tag,
  X,
  ArrowRight,
} from "lucide-react";
import { CONTENT_ITEMS } from "@/data/content";
import { BUSINESS_CASES } from "@/data/cases/safia";
import { DATA_CHALLENGES } from "@/data/datasets";
import { LEARNING_TOPICS } from "@/data/topics";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import { matchProblemTopics, normalizeUzbekText } from "@/lib/search/normalize";

interface SearchResultItem {
  id: string;
  group: "Darslar va materiallar" | "Biznes keyslar" | "Amaliyot" | "Ochiq ma’lumotlar" | "Mavzular";
  title: string;
  subtitle: string;
  href: string;
  icon: typeof BookOpen;
}

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
}

export function CommandSearch({ open, onClose }: CommandSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  const allItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    for (const c of BUSINESS_CASES) {
      items.push({
        id: `case-${c.id}`,
        group: "Biznes keyslar",
        title: c.title,
        subtitle: c.industry,
        href: `/cases/${c.slug}`,
        icon: Briefcase,
      });
    }

    items.push({
      id: `sim-${SAFIA_FOUNDER_SIMULATION.id}`,
      group: "Amaliyot",
      title: SAFIA_FOUNDER_SIMULATION.title,
      subtitle: "5 bosqichli interaktiv simulyator",
      href: `/practice/${SAFIA_FOUNDER_SIMULATION.slug}`,
      icon: Play,
    });

    for (const ch of DATA_CHALLENGES) {
      items.push({
        id: `ch-${ch.id}`,
        group: "Ochiq ma’lumotlar",
        title: ch.title,
        subtitle: ch.subtitle,
        href: `/data-lab/${ch.slug}`,
        icon: Database,
      });
    }

    for (const item of CONTENT_ITEMS) {
      items.push({
        id: `content-${item.id}`,
        group: "Darslar va materiallar",
        title: item.title,
        subtitle: item.summary,
        href: `/library/${item.slug}`,
        icon: BookOpen,
      });
    }

    for (const t of LEARNING_TOPICS) {
      items.push({
        id: `topic-${t.id}`,
        group: "Mavzular",
        title: t.title,
        subtitle: t.description,
        href: `/library?topic=${t.id}`,
        icon: Tag,
      });
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const norm = normalizeUzbekText(query);
    if (!norm) return allItems.slice(0, 8);

    const problemTopics = new Set(matchProblemTopics(query));

    return allItems.filter((item) => {
      const hay = normalizeUzbekText(`${item.title} ${item.subtitle} ${item.group}`);
      if (hay.includes(norm)) return true;

      // Match by business problem keyword mapping
      if (item.group === "Darslar va materiallar") {
        const content = CONTENT_ITEMS.find((c) => `content-${c.id}` === item.id);
        if (content) {
          if (content.topicIds.some((t) => problemTopics.has(t))) return true;
          if (
            content.problemKeywords.some((kw) => {
              const nkw = normalizeUzbekText(kw);
              return nkw.includes(norm) || norm.includes(nkw);
            })
          ) {
            return true;
          }
        }
      }

      if (item.group === "Mavzular") {
        const topicId = item.id.replace("topic-", "");
        if (problemTopics.has(topicId)) return true;
      }

      return false;
    });
  }, [allItems, query]);

  if (!open) return null;

  const handleSelect = (href: string) => {
    handleClose();
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#103D32]/25 px-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global qidiruv"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E4E9E5] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E4E9E5] px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-[#68756F]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mavzu, keys yoki muammoni yozing... (masalan: «Savdo bor lekin foyda yo‘q»)"
            className="w-full bg-transparent text-sm text-[#18201D] placeholder:text-[#68756F] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1 text-[#68756F] hover:bg-[#F6F7F5] hover:text-[#18201D]"
            aria-label="Qidiruvni yopish"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query && (
            <div className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-[#68756F]">
              Tezkor muammo qidiruvlari
            </div>
          )}
          {!query && (
            <div className="mb-2 flex flex-wrap gap-1.5 px-3">
              {[
                "Savdo bor lekin foyda yo‘q",
                "Narx belgilash",
                "Qayerda ochish",
                "Sifat tushib ketdi",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setQuery(suggestion)}
                  className="rounded-lg border border-[#E4E9E5] bg-[#F6F7F5] px-2.5 py-1 text-xs text-[#18201D] transition hover:border-[#15805D] hover:bg-[#DCF5E8]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#68756F]">
              «{query}» bo‘yicha mos natija topilmadi. Boshqa so‘z bilan urinib ko‘ring.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {results.slice(0, 12).map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.href)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-[#F6F7F5]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCF5E8] text-[#103D32]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium text-[#18201D]">
                            {item.title}
                          </span>
                          <span className="hidden shrink-0 rounded bg-[#F6F7F5] px-1.5 py-0.5 text-[10px] font-medium text-[#68756F] sm:inline">
                            {item.group}
                          </span>
                        </div>
                        <p className="truncate text-xs text-[#68756F]">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#68756F]" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E4E9E5] bg-[#F6F7F5] px-4 py-2 text-[11px] text-[#68756F]">
          <span>Muammo va mavzular bo‘yicha lokal aqlli qidiruv</span>
          <span>ESC — yopish</span>
        </div>
      </div>
    </div>
  );
}
