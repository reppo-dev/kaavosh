import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GlossaryExplorer } from "@/components/glossary/GlossaryExplorer";
import { PillarDomainBar } from "@/components/domains/PillarDomainBar";
import { getDomainBySlug } from "@/data/domains";
import { getAllLiveBundles, getDomainBundle } from "@/data/domains/bundles";
import { formatNumber, pick, type Locale } from "@/lib/i18n-helpers";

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
        ? `واژه‌نامهٔ ${pick(domain.shortTitle, loc)}`
        : `${pick(domain.shortTitle, loc)} Glossary`,
    description: pick(domain.tagline, loc),
  };
}

/**
 * DOMAIN-SCOPED GLOSSARY PAGE — /[locale]/domains/[domain]/glossary
 * Pillar 01 specialized for any live KnowledgeDomain bundle.
 */
export default function DomainGlossaryPage({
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
      <DomainGlossaryContent params={params} />
    </Suspense>
  );
}

async function DomainGlossaryContent({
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

  const t = await getTranslations({ locale: rawLocale, namespace: "glossaryPage" });
  const c = await getTranslations({ locale: rawLocale, namespace: "common" });

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="glossary" activeDomainSlug={domain.slug} locale={locale} />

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
            ? `واژه‌نامه و زبانِ ${pick(domain.shortTitle, locale)}`
            : `Speak the language of ${pick(domain.shortTitle, locale)}`}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {locale === "fa"
            ? `${formatNumber(bundle.glossaryTerms.length, "fa")} واژه در ${formatNumber(bundle.glossaryCategories.length, "fa")} دسته، هر کدام با تعریف ساده، تمثیل روزمره و مثال کاربردی در گفت‌وگو.`
            : `${formatNumber(bundle.glossaryTerms.length, "en")} terms across ${formatNumber(bundle.glossaryCategories.length, "en")} categories, each with a plain definition, everyday analogy, and real-world usage.`}
        </p>
      </header>

      <GlossaryExplorer
        terms={bundle.glossaryTerms}
        categories={bundle.glossaryCategories}
        enableSpotlightFilter={Boolean(bundle.enableSpotlightFilter)}
        spotlightFilterLabel={
          bundle.spotlightFilterLabel ? pick(bundle.spotlightFilterLabel, locale) : undefined
        }
        spotlightBadgeLabel={
          bundle.spotlightBadgeLabel ? pick(bundle.spotlightBadgeLabel, locale) : undefined
        }
        labels={{
          searchPlaceholder: c("searchPlaceholder"),
          all: t("allCategories"),
          analogy: c("analogy"),
          related: c("related"),
          noResults: c("noResults"),
          terms: c("terms"),
        }}
      />
    </div>
  );
}
