/**
 * DATA BUNDLE — Music Theory, Performance, Persian Radif & Audio Production Domain (Live).
 * Connects all 4 pillars (218 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/music/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { musicGlossaryCategories, musicGlossaryTerms } from "./glossary";
import { musicLearningPaths } from "./paths";
import { musicQuestionFields } from "./questions";

export const MUSIC_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "music-theory-rhythm-timbre",
    label: {
      fa: "دایرهٔ پنجم‌ها و هارمونی، گام‌ها و کرن ایرانی، شبکهٔ ریتم و پلی‌ریتم، و طیف هارمونیک صدا",
      en: "Circle of Fifths, scales & Persian Koron, rhythm & polyrhythm grid, and harmonic timbre",
    },
    accent: "cyan",
    ids: [
      "circle-of-fifths-harmony",
      "intervals-scales-modes",
      "rhythm-meter-polyrhythm",
      "harmonic-overtones-timbre",
    ],
  },
  {
    id: "music-synth-mix-mastering",
    label: {
      fa: "انولوپ ADSR سینتی‌سایزر، طیف ۷ باندهٔ EQ، منحنی کمپرسور و میدان استریو و LUFS مسترینگ",
      en: "Synth ADSR envelope, 7-band EQ spectrum, compressor dynamics curve & stereo LUFS mastering",
    },
    accent: "amber",
    ids: [
      "adsr-envelope-synthesis",
      "eq-frequency-spectrum",
      "audio-compression-dynamics",
      "stereo-field-lufs-mastering",
    ],
  },
];

export const MUSIC_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  MUSIC_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const musicBundle: DomainContentBundle = {
  domainSlug: "music",
  glossaryTerms: musicGlossaryTerms,
  glossaryCategories: musicGlossaryCategories,
  learningPaths: musicLearningPaths,
  questionFields: musicQuestionFields,
  explainerIds: MUSIC_EXPLAINER_IDS,
  explainerGroups: MUSIC_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط مفاهیم تخصصی ردیف ایرانی، سینتی‌سایزر، میکس، مسترینگ و حقوق نشر…",
    en: "Persian Radif, synthesis, mixing, mastering & music-rights essentials only",
  },
  spotlightBadgeLabel: {
    fa: "تخصصی موسیقی و استودیو",
    en: "Studio & Radif",
  },
};
