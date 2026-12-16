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

/**
 * Standard ergonomic left-hand chord voicings (all safely inside Casio LK-280 C2–B3 range).
 */
const LH_CHORDS = {
  Am:  ['A2', 'E3', 'A3', 'C4'],
  A:   ['A2', 'E3', 'A3', 'C#4'],
  Bm:  ['B2', 'F#3', 'B3', 'D4'],
  B7:  ['B2', 'F#3', 'A3', 'D#4'],
  C:   ['C3', 'G3', 'C4', 'E4'],
  Cm:  ['C3', 'G3', 'C4', 'Eb4'],
  D:   ['D3', 'A3', 'D4', 'F#4'],
  Dm:  ['D3', 'A3', 'D4', 'F4'],
  E:   ['E2', 'B2', 'E3', 'G#3'],
  E7:  ['E2', 'B2', 'D3', 'G#3'],
  Em:  ['E2', 'B2', 'E3', 'G3'],
  F:   ['F2', 'C3', 'F3', 'A3'],
  Fm:  ['F2', 'C3', 'F3', 'Ab3'],
  G:   ['G2', 'D3', 'G3', 'B3'],
  Gm:  ['G2', 'D3', 'G3', 'Bb3'],
  Bb:  ['Bb2', 'F3', 'Bb3', 'D4'],
  Eb:  ['Eb3', 'Bb3', 'Eb4', 'G4'],
  Ab:  ['Ab2', 'Eb3', 'Ab3', 'C4'],
  'F#m': ['F#2', 'C#3', 'F#3', 'A3'],
  'C#m': ['C#3', 'G#3', 'C#4', 'E4'],
};

/**
 * Expand a chord progression into idiomatic piano left-hand accompaniment tuples.
 * Each chord spec is `[chordName, beats]` (e.g. `['Am', 4]` or `['Am', 3]`).
 */
export function buildLeftAccomp(progression, style = 'arpeggio') {
  const out = [];
  for (const [chordName, rawBeats] of progression) {
    const v = LH_CHORDS[chordName] || LH_CHORDS.C;
    const [root, fifth, oct, third] = v;
    const beats = Number(rawBeats) || 4;

    if (style === 'waltz') {
      // 3/4 Oom-Pah-Pah waltz (Grechuta, Niech żyje bal, Mury, Baranek, Dumka)
      let rem = beats;
      while (rem >= 3) {
        out.push([root, 1, 5, 76], [[fifth, oct], 1, [2, 1], 66], [[fifth, oct], 1, [2, 1], 64]);
        rem -= 3;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    } else if (style === 'hiphop') {
      // Iconic Polish hip-hop piano loop feel (Jeden Osiem L, Paktofonika, Sobel, Gibbs)
      let rem = beats;
      while (rem >= 4) {
        out.push(
          [root, 1.5, 5, 80],
          [fifth, 0.5, 2, 70],
          [oct, 1, 1, 74],
          [[fifth, oct], 1, [2, 1], 68]
        );
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 78], [[fifth, oct], 1, [2, 1], 70]);
        rem -= 2;
      }
      if (rem > 0) out.push([root, rem, 5, 72]);
    } else if (style === 'rock') {
      // Driving Polish 80s/90s rock piano pulse (Perfect, Lady Pank, Kult, Republika, Maanam)
      let rem = beats;
      while (rem >= 4) {
        out.push(
          [[root, fifth], 1, [5, 1], 80],
          [[root, fifth], 1, [5, 1], 70],
          [[root, oct], 1, [5, 1], 76],
          [[root, fifth], 1, [5, 1], 72]
        );
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([[root, fifth], 1, [5, 1], 78], [[root, fifth], 1, [5, 1], 70]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 74]);
    } else if (style === 'tango') {
      // Sharp staccato tango rhythm (Takie tango, Biała flaga)
      let rem = beats;
      while (rem >= 4) {
        out.push(
          [root, 1.5, 5, 82, 0.65],
          [fifth, 0.5, 2, 72, 0.6],
          [oct, 1, 1, 78, 0.6],
          [fifth, 1, 2, 74, 0.6]
        );
        rem -= 4;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 76, 0.7]);
    } else if (style === 'ballad') {
      // Flowing emotional ballad arpeggio (Kortez, List do M., Zawsze tam gdzie ty, Ostatnia nadzieja)
      let rem = beats;
      while (rem >= 4) {
        out.push([root, 1, 5, 76], [fifth, 1, 2, 68], [oct, 1, 1, 70], [fifth, 1, 2, 66]);
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 74], [fifth, 1, 2, 68]);
        rem -= 2;
      }
      if (rem > 0) out.push([root, rem, 5, 72]);
    } else if (style === 'pop') {
      // Modern Polish pop syncopated chord bed (sanah, Podsiadło, Męskie Granie, Mrozu)
      let rem = beats;
      while (rem >= 4) {
        out.push([root, 1.5, 5, 78], [[fifth, oct], 1.5, [2, 1], 70], [fifth, 1, 2, 68]);
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 76], [[fifth, oct], 1, [2, 1], 70]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    } else if (style === 'reggae') {
      // Off-beat reggae skank (Bednarek)
      let rem = beats;
      while (rem >= 4) {
        out.push([root, 1, 5, 78], [[fifth, oct], 1, [2, 1], 72, 0.5], [root, 1, 5, 74], [[fifth, oct], 1, [2, 1], 72, 0.5]);
        rem -= 4;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    } else {
      // Classic smooth broken arpeggio
      let rem = beats;
      while (rem >= 4) {
        out.push([root, 0.5, 5, 76], [fifth, 0.5, 2, 66], [oct, 1, 1, 70], [fifth, 1, 2, 66], [third, 1, 1, 68]);
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 74], [[fifth, oct], 1, [2, 1], 68]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    }
  }
  return out;
}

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

export function decadeFromYear(year, category = '') {
  if (typeof year === 'number' && year > 0) {
    if (year >= 2020) return '2020–2026';
    if (year >= 2010) return '2010–2019';
    if (year >= 2000) return '2000–2009';
    if (year >= 1990) return 'Lata 90.';
    if (year >= 1980) return 'Lata 80.';
    if (year >= 1960) return 'Lata 60.–70.';
    return 'Klasyka i tradycja';
  }
  if (category === 'Kolędy polskie' || category === 'Klasyka' || category === 'Tradycyjne' || category === 'Polskie i Folk') {
    return 'Klasyka i tradycja';
  }
  return 'Klasyka i tradycja';
}

export function buildSong({
  id,
  title,
  artist,
  category,
  genre = null,
  year = null,
  decade = null,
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

  const resolvedGenre = genre || category || 'Klasyka';
  const resolvedDecade = decade || decadeFromYear(year, resolvedGenre);

  return {
    id,
    title,
    artist,
    category: resolvedGenre,
    genre: resolvedGenre,
    year,
    decade: resolvedDecade,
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
