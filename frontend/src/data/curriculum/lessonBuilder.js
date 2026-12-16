/**
 * Complete Conservatory Piano Curriculum Builder & Live Coaching Cue Resolver.
 *
 * Synthesizes international piano pedagogy standards:
 *  - Faber Adult Piano Adventures & Alfred's Basic Adult Piano Course (Ergonomics, Chords, Inversions, Pedal)
 *  - Szkoła Muzyczna I i II stopnia / ABRSM & RCM Grades 1–8 (Scales, Arpeggios, Sight-Reading, Classical Forms)
 *  - Akademia Muzyczna (Hanon, Czerny Op. 599/299, Burgmüller Op. 100, J.S. Bach Polyphony, Chopin Bel Canto & Rubato)
 *  - Mark Levine "The Jazz Piano Book" & Contemporary Pop/Film Comping (II-V-I, Rootless Voicings, Modes, Blues)
 */

import { buildSong } from '../songBuilder.js';

export const COURSE_STAGES = Object.freeze([
  {
    id: 'stage-1',
    number: 1,
    shortLabel: '1 · Od zera',
    title: 'Poziom 1 — Fundamenty, Aparat Gry i Rytm',
    subtitle: 'Orientacja na klawiaturze, zdrowa pozycja dłoni, legato/staccato i pewne poczucie pulsu.',
    pedagogyRef: 'Faber / Alfred Poziom 1 · Szkoła Muzyczna kl. I',
    difficulty: 1,
  },
  {
    id: 'stage-2',
    number: 2,
    shortLabel: '2 · Lewa i akordy',
    title: 'Poziom 2 — Lewa Ręka, Akordy i Podkładanie Kciuka',
    subtitle: 'Koordynacja obu rąk, podstawowe trójdźwięki I–IV–V–vi, pierwsze gamy i czarne klawisze.',
    pedagogyRef: 'Alfred / Faber Poziom 2 · ABRSM Grade 1–2',
    difficulty: 2,
  },
  {
    id: 'stage-3',
    number: 3,
    shortLabel: '3 · Technika i gamy',
    title: 'Poziom 3 — Technika Klasyczna, Hanon, Gamy i Przewroty',
    subtitle: 'Niezależność palców (Hanon), rotacja nadgarstka (Taubman), gamy durowe/molowe i akompaniament.',
    pedagogyRef: 'Hanon · Czerny Op. 599 · Szkoła Muzyczna I st. · ABRSM Gr. 3–4',
    difficulty: 2,
  },
  {
    id: 'stage-4',
    number: 4,
    shortLabel: '4 · Klasyka i Bach',
    title: 'Poziom 4 — Polifonia Bacha, Etiudy i Forma Klasyczna',
    subtitle: 'Kontrapunkt dwugłosowy, etiudy melodyczne Burgmüllera i biegłościowe Czernego, sonatiny i koło kwintowe.',
    pedagogyRef: 'J.S. Bach · Burgmüller Op. 100 · Czerny Op. 299 · Mozart · ABRSM Gr. 5–6',
    difficulty: 3,
  },
  {
    id: 'stage-5',
    number: 5,
    shortLabel: '5 · Chopin i wirtuozeria',
    title: 'Poziom 5 — Romantyzm, Chopin, Polirytmia i Impresjonizm',
    subtitle: 'Śpiewna kantylena (bel canto), polirytmia 3 na 2 i 4 na 3, podwójne tercje, pedał i barwa dźwięku.',
    pedagogyRef: 'Akademia Muzyczna · F. Chopin · C. Debussy · ABRSM Grade 7–8',
    difficulty: 4,
  },
  {
    id: 'stage-6',
    number: 6,
    shortLabel: '6 · Jazz i współczesność',
    title: 'Poziom 6 — Harmonia Jazzowa, Blues, Improwizacja i Dyplom',
    subtitle: 'Blues 12-taktowy, II–V–I, Rootless Voicings A/B, skale modalne, pop/film comping i egzamin dyplomowy.',
    pedagogyRef: 'Mark Levine „The Jazz Piano Book” · Berklee · Egzamin Dyplomowy',
    difficulty: 4,
  },
]);

const START_OFFSET_SEC = 0.6;

/**
 * Compile a complete interactive piano lesson with beat-synced BIG centered coaching cues.
 */
export function buildLesson({
  id,
  exerciseId = null,
  moduleNumber,
  title,
  exerciseTitle = null,
  durationLabel = '4 min',
  handMode = 'both', // 'right' | 'left' | 'both'
  difficulty = 1,
  bpm = 84,
  timeSignature = [4, 4],
  keySignature = 'C-dur',
  bookRef = 'Akademia Piano Studio',
  handSetup = 'Ułóż dłonie swobodnie, zaokrąglij palce 1–5.',
  techniqueFocus = 'Płynne legato i równy puls',
  startPrompt = '',
  tip = '',
  cues = [],
  right = [],
  left = [],
}) {
  const beatSec = 60 / bpm;
  const exercise = buildSong({
    id: exerciseId || `ex-${id.replace(/^l-/, '')}`,
    title: exerciseTitle || `Lekcja ${id.replace(/^l-/, '').replace('-', '.')} — ${title}`,
    artist: `Akademia · Moduł ${moduleNumber}`,
    category: 'Kurs',
    difficulty,
    bpm,
    timeSignature,
    keySignature,
    right,
    left,
  });

  const compiledCues = (cues || []).map((cue, idx) => {
    const beatFrom = Number(cue.beatFrom ?? 0);
    const beatTo = cue.beatTo !== undefined ? Number(cue.beatTo) : null;
    const fromSec = idx === 0 && beatFrom <= 0 ? -1.2 : Number((START_OFFSET_SEC + beatFrom * beatSec).toFixed(2));
    const toSec =
      beatTo !== null
        ? Number((START_OFFSET_SEC + beatTo * beatSec).toFixed(2))
        : Number((exercise.duration + 2).toFixed(2));
    return {
      fromSec,
      toSec,
      headline: cue.headline,
      detail: cue.detail || '',
      tone: cue.tone || 'brass', // 'brass' | 'steel' | 'sage' | 'ivory'
    };
  });

  // Fill any end gap smoothly if last cue didn't extend to song end
  if (compiledCues.length > 0) {
    const last = compiledCues[compiledCues.length - 1];
    if (last.toSec < exercise.duration + 1) {
      last.toSec = Number((exercise.duration + 1.5).toFixed(2));
    }
  }

  return {
    id,
    title,
    durationLabel,
    handMode,
    difficulty,
    bookRef,
    handSetup,
    techniqueFocus,
    startPrompt: startPrompt || title,
    tip,
    cues: compiledCues,
    exercise,
  };
}

/**
 * Resolve the active live centered coaching cue for the current playback position.
 */
export function getActiveLessonCue(lesson, currentTimeSec = 0) {
  if (!lesson || !Array.isArray(lesson.cues) || lesson.cues.length === 0) return null;
  const t = Number(currentTimeSec) || 0;
  for (let i = lesson.cues.length - 1; i >= 0; i--) {
    const c = lesson.cues[i];
    if (t >= c.fromSec && t <= c.toSec) {
      return c;
    }
  }
  return lesson.cues[0];
}
