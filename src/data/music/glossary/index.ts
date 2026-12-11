import type { GlossaryTerm } from "../../schema";
import { musicGlossaryCategories } from "./categories";
import { musicTermsTheoryRhythm } from "./terms-theory-rhythm";
import { musicTermsMelodyInstruments } from "./terms-melody-instruments";
import { musicTermsPersianAcoustics } from "./terms-persian-acoustics";
import { musicTermsRecordingDaw } from "./terms-recording-daw";
import { musicTermsSynthesisMixing } from "./terms-synthesis-mixing";
import { musicTermsMasteringLive } from "./terms-mastering-live";

/**
 * DATA BARREL — Music Theory, Persian Radif & Audio Production Glossary (218 terms, 12 categories).
 * Consumed by: src/data/music/index.ts
 */
export { musicGlossaryCategories };

export const musicGlossaryTerms: GlossaryTerm[] = [
  ...musicTermsTheoryRhythm,
  ...musicTermsMelodyInstruments,
  ...musicTermsPersianAcoustics,
  ...musicTermsRecordingDaw,
  ...musicTermsSynthesisMixing,
  ...musicTermsMasteringLive,
];
