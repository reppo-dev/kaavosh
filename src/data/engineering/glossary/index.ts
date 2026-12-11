import type { GlossaryTerm } from "../../schema";
import { engineeringGlossaryCategories } from "./categories";
import { engineeringTermsElectricityElectronics } from "./terms-electricity-electronics";
import { engineeringTermsPowerMechanics } from "./terms-power-mechanics";
import { engineeringTermsMaterialsThermal } from "./terms-materials-thermal";
import { engineeringTermsCadManufacturing } from "./terms-cad-manufacturing";
import { engineeringTermsEmbeddedRobotics } from "./terms-embedded-robotics";
import { engineeringTermsTestingProduct } from "./terms-testing-product";

/**
 * DATA BARREL — Mechanical, Electrical & Hardware Engineering Glossary (12 categories · 218 terms).
 * Consumed by: src/data/engineering/index.ts
 */
export { engineeringGlossaryCategories };

export const engineeringGlossaryTerms: GlossaryTerm[] = [
  ...engineeringTermsElectricityElectronics,
  ...engineeringTermsPowerMechanics,
  ...engineeringTermsMaterialsThermal,
  ...engineeringTermsCadManufacturing,
  ...engineeringTermsEmbeddedRobotics,
  ...engineeringTermsTestingProduct,
];
