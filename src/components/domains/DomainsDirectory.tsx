"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { domainClusters, knowledgeDomains } from "@/data/domains";
import type { DomainCluster } from "@/data/schema";
import { Icon } from "@/components/icons/registry";
import { accents } from "@/lib/theme";
import { formatNumber, pick, type Locale } from "@/lib/i18n-helpers";

/**
 * DOMAINS DIRECTORY — Interactive multi-domain catalog with cluster filtering
 * and search. Separates Live Domains from the Upcoming Domains blueprint catalog
 * so every discipline is browsable with zero empty pages.
 */
export function DomainsDirectory() {
  const t = useTranslations("domainsPage");
  const td = useTranslations("landing.domains");
  const tc = useTranslations("common");
  const tw = useTranslations("workspace");
  const locale = useLocale() as Locale;
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  const [cluster, setCluster] = useState<DomainCluster | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return knowledgeDomains.filter((d) => {
      if (cluster !== "all" && d.cluster !== cluster) return false;
      if (!q) return true;
      const haystack = [
        d.slug,
        d.title.fa,
        d.title.en,
        d.tagline.fa,
        d.tagline.en,
        ...d.subDisciplines.flatMap((s) => [s.fa, s.en]),
        ...d.samplePhrases.flatMap((p) => [p.term, p.faTerm]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [cluster, query]);

  const liveList = filtered.filter((d) => d.status === "live");
  const upcomingList = filtered.filter((d) => d.status === "upcoming");

  return (
    <div className="space-y-10">
      {/* Search + cluster filter bar */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tc("searchPlaceholder")}
            aria-label={tc("search")}
            className="w-full rounded-xl border border-line bg-card py-2.5 ps-10 pe-10 text-sm text-ink-main placeholder:text-ink-muted outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear"
              className="absolute end-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted transition hover:bg-subtle hover:text-ink-main"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={t("eyebrow")}>
          {domainClusters.map((c) => {
            const active = cluster === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCluster(c.id)}
                className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
                }`}
              >
                {pick(c.label, locale)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty search fallback */}
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-line bg-card p-10 text-center">
          <p className="text-base font-bold text-ink-main">{tc("noResults")}</p>
          <p className="mt-1 text-sm text-ink-muted">{tc("retrySearch")}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCluster("all");
            }}
            className="mt-4 rounded-lg border border-line bg-subtle px-4 py-2 text-xs font-semibold text-ink-main transition hover:border-line-strong"
          >
            {pick(domainClusters[0].label, locale)}
          </button>
        </div>
      )}

      {/* Active / Live Domains */}
      {liveList.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <h2 className="text-sm font-bold text-ink-main">{t("liveSection")}</h2>
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {tw("liveBadge")} · {formatNumber(liveList.length, locale)}
            </span>
          </div>

          <div className="grid gap-5">
            {liveList.map((domain) => {
              const a = accents[domain.accent];
              return (
                <article
                  key={domain.slug}
                  className="overflow-hidden rounded-2xl border border-line bg-card p-6 shadow-sm transition hover:border-line-strong sm:p-7"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${a.bgSoft} ${a.text} ring-1 ${a.border}`}
                        >
                          <Icon name={domain.icon} className="size-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            <span>{tw("liveBadge")}</span>
                            <span aria-hidden className="text-ink-muted">·</span>
                            <span className="text-ink-muted">
                              {formatNumber(domain.metrics.glossaryCount, locale)} {tc("terms")} ·{" "}
                              {formatNumber(domain.metrics.pathsCount, locale)}{" "}
                              {locale === "fa" ? "مسیر" : "paths"} ·{" "}
                              {formatNumber(domain.metrics.questionsCount, locale)} {tc("questions")} ·{" "}
                              {formatNumber(domain.metrics.explainersCount, locale)}{" "}
                              {locale === "fa" ? "تصویرسازی" : "visuals"}
                            </span>
                          </div>
                          <h3 className="font-editorial mt-0.5 text-xl font-bold text-ink-main sm:text-2xl">
                            {pick(domain.title, locale)}
                          </h3>
                        </div>
                      </div>

                      <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
                        {pick(domain.description, locale)}
                      </p>

                      <p className="text-xs text-ink-muted">
                        <span className="font-semibold text-ink-body">{t("subDisciplines")}: </span>
                        {domain.subDisciplines.map((s) => pick(s, locale)).join(" · ")}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-stretch">
                      <Link
                        href={`/domains/${domain.slug}`}
                        className="group inline-flex items-center justify-center gap-2 rounded-xl border border-brand/30 bg-brand/10 px-5 py-2.5 text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
                      >
                        {td("enterDomain")}
                        <Arrow className="size-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                      </Link>
                      <div className="flex flex-wrap gap-2 text-xs font-semibold">
                        <Link
                          href={`/domains/${domain.slug}/glossary`}
                          className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-ink-body transition hover:border-line-strong hover:text-ink-main"
                        >
                          {locale === "fa" ? "واژه‌نامه" : "Glossary"}
                        </Link>
                        <Link
                          href={`/domains/${domain.slug}/paths`}
                          className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-ink-body transition hover:border-line-strong hover:text-ink-main"
                        >
                          {locale === "fa" ? "مسیرها" : "Paths"}
                        </Link>
                        <Link
                          href={`/domains/${domain.slug}/questions`}
                          className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-ink-body transition hover:border-line-strong hover:text-ink-main"
                        >
                          {locale === "fa" ? "سوالات" : "Questions"}
                        </Link>
                        <Link
                          href={`/domains/${domain.slug}/explainers`}
                          className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-ink-body transition hover:border-line-strong hover:text-ink-main"
                        >
                          {locale === "fa" ? "تصویرسازی" : "Visuals"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Upcoming Domains Blueprint Directory */}
      {upcomingList.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <h2 className="text-sm font-bold text-ink-main">{t("upcomingSection")}</h2>
            <span className="text-xs font-medium text-ink-muted">
              {tw("upcomingBadge")} · {formatNumber(upcomingList.length, locale)}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {upcomingList.map((domain) => {
              const a = accents[domain.accent];
              const previewPhrase = domain.samplePhrases[0];
              return (
                <Link
                  key={domain.slug}
                  href={`/domains/${domain.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-5 transition hover:border-line-strong hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${a.bgSoft} ${a.text} ring-1 ${a.border}`}
                      >
                        <Icon name={domain.icon} className="size-5" />
                      </span>
                      <span className="text-[11px] font-semibold text-ink-muted">
                        {tw("upcomingBadge")}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-4 text-lg font-bold text-ink-main transition group-hover:text-brand">
                      {pick(domain.title, locale)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-body">
                      {pick(domain.tagline, locale)}
                    </p>

                    {/* Insider term preview */}
                    {previewPhrase && (
                      <div className="mt-4 rounded-xl border border-line bg-subtle/70 p-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span dir="ltr" className="font-mono text-xs font-bold text-ink-main">
                            {previewPhrase.term}
                          </span>
                          <span className="text-[11px] font-semibold text-ink-muted">
                            {previewPhrase.faTerm}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-ink-body">
                          {pick(previewPhrase.plainMeaning, locale)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold text-brand">
                    <span>{td("previewDomain")}</span>
                    <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
