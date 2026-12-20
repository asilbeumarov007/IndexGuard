import { ExternalLink, FileCheck2 } from "lucide-react";
import { CONTENT_SOURCES } from "@/data/sources";
import { OPEN_DATASETS } from "@/data/datasets";
import { DataSourceBadge } from "@/components/shared/DataSourceBadge";
import { SOURCE_STATUS_META } from "@/lib/formatting/uzbek";
import type { SourceStatus } from "@/types/content";

export default function SourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
          Ma’lumot va kontent manbalari reyestri
        </h1>
        <p className="mt-1 text-sm text-[#68756F]">
          NEGIZ platformasidagi har bir fakt, ko‘rsatkich va o‘quv materiali o‘z manba
          holatiga ega.
        </p>
      </div>

      {/* Status Legend */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6">
        <h2 className="font-display text-base font-semibold text-[#18201D]">
          Manba holatlari izohi
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(SOURCE_STATUS_META) as SourceStatus[]).map((status) => (
            <div
              key={status}
              className="rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] p-3.5 space-y-1.5"
            >
              <DataSourceBadge status={status} compact />
              <p className="text-xs text-[#68756F]">
                {SOURCE_STATUS_META[status].description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Content Sources */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#18201D]">
          Asosiy kontent manbalari
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CONTENT_SOURCES.map((src) => (
            <div
              key={src.id}
              className="rounded-2xl border border-[#E4E9E5] bg-white p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103D32]">
                  <FileCheck2 className="h-4 w-4 text-[#15805D]" />
                  {src.platform}
                </span>
                <DataSourceBadge status={src.status} compact />
              </div>
              <h3 className="font-display text-sm font-bold text-[#18201D]">
                {src.name}
              </h3>
              <p className="text-xs leading-relaxed text-[#68756F]">{src.notes}</p>
              {src.url && (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#15805D] hover:underline"
                >
                  <span>Manbaga o‘tish</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Dataset Sources */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#18201D]">
          Open Data to‘plamlari
        </h2>
        <div className="space-y-3">
          {OPEN_DATASETS.map((ds) => (
            <div
              key={ds.id}
              className="rounded-2xl border border-[#E4E9E5] bg-white p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#18201D]">
                  {ds.source.title}
                </h3>
                <DataSourceBadge status={ds.source.status} compact />
              </div>
              <p className="text-xs text-[#68756F]">
                <strong>Davr:</strong> {ds.source.referencePeriod} ·{" "}
                <strong>Birlik:</strong> {ds.source.unit} ·{" "}
                <strong>Nashr etuvchi:</strong> {ds.source.publisher}
              </p>
              <p className="text-xs text-[#18201D]/85">{ds.source.methodology}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
