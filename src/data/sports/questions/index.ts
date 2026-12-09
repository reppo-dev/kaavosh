/**
 * Consumed by: src/data/sports/index.ts → /domains/sports/questions
 */
import type { InterviewField } from '../../schema';
import { footballMatchReadingField } from './football-match-reading';
import { basketballVolleyballRacquetField } from './basketball-volleyball-racquet';
import { strengthConditioningField } from './strength-conditioning-myths';
import { endurancePhysiologyField } from './endurance-physiology-nutrition';
import { combatFencingField } from './combat-fencing-officiating';
import { aquaticsWinterField } from './aquatics-winter-olympics';
import { motorsportF1CyclingField } from './motorsport-f1-cycling';
import { lesserKnownWorldSportsField } from './lesser-known-world-sports';

export const sportsQuestionFields: InterviewField[] = [
  footballMatchReadingField,
  basketballVolleyballRacquetField,
  strengthConditioningField,
  endurancePhysiologyField,
  combatFencingField,
  aquaticsWinterField,
  motorsportF1CyclingField,
  lesserKnownWorldSportsField,
];
