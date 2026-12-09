/**
 * DATA BUNDLE — Sports & Exercise Science Domain (Live).
 * Connects all 4 pillars (224 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/sports/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { sportsGlossaryCategories, sportsGlossaryTerms } from "./glossary";
import { sportsLearningPaths } from "./paths";
import { sportsQuestionFields } from "./questions";

export const SPORTS_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "sports-tactics-physiology",
    label: {
      fa: "تاکتیک‌های توپی و فیزیولوژی تمرین",
      en: "Ball tactics & training physiology",
    },
    accent: "emerald",
    ids: [
      "football-half-space",
      "basketball-pick-roll",
      "training-zones",
      "progressive-overload",
    ],
  },
  {
    id: "sports-olympic-niche-motorsport",
    label: {
      fa: "المپیک زمستانی، شمشیربازی، فرمول ۱ و رشته‌های خاص",
      en: "Winter Olympics, fencing, F1 & niche sports",
    },
    accent: "sky",
    ids: [
      "curling-house-hammer",
      "fencing-priority",
      "f1-undercut-drs",
      "climbing-grades-energy",
    ],
  },
];

export const SPORTS_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  SPORTS_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const sportsBundle: DomainContentBundle = {
  domainSlug: "sports",
  glossaryTerms: sportsGlossaryTerms,
  glossaryCategories: sportsGlossaryCategories,
  learningPaths: sportsLearningPaths,
  questionFields: sportsQuestionFields,
  explainerIds: SPORTS_EXPLAINER_IDS,
  explainerGroups: SPORTS_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
};
