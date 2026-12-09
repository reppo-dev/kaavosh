import type { InterviewField } from "../../schema";
import { visualCompositionColorTrack } from "./visual-composition-color";
import { typographyReadabilityCraftTrack } from "./typography-readability-craft";
import { uxResearchUsabilityTrack } from "./ux-research-usability";
import { interactionLawsUiPatternsTrack } from "./interaction-laws-ui-patterns";
import { designSystemsHandoffTrack } from "./design-systems-handoff";
import { accessibilityRtlInclusiveTrack } from "./accessibility-rtl-inclusive";
import { brandingPrintMotionTrack } from "./branding-print-motion";
import { architectureIndustrialVernacularTrack } from "./architecture-industrial-vernacular";

/**
 * DATA INDEX — 8 Design, UX, Graphic Arts & Architecture Question Tracks (120 Qs total; 15 each, 5/5/5 split).
 * Consumed by: src/data/design/index.ts & /domains/design/questions/*.
 */
export const designQuestionFields: InterviewField[] = [
  visualCompositionColorTrack,
  typographyReadabilityCraftTrack,
  uxResearchUsabilityTrack,
  interactionLawsUiPatternsTrack,
  designSystemsHandoffTrack,
  accessibilityRtlInclusiveTrack,
  brandingPrintMotionTrack,
  architectureIndustrialVernacularTrack,
];

export function getDesignQuestionField(slug: string): InterviewField | undefined {
  return designQuestionFields.find((f) => f.slug === slug);
}
