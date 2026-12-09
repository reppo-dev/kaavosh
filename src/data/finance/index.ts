/**
 * DATA BUNDLE — Finance, Markets & Economics Domain (Live).
 * Connects all 4 pillars (216 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/finance/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { financeGlossaryCategories, financeGlossaryTerms } from "./glossary";
import { financeLearningPaths } from "./paths";
import { financeQuestionFields } from "./questions";

export const FINANCE_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "finance-core-valuation",
    label: {
      fa: "سود مرکب، صورت‌های مالی، ارزش‌گذاری و سبد دارایی",
      en: "Compounding, statements, valuation & portfolios",
    },
    accent: "amber",
    ids: [
      "compound-interest",
      "three-statements",
      "valuation-multiples",
      "risk-return-frontier",
    ],
  },
  {
    id: "finance-macro-bonds-derivatives",
    label: {
      fa: "اقتصاد کلان، اوراق قرضه، بانک مرکزی و مشتقات",
      en: "Macroeconomics, bonds, central banks & options",
    },
    accent: "emerald",
    ids: [
      "yield-curve",
      "bond-price-yield",
      "central-bank-transmission",
      "option-payoff",
    ],
  },
];

export const FINANCE_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  FINANCE_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const financeBundle: DomainContentBundle = {
  domainSlug: "finance",
  glossaryTerms: financeGlossaryTerms,
  glossaryCategories: financeGlossaryCategories,
  learningPaths: financeLearningPaths,
  questionFields: financeQuestionFields,
  explainerIds: FINANCE_EXPLAINER_IDS,
  explainerGroups: FINANCE_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط حوزه‌های تخصصی (کوانت، مشتقات، مالی اسلامی…)",
    en: "Specialized & niche finance only",
  },
  spotlightBadgeLabel: {
    fa: "مالی تخصصی",
    en: "Specialized",
  },
};
