/**
 * DATA BUNDLE — Culinary Arts, Food Science & Specialty Coffee Domain (Live).
 * Connects all 4 pillars (218 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/culinary/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { culinaryGlossaryCategories, culinaryGlossaryTerms } from "./glossary";
import { culinaryLearningPaths } from "./paths";
import { culinaryQuestionFields } from "./questions";

export const CULINARY_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "culinary-heat-flavor-dough",
    label: {
      fa: "حرارت و واکنش مایارد، پایداری امولسیون، توازن طعم و شبکهٔ گلوتن و خمیرترش",
      en: "Heat & Maillard zones, emulsion stability, flavor balance & sourdough gluten",
    },
    accent: "amber",
    ids: [
      "maillard-heat-zones",
      "emulsion-stability",
      "salt-fat-acid-heat",
      "gluten-hydration-fermentation",
    ],
  },
  {
    id: "culinary-coffee-safety",
    label: {
      fa: "منحنی عصاره‌گیری قهوه، کالیبره‌کردن اسپرسو، پروفیل برشته‌کاری و ایمنی دمایی غذا",
      en: "Coffee extraction chart, espresso dial-in, roast curve & food safety danger zone",
    },
    accent: "emerald",
    ids: [
      "coffee-extraction-chart",
      "espresso-dial-in",
      "coffee-roast-curve",
      "food-safety-danger-zone",
    ],
  },
];

export const CULINARY_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  CULINARY_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const culinaryBundle: DomainContentBundle = {
  domainSlug: "culinary",
  glossaryTerms: culinaryGlossaryTerms,
  glossaryCategories: culinaryGlossaryCategories,
  learningPaths: culinaryLearningPaths,
  questionFields: culinaryQuestionFields,
  explainerIds: CULINARY_EXPLAINER_IDS,
  explainerGroups: CULINARY_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط مفاهیم تخصصی تخمیر، قهوهٔ موج سوم، شیرینی‌پزی و آشپزی مدرن…",
    en: "Fermentation, third-wave coffee, patisserie & modernist science only",
  },
  spotlightBadgeLabel: {
    fa: "تخصصی آشپزی و قهوه",
    en: "Specialty Craft",
  },
};
