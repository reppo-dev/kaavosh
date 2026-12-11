import { getTranslations, setRequestLocale } from "next-intl/server";
import { ExplainersGallery } from "@/components/explainers/ExplainersGallery";
import { PillarDomainBar } from "@/components/domains/PillarDomainBar";
import type { Locale } from "@/lib/i18n-helpers";

/**
 * VISUAL EXPLAINERS GALLERY PAGE — /[locale]/explainers
 * Pillar 04: Dedicated catalog for all animated conceptual diagrams.
 */
export default async function ExplainersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;
  setRequestLocale(rawLocale);
  const t = await getTranslations({ locale: rawLocale, namespace: "explainersPage" });

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="explainers" activeDomainSlug="programming" locale={locale} />

      <header className="mb-8 border-b border-line pb-6 sm:mb-10">
        <p className="text-xs font-semibold tracking-wide text-brand">{t("eyebrow")}</p>
        <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {t("subtitle")}
        </p>
      </header>

      <ExplainersGallery />
    </div>
  );
}
