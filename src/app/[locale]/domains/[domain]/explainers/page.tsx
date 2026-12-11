import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ExplainersGallery } from "@/components/explainers/ExplainersGallery";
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
        ? `تصویرسازی‌های مفهومی ${pick(domain.shortTitle, loc)}`
        : `${pick(domain.shortTitle, loc)} Visual Explainers`,
    description: pick(domain.tagline, loc),
  };
}

/**
 * DOMAIN-SCOPED EXPLAINERS GALLERY — /[locale]/domains/[domain]/explainers
 * Pillar 04 specialized for any live KnowledgeDomain bundle.
 */
export default function DomainExplainersPage({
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
      <DomainExplainersContent params={params} />
    </Suspense>
  );
}

async function DomainExplainersContent({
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

  const t = await getTranslations({ locale: rawLocale, namespace: "explainersPage" });

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="explainers" activeDomainSlug={domain.slug} locale={locale} />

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
            ? `تصویرسازی و انیمیشن‌های ${pick(domain.shortTitle, locale)}`
            : `${pick(domain.shortTitle, locale)} visual explainers`}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {locale === "fa"
            ? `${formatNumber(bundle.explainerIds.length, "fa")} تصویرسازی برداری زنده و تعاملی ساخته‌شده با کد — برای دیدن سازوکار مفاهیم کلیدی در یک نگاه.`
            : `${formatNumber(bundle.explainerIds.length, "en")} live code-drawn interactive SVG diagrams showing how core mechanics actually work.`}
        </p>
      </header>

      <ExplainersGallery
        explainerIds={bundle.explainerIds}
        groups={bundle.explainerGroups}
      />
    </div>
  );
}
