import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/landing/Hero";
import { DomainAtlasSection } from "@/components/landing/DomainAtlasSection";
import { FourPillarsSection } from "@/components/landing/FourPillarsSection";
import { ExplainerShowcase } from "@/components/landing/ExplainerShowcase";
import { StatsSection } from "@/components/landing/StatsSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { CtaSection } from "@/components/landing/CtaSection";
import { getAggregatedLiveMetrics } from "@/data/domains/bundles";

/**
 * LANDING PAGE — editorial multi-domain knowledge atlas entry.
 * Showcases the universal Jargon Translator, all live domains,
 * upcoming discipline directory, four universal pillars, live SVG explainers,
 * verified content counts, FAQ, and workspace entry CTA.
 */
export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  setRequestLocale(rawLocale);
  const t = await getTranslations({ locale: rawLocale, namespace: "landing.stats" });

  const totals = getAggregatedLiveMetrics();

  const stats = [
    { value: totals.glossaryCount, label: t("statsTerms") },
    { value: totals.pathsCount, label: t("statsPaths") },
    { value: totals.questionsCount, label: t("statsQuestions") },
    { value: totals.explainersCount, label: t("statsAnimations") },
  ];

  return (
    <>
      <Hero />
      <DomainAtlasSection />
      <FourPillarsSection />
      <ExplainerShowcase />
      <StatsSection stats={stats} />
      <FaqSection />
      <CtaSection />
    </>
  );
}
