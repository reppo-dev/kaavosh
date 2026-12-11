/**
 * DATA BUNDLE — Mechanical, Electrical & Hardware Engineering Domain (Live).
 * Connects all 4 pillars (218 Glossary Terms, 8 Learning Paths, 120 Questions, 8 Interactive Explainers)
 * into Kaavosh's universal DomainContentBundle registry.
 * Consumed by: src/data/domains/bundles.ts and /domains/engineering/*
 */
import type { DomainContentBundle, ExplainerGroupConfig, VisualKind } from "../schema";
import { engineeringGlossaryCategories, engineeringGlossaryTerms } from "./glossary";
import { engineeringLearningPaths } from "./paths";
import { engineeringQuestionFields } from "./questions";

export const ENGINEERING_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "engineering-circuits-power-mechanics",
    label: {
      fa: "قانون اهم و توان DC، شکل موج PWM، منحنی تنش-کرنش مواد و نسبت دنده و گشتاور",
      en: "Ohm's Law & DC power, PWM duty cycle, material stress-strain curve & torque gear ratios",
    },
    accent: "lime",
    ids: [
      "ohms-law-power-circuit",
      "pwm-duty-cycle-signals",
      "stress-strain-materials",
      "torque-gear-ratio-mechanics",
    ],
  },
  {
    id: "engineering-control-thermal-hardware",
    label: {
      fa: "پاسخ پلهٔ PID، پشتهٔ مقاومت حرارتی، انطباق و تلرانس GD&T و چرخهٔ تولید EVT/DVT/PVT",
      en: "PID step response, thermal resistance stack, GD&T fits & stack-up, and EVT/DVT/PVT launch gates",
    },
    accent: "cyan",
    ids: [
      "pid-control-loop-response",
      "heat-transfer-thermal-stack",
      "gdt-tolerance-fit-stackup",
      "hardware-evt-dvt-pvt-pipeline",
    ],
  },
];

export const ENGINEERING_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  ENGINEERING_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const engineeringBundle: DomainContentBundle = {
  domainSlug: "engineering",
  glossaryTerms: engineeringGlossaryTerms,
  glossaryCategories: engineeringGlossaryCategories,
  learningPaths: engineeringLearningPaths,
  questionFields: engineeringQuestionFields,
  explainerIds: ENGINEERING_EXPLAINER_IDS,
  explainerGroups: ENGINEERING_EXPLAINER_GROUPS,
  questionLevelLabels: {
    junior: { fa: "پایه", en: "Foundations" },
    mid: { fa: "کاربردی", en: "Practical" },
    senior: { fa: "تخصصی", en: "Advanced" },
  },
  enableSpotlightFilter: true,
  spotlightFilterLabel: {
    fa: "فقط مفاهیم تخصصی PCB، الکترونیک قدرت، GD&T، سیستم‌های نهفته، PID و تولید محصول…",
    en: "PCB layout, power electronics, GD&T, embedded systems, PID & hardware DFM essentials only",
  },
  spotlightBadgeLabel: {
    fa: "تخصصی مهندسی و سخت‌افزار",
    en: "Hardware & Lab Pro",
  },
};
