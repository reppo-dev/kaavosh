import {
  BookOpen,
  ExternalLink,
  FileText,
  GraduationCap,
  Map,
  MousePointerClick,
  PlayCircle,
} from "lucide-react";
import type { Localized, ResourceType } from "@/data/schema";
import { pick, type Locale } from "@/lib/i18n-helpers";

/**
 * RESOURCE CHIP — external link to a reputable learning resource.
 * Consumed by: stage cards on the roadmap page.
 */
const typeIcons: Record<ResourceType, React.ComponentType<{ className?: string }>> = {
  docs: FileText,
  video: PlayCircle,
  course: GraduationCap,
  book: BookOpen,
  interactive: MousePointerClick,
  roadmap: Map,
};

export function ResourceChip({
  title,
  url,
  type,
  locale,
  typeLabel,
}: {
  title: Localized;
  url: string;
  type: ResourceType;
  locale: Locale;
  /** Pre-translated resource-type label. */
  typeLabel: string;
}) {
  const Icon = typeIcons[type];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-2.5 rounded-xl border border-line bg-subtle/60 px-3 py-2 transition hover:border-line-strong hover:bg-subtle"
    >
      <Icon className="size-4 shrink-0 text-ink-muted transition group-hover:text-brand" />
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-main transition group-hover:text-brand">
        {pick(title, locale)}
      </span>
      <span className="hidden shrink-0 text-[11px] font-medium text-ink-muted sm:inline">
        {typeLabel}
      </span>
      <ExternalLink className="size-3.5 shrink-0 text-ink-muted transition group-hover:text-ink-main" />
    </a>
  );
}
