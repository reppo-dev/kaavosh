"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search, X } from "lucide-react";
import { explainerMeta } from "@/data/explainers";
import {
  PROGRAMMING_EXPLAINER_GROUPS,
  PROGRAMMING_EXPLAINER_IDS,
} from "@/data/domains/bundles";
import type { AccentToken, ExplainerGroupConfig, VisualKind } from "@/data/schema";
import { Explainer } from "@/components/explainers/registry";
import { ExplainerFrame } from "@/components/ui/ExplainerFrame";
import { formatNumber, pick, type Locale } from "@/lib/i18n-helpers";

/**
 * EXPLAINERS GALLERY — Pillar 04 browsable catalog of vector SVG animations
 * with topic tabs and live bilingual search. Supports any domain bundle.
 */
export function ExplainersGallery({
  explainerIds = PROGRAMMING_EXPLAINER_IDS,
  groups = PROGRAMMING_EXPLAINER_GROUPS,
}: {
  explainerIds?: Exclude<VisualKind, "none">[];
  groups?: ExplainerGroupConfig[];
}) {
  const t = useTranslations("explainersPage");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;

  const [group, setGroup] = useState<string>("all");
  const [query, setQuery] = useState("");

  const kindToGroup = useMemo(() => {
    const map = new Map<Exclude<VisualKind, "none">, ExplainerGroupConfig>();
    for (const g of groups) {
      for (const id of g.ids) {
        map.set(id, g);
      }
    }
    return map;
  }, [groups]);

  const allItems = useMemo(
    () =>
      explainerIds
        .map((id) => explainerMeta[id])
        .filter((item): item is (typeof explainerMeta)[Exclude<VisualKind, "none">] =>
          Boolean(item && item.id !== "none"),
        ),
    [explainerIds],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const id = item.id as Exclude<VisualKind, "none">;
      const itemGroup = kindToGroup.get(id);
      if (group !== "all" && itemGroup?.id !== group) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.title.fa.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.caption.fa.toLowerCase().includes(q) ||
        item.caption.en.toLowerCase().includes(q) ||
        item.usedIn.fa.toLowerCase().includes(q) ||
        item.usedIn.en.toLowerCase().includes(q)
      );
    });
  }, [allItems, group, kindToGroup, query]);

  return (
    <div className="space-y-8">
      {/* Search + group filter */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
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
          <p className="text-xs font-semibold text-ink-muted tabular-nums">
            {formatNumber(filtered.length, locale)} {t("countSuffix")}
          </p>
        </div>

        {groups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={t("allCategories")}>
            <button
              type="button"
              role="tab"
              aria-selected={group === "all"}
              onClick={() => setGroup("all")}
              className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                group === "all"
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
              }`}
            >
              {t("allCategories")}
            </button>
            {groups.map((g) => {
              const active = group === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(g.id)}
                  className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
                  }`}
                >
                  {pick(g.label, locale)}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-line bg-card p-10 text-center">
          <p className="text-base font-bold text-ink-main">{tc("noResults")}</p>
          <p className="mt-1 text-sm text-ink-muted">{tc("retrySearch")}</p>
        </div>
      )}

      {/* Grid of live SVG Explainers */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((item) => {
          const id = item.id as Exclude<VisualKind, "none">;
          const accent: AccentToken = kindToGroup.get(id)?.accent ?? "emerald";
          return (
            <article
              key={id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5"
            >
              <ExplainerFrame title={pick(item.title, locale)} accent={accent}>
                <Explainer kind={id} />
              </ExplainerFrame>
              <div className="mt-3.5 space-y-1">
                <p className="text-xs leading-relaxed text-ink-body sm:text-sm">
                  {pick(item.caption, locale)}
                </p>
                <p className="text-[11px] font-medium text-ink-muted">
                  {pick(item.usedIn, locale)}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
