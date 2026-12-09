/**
 * DATA BUNDLE — Business, Product Management, Operations & Core Legal Domain (Live).
 * Connects all 4 pillars (218 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/business/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { businessGlossaryCategories, businessGlossaryTerms } from "./glossary";
import { businessLearningPaths } from "./paths";
import { businessQuestionFields } from "./questions";

export const BUSINESS_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "business-product-growth-metrics",
    label: {
      fa: "اقتصاد واحد (LTV:CAC)، حلقه‌های رشد، کوهورت ماندگاری و اولویت‌بندی RICE",
      en: "Unit economics (LTV:CAC), growth loops, retention cohorts & RICE scoring",
    },
    accent: "emerald",
    ids: [
      "unit-economics-ltv-cac",
      "funnel-vs-growth-loop",
      "retention-cohort-curve",
      "rice-prioritization",
    ],
  },
  {
    id: "business-ops-equity-negotiation",
    label: {
      fa: "هم‌راستایی OKR، جدول سهام و وستینگ، اثر شلاقی زنجیرهٔ تأمین و مذاکرهٔ ZOPA/BATNA",
      en: "OKR alignment, cap table vesting, supply-chain bullwhip & ZOPA/BATNA negotiation",
    },
    accent: "sky",
    ids: [
      "okr-cascade-alignment",
      "cap-table-vesting-cliff",
      "supply-chain-bullwhip",
      "negotiation-zopa-batna",
    ],
  },
];

export const BUSINESS_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  BUSINESS_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const businessBundle: DomainContentBundle = {
  domainSlug: "business",
  glossaryTerms: businessGlossaryTerms,
  glossaryCategories: businessGlossaryCategories,
  learningPaths: businessLearningPaths,
  questionFields: businessQuestionFields,
  explainerIds: BUSINESS_EXPLAINER_IDS,
  explainerGroups: BUSINESS_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط مفاهیم تخصصی حقوقی، سهام، تجارت بین‌الملل و عملیات…",
    en: "Legal clauses, cap table, Incoterms & niche ops only",
  },
  spotlightBadgeLabel: {
    fa: "کسب‌وکار تخصصی",
    en: "Specialized",
  },
};
