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
 * WeakMap preserving compact raw score inputs for every compiled song (non-enumerable,
 * zero impact on JSON serialization or existing song consumers) so the multi-tier
 * arrangement engine can derive faithful graded tiers without mutating base songs.
 */
export const RAW_SONG_SOURCES = new WeakMap();
export const RAW_SONG_SOURCES_BY_ID = new Map();

/**
 * Standard ergonomic left-hand chord voicings (all safely inside Casio LK-280 C2–E4 range).
 * Tuple: [root, fifth, octave, third, seventhOrColor?]
 */
export const LH_CHORDS = {
  // Minor triads
  Am:    ['A2', 'E3', 'A3', 'C4', 'G3'],
  Bm:    ['B2', 'F#3', 'B3', 'D4', 'A3'],
  Bbm:   ['Bb2', 'F3', 'Bb3', 'Db4', 'Ab3'],
  Cm:    ['C3', 'G3', 'C4', 'Eb4', 'Bb3'],
  'C#m': ['C#3', 'G#3', 'C#4', 'E4', 'B3'],
  Dm:    ['D3', 'A3', 'D4', 'F4', 'C4'],
  'D#m': ['D#3', 'A#3', 'D#4', 'F#4', 'C#4'],
  Ebm:   ['Eb3', 'Bb3', 'Eb4', 'Gb4', 'Db4'],
  Em:    ['E2', 'B2', 'E3', 'G3', 'D3'],
  Fm:    ['F2', 'C3', 'F3', 'Ab3', 'Eb3'],
  'F#m': ['F#2', 'C#3', 'F#3', 'A3', 'E3'],
  Gm:    ['G2', 'D3', 'G3', 'Bb3', 'F3'],
  'G#m': ['G#2', 'D#3', 'G#3', 'B3', 'F#3'],
  Abm:   ['Ab2', 'Eb3', 'Ab3', 'B3', 'Gb3'],

  // Major triads
  A:     ['A2', 'E3', 'A3', 'C#4', 'G3'],
  Ab:    ['Ab2', 'Eb3', 'Ab3', 'C4', 'G3'],
  B:     ['B2', 'F#3', 'B3', 'D#4', 'A3'],
  Bb:    ['Bb2', 'F3', 'Bb3', 'D4', 'A3'],
  C:     ['C3', 'G3', 'C4', 'E4', 'B3'],
  'C#':  ['C#3', 'G#3', 'C#4', 'F4', 'B3'],
  D:     ['D3', 'A3', 'D4', 'F#4', 'C4'],
  Db:    ['Db3', 'Ab3', 'Db4', 'F4', 'C4'],
  E:     ['E2', 'B2', 'E3', 'G#3', 'D3'],
  Eb:    ['Eb3', 'Bb3', 'Eb4', 'G4', 'D4'],
  F:     ['F2', 'C3', 'F3', 'A3', 'E3'],
  'F#':  ['F#2', 'C#3', 'F#3', 'A#3', 'E3'],
  G:     ['G2', 'D3', 'G3', 'B3', 'F3'],
  Gb:    ['Gb2', 'Db3', 'Gb3', 'Bb3', 'F3'],

  // Dominant 7ths
  A7:    ['A2', 'E3', 'G3', 'C#4', 'G3'],
  Ab7:   ['Ab2', 'Eb3', 'Gb3', 'C4', 'Gb3'],
  B7:    ['B2', 'F#3', 'A3', 'D#4', 'A3'],
  Bb7:   ['Bb2', 'F3', 'Ab3', 'D4', 'Ab3'],
  C7:    ['C3', 'G3', 'Bb3', 'E4', 'Bb3'],
  'C#7': ['C#3', 'G#3', 'B3', 'F4', 'B3'],
  D7:    ['D3', 'A3', 'C4', 'F#4', 'C4'],
  E7:    ['E2', 'B2', 'D3', 'G#3', 'D3'],
  Eb7:   ['Eb3', 'Bb3', 'Db4', 'G4', 'Db4'],
  F7:    ['F2', 'C3', 'Eb3', 'A3', 'Eb3'],
  'F#7': ['F#2', 'C#3', 'E3', 'A#3', 'E3'],
  G7:    ['G2', 'D3', 'F3', 'B3', 'F3'],
  'G#7': ['G#2', 'D#3', 'F#3', 'C4', 'F#3'],

  // Minor 7ths & Major 7ths
  Am7:    ['A2', 'E3', 'G3', 'C4', 'G3'],
  Bm7:    ['B2', 'F#3', 'A3', 'D4', 'A3'],
  Cm7:    ['C3', 'G3', 'Bb3', 'Eb4', 'Bb3'],
  'C#m7': ['C#3', 'G#3', 'B3', 'E4', 'B3'],
  Dm7:    ['D3', 'A3', 'C4', 'F4', 'C4'],
  Em7:    ['E2', 'B2', 'D3', 'G3', 'D3'],
  Fm7:    ['F2', 'C3', 'Eb3', 'Ab3', 'Eb3'],
  'F#m7': ['F#2', 'C#3', 'E3', 'A3', 'E3'],
  Gm7:    ['G2', 'D3', 'F3', 'Bb3', 'F3'],
  Bbm7:   ['Bb2', 'F3', 'Ab3', 'Db4', 'Ab3'],
  Amaj7:  ['A2', 'E3', 'G#3', 'C#4', 'G#3'],
  Abmaj7: ['Ab2', 'Eb3', 'G3', 'C4', 'G3'],
  Bbmaj7: ['Bb2', 'F3', 'A3', 'D4', 'A3'],
  Cmaj7:  ['C3', 'G3', 'B3', 'E4', 'B3'],
  Dmaj7:  ['D3', 'A3', 'C#4', 'F#4', 'C#4'],
  Ebmaj7: ['Eb3', 'Bb3', 'D4', 'G4', 'D4'],
  Emaj7:  ['E2', 'B2', 'D#3', 'G#3', 'D#3'],
  Fmaj7:  ['F2', 'C3', 'E3', 'A3', 'E3'],
  Gmaj7:  ['G2', 'D3', 'F#3', 'B3', 'F#3'],

  // Suspended & Diminished & Augmented
  Asus2:  ['A2', 'E3', 'A3', 'B3', 'E3'],
  Asus4:  ['A2', 'E3', 'A3', 'D4', 'E3'],
  Csus2:  ['C3', 'G3', 'C4', 'D4', 'G3'],
  Csus4:  ['C3', 'G3', 'C4', 'F4', 'G3'],
  Dsus2:  ['D3', 'A3', 'D4', 'E4', 'A3'],
  Dsus4:  ['D3', 'A3', 'D4', 'G4', 'A3'],
  Esus4:  ['E2', 'B2', 'E3', 'A3', 'B2'],
  Gsus4:  ['G2', 'D3', 'G3', 'C4', 'D3'],
  Bdim:   ['B2', 'F3', 'B3', 'D4', 'A3'],
  'Bdim7':['B2', 'F3', 'Ab3', 'D4', 'Ab3'],
  'G#dim':['G#2', 'D3', 'G#3', 'B3', 'F3'],
  'C#dim':['C#3', 'G3', 'C#4', 'E4', 'Bb3'],
  'F#dim':['F#2', 'C3', 'F#3', 'A3', 'Eb3'],
  Edim:   ['E2', 'Bb2', 'E3', 'G3', 'Db3'],
  'G#dim7':['G#2', 'D3', 'F3', 'B3', 'F3'],
  'F#m7b5':['F#2', 'C3', 'E3', 'A3', 'E3'],
  Bm7b5:  ['B2', 'F3', 'A3', 'D4', 'A3'],
  Eaug:   ['E2', 'C3', 'E3', 'G#3', 'C3'],
  Caug:   ['C3', 'G#3', 'C4', 'E4', 'G#3'],

  // Common inversions / slash chords
  'Am/G': ['G2', 'E3', 'A3', 'C4', 'G3'],
  'Am/E': ['E2', 'C3', 'E3', 'A3', 'E3'],
  'Am/F#':['F#2', 'E3', 'A3', 'C4', 'E3'],
  'C/E':  ['E2', 'C3', 'G3', 'C4', 'E3'],
  'C/G':  ['G2', 'C3', 'G3', 'E3', 'C3'],
  'C/B':  ['B2', 'G3', 'C4', 'E4', 'G3'],
  'G/B':  ['B2', 'G3', 'B3', 'D4', 'G3'],
  'G/D':  ['D2', 'B2', 'D3', 'G3', 'B2'],
  'D/F#': ['F#2', 'D3', 'A3', 'D4', 'A3'],
  'D/A':  ['A2', 'F#3', 'A3', 'D4', 'F#3'],
  'F/C':  ['C2', 'A2', 'C3', 'F3', 'A2'],
  'F/A':  ['A2', 'F3', 'A3', 'C4', 'F3'],
  'Dm/F': ['F2', 'D3', 'A3', 'D4', 'A3'],
  'Dm/C': ['C3', 'A3', 'D4', 'F4', 'A3'],
  'E/G#': ['G#2', 'E3', 'B3', 'E4', 'B3'],
  'Em/B': ['B2', 'G3', 'B3', 'E4', 'G3'],
  'Em/D': ['D2', 'B2', 'E3', 'G3', 'B2'],
  'Em/G': ['G2', 'E3', 'B3', 'E4', 'B3'],
  'A/C#': ['C#2', 'A2', 'E3', 'A3', 'E3'],
  'Bb/D': ['D2', 'Bb2', 'F3', 'Bb3', 'F3'],
  'Eb/G': ['G2', 'Eb3', 'Bb3', 'Eb4', 'Bb3'],
  'F#m/E':['E2', 'C#3', 'F#3', 'A3', 'C#3'],
  'C#m/B':['B2', 'G#3', 'C#4', 'E4', 'G#3'],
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

    if (style === 'simple' || style === 'whole') {
      let rem = beats;
      while (rem >= 4) {
        out.push([root, 4, 5, 72]);
        rem -= 4;
      }
      if (rem >= 3) {
        out.push([root, 3, 5, 72]);
        rem -= 3;
      }
      if (rem >= 2) {
        out.push([root, 2, 5, 72]);
        rem -= 2;
      }
      if (rem > 0) out.push([root, rem, 5, 70]);
    } else if (style === 'waltz') {
      // 3/4 Oom-Pah-Pah waltz
      let rem = beats;
      while (rem >= 3) {
        out.push([root, 1, 5, 76], [[fifth, oct], 1, [2, 1], 66], [[fifth, oct], 1, [2, 1], 64]);
        rem -= 3;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    } else if (style === 'waltz_rich' || style === 'waltz_concert') {
      let rem = beats;
      while (rem >= 3) {
        if (style === 'waltz_concert') {
          out.push(
            [root, 0.5, 5, 82],
            [fifth, 0.5, 2, 68],
            [[fifth, oct, third], 1, [4, 2, 1], 72],
            [[fifth, oct, third], 0.5, [4, 2, 1], 68],
            [fifth, 0.5, 3, 66]
          );
        } else {
          out.push(
            [root, 1, 5, 78],
            [[fifth, oct, third], 1, [4, 2, 1], 68],
            [[fifth, oct, third], 1, [4, 2, 1], 66]
          );
        }
        rem -= 3;
      }
      if (rem > 0) out.push([[root, fifth, oct], rem, [5, 2, 1], 74]);
    } else if (style === 'hiphop' || style === 'hiphop_rich') {
      let rem = beats;
      while (rem >= 4) {
        if (style === 'hiphop_rich') {
          out.push(
            [[root, oct], 1, [5, 1], 84],
            [fifth, 0.5, 2, 70],
            [oct, 0.5, 1, 74],
            [[fifth, third], 0.5, [3, 1], 70],
            [root, 0.5, 5, 76],
            [[fifth, oct, third], 0.5, [4, 2, 1], 72],
            [fifth, 0.5, 2, 68]
          );
        } else {
          out.push(
            [root, 1.5, 5, 80],
            [fifth, 0.5, 2, 70],
            [oct, 1, 1, 74],
            [[fifth, oct], 1, [2, 1], 68]
          );
        }
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 78], [[fifth, oct], 1, [2, 1], 70]);
        rem -= 2;
      }
      if (rem > 0) out.push([root, rem, 5, 72]);
    } else if (style === 'rock' || style === 'rock_rich' || style === 'rock_concert') {
      let rem = beats;
      while (rem >= 4) {
        if (style === 'rock_concert') {
          out.push(
            [[root, oct], 0.5, [5, 1], 86],
            [fifth, 0.5, 2, 72],
            [[fifth, oct], 0.5, [2, 1], 76],
            [root, 0.5, 5, 74],
            [[root, fifth, oct], 0.5, [5, 2, 1], 84],
            [fifth, 0.5, 2, 72],
            [[fifth, oct, third], 0.5, [4, 2, 1], 78],
            [fifth, 0.5, 2, 70]
          );
        } else if (style === 'rock_rich') {
          out.push(
            [[root, fifth], 0.5, [5, 1], 82],
            [oct, 0.5, 1, 70],
            [[root, fifth], 0.5, [5, 2], 74],
            [fifth, 0.5, 2, 68],
            [[root, oct], 0.5, [5, 1], 80],
            [fifth, 0.5, 2, 70],
            [[root, fifth, oct], 1, [5, 2, 1], 76]
          );
        } else {
          out.push(
            [[root, fifth], 1, [5, 1], 80],
            [[root, fifth], 1, [5, 1], 70],
            [[root, oct], 1, [5, 1], 76],
            [[root, fifth], 1, [5, 1], 72]
          );
        }
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([[root, fifth], 1, [5, 1], 78], [[root, fifth], 1, [5, 1], 70]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 74]);
    } else if (style === 'tango' || style === 'tango_rich') {
      let rem = beats;
      while (rem >= 4) {
        if (style === 'tango_rich') {
          out.push(
            [[root, oct], 1.5, [5, 1], 86, 0.6],
            [fifth, 0.5, 2, 74, 0.55],
            [[fifth, oct, third], 1, [4, 2, 1], 80, 0.55],
            [fifth, 0.5, 2, 74, 0.55],
            [root, 0.5, 5, 78, 0.55]
          );
        } else {
          out.push(
            [root, 1.5, 5, 82, 0.65],
            [fifth, 0.5, 2, 72, 0.6],
            [oct, 1, 1, 78, 0.6],
            [fifth, 1, 2, 74, 0.6]
          );
        }
        rem -= 4;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 76, 0.7]);
    } else if (style === 'ballad' || style === 'ballad_rich' || style === 'ballad_concert') {
      let rem = beats;
      while (rem >= 4) {
        if (style === 'ballad_concert') {
          out.push(
            [root, 0.5, 5, 80],
            [fifth, 0.5, 3, 68],
            [oct, 0.5, 2, 72],
            [third, 0.5, 1, 74],
            [oct, 0.5, 2, 68],
            [fifth, 0.5, 3, 66],
            [[fifth, oct], 0.5, [2, 1], 72],
            [third, 0.5, 1, 70]
          );
        } else if (style === 'ballad_rich') {
          out.push(
            [root, 0.5, 5, 78],
            [fifth, 0.5, 2, 68],
            [oct, 1, 1, 72],
            [fifth, 0.5, 2, 66],
            [third, 0.5, 1, 70],
            [oct, 0.5, 2, 68],
            [fifth, 0.5, 3, 66]
          );
        } else {
          out.push([root, 1, 5, 76], [fifth, 1, 2, 68], [oct, 1, 1, 70], [fifth, 1, 2, 66]);
        }
        rem -= 4;
      }
      if (rem >= 2) {
        if (style === 'ballad_concert' || style === 'ballad_rich') {
          out.push([root, 0.5, 5, 76], [fifth, 0.5, 2, 68], [oct, 0.5, 1, 70], [third, 0.5, 1, 68]);
        } else {
          out.push([root, 1, 5, 74], [fifth, 1, 2, 68]);
        }
        rem -= 2;
      }
      if (rem > 0) out.push([root, rem, 5, 72]);
    } else if (style === 'pop' || style === 'pop_rich' || style === 'pop_concert') {
      let rem = beats;
      while (rem >= 4) {
        if (style === 'pop_concert') {
          out.push(
            [[root, oct], 1, [5, 1], 84],
            [fifth, 0.5, 2, 70],
            [[fifth, third], 1, [3, 1], 74],
            [root, 0.5, 5, 76],
            [[fifth, oct, third], 0.5, [4, 2, 1], 76],
            [fifth, 0.5, 2, 70]
          );
        } else if (style === 'pop_rich') {
          out.push(
            [root, 0.5, 5, 80],
            [fifth, 0.5, 2, 68],
            [[fifth, oct], 0.5, [2, 1], 72],
            [oct, 0.5, 1, 68],
            [root, 0.5, 5, 76],
            [[fifth, third], 1, [3, 1], 72],
            [fifth, 0.5, 2, 68]
          );
        } else {
          out.push([root, 1.5, 5, 78], [[fifth, oct], 1.5, [2, 1], 70], [fifth, 1, 2, 68]);
        }
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 76], [[fifth, oct], 1, [2, 1], 70]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    } else if (style === 'reggae' || style === 'reggae_rich') {
      let rem = beats;
      while (rem >= 4) {
        if (style === 'reggae_rich') {
          out.push(
            [root, 0.5, 5, 80],
            [fifth, 0.5, 2, 68],
            [[fifth, oct, third], 1, [4, 2, 1], 74, 0.45],
            [[root, oct], 0.5, [5, 1], 78],
            [fifth, 0.5, 2, 68],
            [[fifth, oct, third], 1, [4, 2, 1], 74, 0.45]
          );
        } else {
          out.push([root, 1, 5, 78], [[fifth, oct], 1, [2, 1], 72, 0.5], [root, 1, 5, 74], [[fifth, oct], 1, [2, 1], 72, 0.5]);
        }
        rem -= 4;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 72]);
    } else if (style === 'alberti') {
      let rem = beats;
      while (rem >= 2) {
        out.push([root, 0.5, 5, 74], [oct, 0.5, 1, 66], [fifth, 0.5, 3, 68], [oct, 0.5, 1, 66]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 70]);
    } else if (style === 'stride') {
      let rem = beats;
      while (rem >= 4) {
        out.push(
          [root, 1, 5, 82, 0.7],
          [[fifth, oct, third], 1, [4, 2, 1], 74, 0.6],
          [fifth, 1, 4, 78, 0.7],
          [[fifth, oct, third], 1, [4, 2, 1], 74, 0.6]
        );
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 1, 5, 80, 0.7], [[fifth, oct, third], 1, [4, 2, 1], 74, 0.6]);
        rem -= 2;
      }
      if (rem > 0) out.push([[root, fifth], rem, [5, 1], 74]);
    } else if (style === 'arpeggio_concert') {
      let rem = beats;
      while (rem >= 4) {
        out.push(
          [root, 0.5, 5, 80],
          [fifth, 0.5, 3, 68],
          [oct, 0.5, 2, 72],
          [third, 0.5, 1, 74],
          [oct, 0.5, 2, 70],
          [third, 0.5, 1, 74],
          [oct, 0.5, 2, 70],
          [fifth, 0.5, 3, 68]
        );
        rem -= 4;
      }
      if (rem >= 2) {
        out.push([root, 0.5, 5, 76], [fifth, 0.5, 2, 68], [oct, 0.5, 1, 72], [third, 0.5, 1, 70]);
        rem -= 2;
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

  Object.defineProperty(out, '__chordMeta', {
    value: { progression, style },
    enumerable: false,
    configurable: false,
  });
  return out;
}

export function compileTrack(events, hand, bpm, startOffsetSec = 0.6) {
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
  extra = null,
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

  const song = {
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

  const rawEntry = {
    right,
    left,
    chordMeta: left?.__chordMeta || null,
    sections,
    bpm,
    timeSignature,
    keySignature,
    difficulty,
    extra,
  };
  RAW_SONG_SOURCES.set(song, rawEntry);
  if (id) RAW_SONG_SOURCES_BY_ID.set(id, rawEntry);

  return song;
}
