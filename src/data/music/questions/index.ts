import type { InterviewField } from "../../schema";
import { theoryHarmonyQuestions } from "./theory-harmony-chords-modes";
import { rhythmEarMelodyQuestions } from "./rhythm-ear-training-melody";
import { persianRadifQuestions } from "./persian-radif-instruments-fusion";
import { acousticsRecordingQuestions } from "./acoustics-recording-microphones";
import { dawMidiProductionQuestions } from "./daw-midi-sampling-arrangement";
import { synthesisSoundDesignQuestions } from "./synthesis-sound-design-waveforms";
import { mixingEqCompressionQuestions } from "./mixing-eq-compression-space";
import { masteringLiveRightsQuestions } from "./mastering-lufs-live-music-rights";

/**
 * DATA BARREL — Music Theory, Performance, Persian Radif & Audio Production Question Bank (8 tracks · 120 Qs).
 * Consumed by: src/data/music/index.ts
 */
export const musicQuestionFields: InterviewField[] = [
  theoryHarmonyQuestions,
  rhythmEarMelodyQuestions,
  persianRadifQuestions,
  acousticsRecordingQuestions,
  dawMidiProductionQuestions,
  synthesisSoundDesignQuestions,
  mixingEqCompressionQuestions,
  masteringLiveRightsQuestions,
];
