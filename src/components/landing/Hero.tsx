"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { knowledgeDomains } from "@/data/domains";
import { getAggregatedLiveMetrics } from "@/data/domains/bundles";
import { iconRegistry } from "@/components/icons/registry";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";

const FEATURED_SLUGS = ["programming", "sports", "finance", "medicine", "design", "business", "culinary"] as const;

/**
 * EDITORIAL HERO — 2-column balanced proposition + Interactive Multi-Domain
 * Jargon Translator showing how Kaavosh turns intimidating insider jargon
 * from ANY discipline into plain human language and everyday analogies.
 */
export function Hero() {
  const t = useTranslations("hero");
  const c = useTranslations("common");
  const locale = useLocale() as Locale;
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  const featuredDomains = FEATURED_SLUGS.map((slug) =>
    knowledgeDomains.find((d) => d.slug === slug),
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  const [selectedSlug, setSelectedSlug] = useState<string>(
    featuredDomains[0]?.slug ?? "programming",
  );
  const [phraseIndex, setPhraseIndex] = useState(0);

  const activeDomain =
    featuredDomains.find((d) => d.slug === selectedSlug) ?? featuredDomains[0];
  const phrases = activeDomain.samplePhrases;
  const phrase = phrases[phraseIndex % phrases.length];
  const activeAccent = accents[activeDomain.accent];
  const liveTotals = getAggregatedLiveMetrics();

  function selectDomain(slug: string) {
    setSelectedSlug(slug);
    setPhraseIndex(0);
  }

  return (
    <section className="relative overflow-x-clip border-b border-line bg-canvas">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-8">
        {/* Quiet editorial top strip inside Hero (keeps Top Bar strictly 3-zone) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-xs font-medium text-ink-muted sm:text-sm">
            {t("kicker")}
          </p>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LocaleSwitcher />
          </div>
        </div>

        {/* 2-column balanced hero split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Proposition & Primary Action */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1
                className="font-editorial text-balance text-3xl font-extrabold leading-[1.2] tracking-tight text-ink-main sm:text-5xl lg:text-[3.35rem]"
              >
                <span className="block">{t("titleLine1")}</span>
                <span className="block">{t("titleLine2")}</span>
                <span className="text-gradient block">{t("titleLine3")}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.8] text-ink-body sm:text-lg">
                {t("subtitle")}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/domains"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {t("ctaPrimary")}
                  <Arrow className="size-4" />
                </Link>

                <Link
                  href="/domains/culinary"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-5 py-3 text-sm font-semibold text-ink-main whitespace-nowrap shrink-0 transition hover:border-line-strong hover:bg-subtle"
                >
                  {locale === "fa" ? "مرور حوزهٔ آشپزی و قهوه" : "Explore Culinary domain"}
                </Link>
              </div>
            </div>

            {/* Clean unboxed live proof strip (zero pill boxes) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 text-xs text-ink-muted sm:text-sm">
              <span className="tabular-nums">
                <strong className="font-bold text-ink-main">
                  {toLocaleNumber(liveTotals.glossaryCount, locale)}
                </strong>{" "}
                {c("terms")}
              </span>
              <span aria-hidden>·</span>
              <span className="tabular-nums">
                <strong className="font-bold text-ink-main">
                  {toLocaleNumber(liveTotals.pathsCount, locale)}
                </strong>{" "}
                {locale === "fa" ? "مسیر یادگیری" : "paths"}
              </span>
              <span aria-hidden>·</span>
              <span className="tabular-nums">
                <strong className="font-bold text-ink-main">
                  {toLocaleNumber(liveTotals.questionsCount, locale)}
                </strong>{" "}
                {c("questions")}
              </span>
              <span aria-hidden>·</span>
              <span className="tabular-nums">
                <strong className="font-bold text-ink-main">
                  {toLocaleNumber(liveTotals.explainersCount, locale)}
                </strong>{" "}
                {locale === "fa" ? "تصویرسازی" : "visuals"}
              </span>
            </div>
          </div>

          {/* Column 2: Interactive Live Jargon Translator */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-xs sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-ink-muted">
                  {t("translatorLabel")}
                </p>
                <button
                  type="button"
                  onClick={() => setPhraseIndex((n) => (n + 1) % phrases.length)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-subtle/70 px-3 py-1.5 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink-main whitespace-nowrap shrink-0"
                >
                  <RefreshCw className="size-3.5" />
                  {t("nextTerm")}
                </button>
              </div>

              {/* Domain selector segmented buttons (balanced wrap for 7 live domains) */}
              <div
                role="tablist"
                aria-label={t("translatorLabel")}
                className="mt-4 flex flex-wrap justify-center gap-1 rounded-xl bg-subtle p-1"
              >
                {featuredDomains.map((d) => {
                  const Icon = iconRegistry[d.icon];
                  const active = d.slug === activeDomain.slug;
                  return (
                    <button
                      key={d.slug}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => selectDomain(d.slug)}
                      className={`inline-flex grow basis-[calc(50%-0.25rem)] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold whitespace-nowrap transition sm:basis-[calc(25%-0.25rem)] ${
                        active
                          ? "bg-card text-ink-main shadow-xs"
                          : "text-ink-muted hover:text-ink-main"
                      }`}
                    >
                      <Icon className="size-3.5 shrink-0" />
                      <span>{pick(d.shortTitle, locale)}</span>
                    </button>
                  );
                })}
              </div>

              {/* Term display */}
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                <h2
                  dir="ltr"
                  className="font-mono text-xl font-bold tracking-tight text-ink-main sm:text-2xl"
                >
                  {phrase.term}
                </h2>
                {locale === "fa" && (
                  <span className={`text-sm font-bold ${activeAccent.text}`}>
                    {phrase.faTerm}
                  </span>
                )}
              </div>

              {/* Structured human breakdown (whitespace + hairlines, zero nested boxes) */}
              <div className="mt-5 flex-1 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-ink-muted">
                    {t("plainMeaning")}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-main">
                    {pick(phrase.plainMeaning, locale)}
                  </p>
                </div>

                <div className="border-t border-line pt-4">
                  <p className={`text-xs font-semibold ${activeAccent.text}`}>
                    {c("analogy")}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                    {pick(phrase.analogy, locale)}
                  </p>
                </div>

                <div className="border-t border-line pt-4">
                  <p className="text-xs font-semibold text-ink-muted">
                    {t("inConversation")}
                  </p>
                  <p className="mt-1.5 text-sm italic leading-relaxed text-ink-body">
                    {pick(phrase.inConversation, locale)}
                  </p>
                </div>
              </div>

              {/* Footer link to the selected domain */}
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs">
                <span className="text-ink-muted">
                  {pick(activeDomain.title, locale)}
                </span>
                <Link
                  href={`/domains/${activeDomain.slug}`}
                  className={`inline-flex items-center gap-1.5 font-semibold whitespace-nowrap ${activeAccent.text} hover:underline`}
                >
                  {activeDomain.status === "live"
                    ? locale === "fa"
                      ? "ورود به حوزه"
                      : "Open domain"
                    : locale === "fa"
                      ? "پیش‌نمایش حوزه"
                      : "Preview domain"}
                  <Arrow className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
