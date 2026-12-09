import type { GlossaryCategory, GlossaryTerm } from "../../schema";
import { designGlossaryCategories } from "./categories";
import { termsCompositionType } from "./terms-composition-type";
import { termsColorUx } from "./terms-color-ux";
import { termsInteractionSystems } from "./terms-interaction-systems";
import { termsA11yBrand } from "./terms-a11y-brand";
import { termsMotionArch } from "./terms-motion-arch";
import { termsIndustrialCraft } from "./terms-industrial-craft";

export { designGlossaryCategories };

export const designGlossaryTerms: GlossaryTerm[] = [
  ...termsCompositionType,
  ...termsColorUx,
  ...termsInteractionSystems,
  ...termsA11yBrand,
  ...termsMotionArch,
  ...termsIndustrialCraft,
];

export const designTermByName: Record<string, GlossaryTerm> = Object.fromEntries(
  designGlossaryTerms.map((t) => [t.term, t]),
);

export const designCategoryById: Record<string, GlossaryCategory> = Object.fromEntries(
  designGlossaryCategories.map((c) => [c.id, c]),
);
