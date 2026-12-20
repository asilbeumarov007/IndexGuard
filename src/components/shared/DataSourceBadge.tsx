"use client";

import type { SourceStatus } from "@/types/content";
import { SOURCE_STATUS_META } from "@/lib/formatting/uzbek";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  Database,
  FileText,
  FlaskConical,
  Info,
  Sparkles,
} from "lucide-react";

const STATUS_ICONS: Record<SourceStatus, typeof Info> = {
  official: Database,
  verified: CheckCircle2,
  author_statement: FileText,
  pending_verification: Clock,
  derived: Info,
  educational: Sparkles,
  demo: FlaskConical,
};

interface DataSourceBadgeProps {
  status: SourceStatus;
  className?: string;
  compact?: boolean;
}

export function DataSourceBadge({
  status,
  className,
  compact = false,
}: DataSourceBadgeProps) {
  const meta = SOURCE_STATUS_META[status];
  const Icon = STATUS_ICONS[status];

  return (
    <span
      title={meta.description}
      className={cn(
        "inline-flex items-center gap-1 rounded-md border font-medium whitespace-nowrap",
        compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        meta.className,
        className
      )}
    >
      <Icon className={compact ? "h-3 w-3 shrink-0" : "h-3.5 w-3.5 shrink-0"} />
      <span>{meta.label}</span>
    </span>
  );
}
