import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Explainer } from "@/components/explainers/registry";
import { ExplainerFrame } from "@/components/ui/ExplainerFrame";
import { explainerMeta } from "@/data/explainers";
import type { AccentToken, VisualKind } from "@/data/schema";
import { pick, type Locale } from "@/lib/i18n-helpers";

const SHOWCASE_ITEMS: { kind: VisualKind; accent: AccentToken }[] = [
  { kind: "http-request", accent: "indigo" },
  { kind: "event-loop", accent: "cyan" },
  { kind: "embedded-io", accent: "amber" },
];

/**
 * EXPLAINER SHOWCASE — live preview of 3 interactive vector explainers
 * with a direct link to the complete 43-item Visual Explainers gallery.
 */
export function ExplainerShowcase() {
  const t = useTranslations("landing.explainers");
  const locale = useLocale() as Locale;
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section className="border-b border-line bg-subtle/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-brand">{t("eyebrow")}</p>
            <h2 className="font-editorial mt-2 text-balance text-2xl font-extrabold tracking-tight text-ink-main sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {t("subtitle")}
            </p>
          </div>

          <Link
            href="/explainers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand whitespace-nowrap hover:underline"
          >
            {t("viewAll")}
            <Arrow className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SHOWCASE_ITEMS.map(({ kind, accent }) => {
            const meta = explainerMeta[kind];
            return (
              <div key={kind} className="flex flex-col">
                <ExplainerFrame
                  title={pick(meta.title, locale)}
                  caption={pick(meta.usedIn, locale)}
                  accent={accent}
                >
                  <Explainer kind={kind} />
                </ExplainerFrame>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  {pick(meta.caption, locale)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
