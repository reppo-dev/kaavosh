import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, MessagesSquare } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { iconRegistry } from "@/components/icons/registry";
import { PillarDomainBar } from "@/components/domains/PillarDomainBar";
import { getDomainBySlug } from "@/data/domains";
import { getAllLiveBundles, getBundleMetrics, getDomainBundle } from "@/data/domains/bundles";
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
        ? `سوالات واقعی ${pick(domain.shortTitle, loc)}`
        : `${pick(domain.shortTitle, loc)} Real Questions & Q&A`,
    description: pick(domain.tagline, loc),
  };
}

/**
 * DOMAIN-SCOPED QUESTIONS HUB — /[locale]/domains/[domain]/questions
 * Pillar 03 specialized for any live KnowledgeDomain bundle.
 */
export default function DomainQuestionsPage({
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
      <DomainQuestionsContent params={params} />
    </Suspense>
  );
}

async function DomainQuestionsContent({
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

  const t = await getTranslations({ locale: rawLocale, namespace: "interviewPage" });
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;
  const metrics = getBundleMetrics(bundle);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="questions" activeDomainSlug={domain.slug} locale={locale} />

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
            ? `سوالات واقعی و سناریوهای ${pick(domain.shortTitle, locale)}`
            : `Real questions in ${pick(domain.shortTitle, locale)}`}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {t("subtitle")}
        </p>
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
          <MessagesSquare className="size-3.5 shrink-0" />
          <span>
            {locale === "fa"
              ? `${formatNumber(metrics.questionsCount, "fa")} سوال مستند در ${formatNumber(bundle.questionFields.length, "fa")} شاخهٔ تخصصی`
              : `${formatNumber(metrics.questionsCount, "en")} curated questions across ${formatNumber(bundle.questionFields.length, "en")} tracks`}
          </span>
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {bundle.questionFields.map((f) => {
          const a = accents[f.accent];
          const Icon = iconRegistry[f.icon];
          return (
            <Link
              key={f.slug}
              href={`/domains/${domain.slug}/questions/${f.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:border-line-strong hover:shadow-md sm:p-6"
            >
              <div
                className={`mb-4 flex size-11 items-center justify-center rounded-xl ${a.bgSoft} ring-1 ${a.border}`}
              >
                <Icon className={`size-5 ${a.text}`} />
              </div>
              <h2 className="font-editorial text-lg font-bold text-ink-main transition group-hover:text-brand sm:text-xl">
                {pick(f.title, locale)}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-body">
                {pick(f.description, locale)}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
                <span className={`text-xs font-bold tabular-nums ${a.text}`}>
                  {toLocaleNumber(f.questions.length, locale)} {t("questionsIn")}
                </span>
                <Arrow
                  className={`size-4 ${a.text} transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5`}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
