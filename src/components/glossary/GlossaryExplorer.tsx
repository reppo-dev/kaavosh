"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Compass, Lightbulb, MessageSquareQuote, Search, X } from "lucide-react";
import { iconRegistry } from "@/components/icons/registry";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";
import {
  glossaryTerms as defaultGlossaryTerms,
  glossaryCategories as defaultGlossaryCategories,
} from "@/data/glossary";
import type { GlossaryCategory, GlossarySpotlight, GlossaryTerm } from "@/data/schema";

/**
 * GLOSSARY EXPLORER — domain-agnostic live search (supporting ?q= deep links),
 * category filter bar, optional niche/lesser-known spotlight toggle,
 * analogy blocks, and real conversation quotes.
 * Consumed by: /glossary and /domains/[domain]/glossary pages.
 */
export function GlossaryExplorer({
  terms = defaultGlossaryTerms,
  categories = defaultGlossaryCategories,
  enableSpotlightFilter = false,
  spotlightFilterLabel,
  spotlightBadgeLabel,
  labels,
}: {
  terms?: GlossaryTerm[];
  categories?: GlossaryCategory[];
  enableSpotlightFilter?: boolean;
  spotlightFilterLabel?: string;
  spotlightBadgeLabel?: string;
  labels: {
    searchPlaceholder: string;
    all: string;
    analogy: string;
    related: string;
    noResults: string;
    terms: string;
  };
}) {
  const locale = useLocale() as Locale;
  const gt = useTranslations("glossaryPage");
  const searchParams = useSearchParams();
  const urlQ = searchParams.get("q") ?? "";

  const [trackedUrlQ, setTrackedUrlQ] = useState(urlQ);
  const [query, setQuery] = useState(urlQ);
  const [cat, setCat] = useState<string>("all");
  const [spotlightOnly, setSpotlightOnly] = useState(false);

  if (urlQ !== trackedUrlQ) {
    setTrackedUrlQ(urlQ);
    setQuery(urlQ);
    setCat("all");
    setSpotlightOnly(false);
  }

  const spotlightCount = useMemo(
    () => terms.filter((t) => Boolean(t.spotlight)).length,
    [terms],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of terms) {
      if (spotlightOnly && !t.spotlight) continue;
      map.set(t.category, (map.get(t.category) ?? 0) + 1);
    }
    return map;
  }, [terms, spotlightOnly]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (spotlightOnly && !t.spotlight) return false;
      if (cat !== "all" && t.category !== cat) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.fa.includes(q) ||
        t.definition.fa.includes(q) ||
        t.definition.en.toLowerCase().includes(q) ||
        (t.analogy?.fa.includes(q) ?? false) ||
        (t.analogy?.en.toLowerCase().includes(q) ?? false)
      );
    });
  }, [terms, query, cat, spotlightOnly]);

  const catList: { id: string; label: string; cat?: GlossaryCategory }[] = [
    { id: "all", label: labels.all },
    ...categories.map((c) => ({
      id: c.id,
      label: `${pick(c.title, locale)} (${toLocaleNumber(counts.get(c.id) ?? 0, locale)})`,
      cat: c,
    })),
  ];

  function onRelated(term: string) {
    setQuery(term);
    setSpotlightOnly(false);
    const target = terms.find((t) => t.term === term);
    setCat(target ? target.category : "all");
  }

  function spotlightText(kind: GlossarySpotlight): string {
    if (kind === "olympic-winter") return gt("spotlightWinter");
    if (kind === "olympic-summer") return gt("spotlightSummer");
    if (kind === "arisf") return gt("spotlightArisf");
    return spotlightBadgeLabel ?? gt("spotlightNiche");
  }

  return (
    <div>
      {/* Search + spotlight toggle + result counter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] max-w-xl flex-1">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchPlaceholder}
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

          {enableSpotlightFilter && spotlightCount > 0 && (
            <button
              type="button"
              aria-pressed={spotlightOnly}
              onClick={() => setSpotlightOnly((v) => !v)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                spotlightOnly
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
              }`}
            >
              <Compass className="size-3.5 shrink-0" />
              <span>{spotlightFilterLabel ?? gt("spotlightOnly")}</span>
              <span className="font-mono text-[11px] tabular-nums opacity-85">
                ({toLocaleNumber(spotlightCount, locale)})
              </span>
            </button>
          )}
        </div>

        <p className="text-xs font-semibold text-ink-muted tabular-nums">
          {toLocaleNumber(shown.length, locale)} {labels.terms}
        </p>
      </div>

      {/* Category filter buttons */}
      <div className="-mx-4 mt-5 flex flex-nowrap gap-1.5 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {catList.map((c) => {
          const active = cat === c.id;
          const a = c.cat ? accents[c.cat.accent] : null;
          const Icon = c.cat ? iconRegistry[c.cat.icon] : null;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? a
                    ? `${a.border} ${a.bgSoft} ${a.text}`
                    : "border-brand bg-brand text-white"
                  : "border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
              }`}
            >
              {Icon && <Icon className="size-3.5 shrink-0" />}
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Cards */}
      {shown.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-line-strong bg-card p-10 text-center text-sm text-ink-muted">
          {labels.noResults}
        </p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((t: GlossaryTerm) => {
            const category = categories.find((c) => c.id === t.category);
            const a = accents[(category?.accent ?? "indigo") as keyof typeof accents];
            return (
              <article
                key={t.term}
                className="flex min-w-0 flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition-colors hover:border-line-strong"
              >
                <div className="border-b border-line pb-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      dir="ltr"
                      className="min-w-0 break-words text-start font-mono text-base font-bold text-ink-main"
                    >
                      {t.term}
                    </h3>
                    {locale === "fa" && (
                      <span className={`text-xs font-bold ${a.text}`}>{t.fa}</span>
                    )}
                  </div>
                  {(category || t.spotlight) && (
                    <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                      {category && <span>{pick(category.title, locale)}</span>}
                      {category && t.spotlight && <span aria-hidden>·</span>}
                      {t.spotlight && (
                        <span className={`font-semibold ${a.text}`}>
                          {spotlightText(t.spotlight)}
                        </span>
                      )}
                    </p>
                  )}
                </div>

                <p className="mt-3 flex-1 break-words text-sm leading-relaxed text-ink-body">
                  {pick(t.definition, locale)}
                </p>

                {t.analogy && (
                  <div className={`mt-3.5 rounded-xl border ${a.border} ${a.bgSofter} p-3`}>
                    <p className={`flex items-center gap-1.5 text-[11px] font-bold ${a.text}`}>
                      <Lightbulb className="size-3.5 shrink-0" />
                      {labels.analogy}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-body">
                      {pick(t.analogy, locale)}
                    </p>
                  </div>
                )}

                {t.inConversation && (
                  <div className="mt-3 border-t border-line pt-2.5">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted">
                      <MessageSquareQuote className="size-3 shrink-0" />
                      {gt("inConversation")}
                    </p>
                    <p className="mt-1 text-xs italic leading-relaxed text-ink-body">
                      {pick(t.inConversation, locale)}
                    </p>
                  </div>
                )}

                {t.related.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
                    <span className="text-[11px] font-medium text-ink-muted">
                      {labels.related}:
                    </span>
                    {t.related.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => onRelated(r)}
                        className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-body transition hover:border-brand/40 hover:text-brand"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
