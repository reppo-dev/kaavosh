import type { LearningPath } from "../../schema";
import { musicTheoryHarmonyPath } from "./music-theory-harmony-from-zero";
import { rhythmEarSongwritingPath } from "./rhythm-ear-training-songwriting";
import { persianRadifDastgahPath } from "./persian-radif-dastgah-modes";
import { homeStudioRecordingPath } from "./home-studio-recording-microphones";
import { dawMidiProductionPath } from "./daw-midi-modern-beatmaking";
import { synthesisSoundDesignPath } from "./synthesis-sound-design-foley";
import { mixingEqCompressionPath } from "./mixing-eq-compression-depth";
import { masteringLiveReleasePath } from "./mastering-loudness-live-release";

/**
 * DATA BARREL — Music Theory, Persian Radif & Audio Production Learning Paths (8 paths, 40 stages).
 * Consumed by: src/data/music/index.ts
 */
export const musicLearningPaths: LearningPath[] = [
  musicTheoryHarmonyPath,
  rhythmEarSongwritingPath,
  persianRadifDastgahPath,
  homeStudioRecordingPath,
  dawMidiProductionPath,
  synthesisSoundDesignPath,
  mixingEqCompressionPath,
  masteringLiveReleasePath,
];
