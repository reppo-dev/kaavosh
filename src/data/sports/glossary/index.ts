import type { GlossaryTerm } from "../../schema";
import { sportsGlossaryCategories } from "./categories";
import { sportsBallRacquetTerms } from "./terms-ball-racquet";
import { sportsWaterWinterTerms } from "./terms-water-winter";
import { sportsCombatPrecisionTerms } from "./terms-combat-precision";
import { sportsTrackMotorsportTerms } from "./terms-track-motorsport";
import { sportsNicheArisfTerms } from "./terms-niche-arisf";
import { sportsPhysiologyRulesTerms } from "./terms-physiology-rules";

/**
 * BARREL — Sports & Exercise Science Glossary (224 bilingual terms across 12 categories).
 * Covers Football, Basketball/Volleyball/Handball/Rugby, Racquet sports, Aquatics/Freediving,
 * Winter Olympics, Combat/Grappling, Fencing/Archery/Pentathlon, Track/Weightlifting/Cycling,
 * Lesser-Known/ARISF World Sports, F1 Motorsport, Exercise Physiology, and Nutrition/Officiating.
 */
export { sportsGlossaryCategories };

export const sportsGlossaryTerms: GlossaryTerm[] = [
  ...sportsBallRacquetTerms,
  ...sportsWaterWinterTerms,
  ...sportsCombatPrecisionTerms,
  ...sportsTrackMotorsportTerms,
  ...sportsNicheArisfTerms,
  ...sportsPhysiologyRulesTerms,
];
