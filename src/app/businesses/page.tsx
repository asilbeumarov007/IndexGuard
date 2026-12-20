import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { BUSINESS_DIRECTIONS } from "@/data/businesses";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";

export default function BusinessesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
            Biznes yo‘nalishlari
          </h1>
          <p className="mt-1 text-sm text-[#68756F]">
            O‘zbekistondagi 7 ta asosiy yo‘nalish bo‘yicha xarajat tarkibi, ko‘nikmalar va shartli moliyaviy model.
          </p>
        </div>
        <DataSourceBadge status="educational" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {BUSINESS_DIRECTIONS.map((dir) => (
          <Link
            key={dir.id}
            href={`/businesses/${dir.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#E4E9E5] bg-white p-5 transition hover:border-[#15805D]/60"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCF5E8] text-[#103D32]">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-base font-bold text-[#18201D] group-hover:text-[#15805D]">
                {dir.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#68756F]">
                {dir.shortDescription}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#E4E9E5] pt-3 text-xs font-medium text-[#15805D]">
              <span>Yo‘nalishni o‘rganish</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
