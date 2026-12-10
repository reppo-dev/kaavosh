/**
 * DATA FILE — Culinary Arts, Food Science & Specialty Coffee Glossary Barrel (218 terms across 12 categories).
 * Consumed by: src/data/culinary/index.ts and /domains/culinary/glossary
 */
import type { GlossaryTerm } from "../../schema";
import { culinaryGlossaryCategories } from "./categories";
import { heatAndKnifeTerms } from "./terms-heat-knife";
import { flavorAndSaucesTerms } from "./terms-flavor-sauces";
import { chemistryAndBakingTerms } from "./terms-chemistry-baking";
import { fermentationAndWorldTerms } from "./terms-fermentation-world";
import { coffeeRoastAndBrewTerms } from "./terms-coffee-roast-brew";
import { sensoryAndModernistTerms } from "./terms-sensory-modernist";

export { culinaryGlossaryCategories };

export const culinaryGlossaryTerms: GlossaryTerm[] = [
  ...heatAndKnifeTerms,
  ...flavorAndSaucesTerms,
  ...chemistryAndBakingTerms,
  ...fermentationAndWorldTerms,
  ...coffeeRoastAndBrewTerms,
  ...sensoryAndModernistTerms,
];
