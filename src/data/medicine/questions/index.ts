import type { InterviewField } from "../../schema";
import { labReportsBiomarkersTrack } from "./lab-reports-biomarkers";
import { pharmacologyMedicationsTrack } from "./pharmacology-medications";
import { heartLungsCirculationTrack } from "./heart-lungs-circulation";
import { immunityInfectionsVaccinesTrack } from "./immunity-infections-vaccines";
import { metabolismNutritionHormonesTrack } from "./metabolism-nutrition-hormones";
import { brainSleepNervousSystemTrack } from "./brain-sleep-nervous-system";
import { clinicalStudiesEvidenceTrack } from "./clinical-studies-evidence";
import { geneticsImagingSpecializedTrack } from "./genetics-imaging-specialized";

/**
 * DATA INDEX — 8 Medicine, Health & Life Sciences Real Question Tracks (120 Qs total; 15 each, 5/5/5 split).
 * Consumed by: src/data/medicine/index.ts & /domains/medicine/questions/*.
 */
export const medicineQuestionFields: InterviewField[] = [
  labReportsBiomarkersTrack,
  pharmacologyMedicationsTrack,
  heartLungsCirculationTrack,
  immunityInfectionsVaccinesTrack,
  metabolismNutritionHormonesTrack,
  brainSleepNervousSystemTrack,
  clinicalStudiesEvidenceTrack,
  geneticsImagingSpecializedTrack,
];

export function getMedicineQuestionField(slug: string): InterviewField | undefined {
  return medicineQuestionFields.find((f) => f.slug === slug);
}
