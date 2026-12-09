import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Info,
  MessagesSquare,
  Route,
  Sparkles,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDomainBySlug, knowledgeDomains } from "@/data/domains";
import { Icon } from "@/components/icons/registry";
import { accents } from "@/lib/theme";
import { formatNumber, pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";
import type { DomainPlannedPillar } from "@/data/schema";

export function generateStaticParams() {
  return ["fa", "en"].flatMap((locale) =>
    knowledgeDomains.map((d) => ({ locale, domain: d.slug })),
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
    title: pick(domain.title, loc),
    description: pick(domain.description, loc),
  };
}

const PILLAR_ICONS: Record<DomainPlannedPillar["key"], typeof BookOpen> = {
  glossary: BookOpen,
  paths: Route,
  questions: MessagesSquare,
  explainers: Sparkles,
};

function getPillarRoute(domainSlug: string, key: DomainPlannedPillar["key"]): string {
  return `/domains/${domainSlug}/${key}`;
}

/**
 * DOMAIN HUB & BLUEPRINT PAGE — /[locale]/domains/[domain]
 * Renders the full 4-pillar hub for Live domains (Programming) and a rich,
 * non-empty Insider Language Sampler + 4-Pillar Blueprint for Upcoming domains.
 */
export default function DomainDetailPage({
  params,
}: {
  params: Promise<{ locale: string; domain: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
          <div className="h-48 animate-pulse rounded-2xl border border-line bg-card" />
        </div>
      }
    >
      <DomainDetailContent params={params} />
    </Suspense>
  );
}

async function DomainDetailContent({
  params,
}: {
  params: Promise<{ locale: string; domain: string }>;
}) {
  const { locale: rawLocale, domain: slug } = await params;
  setRequestLocale(rawLocale);
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;

  const domain = getDomainBySlug(slug);
  if (!domain) notFound();

  const t = await getTranslations({ locale: rawLocale, namespace: "domainsPage" });
  const tw = await getTranslations({ locale: rawLocale, namespace: "workspace" });
  const th = await getTranslations({ locale: rawLocale, namespace: "hero" });
  const tc = await getTranslations({ locale: rawLocale, namespace: "common" });

  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;
  const BackArrow = locale === "fa" ? ArrowRight : ArrowLeft;
  const a = accents[domain.accent];
  const isLive = domain.status === "live";

  const pillarCounts: Record<DomainPlannedPillar["key"], number> = {
    glossary: domain.metrics.glossaryCount,
    paths: domain.metrics.pathsCount,
    questions: domain.metrics.questionsCount,
    explainers: domain.metrics.explainersCount,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      {/* Back breadcrumb */}
      <Link
        href="/domains"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition hover:text-ink-main"
      >
        <BackArrow className="size-3.5" />
        {t("backToDomains")}
      </Link>

      {/* Domain Header */}
      <header className="mt-5 rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <span
            className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${a.bgSoft} ${a.text} ring-1 ${a.border}`}
          >
            <Icon name={domain.icon} className="size-7" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span
                className={
                  isLive
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-amber-700 dark:text-amber-400"
                }
              >
                {isLive ? tw("liveBadge") : tw("upcomingBadge")}
              </span>
              {isLive && (
                <>
                  <span aria-hidden className="text-ink-muted">·</span>
                  <span className="text-ink-muted tabular-nums">
                    {formatNumber(domain.metrics.glossaryCount, locale)} {tc("terms")} ·{" "}
                    {formatNumber(domain.metrics.pathsCount, locale)}{" "}
                    {locale === "fa" ? "مسیر" : "paths"} ·{" "}
                    {formatNumber(domain.metrics.questionsCount, locale)} {tc("questions")} ·{" "}
                    {formatNumber(domain.metrics.explainersCount, locale)}{" "}
                    {locale === "fa" ? "تصویرسازی" : "visuals"}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-editorial mt-1.5 text-2xl font-bold tracking-tight text-ink-main sm:text-4xl">
              {pick(domain.title, locale)}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-ink-body sm:text-base">
              {pick(domain.description, locale)}
            </p>

            {/* Audience + Sub-disciplines */}
            <div className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-ink-muted">{t("audienceLabel")}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-body sm:text-sm">
                  {pick(domain.audience, locale)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-ink-muted">{t("subDisciplines")}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-body sm:text-sm">
                  {domain.subDisciplines.map((s) => pick(s, locale)).join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Educational scope disclaimer for Financial / Medical / Legal domains */}
        {domain.disclaimerKind && (
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-xs leading-relaxed text-ink-body sm:text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <p>
              {domain.disclaimerKind === "financial"
                ? t("disclaimerFinancial")
                : domain.disclaimerKind === "medical"
                  ? t("disclaimerMedical")
                  : t("disclaimerLegal")}
            </p>
          </div>
        )}

        {/* Upcoming editorial notice */}
        {!isLive && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3.5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-ink-body sm:text-sm">
              {t("upcomingBanner")}
            </p>
            <Link
              href="/domains/programming"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-95"
            >
              <Compass className="size-3.5" />
              {locale === "fa" ? "مشاهدهٔ نمونهٔ کامل (برنامه‌نویسی)" : "Explore live example (Programming)"}
            </Link>
          </div>
        )}
      </header>

      {/* Section 1: Four Universal Pillars */}
      <section className="mt-10">
        <div className="mb-5">
          <h2 className="font-editorial text-xl font-bold text-ink-main sm:text-2xl">
            {t("plannedStructure")}
          </h2>
          <p className="mt-1 text-xs text-ink-muted sm:text-sm">
            {isLive
              ? locale === "fa"
                ? "هر چهار ستون این حوزه فعال هستند — روی هر ستون کلیک کنید تا مستقیم وارد بخش شوید."
                : "All four pillars of this domain are live — select any pillar to jump straight in."
              : locale === "fa"
                ? "این چهار ستون دقیقاً ساختار یکپارچه‌ای است که محتوای کامل این حوزه در آن قرار می‌گیرد."
                : "These four pillars define the exact universal layout this domain will expand into."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {domain.plannedPillars.map((pillar, idx) => {
            const PillarIcon = PILLAR_ICONS[pillar.key];
            const route = getPillarRoute(domain.slug, pillar.key);
            const count = pillarCounts[pillar.key];
            const num =
              locale === "fa"
                ? `۰${toLocaleNumber(idx + 1, "fa")}`
                : `0${idx + 1}`;

            const cardContent = (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${a.bgSoft} ${a.text} ring-1 ${a.border}`}
                      >
                        <PillarIcon className="size-4" />
                      </span>
                      <span className="font-mono text-xs font-bold text-ink-muted">{num}</span>
                    </div>
                    {isLive ? (
                      <span className="text-xs font-bold text-brand tabular-nums">
                        {formatNumber(count, locale)}
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-ink-muted">
                        {tw("upcomingBadge")}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-base font-bold text-ink-main sm:text-lg">
                    {pick(pillar.title, locale)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-body sm:text-sm">
                    {pick(pillar.description, locale)}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-line pt-3.5">
                    {pillar.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-ink-body">
                        <Check className={`mt-0.5 size-3.5 shrink-0 ${a.text}`} />
                        <span>{pick(h, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {isLive && (
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-brand">
                    <span>{t("openPillar")}</span>
                    <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </div>
                )}
              </div>
            );

            return isLive ? (
              <Link
                key={pillar.key}
                href={route}
                className="group rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:border-brand/40 hover:shadow-md sm:p-6"
              >
                {cardContent}
              </Link>
            ) : (
              <article
                key={pillar.key}
                className="rounded-2xl border border-line bg-card p-5 sm:p-6"
              >
                {cardContent}
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Insider Language Sampler (Real Terminology Translations) */}
      <section className="mt-12">
        <div className="mb-5">
          <h2 className="font-editorial text-xl font-bold text-ink-main sm:text-2xl">
            {t("sampleLanguage")}
          </h2>
          <p className="mt-1 text-xs text-ink-muted sm:text-sm">
            {locale === "fa"
              ? "نمونه‌ای از اصطلاحاتی که اهالی این رشته هر روز به کار می‌برند — ترجمه‌شده به زبان سادهٔ انسانی و تمثیل روزمره."
              : "A taste of everyday insider terms in this field — translated into plain human language and relatable analogies."}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {domain.samplePhrases.map((phrase) => (
            <article
              key={phrase.term}
              className="flex flex-col justify-between rounded-2xl border border-line bg-card p-5"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                  <h3 dir="ltr" className="font-mono text-base font-bold text-ink-main">
                    {phrase.term}
                  </h3>
                  <span className={`text-xs font-semibold ${a.text}`}>{phrase.faTerm}</span>
                </div>

                <div className="mt-3.5 space-y-3">
                  <div>
                    <p className="text-[11px] font-semibold text-ink-muted">{th("plainMeaning")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-body sm:text-sm">
                      {pick(phrase.plainMeaning, locale)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-line bg-subtle/80 p-3">
                    <p className="text-[11px] font-semibold text-ink-muted">{tc("analogy")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-body">
                      {pick(phrase.analogy, locale)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 border-t border-line pt-3">
                <p className="text-[11px] font-semibold text-ink-muted">{th("inConversation")}</p>
                <p className="mt-1 text-xs italic leading-relaxed text-ink-body">
                  {pick(phrase.inConversation, locale)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
