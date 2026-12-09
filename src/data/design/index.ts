/**
 * DATA BUNDLE — Design, UX, Graphic Arts & Architecture Domain (Live).
 * Connects all 4 pillars (218 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/design/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { designGlossaryCategories, designGlossaryTerms } from "./glossary";
import { designLearningPaths } from "./paths";
import { designQuestionFields } from "./questions";

export const DESIGN_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "design-visual-type-color",
    label: {
      fa: "ترکیب‌بندی، شبکهٔ ۸پیکسلی، تایپوگرافی و کنتراست رنگ",
      en: "Visual hierarchy, 8pt grids, typography & WCAG color",
    },
    accent: "violet",
    ids: [
      "visual-hierarchy",
      "grid-spacing-system",
      "typography-anatomy",
      "color-contrast-wcag",
    ],
  },
  {
    id: "design-ux-motion-arch",
    label: {
      fa: "اصول گشتالت، قوانین UX، موشن فنری و مقطع معماری اقلیمی",
      en: "Gestalt perception, UX laws, spring motion & passive architecture",
    },
    accent: "cyan",
    ids: [
      "gestalt-principles",
      "ux-laws-fitts-hick",
      "motion-easing-curves",
      "architectural-section-light",
    ],
  },
];

export const DESIGN_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  DESIGN_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const designBundle: DomainContentBundle = {
  domainSlug: "design",
  glossaryTerms: designGlossaryTerms,
  glossaryCategories: designGlossaryCategories,
  learningPaths: designLearningPaths,
  questionFields: designQuestionFields,
  explainerIds: DESIGN_EXPLAINER_IDS,
  explainerGroups: DESIGN_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط طراحی تخصصی، چاپ، تایپ‌فاندری و معماری خاص…",
    en: "Type foundry, print craft, CMF & architectural niche only",
  },
  spotlightBadgeLabel: {
    fa: "طراحی تخصصی",
    en: "Specialized",
  },
};
