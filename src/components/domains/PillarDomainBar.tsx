import { Link } from "@/i18n/navigation";
import { iconRegistry } from "@/components/icons/registry";
import { getLiveDomains } from "@/data/domains";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";

export type PillarType = "glossary" | "paths" | "questions" | "explainers";

const PILLAR_LABELS: Record<PillarType, { fa: string; en: string }> = {
  glossary: {
    fa: "انتخاب حوزه برای واژه‌نامه",
    en: "Switch domain glossary",
  },
  paths: {
    fa: "انتخاب حوزه برای مسیرهای یادگیری",
    en: "Switch domain learning paths",
  },
  questions: {
    fa: "انتخاب حوزه برای سوالات واقعی",
    en: "Switch domain questions",
  },
  explainers: {
    fa: "انتخاب حوزه برای تصویرسازی‌ها",
    en: "Switch domain explainers",
  },
};

function getMetricForPillar(
  metrics: {
    glossaryCount: number;
    pathsCount: number;
    questionsCount: number;
    explainersCount: number;
  },
  pillar: PillarType,
): number {
  if (pillar === "glossary") return metrics.glossaryCount;
  if (pillar === "paths") return metrics.pathsCount;
  if (pillar === "questions") return metrics.questionsCount;
  return metrics.explainersCount;
}

/**
 * PILLAR DOMAIN BAR — clean horizontal domain switcher rendered on every
 * pillar page (both top-level /glossary, /paths, /interview, /explainers and
 * domain-scoped /domains/[domain]/*) so users immediately see all 9 live
 * domains and can switch the same tool across domains in a single click.
 */
export function PillarDomainBar({
  pillar,
  activeDomainSlug,
  locale,
}: {
  pillar: PillarType;
  activeDomainSlug: string;
  locale: Locale;
}) {
  const domains = getLiveDomains();
  const label = PILLAR_LABELS[pillar][locale];

  return (
    <nav
      aria-label={label}
      className="mb-6 rounded-2xl border border-line bg-subtle/50 p-3 sm:mb-8 sm:p-4"
    >
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-ink-muted">{label}</p>
        <Link
          href="/domains"
          className="text-xs font-semibold text-brand transition hover:underline whitespace-nowrap"
        >
          {locale === "fa" ? "اطلس همهٔ حوزه‌ها" : "All domains"}
        </Link>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {domains.map((d) => {
          const Icon = iconRegistry[d.icon];
          const a = accents[d.accent];
          const isActive = d.slug === activeDomainSlug;
          const count = getMetricForPillar(d.metrics, pillar);
          return (
            <Link
              key={d.slug}
              href={`/domains/${d.slug}/${pillar}`}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition whitespace-nowrap ${
                isActive
                  ? `${a.bgSoft} ${a.border} font-bold text-ink-main shadow-xs`
                  : "border-line bg-card font-medium text-ink-body hover:border-line-strong hover:text-ink-main"
              }`}
            >
              <Icon className={`size-3.5 shrink-0 ${a.text}`} />
              <span>{pick(d.shortTitle, locale)}</span>
              <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                {toLocaleNumber(count, locale)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
