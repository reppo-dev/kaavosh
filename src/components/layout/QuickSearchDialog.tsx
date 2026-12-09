"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  MessagesSquare,
  Route,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { getDomainBySlug, knowledgeDomains } from "@/data/domains";
import { getAllLiveBundles } from "@/data/domains/bundles";
import type { GlossaryTerm, InterviewField, LearningPath } from "@/data/schema";
import { pick, type Locale } from "@/lib/i18n-helpers";

interface QuickSearchDialogProps {
  open: boolean;
  onClose: () => void;
}

type ScopedPath = { domainSlug: string; path: LearningPath };
type ScopedField = { domainSlug: string; field: InterviewField };
type ScopedTerm = { domainSlug: string; term: GlossaryTerm };

/**
 * GLOBAL QUICK SEARCH — searches across all 9 domains and every live domain's
 * learning paths, question tracks, and glossary terms (Ctrl+K / Cmd+K).
 */
export function QuickSearchDialog({ open, onClose }: QuickSearchDialogProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("workspace");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  function handleClose() {
    setQuery("");
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const allEntries = useMemo(() => {
    const bundles = getAllLiveBundles();
    const paths: ScopedPath[] = [];
    const fields: ScopedField[] = [];
    const terms: ScopedTerm[] = [];

    for (const b of bundles) {
      for (const path of b.learningPaths) paths.push({ domainSlug: b.domainSlug, path });
      for (const field of b.questionFields) fields.push({ domainSlug: b.domainSlug, field });
      for (const term of b.glossaryTerms) terms.push({ domainSlug: b.domainSlug, term });
    }
    return { paths, fields, terms };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        domains: knowledgeDomains.slice(0, 4),
        paths: allEntries.paths.slice(0, 4),
        interviews: allEntries.fields.slice(0, 4),
        terms: [] as ScopedTerm[],
      };
    }

    const domains = knowledgeDomains
      .filter(
        (d) =>
          d.title.fa.includes(q) ||
          d.title.en.toLowerCase().includes(q) ||
          d.tagline.fa.includes(q) ||
          d.tagline.en.toLowerCase().includes(q),
      )
      .slice(0, 4);

    const paths = allEntries.paths
      .filter(
        ({ path: p }) =>
          p.title.fa.includes(q) ||
          p.title.en.toLowerCase().includes(q) ||
          p.tagline.fa.includes(q) ||
          p.tagline.en.toLowerCase().includes(q),
      )
      .slice(0, 5);

    const interviews = allEntries.fields
      .filter(
        ({ field: f }) =>
          f.title.fa.includes(q) ||
          f.title.en.toLowerCase().includes(q) ||
          f.description.fa.includes(q) ||
          f.description.en.toLowerCase().includes(q),
      )
      .slice(0, 5);

    const terms = allEntries.terms
      .filter(
        ({ term: g }) =>
          g.term.toLowerCase().includes(q) ||
          g.fa.includes(q) ||
          g.definition.fa.includes(q) ||
          g.definition.en.toLowerCase().includes(q),
      )
      .slice(0, 8);

    return { domains, paths, interviews, terms };
  }, [allEntries, query]);

  if (!open) return null;

  const totalHits =
    results.domains.length +
    results.paths.length +
    results.interviews.length +
    results.terms.length;

  function go(href: string) {
    handleClose();
    router.push(href);
  }

  function domainShortName(slug: string): string {
    const d = getDomainBySlug(slug);
    return d ? pick(d.shortTitle, locale) : slug;
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/55 px-4 pt-[10vh] backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t("searchPlaceholder")}
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="size-4 shrink-0 text-ink-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink-main placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label={t("escHint")}
            className="inline-flex size-8 items-center justify-center rounded-lg text-ink-muted transition hover:bg-subtle hover:text-ink-main"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-3 sm:p-4">
          {!query.trim() && (
            <p className="mb-3 px-2 text-xs text-ink-muted">{t("searchEmpty")}</p>
          )}

          {totalHits === 0 ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              {t("searchNoMatch")}
            </p>
          ) : (
            <div className="space-y-4">
              {results.domains.length > 0 && (
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold text-ink-muted">
                    <Compass className="size-3.5" />
                    {t("groupDomains")}
                  </p>
                  <div className="space-y-0.5">
                    {results.domains.map((d) => (
                      <button
                        key={d.slug}
                        type="button"
                        onClick={() => go(`/domains/${d.slug}`)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-subtle"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-ink-main">
                            {pick(d.title, locale)}
                          </span>
                          <span className="block truncate text-xs text-ink-muted">
                            {d.status === "live"
                              ? t("liveBadge")
                              : t("upcomingBadge")}{" "}
                            · {pick(d.tagline, locale)}
                          </span>
                        </span>
                        <Arrow className="size-4 shrink-0 text-ink-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.terms.length > 0 && (
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold text-ink-muted">
                    <BookOpen className="size-3.5" />
                    {t("groupGlossary")}
                  </p>
                  <div className="space-y-0.5">
                    {results.terms.map(({ domainSlug, term }) => (
                      <button
                        key={`${domainSlug}-${term.term}`}
                        type="button"
                        onClick={() =>
                          go(
                            `/domains/${domainSlug}/glossary?q=${encodeURIComponent(term.term)}`,
                          )
                        }
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-subtle"
                      >
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-baseline gap-2">
                            <span dir="ltr" className="font-mono text-sm font-bold text-ink-main">
                              {term.term}
                            </span>
                            {locale === "fa" && (
                              <span className="text-xs font-medium text-brand">
                                {term.fa}
                              </span>
                            )}
                            <span className="text-[11px] text-ink-muted">
                              · {domainShortName(domainSlug)}
                            </span>
                          </span>
                          <span className="block truncate text-xs text-ink-muted">
                            {pick(term.definition, locale)}
                          </span>
                        </span>
                        <Arrow className="size-4 shrink-0 text-ink-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.paths.length > 0 && (
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold text-ink-muted">
                    <Route className="size-3.5" />
                    {t("groupPaths")}
                  </p>
                  <div className="space-y-0.5">
                    {results.paths.map(({ domainSlug, path: p }) => (
                      <button
                        key={`${domainSlug}-${p.slug}`}
                        type="button"
                        onClick={() => go(`/domains/${domainSlug}/paths/${p.slug}`)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-subtle"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-ink-main">
                            {pick(p.title, locale)}
                          </span>
                          <span className="block truncate text-xs text-ink-muted">
                            {domainShortName(domainSlug)} · {pick(p.totalDuration, locale)} ·{" "}
                            {pick(p.tagline, locale)}
                          </span>
                        </span>
                        <Arrow className="size-4 shrink-0 text-ink-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.interviews.length > 0 && (
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold text-ink-muted">
                    <MessagesSquare className="size-3.5" />
                    {t("groupInterview")}
                  </p>
                  <div className="space-y-0.5">
                    {results.interviews.map(({ domainSlug, field: f }) => (
                      <button
                        key={`${domainSlug}-${f.slug}`}
                        type="button"
                        onClick={() => go(`/domains/${domainSlug}/questions/${f.slug}`)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start transition hover:bg-subtle"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-ink-main">
                            {pick(f.title, locale)}
                          </span>
                          <span className="block truncate text-xs text-ink-muted">
                            {domainShortName(domainSlug)} · {pick(f.description, locale)}
                          </span>
                        </span>
                        <Arrow className="size-4 shrink-0 text-ink-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-subtle/60 px-4 py-2 text-[11px] text-ink-muted">
          <span>{t("escHint")}</span>
          <span dir="ltr" className="font-mono">
            Ctrl K / ⌘K
          </span>
        </div>
      </div>
    </div>
  );
}
