/**
 * Beat-accurate musical song builder for curated songs and interactive course exercises.
 *
 * Track event tuple format:
 *   [noteOrChordOrNull, beats, fingerOrFingers?, velocity?, gateRatio?]
 * Examples:
 *   ['C4', 1, 1]                    -> C4 quarter note, finger 1
 *   [['C3', 'E3', 'G3'], 2, [5,3,1]] -> C major triad half note
 *   [null, 1]                       -> quarter rest
 */

import { noteToMidi } from '../utils/musicTheory.js';

function compileTrack(events, hand, bpm, startOffsetSec = 0.6) {
  const beatSec = 60 / bpm;
  let cursorBeats = 0;
  const out = [];

  for (const ev of events || []) {
    const [target, beats, fingerSpec = 0, vel = hand === 'right' ? 88 : 74, gate = 0.9] = ev;
    const durBeats = Number(beats) || 1;
    if (target !== null && target !== undefined && target !== 'R') {
      const start = startOffsetSec + cursorBeats * beatSec;
      const duration = Math.max(0.08, durBeats * beatSec * gate);
      const pitches = Array.isArray(target) ? target : [target];
      const fingers = Array.isArray(fingerSpec) ? fingerSpec : pitches.map(() => fingerSpec);

      pitches.forEach((p, idx) => {
        const midi = typeof p === 'number' ? p : noteToMidi(p);
        out.push({
          pitch: midi,
          start: Number(start.toFixed(4)),
          duration: Number(duration.toFixed(4)),
          end: Number((start + duration).toFixed(4)),
          velocity: vel,
          hand,
          finger: fingers[idx] || 0,
        });
      });
    }
    cursorBeats += durBeats;
  }

  return out;
}

export function buildSong({
  id,
  title,
  artist,
  category,
  difficulty = 1,
  bpm = 100,
  timeSignature = [4, 4],
  keySignature = 'C-dur',
  description = '',
  sections = [],
  right = [],
  left = [],
}) {
  const beatSec = 60 / bpm;
  const startOffsetSec = 0.6;
  const notes = [
    ...compileTrack(right, 'right', bpm, startOffsetSec),
    ...compileTrack(left, 'left', bpm, startOffsetSec),
  ].sort((a, b) => a.start - b.start || a.pitch - b.pitch);

  const duration = notes.reduce((mx, n) => Math.max(mx, n.end), 0);
  const compiledSections =
    sections.length > 0
      ? sections.map((s) => ({
          label: s.label,
          time: Number((startOffsetSec + (s.beat || 0) * beatSec).toFixed(2)),
        }))
      : [{ label: 'Początek', time: 0 }];

  return {
    id,
    title,
    artist,
    category,
    source: 'curated',
    difficulty,
    bpm,
    timeSignature,
    keySignature,
    duration: Number(duration.toFixed(2)),
    description,
    sections: compiledSections,
    notes,
  };
}
