import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Briefcase, Clock, Layers } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { iconRegistry } from "@/components/icons/registry";
import { PillarDomainBar } from "@/components/domains/PillarDomainBar";
import { getDomainBySlug } from "@/data/domains";
import { getAllLiveBundles, getDomainBundle } from "@/data/domains/bundles";
import { accents } from "@/lib/theme";
import { formatNumber, pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";

export function generateStaticParams() {
  return ["fa", "en"].flatMap((locale) =>
    getAllLiveBundles().map((b) => ({ locale, domain: b.domainSlug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; domain: string }>;
}): Promise<Metadata> {
  const { locale, domain: slug } = await params;
  const domain = getDomainBySlug(slug);
  if (!domain) return {};
  const loc = (locale === "en" ? "en" : "fa") as Locale;
  return {
    title:
      loc === "fa"
        ? `مسیرهای یادگیری ${pick(domain.shortTitle, loc)}`
        : `${pick(domain.shortTitle, loc)} Learning Paths`,
    description: pick(domain.tagline, loc),
  };
}

/**
 * DOMAIN-SCOPED LEARNING PATHS PAGE — /[locale]/domains/[domain]/paths
 * Pillar 02 specialized for any live KnowledgeDomain bundle.
 */
export default function DomainPathsPage({
  params,
}: {
  params: Promise<{ locale: string; domain: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
          <div className="h-40 animate-pulse rounded-2xl border border-line bg-card" />
        </div>
      }
    >
      <DomainPathsContent params={params} />
    </Suspense>
  );
}

async function DomainPathsContent({
  params,
}: {
  params: Promise<{ locale: string; domain: string }>;
}) {
  const { locale: rawLocale, domain: slug } = await params;
  setRequestLocale(rawLocale);
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;

  const domain = getDomainBySlug(slug);
  const bundle = getDomainBundle(slug);
  if (!domain || !bundle) notFound();

  const t = await getTranslations({ locale: rawLocale, namespace: "pathsPage" });
  const c = await getTranslations({ locale: rawLocale, namespace: "common" });
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="paths" activeDomainSlug={domain.slug} locale={locale} />

      <Link
        href={`/domains/${domain.slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition hover:text-ink-main"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" />
        {pick(domain.shortTitle, locale)}
      </Link>

      <header className="mt-4 mb-8 border-b border-line pb-6 sm:mb-10">
        <p className="text-xs font-semibold tracking-wide text-brand">
          {t("eyebrow")} · {pick(domain.shortTitle, locale)}
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
          {locale === "fa"
            ? `مسیرهای یادگیری ${pick(domain.shortTitle, locale)}`
            : `${pick(domain.shortTitle, locale)} learning roadmaps`}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {locale === "fa"
            ? `${formatNumber(bundle.learningPaths.length, "fa")} نقشهٔ راه ۵ مرحله‌ای از صفرِ مطلق — با مهارت‌های قابل‌سنجش، منابع معتبر بین‌المللی و تصویرسازی زنده.`
            : `${formatNumber(bundle.learningPaths.length, "en")} five-stage roadmaps from absolute zero — complete with measurable skills, authoritative references, and live visuals.`}
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {bundle.learningPaths.map((p) => {
          const a = accents[p.accent];
          const Icon = iconRegistry[p.icon];
          return (
            <Link
              key={p.slug}
              href={`/domains/${domain.slug}/paths/${p.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:border-line-strong hover:shadow-md sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${a.bgSoft} ring-1 ${a.border}`}
                >
                  <Icon className={`size-5 ${a.text}`} />
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Layers className="size-3.5" />
                    {toLocaleNumber(p.stages.length, locale)}
                  </span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" />
                    {pick(p.totalDuration, locale)}
                  </span>
                </div>
              </div>

              <h2 className="font-editorial mt-4 text-lg font-bold text-ink-main transition group-hover:text-brand sm:text-xl">
                {pick(p.title, locale)}
              </h2>
              <p className="mt-1 text-xs font-semibold text-ink-muted">{pick(p.tagline, locale)}</p>
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-body">
                {pick(p.description, locale)}
              </p>

              <div className="mt-4 border-t border-line pt-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink-muted">
                  <Briefcase className={`size-3.5 ${a.text}`} />
                  {c("roles")}
                </p>
                <p className="mt-1 text-xs text-ink-body">
                  {p.roles
                    .slice(0, 3)
                    .map((r) => pick(r, locale))
                    .join(" · ")}
                </p>
              </div>

              <div className="mt-auto pt-4">
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${a.text}`}>
                  {c("learnMore")}
                  <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
