import type { LearningPath } from "../../schema";
import { readingLabReportsZeroPath } from "./reading-lab-reports-zero";
import { humanBodySystemsMapPath } from "./human-body-systems-map";
import { pharmacologyHowDrugsWorkPath } from "./pharmacology-how-drugs-work";
import { immuneSystemVaccinesMicrobesPath } from "./immune-system-vaccines-microbes";
import { readingMedicalStudiesEbmPath } from "./reading-medical-studies-ebm";
import { metabolismNutritionHormonesPath } from "./metabolism-nutrition-hormones";
import { neuroscienceSleepStressPath } from "./neuroscience-sleep-stress";
import { geneticsImagingSpecializedMedicinePath } from "./genetics-imaging-specialized-medicine";

/**
 * DATA INDEX — 8 Medicine, Health & Life Sciences Learning Paths (40 total stages).
 * Consumed by: src/data/medicine/index.ts & /domains/medicine/paths/*.
 */
export const medicineLearningPaths: LearningPath[] = [
  readingLabReportsZeroPath,
  humanBodySystemsMapPath,
  pharmacologyHowDrugsWorkPath,
  immuneSystemVaccinesMicrobesPath,
  readingMedicalStudiesEbmPath,
  metabolismNutritionHormonesPath,
  neuroscienceSleepStressPath,
  geneticsImagingSpecializedMedicinePath,
];

export function getMedicinePathBySlug(slug: string): LearningPath | undefined {
  return medicineLearningPaths.find((p) => p.slug === slug);
}
