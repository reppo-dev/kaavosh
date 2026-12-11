import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GlossaryExplorer } from "@/components/glossary/GlossaryExplorer";
import { PillarDomainBar } from "@/components/domains/PillarDomainBar";
import type { Locale } from "@/lib/i18n-helpers";

/**
 * /glossary — Pillar 01: searchable bilingual term cards.
 * Consumes: src/data/glossary/*.
 */
export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const rawLocale = (await params).locale;
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;
  setRequestLocale(rawLocale);
  const t = await getTranslations({ locale: rawLocale, namespace: "glossaryPage" });
  const c = await getTranslations({ locale: rawLocale, namespace: "common" });

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="glossary" activeDomainSlug="programming" locale={locale} />

      <header className="mb-8 border-b border-line pb-6 sm:mb-10">
        <p className="text-xs font-semibold tracking-wide text-brand">{t("eyebrow")}</p>
        <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {t("subtitle")}
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-line bg-card p-8 text-center text-sm text-ink-muted">
            {c("searchPlaceholder")}
          </div>
        }
      >
        <GlossaryExplorer
          labels={{
            searchPlaceholder: c("searchPlaceholder"),
            all: t("allCategories"),
            analogy: c("analogy"),
            related: c("related"),
            noResults: c("noResults"),
            terms: c("terms"),
          }}
        />
      </Suspense>
    </div>
  );
}
