/**
 * Complete Conservatory & Modern Piano Academy Curriculum:
 *  - 6 Progressive Mastery Stages (Poziom 1 Od zera -> Poziom 6 Jazz, Improwizacja i Dyplom)
 *  - 20 Structured Modules · 80 Complete Playable Interactive Lessons
 *  - Synthesizes Faber, Alfred, Hanon, Czerny (Op. 599/299), Burgmüller (Op. 100),
 *    J.S. Bach, Mozart/Clementi, F. Chopin, C. Debussy/E. Satie, ABRSM/RCM Gr. 1–8,
 *    Akademia Muzyczna (Fortepian) & Mark Levine "The Jazz Piano Book".
 *  - 100% playable on a 61-key Casio LK-280 (C2–C7, MIDI 36–96) with beat-synced BIG centered coaching cues.
 */

import { COURSE_STAGES, getActiveLessonCue } from './curriculum/lessonBuilder.js';
import { STAGE_1_MODULES } from './curriculum/stage1Foundations.js';
import { STAGE_2_MODULES } from './curriculum/stage2HandsChords.js';
import { STAGE_3_MODULES } from './curriculum/stage3TechniqueScales.js';
import { STAGE_4_MODULES } from './curriculum/stage4ClassicalMastery.js';
import { STAGE_5_MODULES } from './curriculum/stage5RomanticVirtuoso.js';
import { STAGE_6_MODULES } from './curriculum/stage6JazzModern.js';

export { COURSE_STAGES, getActiveLessonCue };

const STAGE_BY_ID = new Map(COURSE_STAGES.map((s) => [s.id, s]));

const RAW_MODULES = [
  ...STAGE_1_MODULES,
  ...STAGE_2_MODULES,
  ...STAGE_3_MODULES,
  ...STAGE_4_MODULES,
  ...STAGE_5_MODULES,
  ...STAGE_6_MODULES,
];

export const COURSE_MODULES = RAW_MODULES.map((m) => {
  const stage = STAGE_BY_ID.get(m.stageId) || COURSE_STAGES[0];
  return {
    ...m,
    stageNumber: stage.number,
    stageShortLabel: stage.shortLabel,
    stageTitle: stage.title,
    lessons: m.lessons.map((l) => ({
      ...l,
      stageId: m.stageId,
      stageNumber: stage.number,
      stageShortLabel: stage.shortLabel,
      stageTitle: stage.title,
      moduleId: m.id,
      moduleNumber: m.number,
      moduleTitle: m.title,
      modulePedagogyRef: m.pedagogyRef || '',
    })),
  };
});

export const ALL_LESSONS = COURSE_MODULES.flatMap((m) => m.lessons);
