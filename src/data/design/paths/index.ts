import type { LearningPath } from "../../schema";
import { visualDesignFundamentalsPath } from "./visual-design-fundamentals";
import { typographyEditorialCraftPath } from "./typography-editorial-craft";
import { uxResearchProductThinkingPath } from "./ux-research-product-thinking";
import { uiInteractionPrototypingPath } from "./ui-interaction-prototyping";
import { designSystemsTokensCraftPath } from "./design-systems-tokens-craft";
import { accessibilityInclusiveDesignPath } from "./accessibility-inclusive-design";
import { brandingGraphicPrintCraftPath } from "./branding-graphic-print-craft";
import { architectureSpatialIndustrialPath } from "./architecture-spatial-industrial";

/**
 * DATA INDEX — 8 Design, UX, Graphic Arts & Architecture Learning Paths (40 total stages).
 * Consumed by: src/data/design/index.ts & /domains/design/paths/*.
 */
export const designLearningPaths: LearningPath[] = [
  visualDesignFundamentalsPath,
  typographyEditorialCraftPath,
  uxResearchProductThinkingPath,
  uiInteractionPrototypingPath,
  designSystemsTokensCraftPath,
  accessibilityInclusiveDesignPath,
  brandingGraphicPrintCraftPath,
  architectureSpatialIndustrialPath,
];

export function getDesignPathBySlug(slug: string): LearningPath | undefined {
  return designLearningPaths.find((p) => p.slug === slug);
}
