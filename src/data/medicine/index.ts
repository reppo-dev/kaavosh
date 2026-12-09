/**
 * DATA BUNDLE — Medicine, Health & Life Sciences Domain (Live).
 * Connects all 4 pillars (218 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/medicine/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { medicineGlossaryCategories, medicineGlossaryTerms } from "./glossary";
import { medicineLearningPaths } from "./paths";
import { medicineQuestionFields } from "./questions";

export const MEDICINE_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "medicine-body-pharma",
    label: {
      fa: "فیزیولوژی بدن، قلب، اکسیژن، متابولیسم و خواب",
      en: "Physiology, heart, oxygen, metabolism & sleep",
    },
    accent: "rose",
    ids: [
      "cardiac-cycle",
      "oxygen-hemoglobin",
      "glucose-insulin-curve",
      "sleep-architecture",
    ],
  },
  {
    id: "medicine-pharma-immune-ebm",
    label: {
      fa: "داروشناسی، سیستم ایمنی، تست تشخیصی و شواهد بالینی",
      en: "Pharmacology, immunity, diagnostics & clinical trials",
    },
    accent: "cyan",
    ids: [
      "drug-half-life",
      "immune-response",
      "diagnostic-matrix",
      "clinical-trial-funnel",
    ],
  },
];

export const MEDICINE_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  MEDICINE_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const medicineBundle: DomainContentBundle = {
  domainSlug: "medicine",
  glossaryTerms: medicineGlossaryTerms,
  glossaryCategories: medicineGlossaryCategories,
  learningPaths: medicineLearningPaths,
  questionFields: medicineQuestionFields,
  explainerIds: MEDICINE_EXPLAINER_IDS,
  explainerGroups: MEDICINE_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط پزشکی تخصصی، نادر و محیط‌های خاص (CRISPR، طب فضایی…)",
    en: "Rare, precision & extreme medicine only",
  },
  spotlightBadgeLabel: {
    fa: "پزشکی تخصصی",
    en: "Specialized",
  },
};
