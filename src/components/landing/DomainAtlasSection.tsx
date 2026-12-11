"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  MessagesSquare,
  Route,
  Sparkles,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { iconRegistry } from "@/components/icons/registry";
import {
  domainClusters,
  getLiveDomains,
  getUpcomingDomains,
} from "@/data/domains";
import type { DomainCluster } from "@/data/schema";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";

/**
 * DOMAIN ATLAS SECTION — Showcase of the flagship live domain (Programming)
 * paired with a filterable directory of 8 upcoming domains (Sports, Finance,
 * Medicine, Design, Business, Culinary, Music, Engineering) with zero empty pages.
 */
export function DomainAtlasSection() {
  const t = useTranslations("landing.domains");
  const nav = useTranslations("nav");
  const locale = useLocale() as Locale;
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  const [cluster, setCluster] = useState<DomainCluster | "all">("all");

  const allLive = getLiveDomains();
  const allUpcoming = getUpcomingDomains();
  const liveDomains = allLive.filter(
    (d) => cluster === "all" || d.cluster === cluster,
  );
  const upcoming = allUpcoming.filter(
    (d) => cluster === "all" || d.cluster === cluster,
  );

  return (
    <section className="border-b border-line bg-subtle/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header + full directory link */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-brand">{t("eyebrow")}</p>
            <h2 className="font-editorial mt-2 text-balance text-2xl font-extrabold tracking-tight text-ink-main sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {t("subtitle")}
            </p>
          </div>

          <Link
            href="/domains"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand whitespace-nowrap hover:underline"
          >
            {t("viewDirectory")}
            <Arrow className="size-4" />
          </Link>
        </div>

        {/* Cluster filter controls */}
        <div className="mt-8 flex flex-wrap gap-1.5">
          {domainClusters.map((c) => {
            const active = cluster === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCluster(c.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? "bg-ink-main text-canvas"
                    : "border border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
                }`}
              >
                {pick(c.label, locale)}
              </button>
            );
          })}
        </div>

        {/* Tier 1: All Live Domains Feature Cards (3x3 balanced grid on xl) */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {liveDomains.map((liveDomain) => {
            const LiveIcon = iconRegistry[liveDomain.icon];
            const liveAccent = accents[liveDomain.accent];
            const livePillars = [
              {
                href: `/domains/${liveDomain.slug}/glossary`,
                label: nav("glossary"),
                count: liveDomain.metrics.glossaryCount,
                icon: BookOpen,
              },
              {
                href: `/domains/${liveDomain.slug}/paths`,
                label: nav("paths"),
                count: liveDomain.metrics.pathsCount,
                icon: Route,
              },
              {
                href: `/domains/${liveDomain.slug}/questions`,
                label: nav("interview"),
                count: liveDomain.metrics.questionsCount,
                icon: MessagesSquare,
              },
              {
                href: `/domains/${liveDomain.slug}/explainers`,
                label: nav("explainers"),
                count: liveDomain.metrics.explainersCount,
                icon: Sparkles,
              },
            ];

            return (
              <div
                key={liveDomain.slug}
                className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition hover:border-line-strong"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/domains/${liveDomain.slug}`}
                      className="group flex min-w-0 items-center gap-3"
                    >
                      <span
                        className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${liveAccent.bgSoft} ${liveAccent.border}`}
                      >
                        <LiveIcon className={`size-5 ${liveAccent.text}`} />
                      </span>
                      <h3 className="text-base font-extrabold leading-snug text-ink-main transition group-hover:text-brand sm:text-lg">
                        {pick(liveDomain.title, locale)}
                      </h3>
                    </Link>

                    <Link
                      href={`/domains/${liveDomain.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs font-semibold text-ink-main whitespace-nowrap transition hover:border-brand hover:text-brand"
                    >
                      {locale === "fa" ? "ورود" : "Explore"}
                      <Arrow className="size-3.5" />
                    </Link>
                  </div>

                  <p className="mt-3.5 line-clamp-2 text-sm leading-relaxed text-ink-body">
                    {pick(liveDomain.tagline, locale)}
                  </p>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                    {liveDomain.subDisciplines
                      .map((s) => pick(s, locale))
                      .join(" · ")}
                  </p>
                </div>

                {/* 4 live pillar direct jumps */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-line pt-5">
                  {livePillars.map((p) => {
                    const PIcon = p.icon;
                    return (
                      <Link
                        key={p.href}
                        href={p.href}
                        className="group flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5 transition hover:border-line-strong"
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          <PIcon className={`size-3.5 shrink-0 ${liveAccent.text}`} />
                          <span className="truncate text-xs font-semibold text-ink-main">
                            {p.label}
                          </span>
                        </span>
                        <span className="font-mono text-xs font-bold tabular-nums text-ink-muted transition group-hover:text-brand">
                          {toLocaleNumber(p.count, locale)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tier 2: Upcoming Domains Directory (rendered only when upcoming domains exist) */}
        {allUpcoming.length > 0 && upcoming.length > 0 && (
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h3 className="text-lg font-bold text-ink-main sm:text-xl">
                  {t("upcomingTitle")}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {t("upcomingSubtitle")}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {upcoming.map((d) => {
                const Icon = iconRegistry[d.icon];
                const da = accents[d.accent];
                return (
                  <Link
                    key={d.slug}
                    href={`/domains/${d.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:border-line-strong"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${da.bgSoft} ${da.border}`}
                      >
                        <Icon className={`size-5 ${da.text}`} />
                      </span>
                      <span className="text-[11px] font-medium text-ink-muted">
                        {locale === "fa" ? "پیش‌نمایش" : "Blueprint"}
                      </span>
                    </div>

                    <h4 className="mt-4 text-base font-bold text-ink-main">
                      {pick(d.title, locale)}
                    </h4>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-muted">
                      {pick(d.tagline, locale)}
                    </p>

                    <p
                      dir="ltr"
                      className="mt-4 truncate border-t border-line pt-3 font-mono text-[11px] text-ink-muted"
                    >
                      {d.samplePhrases
                        .slice(0, 2)
                        .map((p) => p.term)
                        .join(" · ")}
                    </p>

                    <span
                      className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold ${da.text}`}
                    >
                      {t("previewDomain")}
                      <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
