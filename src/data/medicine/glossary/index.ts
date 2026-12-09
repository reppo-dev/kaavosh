import type { GlossaryCategory, GlossaryTerm } from "../../schema";
import { medicineGlossaryCategories } from "./categories";
import { medicineTermsAnatomyLabs } from "./terms-anatomy-labs";
import { medicineTermsPharmaCardio } from "./terms-pharma-cardio";
import { medicineTermsImmuneNeuro } from "./terms-immune-neuro";
import { medicineTermsMetabEbm } from "./terms-metab-ebm";
import { medicineTermsImagingGenetics } from "./terms-imaging-genetics";
import { medicineTermsEmergencyNiche } from "./terms-emergency-niche";

/**
 * DATA INDEX — Medicine, Health & Life Sciences Glossary (218 bilingual terms across 12 categories).
 * Consumed by: src/data/medicine/index.ts & /domains/medicine/glossary.
 */
export { medicineGlossaryCategories };

export const medicineGlossaryTerms: GlossaryTerm[] = [
  ...medicineTermsAnatomyLabs,
  ...medicineTermsPharmaCardio,
  ...medicineTermsImmuneNeuro,
  ...medicineTermsMetabEbm,
  ...medicineTermsImagingGenetics,
  ...medicineTermsEmergencyNiche,
];

export const medicineTermByName: Map<string, GlossaryTerm> = new Map(
  medicineGlossaryTerms.map((t) => [t.term, t]),
);

export const medicineCategoryById: Map<string, GlossaryCategory> = new Map(
  medicineGlossaryCategories.map((c) => [c.id, c]),
);
