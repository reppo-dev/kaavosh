/**
 * DATA FILE — Culinary Learning Paths Barrel (8 zero-to-ready paths, 40 stages).
 * Consumed by: src/data/culinary/index.ts and /domains/culinary/paths
 */
import type { LearningPath } from "../../schema";
import { kitchenFundamentalsHeatControlPath } from "./kitchen-fundamentals-heat-control";
import { flavorBuildingSaucesStocksPath } from "./flavor-building-sauces-stocks";
import { foodScienceChemistryCookingPath } from "./food-science-chemistry-cooking";
import { artisanBakingSourdoughPastryPath } from "./artisan-baking-sourdough-pastry";
import { fermentationKojiPreservationPath } from "./fermentation-koji-preservation";
import { specialtyCoffeeOriginsRoastingPath } from "./specialty-coffee-origins-roasting";
import { espressoPouroverExtractionSciencePath } from "./espresso-pourover-extraction-science";
import { persianCuisineModernistFoodSafetyPath } from "./persian-cuisine-modernist-food-safety";

export const culinaryLearningPaths: LearningPath[] = [
  kitchenFundamentalsHeatControlPath,
  flavorBuildingSaucesStocksPath,
  foodScienceChemistryCookingPath,
  artisanBakingSourdoughPastryPath,
  fermentationKojiPreservationPath,
  specialtyCoffeeOriginsRoastingPath,
  espressoPouroverExtractionSciencePath,
  persianCuisineModernistFoodSafetyPath,
];
