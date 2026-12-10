/**
 * DATA FILE — Culinary Questions Barrel (8 tracks × 15 questions = 120 bilingual Qs).
 * Consumed by: src/data/culinary/index.ts and /domains/culinary/questions
 */
import type { InterviewField } from "../../schema";
import { heatMaillardKnifePrepField } from "./heat-maillard-knife-prep";
import { flavorSaltAcidEmulsionsField } from "./flavor-salt-acid-emulsions";
import { meatEggsStarchesScienceField } from "./meat-eggs-starches-science";
import { bakingSourdoughChocolatePastryField } from "./baking-sourdough-chocolate-pastry";
import { fermentationPreservationSafetyField } from "./fermentation-preservation-safety";
import { coffeeAgronomyProcessingRoastField } from "./coffee-agronomy-processing-roast";
import { espressoPouroverTroubleshootingField } from "./espresso-pourover-troubleshooting";
import { waterChemistryPersianModernistField } from "./water-chemistry-persian-modernist";

export const culinaryQuestionFields: InterviewField[] = [
  heatMaillardKnifePrepField,
  flavorSaltAcidEmulsionsField,
  meatEggsStarchesScienceField,
  bakingSourdoughChocolatePastryField,
  fermentationPreservationSafetyField,
  coffeeAgronomyProcessingRoastField,
  espressoPouroverTroubleshootingField,
  waterChemistryPersianModernistField,
];
