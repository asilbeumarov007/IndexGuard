"use client";

import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { ArrowRight, Bookmark, Trash2 } from "lucide-react";
import { useProgressStore } from "@/store/progress-store";
import { EmptyState } from "@/components/shared/EmptyState";

const TYPE_ROUTE_MAP = {
  content: "/library",
  case: "/cases",
  challenge: "/data-lab",
} as const;

const TYPE_LABEL_MAP = {
  content: "Dars / Material",
  case: "Biznes keys",
  challenge: "Open Data mashqi",
} as const;

export default function SavedPage() {
  const mounted = useHydrated();
  const bookmarks = useProgressStore((s) => s.bookmarks);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);


  if (!mounted) {
    return (
      <div className="rounded-2xl border border-[#E4E9E5] bg-white p-8 text-sm text-[#68756F]">
        Yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
          Saqlanganlar
        </h1>
        <p className="mt-1 text-sm text-[#68756F]">
          Keyinroq o‘qish va amalda qo‘llash uchun saqlab qo‘ygan materiallaringiz.
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Hozircha saqlangan materiallar yo‘q"
          description="Kutubxona yoki biznes keyslaridagi saqlash belgisini bossangiz, ular shu yerda ko‘rinadi."
          actionLabel="Kutubxonaga o‘tish"
          actionHref="/library"
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {bookmarks.map((b) => {
            const href = `${TYPE_ROUTE_MAP[b.itemType]}/${b.itemSlug}`;
            return (
              <div
                key={b.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E9E5] bg-white p-5"
              >
                <div>
                  <span className="rounded-md bg-[#DCF5E8] px-2 py-0.5 text-[11px] font-medium text-[#103D32]">
                    {TYPE_LABEL_MAP[b.itemType]}
                  </span>
                  <h2 className="mt-3 font-display text-base font-semibold text-[#18201D]">
                    {b.title}
                  </h2>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#E4E9E5] pt-3">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#15805D] hover:underline"
                  >
                    <span>Ochish</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        itemType: b.itemType,
                        itemSlug: b.itemSlug,
                        title: b.title,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-[#68756F] hover:bg-[#FEE2E2] hover:text-[#DC462F]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>O‘chirish</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
