/**
 * Ludwig van Beethoven — Bagatelle No. 25 in A minor, WoO 59 ("Für Elise", 1810).
 * Public domain. Explicit 5-tier authentic arrangement for Piano Studio
 * (Casio LK-280, 61 keys C2–C7, MIDI 36–96).
 *
 * Time signature: 3/8 (1 beat = 1 eighth note, 3 beats per bar).
 * Event tuple: [noteOrChordOrNull, beats, finger?, velocity?, gateRatio?].
 */

const T = 1 / 3; // 16th-note triplet (3 = 1 eighth-note beat)
const r = (beats) => [null, beats];

const trip = (notes, fingers, vel = 88, gate = 0.9) =>
  notes.map((n, i) => [n, T, fingers[i], Array.isArray(vel) ? vel[i] : vel, gate]);

const seq = (dur, notes, fingers, vel = 80, gate = 0.9) =>
  notes.map((n, i) => [n, dur, fingers[i], Array.isArray(vel) ? vel[i] : vel, gate]);

// Six 16th-note bass repetitions (1 bar = 3.0 beats) for the stormy Episode C pedal
const pedal = (note, vels, finger = 5, gate = 0.72) =>
  vels.map((v) => [note, 0.5, finger, v, gate]);

// Concert pedal with octave-reinforced downbeat
const pedalOct = (low, high, vels, gate = 0.74) => [
  [[low, high], 0.5, [5, 1], vels[0], gate],
  ...vels.slice(1).map((v) => [low, 0.5, 5, v, gate]),
];

// Six 16th-note broken chord bar (3.0 beats)
const brok = (notes, fingers, vels, gate = 0.88) =>
  notes.map((n, i) => [n, 0.5, fingers[i], Array.isArray(vels) ? vels[i] : vels, gate]);

// Classic 3-sixteenth LH arpeggio + dotted-eighth rest (3.0 beats)
const arp3 = (n1, n2, n3, v = 64, gate = 0.9) => [
  [n1, 0.5, 5, v, gate],
  [n2, 0.5, 2, v - 6, gate],
  [n3, 0.5, 1, v - 8, gate],
  r(1.5),
];

function sumBeats(events) {
  let total = 0;
  for (const ev of events) total += ev[1];
  return total;
}

function assemble(blocks) {
  const right = [];
  const left = [];
  const sections = [];
  let cursor = 0;
  for (const b of blocks) {
    const rb = sumBeats(b.r);
    const lb = sumBeats(b.l);
    if (Math.abs(rb - lb) > 1e-5) {
      throw new Error(`fur-elise unbalanced block "${b.label || ''}": R=${rb} L=${lb}`);
    }
    if (b.label) sections.push({ label: b.label, beat: Number(cursor.toFixed(4)) });
    right.push(...b.r);
    left.push(...b.l);
    cursor += rb;
  }
  return { right, left, sections };
}

// ── Pickup (m.0, 1.0 beat) ───────────────────────────────────────────────────

const makePickup = (v = 72) => ({
  r: [['E5', 0.5, 5, v, 0.92], ['D#5', 0.5, 4, v - 3, 0.92]],
  l: [r(1)],
});

// ── Theme A1 body (mm.1–7, 7 bars = 21.0 beats) ──────────────────────────────

const makeA1BodyR = (v = 78) => [
  // m.1
  ['E5', 0.5, 5, v, 0.92], ['D#5', 0.5, 4, v - 3, 0.92], ['E5', 0.5, 5, v, 0.92],
  ['B4', 0.5, 2, v - 6, 0.92], ['D5', 0.5, 4, v - 4, 0.92], ['C5', 0.5, 3, v - 5, 0.92],
  // m.2
  ['A4', 1, 1, v - 2, 0.94], r(0.5),
  ['C4', 0.5, 1, v - 12, 0.9], ['E4', 0.5, 2, v - 9, 0.9], ['A4', 0.5, 4, v - 5, 0.92],
  // m.3
  ['B4', 1, 5, v - 1, 0.94], r(0.5),
  ['E4', 0.5, 1, v - 11, 0.9], ['G#4', 0.5, 2, v - 8, 0.9], ['B4', 0.5, 4, v - 4, 0.92],
  // m.4
  ['C5', 1, 5, v + 2, 0.94], r(0.5),
  ['E4', 0.5, 1, v - 10, 0.9], ['E5', 0.5, 5, v, 0.92], ['D#5', 0.5, 4, v - 3, 0.92],
  // m.5
  ['E5', 0.5, 5, v + 1, 0.92], ['D#5', 0.5, 4, v - 2, 0.92], ['E5', 0.5, 5, v + 1, 0.92],
  ['B4', 0.5, 2, v - 5, 0.92], ['D5', 0.5, 4, v - 3, 0.92], ['C5', 0.5, 3, v - 4, 0.92],
  // m.6
  ['A4', 1, 1, v - 2, 0.94], r(0.5),
  ['C4', 0.5, 1, v - 12, 0.9], ['E4', 0.5, 2, v - 9, 0.9], ['A4', 0.5, 4, v - 5, 0.92],
  // m.7
  ['B4', 1, 5, v, 0.94], r(0.5),
  ['E4', 0.5, 1, v - 10, 0.9], ['C5', 0.5, 4, v - 2, 0.92], ['B4', 0.5, 3, v - 5, 0.92],
];

// Beginner LH: 1 gentle sustained bass note per harmonic bar
const makeA1BodyL_Simple = (v = 58) => [
  r(3),
  ['A2', 3, 5, v, 0.92],
  ['E2', 3, 5, v, 0.92],
  ['A2', 3, 5, v, 0.92],
  r(3),
  ['A2', 3, 5, v, 0.92],
  ['E2', 3, 5, v, 0.92],
];

// Authentic LH: Beethoven's 3-sixteenth broken-chord motif
const makeA1BodyL_Auth = (v = 62) => [
  r(3),
  ...arp3('A2', 'E3', 'A3', v),
  ...arp3('E2', 'E3', 'G#3', v),
  ...arp3('A2', 'E3', 'A3', v + 2),
  r(3),
  ...arp3('A2', 'E3', 'A3', v),
  ...arp3('E2', 'E3', 'G#3', v),
];

// Bar 8 endings (1 bar = 3.0 beats)
const endRepeat_Simple = (vr = 74, vl = 56) => ({
  r: [['A4', 1, 2, vr - 4, 0.94], r(1), ['E5', 0.5, 5, vr, 0.92], ['D#5', 0.5, 4, vr - 3, 0.92]],
  l: [['A2', 2, 5, vl, 0.9], r(1)],
});

const endFinal_Simple = (vr = 70, vl = 56) => ({
  r: [['A4', 3, 2, vr - 6, 0.96]],
  l: [['A2', 3, 5, vl, 0.96]],
});

const endRepeat_Auth = (vr = 76, vl = 60) => ({
  r: [['A4', 1, 2, vr - 6, 0.94], r(1), ['E5', 0.5, 5, vr, 0.92], ['D#5', 0.5, 4, vr - 3, 0.92]],
  l: arp3('A2', 'E3', 'A3', vl),
});

const endToA2_Auth = (vr = 78, vl = 62) => ({
  r: [
    ['A4', 1, 2, vr - 6, 0.94], r(0.5),
    ['B4', 0.5, 2, vr - 4, 0.92], ['C5', 0.5, 3, vr, 0.92], ['D5', 0.5, 4, vr + 4, 0.92],
  ],
  l: arp3('A2', 'E3', 'A3', vl),
});

const endToB_Mid = (vr = 76, vl = 60) => ({
  r: [['A4', 1, 1, vr - 6, 0.94], r(1), [['G4', 'Bb4', 'C5'], 1, [1, 3, 5], vr, 0.92]],
  l: arp3('A2', 'E3', 'A3', vl),
});

const endToB_Full = (vr = 78, vl = 62) => ({
  r: [['A4', 1, 1, vr - 6, 0.94], r(1), [['E4', 'G4', 'Bb4', 'C5'], 1, [1, 2, 4, 5], vr + 2, 0.92]],
  l: arp3('A2', 'E3', 'A3', vl),
});

const endToC = (vr = 64, vl = 54) => ({
  r: [['A4', 1, 2, vr, 0.92], r(2)],
  l: pedal('A2', [vl, vl - 6, vl - 6, vl - 2, vl - 6, vl - 6]),
});

const endFinal_Auth = (vr = 68, vl = 56) => ({
  r: [['A4', 3, 2, vr, 0.96]],
  l: [[['A2', 'E3', 'A3'], 3, [5, 2, 1], vl, 0.96]],
});

const endToCoda = (vr = 64, vl = 52) => ({
  r: [
    ['A4', 1, 1, vr, 0.94], r(0.5),
    ['C4', 0.5, 1, vr - 10, 0.92], ['E4', 0.5, 2, vr - 8, 0.92], ['A4', 0.5, 4, vr - 4, 0.92],
  ],
  l: arp3('A2', 'E3', 'A3', vl),
});

const makeA1 = (label, vr, vl, ending, simple = false) => ({
  label,
  r: [...makeA1BodyR(vr), ...ending.r],
  l: [...(simple ? makeA1BodyL_Simple(vl) : makeA1BodyL_Auth(vl)), ...ending.l],
});

// ── Theme A2 (mm.9–13, C major -> E octave transition, 5 bars = 15.0 beats) ──

const makeA2 = (label, vr = 84, vl = 66) => ({
  label,
  r: [
    // m.9 (C)
    ['E5', 1.5, 5, vr + 2, 0.94], ['G4', 0.5, 1, vr - 10, 0.9], ['F5', 0.5, 5, vr + 2, 0.92], ['E5', 0.5, 4, vr - 2, 0.92],
    // m.10 (G)
    ['D5', 1.5, 4, vr, 0.94], ['F4', 0.5, 1, vr - 12, 0.9], ['E5', 0.5, 5, vr, 0.92], ['D5', 0.5, 4, vr - 4, 0.92],
    // m.11 (Am)
    ['C5', 1.5, 4, vr - 2, 0.94], ['E4', 0.5, 1, vr - 12, 0.9], ['D5', 0.5, 5, vr - 2, 0.92], ['C5', 0.5, 4, vr - 6, 0.92],
    // m.12 (E — iconic octave hop echo)
    ['B4', 1, 3, vr - 4, 0.92], r(0.5), ['E4', 0.5, 1, vr - 14, 0.85], ['E5', 0.5, 5, vr - 10, 0.85], r(0.5),
    // m.13 (playful D#–E oscillation into A1)
    ['D#5', 0.5, 4, vr - 16, 0.86], ['E5', 0.5, 5, vr - 12, 0.86], r(0.5),
    ['D#5', 0.5, 4, vr - 12, 0.88], ['E5', 0.5, 5, vr - 6, 0.9], ['D#5', 0.5, 4, vr - 8, 0.9],
  ],
  l: [
    ...arp3('C3', 'G3', 'C4', vl + 2),
    ...arp3('G2', 'G3', 'B3', vl),
    ...arp3('A2', 'E3', 'A3', vl - 2),
    ['E2', 0.5, 5, vl - 4, 0.85], ['E3', 0.5, 1, vl - 8, 0.85], r(2),
    r(3),
  ],
});

// ── Episode B: F major -> C major (16 bars = 48.0 beats) ─────────────────────

const makeEpisodeB_Mid = (label) => ({
  label,
  r: [
    // m.23 (F)
    [['F4', 'A4', 'C5'], 2, [1, 2, 4], 84, 0.94], ['F5', 0.5, 5, 86, 0.92], ['E5', 0.5, 4, 82, 0.92],
    // m.24 (Bb/F)
    ['E5', 1, 4, 84, 0.92], ['D5', 1, 3, 78, 0.94], ['Bb5', 0.5, 5, 90, 0.92], ['A5', 0.5, 4, 86, 0.92],
    // m.25 (C7/E)
    ...seq(0.5, ['A5', 'G5', 'F5', 'E5', 'D5', 'C5'], [4, 3, 2, 1, 3, 2], [86, 84, 82, 80, 76, 74]),
    // m.26 (F — simplified cadence)
    ['Bb4', 1, 2, 76, 0.92], ['A4', 1.5, 1, 74, 0.94], ['G4', 0.5, 1, 72, 0.9],
    // m.27 (C)
    ['C5', 1.5, 2, 80, 0.94], ['D5', 0.5, 3, 78, 0.92], ['E5', 0.5, 4, 82, 0.92], ['G5', 0.5, 5, 86, 0.92],
    // m.28 (F)
    ['A5', 1, 5, 86, 0.94], ...seq(0.5, ['F5', 'E5', 'D5', 'C5'], [4, 3, 2, 1], [82, 80, 78, 76]),
    // m.29 (C/G -> G7)
    ...seq(0.5, ['C5', 'E5', 'G5', 'F5', 'D5', 'B4'], [1, 3, 5, 4, 2, 1], [78, 82, 86, 82, 78, 76]),
    // m.30 (C)
    ['C5', 1.5, 2, 80, 0.94], ['G4', 0.5, 1, 74, 0.9], ['C5', 0.5, 2, 78, 0.9], ['E5', 0.5, 4, 82, 0.92],
    // m.31–36: streamlined 16th-note classical figuration in C major
    ...seq(0.5, ['G5', 'C6', 'G5', 'E5', 'C5', 'E5'], [3, 5, 3, 2, 1, 2], 82, 0.88),
    ...seq(0.5, ['F5', 'A5', 'F5', 'D5', 'C5', 'A4'], [3, 5, 3, 2, 1, 2], 80, 0.88),
    ...seq(0.5, ['B4', 'D5', 'F5', 'G5', 'F5', 'D5'], [1, 2, 4, 5, 4, 2], 82, 0.88),
    ...seq(0.5, ['E5', 'G5', 'C6', 'G5', 'E5', 'C5'], [2, 3, 5, 3, 2, 1], 84, 0.88),
    ...seq(0.5, ['F5', 'D5', 'B4', 'G5', 'E5', 'C5'], [4, 2, 1, 5, 3, 1], 82, 0.88),
    ...seq(0.5, ['D5', 'F5', 'E5', 'D5', 'C5', 'B4'], [2, 4, 3, 2, 1, 2], [80, 82, 78, 76, 74, 72], 0.88),
    // m.37–38: chromatic pivot back into A minor
    ...seq(0.5, ['C5', 'G4', 'F5', 'E5', 'D#5', 'E5'], [1, 1, 5, 4, 3, 4], [74, 68, 76, 72, 68, 70], 0.88),
    ['D#5', 0.5, 4, 66, 0.88], ['E5', 0.5, 5, 68, 0.88], r(0.5),
    ['D#5', 0.5, 4, 66, 0.88], ['E5', 0.5, 5, 72, 0.9], ['D#5', 0.5, 4, 70, 0.9],
  ],
  l: [
    ...brok(['F3', 'A3', 'C4', 'A3', 'C4', 'A3'], [5, 3, 1, 3, 1, 3], [66, 56, 58, 56, 58, 56]),
    ...brok(['F3', 'Bb3', 'D4', 'Bb3', 'D4', 'Bb3'], [5, 2, 1, 2, 1, 2], [68, 58, 60, 58, 60, 58]),
    ...brok(['E3', 'Bb3', 'C4', 'Bb3', 'C4', 'Bb3'], [5, 2, 1, 2, 1, 2], [66, 58, 60, 58, 60, 58]),
    ...brok(['F3', 'A3', 'C4', 'A3', 'C4', 'A3'], [5, 3, 1, 3, 1, 3], [66, 56, 58, 56, 58, 56]),
    ...brok(['C3', 'G3', 'C4', 'G3', 'C4', 'G3'], [5, 2, 1, 2, 1, 2], [68, 58, 60, 58, 60, 58]),
    ...brok(['F3', 'A3', 'C4', 'A3', 'C4', 'A3'], [5, 3, 1, 3, 1, 3], [68, 58, 60, 58, 60, 58]),
    ...brok(['G2', 'G3', 'C4', 'G2', 'G3', 'B3'], [5, 2, 1, 5, 2, 1], [68, 58, 60, 66, 58, 60]),
    ...brok(['C3', 'E3', 'G3', 'C4', 'G3', 'E3'], [5, 3, 2, 1, 2, 3], [68, 58, 60, 62, 58, 56]),
    ...brok(['C3', 'G3', 'C4', 'G3', 'C4', 'G3'], [5, 2, 1, 2, 1, 2], [66, 56, 58, 56, 58, 56]),
    ...brok(['F3', 'A3', 'C4', 'D3', 'A3', 'D4'], [5, 3, 1, 5, 2, 1], [66, 56, 58, 64, 56, 58]),
    ...brok(['G2', 'G3', 'B3', 'D4', 'B3', 'G3'], [5, 2, 1, 1, 2, 3], [66, 56, 58, 60, 56, 54]),
    ...brok(['C3', 'G3', 'C4', 'E4', 'C4', 'G3'], [5, 3, 2, 1, 2, 3], [68, 58, 60, 62, 58, 56]),
    ...brok(['G2', 'G3', 'B3', 'C3', 'G3', 'C4'], [5, 2, 1, 5, 2, 1], [66, 56, 58, 68, 58, 60]),
    ...brok(['G2', 'D3', 'F3', 'G2', 'D3', 'F3'], [5, 2, 1, 5, 2, 1], [66, 56, 58, 62, 54, 54]),
    ['C3', 0.5, 5, 62, 0.88], ['G3', 0.5, 1, 56, 0.88], ['E2', 0.5, 5, 60, 0.88],
    ['E3', 0.5, 2, 54, 0.88], ['G#3', 0.5, 1, 52, 0.88], r(0.5),
    r(3),
  ],
});

const makeEpisodeB_Full = (label, concert = false) => ({
  label,
  r: [
    // m.23 (F — cantabile)
    [['F4', 'A4', 'C5'], 2, [1, 2, 4], concert ? 88 : 84, 0.94],
    ['F5', 0.5, 5, 88, 0.92], ['E5', 0.5, 4, 84, 0.92],
    // m.24 (Bb/F — expressive leap to Bb5)
    ['E5', 1, 4, 86, 0.92], ['D5', 1, 3, 80, 0.94],
    ['Bb5', 0.5, 5, concert ? 94 : 90, 0.92], ['A5', 0.5, 4, 88, 0.92],
    // m.25 (C7/E)
    ...seq(0.5, ['A5', 'G5', 'F5', 'E5', 'D5', 'C5'], [4, 3, 2, 1, 3, 2], [88, 86, 84, 80, 78, 74]),
    // m.26 (F — Beethoven 32nd-note turn into C5)
    ['Bb4', 1, 2, 78, 0.92], ['A4', 1, 1, 74, 0.92],
    ...seq(0.25, ['A4', 'G4', 'F#4', 'G4'], [3, 2, 1, 2], [74, 72, 70, 76], 0.88),
    // m.27 (C — playful turn and ascent)
    ['C5', 1, 2, 82, 0.92],
    ...seq(0.25, ['D5', 'C5', 'B4', 'C5'], [3, 2, 1, 2], [78, 76, 74, 78], 0.88),
    ['E5', 0.5, 3, 84, 0.9], ['G5', 0.5, 5, 88, 0.92],
    // m.28 (F)
    ['A5', 1, 5, 88, 0.94], ...seq(0.5, ['F5', 'E5', 'D5', 'C5'], [4, 3, 2, 1], [84, 82, 78, 76]),
    // m.29 (C/G -> G7)
    ...seq(0.5, ['C5', 'E5', 'G5', 'F5', 'D5', 'B4'], [1, 3, 5, 4, 2, 1], [80, 84, 88, 84, 80, 76]),
    // m.30 (C)
    ['C5', 1.5, 2, 82, 0.94], ['G4', 0.5, 1, 74, 0.9], ['C5', 0.5, 2, 78, 0.9], ['E5', 0.5, 4, 84, 0.92],
    // m.31–36: sparkling 32nd-note classical C-major runs (12 x 0.25 = 3.0 beats/bar)
    ...seq(0.25,
      ['C5', 'E5', 'G5', 'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4'],
      [1, 2, 3, 5, 4, 3, 2, 1, 3, 2, 1, 2],
      [82, 80, 84, 92, 86, 84, 82, 80, 78, 76, 74, 74], 0.88),
    ...seq(0.25,
      ['A4', 'C5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G4'],
      [1, 2, 3, 5, 4, 3, 2, 1, 3, 2, 1, 2],
      [80, 78, 82, 90, 84, 82, 80, 78, 76, 74, 72, 72], 0.88),
    ...seq(0.25,
      ['G4', 'B4', 'D5', 'F5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G4'],
      [1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 2, 1],
      [78, 80, 82, 86, 90, 86, 82, 80, 78, 76, 74, 74], 0.88),
    ...seq(0.25,
      ['G4', 'C5', 'E5', 'G5', 'C6', 'G5', 'E5', 'C5', 'G4', 'E4', 'G4', 'C5'],
      [1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 1, 2],
      [80, 82, 84, 88, 94, 86, 82, 80, 76, 74, 76, 80], 0.88),
    ...seq(0.25,
      ['D5', 'G5', 'F5', 'D5', 'B4', 'G4', 'C5', 'G5', 'E5', 'C5', 'G4', 'C5'],
      [2, 5, 4, 2, 1, 2, 1, 5, 3, 2, 1, 2],
      [82, 88, 84, 80, 76, 74, 82, 88, 84, 80, 76, 78], 0.88),
    ...seq(0.25,
      ['G4', 'B4', 'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'D5'],
      [1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 2, 3],
      [78, 80, 82, 86, 90, 86, 82, 78, 76, 74, 72, 74], 0.88),
    // m.37–38: chromatic retransition back to Theme A
    ...seq(0.5, ['C5', 'G4', 'F5', 'E5', 'D#5', 'E5'], [1, 1, 5, 4, 3, 4], [76, 68, 78, 72, 66, 68], 0.88),
    ['D#5', 0.5, 4, 62, 0.88], ['E5', 0.5, 5, 64, 0.88], r(0.5),
    ['D#5', 0.5, 4, 64, 0.88], ['E5', 0.5, 5, 72, 0.92], ['D#5', 0.5, 4, 68, 0.92],
  ],
  l: concert
    ? [
        // Sweeping concert bass arpeggios (all within C2–C7)
        ...brok(['F2', 'C3', 'F3', 'A3', 'C4', 'A3'], [5, 3, 2, 1, 2, 1], [72, 60, 62, 60, 62, 58]),
        ...brok(['F2', 'Bb2', 'F3', 'Bb3', 'D4', 'Bb3'], [5, 4, 3, 2, 1, 2], [74, 62, 64, 62, 64, 60]),
        ...brok(['E2', 'C3', 'G3', 'Bb3', 'C4', 'Bb3'], [5, 4, 3, 2, 1, 2], [72, 60, 62, 62, 64, 60]),
        ...brok(['F2', 'C3', 'F3', 'A3', 'C4', 'A3'], [5, 3, 2, 1, 2, 1], [72, 60, 62, 60, 62, 58]),
        ...brok(['C2', 'G2', 'C3', 'E3', 'G3', 'C4'], [5, 4, 3, 2, 1, 2], [74, 62, 64, 62, 64, 60]),
        ...brok(['F2', 'C3', 'F3', 'A3', 'C4', 'A3'], [5, 3, 2, 1, 2, 1], [74, 62, 64, 62, 64, 60]),
        ...brok(['G2', 'D3', 'G3', 'C4', 'G3', 'B3'], [5, 4, 2, 1, 2, 1], [74, 62, 64, 66, 62, 64]),
        ...brok(['C3', 'G3', 'C4', 'E4', 'C4', 'G3'], [5, 3, 2, 1, 2, 3], [72, 60, 62, 64, 60, 58]),
        [['C3', 'G3'], 1, [5, 1], 72, 0.85], [['E3', 'G3', 'C4'], 1, [5, 3, 1], 66, 0.82], [['E3', 'G3', 'C4'], 1, [5, 3, 1], 64, 0.82],
        [['F2', 'F3'], 1, [5, 1], 72, 0.85], [['A3', 'C4'], 1, [3, 1], 64, 0.82], [['D3', 'F3', 'A3'], 1, [5, 3, 1], 66, 0.82],
        [['G2', 'G3'], 1, [5, 1], 72, 0.85], [['B3', 'D4'], 1, [3, 1], 64, 0.82], [['F3', 'B3', 'D4'], 1, [5, 2, 1], 66, 0.82],
        [['C2', 'C3'], 1, [5, 1], 76, 0.85], [['G3', 'C4', 'E4'], 1, [5, 2, 1], 68, 0.82], [['G3', 'C4', 'E4'], 1, [5, 2, 1], 64, 0.82],
        ...brok(['G2', 'G3', 'B3', 'C3', 'G3', 'C4'], [5, 2, 1, 5, 2, 1], [72, 60, 62, 72, 60, 62]),
        ...brok(['G2', 'D3', 'F3', 'G2', 'D3', 'F3'], [5, 2, 1, 5, 2, 1], [70, 58, 60, 66, 56, 56]),
        ['C3', 0.5, 5, 64, 0.88], ['G3', 0.5, 1, 56, 0.88], ['E2', 0.5, 5, 62, 0.88],
        ['E3', 0.5, 2, 54, 0.88], ['G#3', 0.5, 1, 50, 0.88], r(0.5),
        r(3),
      ]
    : [
        ...brok(['F3', 'A3', 'C4', 'A3', 'C4', 'A3'], [5, 3, 1, 3, 1, 3], [68, 58, 60, 58, 60, 58]),
        ...brok(['F3', 'Bb3', 'D4', 'Bb3', 'D4', 'Bb3'], [5, 2, 1, 2, 1, 2], [70, 60, 62, 60, 62, 60]),
        ...brok(['E3', 'Bb3', 'C4', 'Bb3', 'C4', 'Bb3'], [5, 2, 1, 2, 1, 2], [68, 60, 62, 60, 62, 60]),
        ...brok(['F3', 'A3', 'C4', 'A3', 'C4', 'A3'], [5, 3, 1, 3, 1, 3], [68, 58, 60, 58, 60, 58]),
        ...brok(['C3', 'G3', 'C4', 'G3', 'C4', 'G3'], [5, 2, 1, 2, 1, 2], [70, 60, 62, 60, 62, 60]),
        ...brok(['F3', 'A3', 'C4', 'A3', 'C4', 'A3'], [5, 3, 1, 3, 1, 3], [70, 60, 62, 60, 62, 60]),
        ...brok(['G2', 'G3', 'C4', 'G2', 'G3', 'B3'], [5, 2, 1, 5, 2, 1], [70, 60, 62, 68, 60, 62]),
        ...brok(['C3', 'E3', 'G3', 'C4', 'G3', 'E3'], [5, 3, 2, 1, 2, 3], [70, 60, 62, 64, 60, 58]),
        ...brok(['C3', 'G3', 'C4', 'G3', 'C4', 'G3'], [5, 2, 1, 2, 1, 2], [68, 58, 60, 58, 60, 58]),
        ...brok(['F3', 'A3', 'C4', 'D3', 'A3', 'D4'], [5, 3, 1, 5, 2, 1], [68, 58, 60, 66, 58, 60]),
        ...brok(['G2', 'G3', 'B3', 'D4', 'F4', 'D4'], [5, 3, 2, 1, 2, 1], [68, 58, 60, 62, 62, 58]),
        ...brok(['C3', 'G3', 'C4', 'E4', 'C4', 'G3'], [5, 3, 2, 1, 2, 3], [70, 60, 62, 64, 60, 58]),
        ...brok(['G2', 'G3', 'B3', 'C3', 'G3', 'C4'], [5, 2, 1, 5, 2, 1], [68, 58, 60, 70, 60, 62]),
        ...brok(['G2', 'D3', 'F3', 'G2', 'D3', 'F3'], [5, 2, 1, 5, 2, 1], [66, 56, 58, 64, 56, 56]),
        ['C3', 0.5, 5, 62, 0.88], ['G3', 0.5, 1, 56, 0.88], ['E2', 0.5, 5, 60, 0.88],
        ['E3', 0.5, 2, 54, 0.88], ['G#3', 0.5, 1, 52, 0.88], r(0.5),
        r(3),
      ],
});

// ── Episode C: Stormy A-minor pedal (mm.59–72, 14 bars = 42.0 beats) ─────────

const makeEpisodeC_Storm = (label, concert = false) => {
  const c = (triad, quad, dur, f3, f4, vel, gate = 0.94) =>
    concert ? [quad, dur, f4, vel, gate] : [triad, dur, f3, vel - 4, gate];
  const p = (low, high, vels) =>
    concert ? pedalOct(low, high, vels) : pedal(low, vels.map((x) => x - 4));

  return {
    label,
    r: [
      // m.59 (A7b9 over A pedal)
      c(['G4', 'Bb4', 'C#5'], ['E4', 'G4', 'Bb4', 'C#5'], 3, [1, 2, 4], [1, 2, 3, 5], 76),
      // m.60 (Dm/A -> A7/A)
      [['F4', 'A4', 'D5'], 2, [1, 2, 4], 80, 0.94],
      c(['G4', 'C#5', 'E5'], ['G4', 'Bb4', 'C#5', 'E5'], 1, [1, 3, 5], [1, 2, 3, 5], 84),
      // m.61 (G#dim7/A)
      c(['G#4', 'B4', 'F5'], ['G#4', 'B4', 'D5', 'F5'], 2, [1, 2, 5], [1, 2, 3, 5], 90),
      c(['G#4', 'B4', 'F5'], ['G#4', 'B4', 'D5', 'F5'], 1, [1, 2, 5], [1, 2, 3, 5], 86),
      // m.62 (Am)
      [['A4', 'C5', 'E5'], 2, [1, 2, 4], 88, 0.94],
      [['E4', 'A4', 'C5'], 1, [1, 3, 5], 82, 0.94],
      // m.63 (Dm/A -> Am)
      [['F4', 'A4', 'D5'], 2, [1, 2, 4], 86, 0.94],
      [['E4', 'A4', 'C5'], 1, [1, 3, 5], 82, 0.94],
      // m.64 (E7/A -> Am)
      c(['G#4', 'B4', 'D5'], ['E4', 'G#4', 'B4', 'D5'], 2, [1, 2, 4], [1, 2, 3, 5], 88),
      [['E4', 'A4', 'C5'], 1, [1, 3, 5], 84, 0.94],
      // m.65 (Dm/A cresc.)
      [['D4', 'F4', 'A4'], 1.5, [1, 2, 4], 86, 0.94],
      [['F4', 'A4', 'D5'], 1.5, [1, 2, 5], 92, 0.94],
      // m.66 (E7/A)
      [['E4', 'G#4', 'B4'], 2, [1, 2, 4], 94, 0.94],
      c(['G#4', 'B4', 'E5'], ['E4', 'G#4', 'B4', 'E5'], 1, [1, 2, 5], [1, 2, 3, 5], 98),
      // m.67 (A7b9 — forte climax begins)
      c(['G4', 'Bb4', 'C#5'], ['E4', 'G4', 'Bb4', 'C#5'], 2, [1, 2, 4], [1, 2, 3, 5], 102),
      c(['G4', 'C#5', 'E5'], ['G4', 'Bb4', 'C#5', 'E5'], 1, [1, 3, 5], [1, 2, 3, 5], 106),
      // m.68 (Dm — low D2 drop)
      c(['A4', 'D5', 'F5'], ['F4', 'A4', 'D5', 'F5'], 2, [1, 3, 5], [1, 2, 4, 5], 108),
      [['F4', 'A4', 'D5'], 1, [1, 2, 4], 102, 0.94],
      // m.69 (Bb — Neapolitan color)
      c(['Bb4', 'D5', 'F5'], ['F4', 'Bb4', 'D5', 'F5'], 2, [1, 3, 5], [1, 2, 4, 5], 112),
      [['F4', 'Bb4', 'D5'], 1, [1, 2, 4], 106, 0.94],
      // m.70 (G#dim7 — fortissimo peak)
      c(['G#4', 'B4', 'D5'], ['F4', 'G#4', 'B4', 'D5'], 1.5, [1, 2, 4], [1, 2, 3, 5], 112),
      c(['G#4', 'B4', 'F5'], ['G#4', 'B4', 'D5', 'F5'], 1.5, [1, 2, 5], [1, 2, 3, 5], 116),
      // m.71 (Am/E — cadential 6/4)
      c(['A4', 'C5', 'E5'], ['E4', 'A4', 'C5', 'E5'], 2, [1, 2, 5], [1, 2, 3, 5], 114),
      [['E4', 'A4', 'C5'], 1, [1, 3, 5], 106, 0.94],
      // m.72 (E7 — launching into triplet arpeggios)
      c(['G#4', 'B4', 'D5'], ['E4', 'G#4', 'B4', 'D5'], 1.5, [1, 2, 4], [1, 2, 3, 5], 112),
      c(['G#4', 'B4', 'E5'], ['G#4', 'B4', 'D5', 'E5'], 1.5, [1, 2, 5], [1, 2, 3, 5], 116),
    ],
    l: [
      ...pedal('A2', [66, 56, 56, 60, 56, 56]),
      ...pedal('A2', [70, 60, 60, 64, 60, 60]),
      ...pedal('A2', [76, 64, 64, 68, 64, 64]),
      ...pedal('A2', [74, 62, 62, 66, 62, 62]),
      ...pedal('A2', [72, 60, 60, 64, 60, 60]),
      ...pedal('A2', [76, 64, 64, 68, 64, 64]),
      ...pedal('A2', [80, 68, 68, 72, 68, 68]),
      ...pedal('A2', [84, 72, 72, 76, 72, 72]),
      ...p('A2', 'A3', [94, 78, 78, 84, 78, 78]),
      ...p('D2', 'D3', [98, 80, 80, 86, 80, 80]),
      ...p('Bb2', 'Bb3', [102, 84, 84, 90, 84, 84]),
      ...p('G#2', 'G#3', [104, 86, 86, 92, 86, 86]),
      ...p('E2', 'E3', [104, 86, 86, 92, 86, 86]),
      ...p('E2', 'E3', [106, 88, 88, 94, 88, 88]),
    ],
  };
};

// ── Episode C cadenza: triplet Am arpeggios & chromatic descent (6 bars = 18.0 beats)

const makeEpisodeC_Cadenza = (label, concert = false) => ({
  label,
  r: [
    // m.73 (Am ascending triplet arpeggio 1)
    ...trip(['A3', 'C4', 'E4'], [1, 2, 3], [96, 92, 94]),
    ...trip(['A4', 'C5', 'E5'], [1, 2, 3], [98, 96, 100]),
    ...trip(['D5', 'C5', 'B4'], [4, 3, 2], [96, 92, 90]),
    // m.74 (Am ascending triplet arpeggio 2, 8va)
    ...trip(['A4', 'C5', 'E5'], [1, 2, 3], [100, 96, 98]),
    ...trip(['A5', 'C6', 'E6'], [1, 2, 3], [104, 102, 106]),
    ...trip(['D6', 'C6', 'B5'], [4, 3, 2], [102, 98, 96]),
    // m.75 (Am soaring climax to C7 = MIDI 96, top key of Casio LK-280)
    ...trip(['A4', 'C5', 'E5'], [1, 2, 3], [102, 100, 102]),
    ...trip(['A5', 'C6', 'E6'], [1, 2, 3], [106, 104, 108]),
    ...trip(['A6', 'C7', 'B6'], [1, 3, 2], [112, 116, 108]),
    // m.76–77 (18-note descending chromatic cascade in triplets, Bb6 -> F5, diminuendo)
    ...trip(['Bb6', 'A6', 'G#6'], [3, 1, 3], [104, 100, 96], 0.92),
    ...trip(['G6', 'F#6', 'F6'], [1, 3, 2], [92, 90, 88], 0.92),
    ...trip(['E6', 'D#6', 'D6'], [1, 3, 1], [86, 84, 82], 0.92),
    ...trip(['C#6', 'C6', 'B5'], [3, 2, 1], [80, 78, 76], 0.92),
    ...trip(['Bb5', 'A5', 'G#5'], [3, 1, 3], [74, 72, 70], 0.92),
    ...trip(['G5', 'F#5', 'F5'], [1, 3, 2], [68, 66, 64], 0.92),
    // m.78 (hushed return to E5–D#5)
    ['E5', 0.5, 4, 62, 0.9], ['D#5', 0.5, 3, 58, 0.9], ['E5', 0.5, 4, 60, 0.9],
    r(0.5),
    ['E5', 0.5, 5, 68, 0.92], ['D#5', 0.5, 4, 66, 0.92],
  ],
  l: concert
    ? [
        [['A2', 'E3'], 1, [5, 1], 96, 0.82], [['A2', 'C3', 'E3'], 1, [5, 3, 1], 90, 0.8], [['E2', 'G#2', 'B2'], 1, [5, 3, 1], 92, 0.8],
        [['A2', 'E3', 'A3'], 1, [5, 2, 1], 102, 0.82], [['A2', 'C3', 'E3'], 1, [5, 3, 1], 94, 0.8], [['E2', 'G#2', 'D3'], 1, [5, 3, 1], 96, 0.8],
        [['A2', 'E3', 'A3'], 1, [5, 2, 1], 108, 0.85], [['A2', 'C3', 'E3', 'A3'], 1, [5, 4, 2, 1], 104, 0.85], [['E2', 'G#2', 'B2', 'E3'], 1, [5, 4, 2, 1], 106, 0.85],
        [['E2', 'E3'], 3, [5, 1], 76, 0.95],
        ['E2', 1.5, 5, 60, 0.95], r(1.5),
        r(3),
      ]
    : [
        [['A2', 'E3'], 1, [5, 1], 92, 0.82], [['A2', 'C3', 'E3'], 1, [5, 3, 1], 86, 0.8], [['E2', 'B2', 'E3'], 1, [5, 2, 1], 88, 0.8],
        [['A2', 'E3', 'A3'], 1, [5, 2, 1], 96, 0.82], [['A2', 'C3', 'E3'], 1, [5, 3, 1], 90, 0.8], [['E2', 'G#2', 'D3'], 1, [5, 3, 1], 92, 0.8],
        [['A2', 'E3', 'A3'], 1, [5, 2, 1], 102, 0.85], [['A2', 'C3', 'E3'], 1, [5, 3, 1], 98, 0.85], [['E2', 'B2', 'E3'], 1, [5, 2, 1], 100, 0.85],
        [['E2', 'E3'], 3, [5, 1], 72, 0.95],
        ['E2', 1, 5, 58, 0.95], r(2),
        r(3),
      ],
});

// ── Concert Coda (2 bars = 6.0 beats, delicate morendo echo) ─────────────────

const makeConcertCoda = (label) => ({
  label,
  r: [
    ['B4', 1, 5, 58, 0.95], r(0.5),
    ['E4', 0.5, 1, 50, 0.92], ['C5', 0.5, 4, 54, 0.92], ['B4', 0.5, 3, 52, 0.92],
    [['C4', 'E4', 'A4'], 3, [1, 2, 5], 54, 0.98],
  ],
  l: [
    ...arp3('E2', 'E3', 'G#3', 48),
    [['A2', 'E3', 'A3'], 3, [5, 2, 1], 50, 0.98],
  ],
});

// ── Assemble Tiers 1–5 ───────────────────────────────────────────────────────

const t1 = assemble([
  { ...makePickup(72), label: 'Temat A' },
  makeA1(null, 76, 56, endRepeat_Simple(74, 56), true),
  makeA1('Temat A (powtórzenie)', 74, 56, endFinal_Simple(70, 54), true),
]);

const t2 = assemble([
  { ...makePickup(74), label: 'Temat A' },
  makeA1(null, 78, 62, endToA2_Auth(78, 62)),
  makeA2('Sekcja B (C-dur)', 84, 66),
  makeA1('Powrót tematu A', 74, 58, endFinal_Auth(68, 56)),
]);

const t3 = assemble([
  { ...makePickup(74), label: 'Temat A' },
  makeA1(null, 78, 62, endRepeat_Auth(76, 60)),
  makeA1('Temat A (powtórzenie)', 76, 60, endToA2_Auth(78, 62)),
  makeA2('Sekcja C-dur', 84, 66),
  makeA1('Powrót tematu A', 78, 62, endToB_Mid(76, 60)),
  makeEpisodeB_Mid('Epizod B (F-dur / C-dur)'),
  makeA1('Powrót A i zakończenie', 74, 58, endFinal_Auth(68, 56)),
]);

const t4 = assemble([
  { ...makePickup(74), label: 'Temat A (Ekspozycja)' },
  makeA1(null, 78, 62, endToA2_Auth(78, 62)),
  makeA2('Sekcja A2 (C-dur)', 84, 66),
  makeA1('Powrót A1', 78, 62, endToB_Full(78, 62)),
  makeEpisodeB_Full('Epizod B (F-dur / C-dur)', false),
  makeA1('Powrót A', 78, 62, endToA2_Auth(78, 62)),
  makeA2(null, 84, 66),
  makeA1(null, 74, 58, endToC(64, 54)),
  makeEpisodeC_Storm('Epizod C (Burzliwy a-moll)', false),
  makeEpisodeC_Cadenza('Arpeggia i skala chromatyczna', false),
  makeA1('Repryza finałowa A', 74, 58, endToA2_Auth(78, 62)),
  makeA2(null, 82, 64),
  makeA1(null, 72, 56, endFinal_Auth(66, 54)),
]);

const t5 = assemble([
  { ...makePickup(74), label: 'Temat A (Ekspozycja)' },
  makeA1(null, 78, 62, endRepeat_Auth(76, 60)),
  makeA1('Temat A (powtórzenie)', 74, 58, endToA2_Auth(80, 62)),
  makeA2('Sekcja A2–A1\'', 86, 68),
  makeA1(null, 78, 62, endToA2_Auth(80, 62)),
  makeA2('Sekcja A2–A1\' (powtórzenie)', 84, 66),
  makeA1(null, 78, 62, endToB_Full(80, 62)),
  makeEpisodeB_Full('Epizod B (F-dur / C-dur)', true),
  makeA1('Powrót A', 78, 62, endToA2_Auth(80, 62)),
  makeA2(null, 84, 66),
  makeA1(null, 74, 58, endToC(64, 54)),
  makeEpisodeC_Storm('Epizod C (Burzliwy a-moll)', true),
  makeEpisodeC_Cadenza('Arpeggia i skala chromatyczna', true),
  makeA1('Repryza finałowa A', 72, 56, endToA2_Auth(78, 60)),
  makeA2(null, 82, 64),
  makeA1(null, 70, 54, endToCoda(64, 52)),
  makeConcertCoda('Koda (morendo)'),
]);

const BASE_META = {
  timeSignature: [3, 8],
  keySignature: 'a-moll',
};

export default {
  'fur-elise': {
    defaultTier: 2,
    tierBpms: { 1: 92, 2: 104, 3: 114, 4: 122, 5: 132 },
    tiers: {
      1: {
        ...BASE_META,
        bpm: 92,
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Spokojny temat otwierający (A1 z powtórzeniem) — jednogłosowa melodia prawej ręki i pojedynczy, podtrzymany bas w lewej.',
        ...t1,
      },
      2: {
        ...BASE_META,
        bpm: 104,
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Klasyczna pierwsza część ronda (A1–A2–A1\') w a-moll i C-dur z autentycznymi szesnastkowymi rozłożeniami akordów w lewej ręce.',
        ...t2,
      },
      3: {
        ...BASE_META,
        bpm: 114,
        scope: 'extended',
        scopeLabel: 'rozszerzony',
        description:
          'Rozszerzona forma z powtórzeniem tematu A oraz jasnym epizodem B w F-dur i C-dur w płynnej, przystępnej fakturze szesnastkowej.',
        ...t3,
      },
      4: {
        ...BASE_META,
        bpm: 122,
        scope: 'full',
        scopeLabel: 'całość',
        description:
          'Pełne rondo Beethovena (A–B–A–C–A): śpiewny epizod F-dur z biegami trzydziestodwójkowymi, burzliwy epizod a-moll na pedale basowym, triolowe arpeggia i skala chromatyczna.',
        ...t4,
      },
      5: {
        ...BASE_META,
        bpm: 132,
        scope: 'full',
        scopeLabel: 'całość · koncert',
        description:
          'Pełne wydanie koncertowe WoO 59 ze wszystkimi kanonicznymi powtórkami, zamaszystymi arpeggiami w epizodzie B, oktawowo wzmocnioną kulminacją epizodu C do C7 oraz wyciszoną kodą morendo.',
        ...t5,
      },
    },
  },
};
