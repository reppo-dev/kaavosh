/**
 * Consumed by: src/data/sports/index.ts → /domains/sports/paths
 */
import type { LearningPath } from '../../schema';
import { footballTacticsPath } from './football-tactics-analytics';
import { strengthHypertrophyPath } from './strength-hypertrophy';
import { runningEndurancePath } from './running-endurance-triathlon';
import { courtBallTacticsPath } from './court-ball-tactics';
import { combatGrapplingPath } from './combat-grappling';
import { aquaticsWinterPath } from './aquatics-winter-olympics';
import { precisionMotorsportPath } from './precision-motorsport';
import { lesserKnownSportsPath } from './lesser-known-sports';

export const sportsLearningPaths: LearningPath[] = [
  footballTacticsPath,
  strengthHypertrophyPath,
  runningEndurancePath,
  courtBallTacticsPath,
  combatGrapplingPath,
  aquaticsWinterPath,
  precisionMotorsportPath,
  lesserKnownSportsPath,
];
