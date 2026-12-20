import Link from "next/link";
import { ArrowRight, Clock, FlaskConical, Layers } from "lucide-react";
import { BUSINESS_CASES } from "@/data/cases/safia";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";
import { DIFFICULTY_LABELS } from "@/lib/formatting/uzbek";

export default function CasesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
          Real biznes keyslari
        </h1>
        <p className="mt-1 text-sm text-[#68756F]">
          Tadbirkorlar tajribasini tizimli tahlil qiling va o‘zingiz qaror qabul qilib sinab ko‘ring.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {BUSINESS_CASES.map((bc) => (
          <article
            key={bc.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E4E9E5] bg-white p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCF5E8] px-2.5 py-1 text-xs font-semibold text-[#103D32]">
                  <Layers className="h-3.5 w-3.5" />
                  {bc.industry}
                </span>
                <DataSourceBadge status={bc.sourceStatus} compact />
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-[#18201D]">
                {bc.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#68756F]">
                {bc.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#68756F]">
                <span className="rounded-lg bg-[#F6F7F5] px-2.5 py-1">
                  {DIFFICULTY_LABELS[bc.difficulty]}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#F6F7F5] px-2.5 py-1">
                  <Clock className="h-3.5 w-3.5" />
                  {bc.readingTimeMinutes} daqiqa
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#F6F7F5] px-2.5 py-1">
                  <FlaskConical className="h-3.5 w-3.5" />
                  {bc.decisionCount} ta qaror
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E4E9E5] pt-4">
              <Link
                href={`/cases/${bc.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#106B4D]"
              >
                <span>Keysni o‘rganish</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/practice/${bc.simulationSlug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E4E9E5] px-4 py-2 text-sm font-medium text-[#18201D] hover:bg-[#F6F7F5]"
              >
                <span>Founder Mode</span>
              </Link>
            </div>
          </article>
        ))}

        <div className="flex flex-col items-start justify-center rounded-2xl border border-dashed border-[#D1D9D4] bg-white/70 p-6">
          <span className="rounded-md bg-[#F6F7F5] px-2.5 py-1 text-xs font-medium text-[#68756F]">
            Rejalashtirilgan (P1)
          </span>
          <h2 className="mt-3 font-display text-lg font-semibold text-[#18201D]">
            Keyingi mahalliy va xalqaro keyslar
          </h2>
          <p className="mt-1.5 text-sm text-[#68756F]">
            Chakana savdo, ishlab chiqarish va IT startaplar bo‘yicha yangi tahlillar
            manbalari tasdiqlangach qo‘shiladi.
          </p>
        </div>
      </div>
    </div>
  );
}
