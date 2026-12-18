/**
 * Scott Joplin — "The Entertainer (A Rag Time Two Step)" (1902), public domain.
 *
 * Canonical 1902 John Stark & Son structure (152 bars total):
 *   Intro (4) – A (16) – A' (16) – B (16) – B 8va (16) – A (16)
 *   – Trio C, F-dur (16) – Trio C' (16) – Przejście F→C (4) – D (16) – D' (16)
 *
 * Metric mapping (matching Piano Studio's base score in 4/4):
 *   1 original 2/4 bar = 1 bar of 4/4 (4 beats):
 *   16th = 0.5 beat, 8th = 1.0 beat, dotted 8th = 1.5 beats, quarter = 2.0 beats.
 *
 * All pitches strictly within Casio LK-280 61-key range (C2–C7, MIDI 36–96),
 * with ergonomic single-hand spans (≤ 12 semitones, ≤ 4 simultaneous notes).
 */

// ── Pitch & Event Helpers ────────────────────────────────────────────────────

const NOTE_BASE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];

function toMidi(note) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(note);
  if (!m) throw new Error(`Invalid note: ${note}`);
  let s = NOTE_BASE[m[1]];
  if (m[2] === '#') s += 1;
  if (m[2] === 'b') s -= 1;
  return (parseInt(m[3], 10) + 1) * 12 + s;
}

function fromMidi(midi) {
  const oct = Math.floor(midi / 12) - 1;
  return `${NOTE_NAMES[((midi % 12) + 12) % 12]}${oct}`;
}

function shiftNote(note, semis) {
  if (!semis || typeof note !== 'string') return note;
  return fromMidi(toMidi(note) + semis);
}

function shiftEvents(events, semis) {
  if (!semis) return events;
  return events.map((ev) => {
    const [target, ...rest] = ev;
    if (target === null || target === undefined) return ev;
    const next = Array.isArray(target) ? target.map((n) => shiftNote(n, semis)) : shiftNote(target, semis);
    return [next, ...rest];
  });
}

function trackBeats(events) {
  return events.reduce((acc, ev) => acc + (Number(ev[1]) || 0), 0);
}

function assembleTier(meta, parts) {
  const right = [];
  const left = [];
  const sections = [];
  let beat = 0;

  for (const part of parts) {
    sections.push({ label: part.label, beat: Number(beat.toFixed(4)) });
    right.push(...part.right);
    left.push(...part.left);
    const rb = trackBeats(part.right);
    const lb = trackBeats(part.left);
    if (Math.abs(rb - lb) > 1e-4) {
      throw new Error(`the-entertainer (${part.label}): RH=${rb} != LH=${lb}`);
    }
    beat += rb;
  }

  return {
    bpm: meta.bpm,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    scope: meta.scope,
    scopeLabel: meta.scopeLabel,
    description: meta.description,
    sections,
    right,
    left,
  };
}

// ── Left-Hand Stride Voicings (all C2–E4, span ≤ 10 st) ──────────────────────

const VOICINGS = {
  C: {
    d: ['E3', 'G3'],
    t: ['E3', 'G3', 'C4'],
    f: ['E3', 'G3', 'C4'],
  },
  C7: {
    d: ['G3', 'Bb3'],
    t: ['E3', 'G3', 'Bb3'],
    f: ['E3', 'G3', 'Bb3', 'C4'],
  },
  C7inv: {
    d: ['E3', 'G3'],
    t: ['E3', 'G3', 'C4'],
    f: ['E3', 'G3', 'C4'],
  },
  F: {
    d: ['F3', 'A3'],
    t: ['C3', 'F3', 'A3'],
    f: ['F3', 'A3', 'C4'],
  },
  Fm: {
    d: ['F3', 'Ab3'],
    t: ['C3', 'F3', 'Ab3'],
    f: ['F3', 'Ab3', 'C4'],
  },
  'F#dim7': {
    d: ['C3', 'Eb3'],
    t: ['C3', 'Eb3', 'A3'],
    f: ['C3', 'Eb3', 'F#3', 'A3'],
  },
  G7: {
    d: ['F3', 'G3'],
    t: ['D3', 'F3', 'B3'],
    f: ['D3', 'F3', 'G3', 'B3'],
  },
  D7: {
    d: ['F#3', 'A3'],
    t: ['F#3', 'A3', 'C4'],
    f: ['D3', 'F#3', 'A3', 'C4'],
  },
  Am: {
    d: ['E3', 'A3'],
    t: ['E3', 'A3', 'C4'],
    f: ['E3', 'A3', 'C4'],
  },
  A7: {
    d: ['G3', 'C#4'],
    t: ['G3', 'A3', 'C#4'],
    f: ['E3', 'G3', 'A3', 'C#4'],
  },
  Dm: {
    d: ['F3', 'A3'],
    t: ['D3', 'F3', 'A3'],
    f: ['D3', 'F3', 'A3', 'D4'],
  },
  F7: {
    d: ['F3', 'A3'],
    t: ['F3', 'A3', 'C4'],
    f: ['F3', 'A3', 'C4'],
  },
  Bb: {
    d: ['F3', 'Bb3'],
    t: ['D3', 'F3', 'Bb3'],
    f: ['D3', 'F3', 'Bb3'],
  },
  Bbm: {
    d: ['F3', 'Bb3'],
    t: ['Db3', 'F3', 'Bb3'],
    f: ['Db3', 'F3', 'Bb3'],
  },
  Gm: {
    d: ['G3', 'Bb3'],
    t: ['D3', 'G3', 'Bb3'],
    f: ['D3', 'G3', 'Bb3'],
  },
  Gm7: {
    d: ['F3', 'Bb3'],
    t: ['D3', 'F3', 'Bb3'],
    f: ['D3', 'F3', 'G3', 'Bb3'],
  },
  Bdim7: {
    d: ['D3', 'F3'],
    t: ['D3', 'F3', 'Ab3'],
    f: ['D3', 'F3', 'Ab3', 'B3'],
  },
};

function lhFingers(chord) {
  if (!Array.isArray(chord)) return 5;
  if (chord.length === 2) return [3, 1];
  if (chord.length === 3) return [4, 2, 1];
  return [5, 3, 2, 1];
}

function bassFingers(target) {
  return Array.isArray(target) ? [5, 1] : 5;
}

function pickChord(name, level) {
  const v = VOICINGS[name];
  if (level <= 2) return v.d;
  if (level === 3) return v.t;
  return v.f;
}

function pickBass(note, useOctave) {
  if (!useOctave) return note;
  const m = toMidi(note);
  if (m >= 48) return [fromMidi(m - 12), note]; // e.g. C3 -> [C2, C3]
  return [note, fromMidi(m + 12)]; // e.g. G2 -> [G2, G3], F2 -> [F2, F3]
}

/**
 * Build one 4-beat stride bar: bass1(1), chord1(1), bass2(1), chord2(1).
 * `opts.oct1` / `opts.oct2`: octave-double the bass hit (used in T4/T5).
 * `opts.rest4`: replace beat 4 chord with a crisp ragtime rest before RH pickup.
 * `opts.dyn`: velocity offset.
 */
function stride(b1, c1, b2, c2, level, opts = {}) {
  const { oct1 = false, oct2 = false, rest4 = false, dyn = 0 } = opts;
  const t1 = pickBass(b1, (level >= 4 && oct1) || level >= 6);
  const t2 = pickBass(b2, (level >= 5 && oct2) || level >= 6);
  const ch1 = pickChord(c1, level);
  const ch2 = pickChord(c2, level);
  const bv = Math.min(104, 72 + level * 4 + dyn);
  const cv = Math.min(96, 62 + level * 3 + dyn);
  const beat4 = rest4 ? [null, 1] : [ch2, 1, lhFingers(ch2), cv, 0.48];
  return [
    [t1, 1, bassFingers(t1), bv, 0.7],
    [ch1, 1, lhFingers(ch1), cv, 0.48],
    [t2, 1, bassFingers(t2), bv - 3, rest4 ? 0.55 : 0.7],
    beat4,
  ];
}

// Convenience shorthand for RH single/chord events
const n = (p, d, f = 0, v = 90, g = 0.88) => [p, d, f, v, g];
const r = (d) => [null, d];

// ── INTRO (4 bars = 16 beats, C-dur) ─────────────────────────────────────────
// Exact 1902 three-octave descending cascade ending on crisp G7 + D4–D#4 pickup.

function introMotif(topOct, vel, isChromaticTail = false, hand = 'right') {
  const d = (k) => `${k}${topOct}`;
  const lo = (k) => `${k}${topOct - 1}`;
  const f = hand === 'left' ? [2, 1, 3, 5, 4, 5, 4] : [4, 5, 3, 1, 2, 1, 2];
  if (isChromaticTail) {
    return [
      n(d('D'), 0.5, f[0], vel),
      n(d('E'), 0.5, f[1], vel + 2),
      n(d('C'), 0.5, f[2], vel),
      n(lo('A'), 1.0, f[3], vel - 2),
      n(lo('B'), 0.5, f[4], vel - 2),
      n(lo('A'), 0.5, f[5], vel - 4),
      n(lo('Ab'), 0.5, f[6], vel - 4),
    ];
  }
  return [
    n(d('D'), 0.5, f[0], vel),
    n(d('E'), 0.5, f[1], vel + 2),
    n(d('C'), 0.5, f[2], vel),
    n(lo('A'), 1.0, f[3], vel - 2),
    n(lo('B'), 0.5, f[4], vel - 2),
    n(lo('G'), 1.0, f[5], vel - 4, 0.78),
  ];
}

function buildIntro(level) {
  const concert = level >= 5;
  const g7Rh =
    level === 1
      ? n('G4', 1.0, 3, 86, 0.55)
      : level === 2
        ? n(['B4', 'D5', 'G5'], 1.0, [1, 2, 5], 92, 0.5)
        : n(['B4', 'D5', 'F5', 'G5'], 1.0, [1, 2, 4, 5], concert ? 104 : 96, 0.48);

  const right = [
    ...introMotif(6, concert ? 96 : 88),
    ...introMotif(5, concert ? 88 : 84),
    ...introMotif(4, concert ? 82 : 80, true),
    n('G3', 1.0, 1, concert ? 90 : 82, 0.55),
    r(1.0),
    g7Rh,
    n('D4', 0.5, 1, 78),
    n('D#4', 0.5, 2, 82),
  ];

  const left =
    level === 1
      ? [r(12.0), n('G2', 1.0, 5, 72, 0.6), r(1.0), n('G2', 1.0, 5, 76, 0.55), r(1.0)]
      : [
          ...introMotif(5, concert ? 84 : 76, false, 'left'),
          ...introMotif(4, concert ? 78 : 74, false, 'left'),
          ...introMotif(3, concert ? 74 : 72, true, 'left'),
          n('G2', 1.0, 5, concert ? 86 : 78, 0.55),
          r(1.0),
          concert
            ? n(['G2', 'D3', 'F3', 'G3'], 1.0, [5, 3, 2, 1], 96, 0.48)
            : n(['G2', 'G3'], 1.0, [5, 1], 84, 0.5),
          r(1.0),
        ];

  return { label: 'Intro', right, left };
}

// ── STRAIN A (16 bars = 64 beats, C-dur) ─────────────────────────────────────
// Preceded by D4(0.5) D#4(0.5) pickup on beat 3.0–4.0 of previous bar.
// Ending: 'toA' | 'toB' | 'toC' | 'fin'
// Level: 1 (fragment A1–A4 only), 2 (single RH + dyad stride), 3 (dyads + triad stride),
//        4 (authentic rich RH + octave-accent stride), 5 (concert), 6 (concert repeat A')

function aLeaps(level, pickup, dyn = 0) {
  const v = 90 + dyn;
  const full = level >= 6;
  const hiC = (dur, isHold = false) => {
    if (full && isHold) return n(['E4', 'G4', 'C5'], dur, [1, 2, 5], v + 4, 0.92);
    if (level >= 5 && isHold) return n(['E4', 'C5'], dur, [1, 5], v + 2, 0.92);
    if (full) return n(['G4', 'C5'], dur, [2, 5], v + 2, 0.88);
    return n('C5', dur, 5, v, isHold ? 0.92 : 0.88);
  };
  return [
    // Bar 1 (3.5) + tied C5 into Bar 2 (2.5) = 6.0 beats
    n('E4', 0.5, 1, v - 6, 0.8),
    hiC(1.0),
    n('E4', 0.5, 1, v - 6, 0.8),
    hiC(1.0),
    n('E4', 0.5, 1, v - 4, 0.8),
    hiC(2.5, true),
    // Bar 2 tail (2.0 beats) -> total 8.0 beats
    r(0.5),
    ...pickup,
  ];
}

function aHookBar(level, dyn = 0) {
  // E5(0.5) C5(0.5) D5(0.5) E5(1.0) B4(0.5) D5(1.0) = 4.0 beats (over C -> G7)
  const v = 92 + dyn;
  if (level >= 6) {
    return [
      n(['G4', 'C5', 'E5'], 0.5, [1, 3, 5], v + 4),
      n(['E4', 'C5'], 0.5, [1, 5], v),
      n(['F4', 'D5'], 0.5, [1, 5], v),
      n(['G4', 'C5', 'E5'], 1.0, [1, 3, 5], v + 5),
      n(['F4', 'B4'], 0.5, [1, 4], v),
      n(['F4', 'B4', 'D5'], 1.0, [1, 3, 5], v + 3, 0.86),
    ];
  }
  if (level >= 4) {
    return [
      n(['G4', 'E5'], 0.5, [1, 5], v + 2),
      n('C5', 0.5, 3, v - 2),
      n('D5', 0.5, 4, v - 2),
      n(['G4', 'E5'], 1.0, [1, 5], v + 3),
      n(['F4', 'B4'], 0.5, [1, 3], v - 2),
      n(['F4', 'D5'], 1.0, [1, 5], v + 1, 0.86),
    ];
  }
  if (level === 3) {
    return [
      n(['C5', 'E5'], 0.5, [3, 5], v),
      n('C5', 0.5, 3, v - 2),
      n('D5', 0.5, 4, v - 2),
      n(['C5', 'E5'], 1.0, [3, 5], v + 2),
      n('B4', 0.5, 2, v - 2),
      n(['G4', 'D5'], 1.0, [1, 5], v, 0.86),
    ];
  }
  return [
    n('E5', 0.5, 5, v),
    n('C5', 0.5, 3, v - 2),
    n('D5', 0.5, 4, v - 2),
    n('E5', 1.0, 5, v + 2),
    n('B4', 0.5, 2, v - 2),
    n('D5', 1.0, 4, v, 0.86),
  ];
}

function buildA_FragmentT1(label = 'Temat A (fragment)') {
  const pickCD = [n('C5', 0.5, 3, 86), n('D5', 0.5, 4, 88), n('D#5', 0.5, 3, 90)];
  const right = [
    ...aLeaps(1, pickCD, -2),
    ...aHookBar(1, -2),
    n('C5', 4.0, 3, 88, 0.92),
  ];
  const left = [
    n('C3', 4.0, 5, 70, 0.9),
    n('C3', 4.0, 5, 70, 0.9),
    n('C3', 2.0, 5, 70, 0.88),
    n('G2', 2.0, 5, 70, 0.88),
    n('C3', 4.0, 5, 72, 0.92),
  ];
  return { label, right, left };
}

function buildA(ending, level, label = 'Część A') {
  const v = 90 + (level >= 6 ? 4 : 0);
  const sLvl = Math.min(5, level);
  const pickCD = [n('C5', 0.5, 3, v - 4), n('D5', 0.5, 4, v - 2), n('D#5', 0.5, 3, v)];
  const pickAG = [n('A4', 0.5, 3, v - 4), n('G4', 0.5, 2, v - 2), n('F#4', 0.5, 1, v)];
  const pickDD = [n('D4', 0.5, 1, v - 8), n('D#4', 0.5, 2, v - 4)];

  const cCad = (dur) => {
    if (level >= 6) return n(['E4', 'G4', 'C5'], dur, [1, 2, 5], v + 2, 0.88);
    if (level >= 4) return n(['E4', 'C5'], dur, [1, 5], v, 0.88);
    if (level === 3) return n(['E4', 'C5'], dur, [1, 5], v - 2, 0.88);
    return n('C5', dur, 3, v - 2, 0.88);
  };

  // Bars 7–8: A4 C5 E5- D5 C5 A4 D5(tied 2.5) | r(1) D4 D#4 (D7 -> G7)
  const a7_8 =
    level >= 6
      ? [
          n(['F#4', 'A4'], 0.5, [1, 2], v),
          n(['F#4', 'C5'], 0.5, [1, 3], v),
          n(['F#4', 'C5', 'E5'], 1.0, [1, 3, 5], v + 4),
          n(['F#4', 'D5'], 0.5, [1, 4], v),
          n(['F#4', 'C5'], 0.5, [1, 3], v),
          n('A4', 0.5, 2, v - 2),
          n(['D4', 'G4', 'B4', 'D5'], 2.5, [1, 2, 3, 5], v + 3, 0.88),
          r(1.0),
          ...pickDD,
        ]
      : level >= 4
        ? [
            n('A4', 0.5, 2, v - 2),
            n(['F#4', 'C5'], 0.5, [1, 3], v),
            n(['A4', 'E5'], 1.0, [1, 5], v + 3),
            n('D5', 0.5, 4, v - 2),
            n('C5', 0.5, 3, v - 2),
            n('A4', 0.5, 2, v - 2),
            n(['G4', 'B4', 'D5'], 2.5, [1, 3, 5], v + 2, 0.88),
            r(1.0),
            ...pickDD,
          ]
        : [
            n('A4', 0.5, 2, v - 2),
            n('C5', 0.5, 3, v),
            level === 3 ? n(['A4', 'E5'], 1.0, [2, 5], v + 2) : n('E5', 1.0, 5, v + 2),
            n('D5', 0.5, 4, v - 2),
            n('C5', 0.5, 3, v - 2),
            n('A4', 0.5, 2, v - 2),
            level === 3 ? n(['G4', 'D5'], 2.5, [1, 5], v, 0.88) : n('D5', 2.5, 4, v, 0.88),
            r(1.0),
            ...pickDD,
          ];

  // Bars 13–14: C -> C7/Bb | F/A -> Fm/Ab (iconic chromatic turnaround)
  const a13 =
    level >= 5
      ? [
          n(['G4', 'C5', 'E5'], 0.5, [1, 3, 5], v + 3),
          n('C5', 0.5, 3, v - 2),
          n('D5', 0.5, 4, v - 2),
          n(['G4', 'Bb4', 'E5'], 1.0, [1, 2, 5], v + 4),
          n('C5', 0.5, 3, v - 2),
          n('D5', 0.5, 4, v - 2),
          n(['Bb4', 'E5'], 0.5, [2, 5], v + 2),
        ]
      : level >= 3
        ? [
            n(['G4', 'E5'], 0.5, [1, 5], v + 1),
            n('C5', 0.5, 3, v - 2),
            n('D5', 0.5, 4, v - 2),
            n(['G4', 'E5'], 1.0, [1, 5], v + 2),
            n('C5', 0.5, 3, v - 2),
            n('D5', 0.5, 4, v - 2),
            n('E5', 0.5, 5, v),
          ]
        : [
            n('E5', 0.5, 5, v),
            n('C5', 0.5, 3, v - 2),
            n('D5', 0.5, 4, v - 2),
            n('E5', 1.0, 5, v + 2),
            n('C5', 0.5, 3, v - 2),
            n('D5', 0.5, 4, v - 2),
            n('E5', 0.5, 5, v),
          ];

  const a14 =
    level >= 6
      ? [
          n(['A4', 'C5', 'F5'], 0.5, [1, 2, 5], v + 5),
          n(['A4', 'C5'], 0.5, [1, 3], v),
          n('A4', 0.5, 2, v - 2),
          n(['F4', 'C5'], 1.0, [1, 4], v + 4),
          n(['Ab4', 'C5'], 0.5, [2, 3], v + 1),
          n('D5', 0.5, 4, v),
          n(['F4', 'D#5'], 0.5, [1, 5], v + 3),
        ]
      : level >= 4
        ? [
            n(['A4', 'F5'], 0.5, [1, 5], v + 3),
            n('C5', 0.5, 3, v - 2),
            n('A4', 0.5, 1, v - 2),
            n(['F4', 'C5'], 1.0, [1, 4], v + 3),
            n(['Ab4', 'C5'], 0.5, [2, 3], v),
            n('D5', 0.5, 4, v),
            n('D#5', 0.5, 3, v + 2),
          ]
        : [
            n('F5', 0.5, 5, v + 2),
            n('C5', 0.5, 3, v - 2),
            n('A4', 0.5, 1, v - 2),
            n('C5', 1.0, 3, v),
            n('C5', 0.5, 3, v),
            n('D5', 0.5, 4, v),
            n('D#5', 0.5, 3, v + 2),
          ];

  let a16Rh;
  let a16Lh;
  if (ending === 'fin') {
    a16Rh =
      level >= 4
        ? [n(['E4', 'G4', 'C5'], 4.0, [1, 2, 5], v + 2, 0.92)]
        : [n(['E4', 'C5'], 4.0, [1, 5], v, 0.92)];
    a16Lh = [
      n('C3', 1.0, 5, 80, 0.72),
      n(pickChord('C', sLvl), 1.0, lhFingers(pickChord('C', sLvl)), 72, 0.56),
      n(['C2', 'G2', 'C3'], 2.0, [5, 2, 1], 86, 0.92),
    ];
  } else {
    const tail =
      ending === 'toA'
        ? [r(1.0), ...pickDD]
        : ending === 'toB'
          ? [r(0.5), n('E4', 0.5, 1, v - 6), n('F4', 0.5, 2, v - 4), n('F#4', 0.5, 3, v - 2)]
          : [r(0.5), n('A4', 0.5, 2, v - 6), n('Bb4', 0.5, 3, v - 4), n('B4', 0.5, 4, v - 2)];
    a16Rh = [cCad(2.0), ...tail];
    a16Lh = stride('C3', 'C', 'C3', 'C', sLvl, { oct1: level >= 4, oct2: level >= 5, rest4: true });
  }

  const right = [
    ...aLeaps(level, pickCD, level >= 6 ? 2 : 0),
    ...aHookBar(level, level >= 6 ? 2 : 0),
    cCad(2.0), r(1.0), ...pickDD,
    ...aLeaps(level, pickAG, level >= 6 ? 2 : 0),
    ...a7_8,
    ...aLeaps(level, pickCD, level >= 6 ? 4 : 0),
    ...aHookBar(level, level >= 6 ? 4 : 0),
    cCad(2.0), r(0.5), ...pickCD,
    ...a13,
    ...a14,
    ...aHookBar(level, level >= 6 ? 4 : 2),
    ...a16Rh,
  ];

  const o4 = level >= 4;
  const o5 = level >= 5;
  const o6 = level >= 6;
  const left = [
    // A1–A4
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o6 }),
    ...stride('C3', 'C', 'G2', 'G7', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o5, rest4: true }),
    // A5–A8
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'A2', 'Am', sLvl, { oct1: o6 }),
    ...stride('D3', 'D7', 'A2', 'D7', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('G2', 'G7', 'G2', 'G7', sLvl, { oct1: o5, rest4: true }),
    // A9–A12
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o6 }),
    ...stride('C3', 'C', 'G2', 'G7', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o5, rest4: true }),
    // A13–A16 (C -> C7/Bb | F/A -> Fm/Ab | C/G -> G7 | C)
    ...stride('C3', 'C', 'Bb2', 'C7inv', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    ...stride('A2', 'F', 'Ab2', 'Fm', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    ...stride('G2', 'C', 'G2', 'G7', sLvl, { oct1: o4, oct2: o5, dyn: 2 }),
    ...a16Lh,
  ];

  return { label, right, left };
}

// ── STRAIN B (16 bars = 64 beats, C-dur) ─────────────────────────────────────
// Preceded by E4–F4–F#4 (or E5–F5–F#5 for Joplin's iconic "Repeat 8va").
// All base RH pitches stay inside E4–G5 so shiftOct=1 stays strictly ≤ G6 (MIDI 91)!
// Ending: 'toB' | 'toB8va' | 'toA' | 'fin'

function buildB(ending, level, label = 'Część B', shiftOct = 0) {
  const s = shiftOct * 12;
  const v = 90 + (level >= 5 ? 3 : 0);
  const sLvl = Math.min(5, level);
  const rich = level >= 4;
  const conc = level >= 5;

  const dy = (lo, hi, dur, fLo, fHi, vel = v, gate = 0.86) =>
    rich ? n([lo, hi], dur, [fLo, fHi], vel, gate) : n(hi, dur, fHi, vel, gate);
  const tr = (a, b, c, dur, f, vel = v + 2, gate = 0.86) =>
    conc ? n([a, b, c], dur, f, vel, gate) : rich ? n([a, c], dur, [f[0], f[2]], vel, gate) : n(c, dur, f[2], vel, gate);

  const b1 = [
    tr('C4', 'E4', 'G4', 0.5, [1, 2, 4], v + 2),
    n('E4', 0.5, 2, v - 4),
    dy('E4', 'G4', 0.5, 1, 3, v - 2),
    tr('E4', 'G4', 'C5', 1.0, [1, 2, 5], v + 4),
    dy('F4', 'A4', 0.5, 1, 3, v),
    dy('E4', 'G4', 1.0, 1, 3, v, 0.84),
  ];
  const b2 = [
    dy('E4', 'C5', 0.5, 1, 5, v),
    dy('F4', 'D5', 0.5, 1, 5, v),
    tr('G4', 'C5', 'E5', 1.0, [1, 3, 5], v + 4),
    dy('E4', 'C5', 0.5, 1, 5, v - 2, 0.72),
    r(0.5),
    n('G4', 0.5, 2, v - 4),
    n('G#4', 0.5, 3, v - 2),
  ];
  const b3 = [
    // F -> Fm
    dy('F4', 'A4', 0.5, 1, 3, v + 1),
    n('F4', 0.5, 1, v - 4),
    dy('F4', 'A4', 0.5, 1, 3, v - 2),
    tr('F4', 'A4', 'C5', 1.0, [1, 2, 5], v + 4),
    dy('F4', 'Ab4', 0.5, 1, 2, v + 1),
    tr('F4', 'Ab4', 'C5', 1.0, [1, 2, 5], v + 3, 0.84),
  ];

  const pickEFFs = [n('E4', 0.5, 1, v - 6), n('F4', 0.5, 2, v - 4), n('F#4', 0.5, 3, v - 2)];
  const b4 = [tr('C4', 'E4', 'G4', 2.0, [1, 2, 4], v, 0.86), r(0.5), ...pickEFFs];

  const b6 = [
    dy('E4', 'C5', 0.5, 1, 5, v),
    dy('F4', 'D5', 0.5, 1, 5, v),
    tr('G4', 'C5', 'E5', 1.0, [1, 3, 5], v + 4),
    dy('C5', 'G5', 0.5, 1, 5, v + 4),
    dy('G4', 'E5', 0.5, 1, 5, v + 1),
    n('D5', 0.5, 4, v - 2),
    n('C5', 0.5, 3, v - 2),
  ];
  const b7 = [
    // D7
    dy('F#4', 'A4', 0.5, 1, 2, v + 1),
    n('F#4', 0.5, 1, v - 4),
    dy('F#4', 'A4', 0.5, 1, 2, v),
    tr('F#4', 'A4', 'C5', 1.0, [1, 2, 4], v + 4),
    dy('A4', 'E5', 0.5, 1, 5, v + 2),
    n('D5', 0.5, 4, v),
    n('C5', 0.5, 3, v),
  ];
  const b8 = [tr('D4', 'F4', 'B4', 2.0, [1, 2, 5], v + 1, 0.86), r(0.5), ...pickEFFs];

  const b12 = [
    tr('C4', 'E4', 'G4', 2.0, [1, 2, 4], v, 0.86),
    r(0.5),
    n('C5', 0.5, 2, v - 2),
    n('D5', 0.5, 3, v),
    n('E5', 0.5, 4, v + 2),
  ];
  const b13 = [
    // F -> F#dim7
    tr('A4', 'C5', 'F5', 0.5, [1, 2, 5], v + 5),
    n('C5', 0.5, 2, v),
    dy('F4', 'A4', 0.5, 1, 2, v - 2),
    dy('A4', 'C5', 1.0, 2, 4, v + 4),
    tr('F#4', 'A4', 'D#5', 0.5, [1, 2, 5], v + 2),
    n('C5', 0.5, 2, v),
    tr('F#4', 'A4', 'D#5', 0.5, [1, 2, 5], v + 3),
  ];
  const b14 = [
    // C/G -> A7
    tr('G4', 'C5', 'E5', 0.5, [1, 3, 5], v + 4),
    n('C5', 0.5, 3, v),
    n('G4', 0.5, 1, v - 2),
    tr('E4', 'G4', 'E5', 1.0, [1, 2, 5], v + 4),
    n('C#5', 0.5, 2, v),
    dy('G4', 'E5', 0.5, 1, 4, v + 2),
    dy('A4', 'G5', 0.5, 1, 5, v + 4),
  ];
  const b15 = [
    // D7 -> G7
    tr('A4', 'C5', 'F#5', 0.5, [1, 2, 5], v + 5),
    n('D5', 0.5, 3, v),
    n('A4', 0.5, 1, v - 2),
    tr('G4', 'B4', 'D5', 1.0, [1, 3, 5], v + 4),
    n('B4', 0.5, 2, v),
    dy('G4', 'F5', 0.5, 1, 5, v + 3),
    dy('G4', 'D5', 0.5, 1, 4, v + 2),
  ];

  const bodyShifted = shiftEvents(
    [...b1, ...b2, ...b3, ...b4, ...b1, ...b6, ...b7, ...b8, ...b1, ...b2, ...b3, ...b12, ...b13, ...b14, ...b15],
    s
  );

  // Bar 16 RH: cadence sits in shifted register, while pickup sits in next section's register!
  const b16Cad = shiftEvents([tr('E4', 'G4', 'C5', ending === 'fin' ? 4.0 : 2.0, [1, 2, 5], v + 2, 0.9)], s);
  let b16Tail = [];
  if (ending === 'toB8va') {
    b16Tail = [r(0.5), n('E5', 0.5, 1, v - 4), n('F5', 0.5, 2, v - 2), n('F#5', 0.5, 3, v)];
  } else if (ending === 'toB') {
    b16Tail = [r(0.5), ...pickEFFs];
  } else if (ending === 'toA') {
    b16Tail = [r(1.0), n('D4', 0.5, 1, v - 6), n('D#4', 0.5, 2, v - 4)];
  }

  const right = [...bodyShifted, ...b16Cad, ...b16Tail];

  const o4 = level >= 4;
  const o5 = level >= 5;
  const o8 = shiftOct > 0;
  const b16Lh =
    ending === 'fin'
      ? [
          n(pickBass('C3', o4), 1.0, bassFingers(pickBass('C3', o4)), 86, 0.72),
          n(pickChord('C', sLvl), 1.0, lhFingers(pickChord('C', sLvl)), 78, 0.56),
          n(['C2', 'G2', 'C3'], 2.0, [5, 2, 1], 92, 0.9),
        ]
      : stride('C3', 'C', 'C3', 'C', sLvl, { oct1: o4, oct2: o5, rest4: true });

  const left = [
    // B1–B4
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o4, oct2: o8 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o5 }),
    ...stride('F2', 'F', 'F2', 'Fm', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o5, rest4: true }),
    // B5–B8
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o4, oct2: o8 }),
    ...stride('C3', 'C', 'E2', 'C', sLvl, { oct1: o5 }),
    ...stride('D3', 'D7', 'A2', 'D7', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('G2', 'G7', 'G2', 'G7', sLvl, { oct1: o5, rest4: true }),
    // B9–B12
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o4, oct2: o8 }),
    ...stride('C3', 'C', 'G2', 'C', sLvl, { oct1: o5 }),
    ...stride('F2', 'F', 'F2', 'Fm', sLvl, { oct1: o4, oct2: o5 }),
    ...stride('C3', 'C', 'E2', 'C7', sLvl, { oct1: o5, oct2: o8 }),
    // B13–B16
    ...stride('F2', 'F', 'F#2', 'F#dim7', sLvl, { oct1: o5, oct2: o8, dyn: 2 }),
    ...stride('G2', 'C', 'A2', 'A7', sLvl, { oct1: o5, oct2: o8, dyn: 2 }),
    ...stride('D3', 'D7', 'G2', 'G7', sLvl, { oct1: o4, oct2: o5, dyn: 2 }),
    ...b16Lh,
  ];

  return { label, right, left };
}

// ── STRAIN C — TRIO (16 bars = 64 beats, F-dur) ──────────────────────────────
// Warm, singing subdominant contrast. Preceded by A4–Bb4–B4 pickup.
// Ending: 'toC' | 'toIntro2'

function buildC(ending, level, label = 'Trio C (F-dur)') {
  const v = 86 + (level >= 6 ? 4 : level >= 5 ? 2 : 0);
  const sLvl = Math.min(5, level);
  const conc = level >= 5;
  const full = level >= 6;

  const dy = (lo, hi, dur, fLo, fHi, vel = v, gate = 0.88) =>
    n([lo, hi], dur, [fLo, fHi], vel, gate);
  const tr = (a, b, c, dur, f, vel = v + 2, gate = 0.88) =>
    full ? n([a, b, c], dur, f, vel, gate) : conc ? n([a, c], dur, [f[0], f[2]], vel, gate) : n([b, c], dur, [f[1], f[2]], vel, gate);

  const c1 = [
    tr('F4', 'A4', 'C5', 1.0, [1, 2, 4], v + 2),
    n('A4', 0.5, 2, v - 4),
    tr('F4', 'A4', 'C5', 1.0, [1, 2, 4], v + 2),
    dy('A4', 'F5', 0.5, 1, 5, v + 3),
    n('E5', 0.5, 4, v),
    n('D5', 0.5, 3, v),
  ];
  const c2 = [
    tr('F4', 'A4', 'C5', 1.5, [1, 2, 4], v + 2, 0.9),
    n('A4', 0.5, 2, v - 4),
    n('G4', 0.5, 1, v - 4),
    n('A4', 0.5, 2, v - 2),
    n('C5', 0.5, 3, v),
    n('C#5', 0.5, 4, v + 1),
  ];
  const c3 = [
    // Bb
    tr('F4', 'Bb4', 'D5', 0.5, [1, 3, 5], v + 3),
    n('Bb4', 0.5, 2, v - 2),
    dy('F4', 'D5', 0.5, 1, 5, v),
    tr('F4', 'Bb4', 'F5', 1.0, [1, 2, 5], v + 4),
    dy('F4', 'D5', 0.5, 1, 4, v),
    dy('F4', 'Bb4', 1.0, 1, 3, v, 0.86),
  ];
  const c4 = [
    tr('F4', 'A4', 'C5', 2.0, [1, 2, 4], v + 1, 0.88),
    r(0.5),
    n('A4', 0.5, 2, v - 4),
    n('Bb4', 0.5, 3, v - 2),
    n('C5', 0.5, 4, v),
  ];
  const c5 = [
    // Gm
    tr('G4', 'Bb4', 'D5', 0.5, [1, 2, 4], v + 2),
    n('Bb4', 0.5, 2, v - 2),
    n('G4', 0.5, 1, v - 4),
    dy('G4', 'Bb4', 1.0, 1, 2, v),
    dy('G4', 'D5', 0.5, 1, 4, v + 1),
    dy('Bb4', 'G5', 0.5, 1, 5, v + 4),
    n('F5', 0.5, 4, v + 1),
  ];
  const c6 = [
    // C7
    tr('G4', 'Bb4', 'E5', 0.5, [1, 2, 5], v + 3),
    n('C5', 0.5, 3, v - 2),
    n('Bb4', 0.5, 2, v - 4),
    dy('G4', 'C5', 1.0, 1, 3, v + 1),
    dy('Bb4', 'E5', 0.5, 2, 5, v + 2),
    n('D5', 0.5, 4, v),
    n('C5', 0.5, 3, v),
  ];
  const c7 = [
    // G7 (bright V7/V in F-dur)
    tr('F4', 'G4', 'B4', 0.5, [1, 2, 4], v + 3),
    n('G4', 0.5, 1, v - 4),
    dy('G4', 'B4', 0.5, 1, 3, v),
    tr('F4', 'B4', 'D5', 1.0, [1, 3, 5], v + 4),
    dy('B4', 'F5', 0.5, 1, 5, v + 3),
    n('E5', 0.5, 4, v),
    n('D5', 0.5, 3, v),
  ];
  const pickABB = [n('A4', 0.5, 2, v - 6), n('Bb4', 0.5, 3, v - 4), n('B4', 0.5, 4, v - 2)];
  const c8 = [tr('G4', 'Bb4', 'C5', 2.0, [1, 2, 4], v + 1, 0.86), r(0.5), ...pickABB];

  const c10 = [
    // F -> F7/Eb
    tr('F4', 'A4', 'C5', 1.0, [1, 2, 4], v + 2),
    n('A4', 0.5, 2, v - 2),
    tr('Eb4', 'A4', 'C5', 1.0, [1, 3, 5], v + 4),
    n('A4', 0.5, 2, v - 2),
    n('C5', 0.5, 3, v),
    n('C#5', 0.5, 4, v + 2),
  ];
  const c11 = [
    // Bb/D -> Bbm/Db
    tr('F4', 'Bb4', 'D5', 0.5, [1, 2, 4], v + 3),
    n('Bb4', 0.5, 2, v - 2),
    dy('F4', 'D5', 0.5, 1, 4, v),
    tr('F4', 'Bb4', 'F5', 1.0, [1, 2, 5], v + 4),
    dy('F4', 'Db5', 0.5, 1, 4, v + 2),
    n('Bb4', 0.5, 2, v),
    dy('F4', 'Db5', 0.5, 1, 4, v + 3),
  ];
  const c12 = [
    // F/C -> D7
    tr('F4', 'A4', 'C5', 0.5, [1, 2, 4], v + 2),
    n('A4', 0.5, 2, v - 2),
    dy('F4', 'C5', 0.5, 1, 4, v),
    dy('A4', 'C5', 1.0, 2, 4, v + 3),
    n('C5', 0.5, 3, v),
    n('D5', 0.5, 4, v + 1),
    dy('A4', 'F#5', 0.5, 1, 5, v + 4),
  ];
  const c13 = [
    // Gm -> Bdim7
    tr('Bb4', 'D5', 'G5', 0.5, [1, 2, 5], v + 5),
    n('D5', 0.5, 3, v),
    n('Bb4', 0.5, 1, v - 2),
    tr('F4', 'Ab4', 'D5', 1.0, [1, 2, 4], v + 4),
    dy('Ab4', 'F5', 0.5, 1, 5, v + 3),
    n('D5', 0.5, 3, v),
    n('B4', 0.5, 2, v),
  ];
  const c14 = [
    // F/C -> D7
    tr('F4', 'A4', 'C5', 0.5, [1, 2, 4], v + 2),
    n('A4', 0.5, 2, v - 2),
    dy('F4', 'C5', 0.5, 1, 4, v),
    dy('A4', 'C5', 1.0, 2, 4, v + 3),
    tr('F#4', 'A4', 'D5', 0.5, [1, 2, 5], v + 1),
    n('C5', 0.5, 3, v),
    n('A4', 0.5, 2, v),
  ];

  const c15 = [
    // Gm7 -> C7
    tr('F4', 'G4', 'Bb4', 0.5, [1, 2, 3], v + 2),
    n('G4', 0.5, 1, v - 2),
    n('A4', 0.5, 2, v),
    tr('G4', 'Bb4', 'C5', 1.0, [1, 2, 4], v + 4),
    dy('G4', 'E5', 0.5, 1, 5, v + 1),
    n('D5', 0.5, 4, v + 1),
    dy('Bb4', 'E5', 0.5, 1, 5, v + 3),
  ];
  const c16 =
    ending === 'toC'
      ? [full ? n(['F4', 'A4', 'C5', 'F5'], 2.0, [1, 2, 3, 5], v + 3, 0.88) : tr('A4', 'C5', 'F5', 2.0, [1, 2, 5], v + 2, 0.88), r(0.5), ...pickABB]
      : [full ? n(['F4', 'A4', 'C5', 'F5'], 2.5, [1, 2, 3, 5], v + 3, 0.86) : tr('A4', 'C5', 'F5', 2.5, [1, 2, 5], v + 2, 0.86), r(1.5)];

  const right = [
    ...c1, ...c2, ...c3, ...c4,
    ...c5, ...c6, ...c7, ...c8,
    ...c1, ...c10, ...c11, ...c12,
    ...c13, ...c14, ...c15, ...c16,
  ];

  const o5 = level >= 5;
  const o6 = level >= 6;
  const left = [
    // C1–C4
    ...stride('F2', 'F', 'C3', 'F', sLvl, { oct1: true, oct2: o6, dyn: -2 }),
    ...stride('F2', 'F', 'C3', 'F', sLvl, { oct1: o5, dyn: -2 }),
    ...stride('Bb2', 'Bb', 'F2', 'Bb', sLvl, { oct1: true, oct2: o6 }),
    ...stride('F2', 'F', 'C3', 'F', sLvl, { oct1: o5, rest4: true }),
    // C5–C8
    ...stride('G2', 'Gm', 'D3', 'Gm', sLvl, { oct1: true, oct2: o6 }),
    ...stride('C3', 'C7', 'G2', 'C7', sLvl, { oct1: o5 }),
    ...stride('G2', 'G7', 'D3', 'G7', sLvl, { oct1: true, oct2: o6 }),
    ...stride('C3', 'C7', 'G2', 'C7', sLvl, { oct1: o5, rest4: true }),
    // C9–C12 (F -> F7/Eb | Bb/D -> Bbm/Db | F/C -> D7)
    ...stride('F2', 'F', 'C3', 'F', sLvl, { oct1: true, oct2: o6 }),
    ...stride('F2', 'F', 'Eb2', 'F7', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    ...stride('D2', 'Bb', 'Db2', 'Bbm', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    ...stride('C2', 'F', 'D2', 'D7', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    // C13–C16
    ...stride('G2', 'Gm', 'B2', 'Bdim7', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    ...stride('C3', 'F', 'D3', 'D7', sLvl, { oct1: true, oct2: o6, dyn: 1 }),
    ...stride('G2', 'Gm7', 'C3', 'C7', sLvl, { oct1: true, oct2: o5, dyn: 2 }),
    ...stride('F2', 'F', 'F2', 'F', sLvl, { oct1: true, oct2: o5, rest4: true }),
  ];

  return { label, right, left };
}

// ── INTRO 2 / PRZEJŚCIE (4 bars = 16 beats, F-dur → C-dur) ───────────────────
// Recalls the signature Intro cascade, pivoting from F-dur back to G7 -> C-dur.

function buildIntro2(level, label = 'Przejście (F-dur → C-dur)') {
  const conc = level >= 5;
  const fMotif = (oct, vel, hand = 'right') => {
    const f = hand === 'left' ? [2, 1, 3, 5, 4, 5] : [4, 5, 3, 1, 2, 1];
    return [
      n(`G${oct}`, 0.5, f[0], vel),
      n(`A${oct}`, 0.5, f[1], vel + 2),
      n(`F${oct}`, 0.5, f[2], vel),
      n(`D${oct}`, 1.0, f[3], vel - 2),
      n(`E${oct}`, 0.5, f[4], vel - 2),
      n(`C${oct}`, 1.0, f[5], vel - 4, 0.78),
    ];
  };

  const right = [
    ...fMotif(5, conc ? 94 : 88),
    ...introMotif(5, conc ? 90 : 84),
    ...introMotif(4, conc ? 84 : 80, true),
    n('G3', 1.0, 1, conc ? 90 : 84, 0.55),
    r(1.0),
    n(['B4', 'D5', 'F5', 'G5'], 1.0, [1, 2, 4, 5], conc ? 104 : 96, 0.48),
    n('C5', 0.5, 2, 86),
    n('E5', 0.5, 4, 90),
  ];

  const left = [
    ...fMotif(4, conc ? 82 : 76, 'left'),
    ...introMotif(4, conc ? 78 : 74, false, 'left'),
    ...introMotif(3, conc ? 74 : 72, true, 'left'),
    n('G2', 1.0, 5, conc ? 86 : 80, 0.55),
    r(1.0),
    conc
      ? n(['G2', 'D3', 'F3', 'G3'], 1.0, [5, 3, 2, 1], 96, 0.48)
      : n(['G2', 'G3'], 1.0, [5, 1], 88, 0.5),
    r(1.0),
  ];

  return { label, right, left };
}

// ── STRAIN D — FINAŁ (16 bars = 64 beats, C-dur) ─────────────────────────────
// Opens jubilantly on F (IV), precedes by C5–E5 pickup.
// Ending: 'toD' | 'fin'

function buildD(ending, level, label = 'Część D (C-dur)') {
  const v = 94 + (level >= 6 ? 6 : level >= 5 ? 3 : 0);
  const sLvl = Math.min(5, level);
  const conc = level >= 5;
  const grand = level >= 6;
  const isFin = ending === 'fin';

  const oc = (note, dur, vel = v, gate = 0.86) =>
    grand ? n([shiftNote(note, -12), note], dur, [1, 5], vel + 3, gate) : n(note, dur, 5, vel, gate);

  const ch4 = (notes, dur, vel = v + 4, gate = 0.86) => {
    if (grand) return n(notes, dur, [1, 2, 3, 5], vel + 4, gate);
    if (conc) return n([notes[0], notes[2], notes[3]], dur, [1, 3, 5], vel + 2, gate);
    return n([notes[0], notes[3]], dur, [1, 5], vel, gate);
  };

  const tr = (a, b, c, dur, f, vel = v + 2, gate = 0.86) =>
    conc ? n([a, b, c], dur, f, vel, gate) : n([a, c], dur, [f[0], f[2]], vel, gate);

  const d1 = [
    // F fanfare
    ch4(['F4', 'A4', 'C5', 'F5'], 0.5, v + 4),
    n('C5', 0.5, 2, v - 2),
    n('A4', 0.5, 1, v - 2),
    tr('F4', 'A4', 'C5', 1.0, [1, 2, 4], v + 3),
    tr('A4', 'C5', 'F5', 0.5, [1, 2, 5], v + 4),
    oc('A5', 1.0, v + 4, 0.86),
  ];
  const d2 = [
    // F -> F#dim7
    tr('A4', 'C5', 'G5', 0.5, [1, 2, 5], v + 2),
    tr('A4', 'C5', 'F5', 0.5, [1, 2, 5], v + 1),
    n('D5', 0.5, 3, v - 2),
    n(['A4', 'C5'], 1.0, [2, 4], v + 3),
    tr('F#4', 'A4', 'D#5', 0.5, [1, 2, 5], v + 3),
    n('C5', 0.5, 2, v),
    tr('F#4', 'A4', 'D#5', 0.5, [1, 2, 5], v + 4),
  ];
  const d3 = [
    // C/G -> C fanfare
    ch4(['E4', 'G4', 'C5', 'E5'], 0.5, v + 4),
    n('C5', 0.5, 3, v - 2),
    n('G4', 0.5, 1, v - 2),
    tr('E4', 'G4', 'C5', 1.0, [1, 2, 4], v + 3),
    tr('G4', 'C5', 'E5', 0.5, [1, 3, 5], v + 4),
    oc('G5', 1.0, v + 4, 0.86),
  ];
  const d4 = [
    // C -> G7
    tr('G4', 'C5', 'E5', 1.5, [1, 3, 5], v + 2, 0.88),
    n('C5', 0.5, 3, v - 2),
    n('G4', 1.0, 1, v - 2, 0.78),
    n(['G4', 'B4'], 0.5, [1, 3], v),
    tr('F4', 'B4', 'D5', 0.5, [1, 3, 5], v + 2),
  ];
  const d5 = [
    // G7 fanfare
    ch4(['F4', 'G4', 'B4', 'F5'], 0.5, v + 4),
    n('D5', 0.5, 3, v - 2),
    n('B4', 0.5, 1, v - 2),
    tr('F4', 'B4', 'D5', 1.0, [1, 3, 5], v + 3),
    tr('G4', 'B4', 'F5', 0.5, [1, 2, 5], v + 4),
    oc('G5', 1.0, v + 4, 0.86),
  ];
  const d6 = [
    // G7
    tr('G4', 'B4', 'F5', 0.5, [1, 2, 5], v + 2),
    n('E5', 0.5, 4, v),
    n('D5', 0.5, 3, v),
    tr('F4', 'G4', 'B4', 1.0, [1, 2, 4], v + 2),
    n('G4', 0.5, 1, v - 2),
    n(['F4', 'B4'], 0.5, [1, 3], v),
    tr('F4', 'B4', 'D5', 0.5, [1, 3, 5], v + 2),
  ];
  const d7 = [
    // C -> G7
    tr('G4', 'C5', 'E5', 0.5, [1, 3, 5], v + 3),
    n('C5', 0.5, 3, v - 2),
    n('G4', 0.5, 1, v - 2),
    tr('G4', 'B4', 'D5', 1.0, [1, 3, 5], v + 3),
    n('B4', 0.5, 2, v),
    tr('F4', 'B4', 'D5', 0.5, [1, 3, 5], v + 2),
    n('B4', 0.5, 2, v),
  ];
  const d8 = [
    // C -> A7 (rising drive into Dm)
    tr('E4', 'G4', 'C5', 1.5, [1, 2, 5], v + 2, 0.86),
    n('G4', 0.5, 1, v - 2),
    n('A4', 0.5, 1, v),
    n('C#5', 0.5, 2, v + 1),
    n('E5', 0.5, 3, v + 2),
    oc('G5', 0.5, v + 4),
  ];
  const d9 = [
    // Dm dramatic fanfare
    ch4(['F4', 'A4', 'D5', 'F5'], 0.5, v + 4),
    n('D5', 0.5, 3, v - 2),
    n('A4', 0.5, 1, v - 2),
    tr('F4', 'A4', 'D5', 1.0, [1, 2, 4], v + 3),
    tr('A4', 'D5', 'F5', 0.5, [1, 3, 5], v + 4),
    oc('A5', 1.0, v + 4, 0.86),
  ];
  const d10 = [
    // Dm -> Dm7
    tr('A4', 'D5', 'G5', 0.5, [1, 2, 5], v + 2),
    tr('A4', 'D5', 'F5', 0.5, [1, 2, 5], v + 1),
    n('E5', 0.5, 4, v - 2),
    tr('F4', 'A4', 'D5', 1.0, [1, 2, 5], v + 2),
    n('A4', 0.5, 1, v - 2),
    n(['A4', 'C5'], 0.5, [1, 3], v),
    n(['A4', 'D5'], 0.5, [1, 4], v + 2),
  ];
  const d12 = [
    // C -> C7
    tr('G4', 'C5', 'E5', 1.0, [1, 3, 5], v + 2),
    n('D5', 0.5, 4, v),
    n('C5', 0.5, 3, v),
    n('Bb4', 0.5, 1, v + 1),
    n('C5', 0.5, 2, v + 2),
    n('D5', 0.5, 3, v + 3),
    tr('G4', 'Bb4', 'E5', 0.5, [1, 2, 5], v + 4),
  ];
  const d13 = [
    // F -> F#dim7
    ch4(['F4', 'A4', 'C5', 'F5'], 0.5, v + 5),
    n('C5', 0.5, 2, v),
    n('A4', 0.5, 1, v - 2),
    n(['A4', 'C5'], 1.0, [2, 4], v + 4),
    tr('F#4', 'A4', 'D#5', 0.5, [1, 2, 5], v + 3),
    n('C5', 0.5, 2, v),
    tr('F#4', 'A4', 'D#5', 0.5, [1, 2, 5], v + 4),
  ];
  const d14 = [
    // C/G -> A7
    ch4(['E4', 'G4', 'C5', 'E5'], 0.5, v + 5),
    n('C5', 0.5, 3, v),
    n('G4', 0.5, 1, v - 2),
    tr('E4', 'G4', 'E5', 1.0, [1, 2, 5], v + 5),
    n('C#5', 0.5, 2, v),
    tr('G4', 'C#5', 'E5', 0.5, [1, 3, 5], v + 3),
    oc('G5', 0.5, v + 5),
  ];
  const d15 = isFin && conc
    ? [
        ch4(['F#4', 'A4', 'C5', 'F#5'], 0.5, v + 5),
        n('D5', 0.5, 3, v),
        n('A4', 0.5, 1, v),
        ch4(['D4', 'G4', 'B4', 'D5'], 1.0, v + 5),
        oc('G5', 0.5, v + 4),
        oc('A5', 0.5, v + 5),
        oc('B5', 0.5, v + 6),
      ]
    : [
        ch4(['F#4', 'A4', 'C5', 'F#5'], 0.5, v + 4),
        n('D5', 0.5, 3, v),
        n('A4', 0.5, 1, v - 2),
        tr('G4', 'B4', 'D5', 1.0, [1, 3, 5], v + 4),
        n('B4', 0.5, 2, v),
        tr('G4', 'B4', 'F5', 0.5, [1, 2, 5], v + 3),
        tr('G4', 'B4', 'D5', 0.5, [1, 2, 4], v + 2),
      ];

  let d16Rh;
  let d16Lh;
  if (isFin) {
    if (conc) {
      d16Rh = [
        n(['C5', 'E5', 'G5', 'C6'], 1.0, [1, 2, 3, 5], 112, 0.55),
        r(1.0),
        n(['C5', 'E5', 'G5', 'C6'], 2.0, [1, 2, 3, 5], 116, 0.92),
      ];
      d16Lh = [
        n(['C2', 'C3'], 1.0, [5, 1], 104, 0.7),
        n(['E3', 'G3', 'C4'], 1.0, [4, 2, 1], 92, 0.55),
        n(['C2', 'G2', 'C3'], 2.0, [5, 2, 1], 108, 0.92),
      ];
    } else {
      d16Rh = [
        n(['E4', 'G4', 'C5'], 1.0, [1, 2, 5], 104, 0.58),
        r(1.0),
        n(['C5', 'E5', 'G5', 'C6'], 2.0, [1, 2, 3, 5], 108, 0.92),
      ];
      d16Lh = [
        n(['C2', 'C3'], 1.0, [5, 1], 96, 0.7),
        n(['E3', 'G3', 'C4'], 1.0, [4, 2, 1], 86, 0.56),
        n(['C2', 'G2', 'C3'], 2.0, [5, 2, 1], 100, 0.92),
      ];
    }
  } else {
    d16Rh = [tr('E4', 'G4', 'C5', 2.0, [1, 2, 5], v + 3, 0.86), r(1.0), n('C5', 0.5, 2, v - 2), n('E5', 0.5, 4, v + 2)];
    d16Lh = stride('C3', 'C', 'C3', 'C', sLvl, { oct1: true, oct2: true, rest4: true });
  }

  const right = [
    ...d1, ...d2, ...d3, ...d4,
    ...d5, ...d6, ...d7, ...d8,
    ...d9, ...d10, ...d3, ...d12,
    ...d13, ...d14, ...d15, ...d16Rh,
  ];

  const o5 = level >= 5;
  const o6 = level >= 6;
  const left = [
    // D1–D4
    ...stride('F2', 'F', 'C3', 'F', sLvl, { oct1: true, oct2: o5, dyn: 2 }),
    ...stride('F2', 'F', 'F#2', 'F#dim7', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    ...stride('G2', 'C', 'C3', 'C', sLvl, { oct1: true, oct2: o5, dyn: 2 }),
    ...stride('C3', 'C', 'G2', 'G7', sLvl, { oct1: o5, oct2: o6 }),
    // D5–D8
    ...stride('G2', 'G7', 'D3', 'G7', sLvl, { oct1: true, oct2: o5, dyn: 2 }),
    ...stride('G2', 'G7', 'D3', 'G7', sLvl, { oct1: o5, oct2: o6 }),
    ...stride('C3', 'C', 'G2', 'G7', sLvl, { oct1: true, oct2: o5 }),
    ...stride('C3', 'C', 'A2', 'A7', sLvl, { oct1: o5, oct2: o6, dyn: 2 }),
    // D9–D12
    ...stride('D2', 'Dm', 'A2', 'Dm', sLvl, { oct1: true, oct2: o5, dyn: 2 }),
    ...stride('D2', 'Dm', 'A2', 'Dm', sLvl, { oct1: o5, oct2: o6 }),
    ...stride('G2', 'C', 'C3', 'C', sLvl, { oct1: true, oct2: o5, dyn: 2 }),
    ...stride('C3', 'C', 'E2', 'C7', sLvl, { oct1: o5, oct2: o6, dyn: 3 }),
    // D13–D16
    ...stride('F2', 'F', 'F#2', 'F#dim7', sLvl, { oct1: true, oct2: o6, dyn: 3 }),
    ...stride('G2', 'C', 'A2', 'A7', sLvl, { oct1: true, oct2: o6, dyn: 4 }),
    ...stride('D3', 'D7', 'G2', 'G7', sLvl, { oct1: true, oct2: true, dyn: 4 }),
    ...d16Lh,
  ];

  return { label, right, left };
}

// ── Exported 5-Tier Blueprint ────────────────────────────────────────────────

export default {
  'the-entertainer': {
    defaultTier: 2,
    tierBpms: { 1: 88, 2: 100, 3: 116, 4: 132, 5: 152 },
    tiers: {
      1: assembleTier(
        {
          bpm: 88,
          scope: 'fragment',
          scopeLabel: 'fragment',
          description:
            'Łagodny fragment otwierający (Intro i pierwsza fraza tematu A) — pojedyncza linia melodii i prosty, spokojny bas w wolnym tempie.',
        },
        [buildIntro(1), buildA_FragmentT1('Temat A (fragment)')]
      ),
      2: assembleTier(
        {
          bpm: 100,
          scope: 'fragment',
          scopeLabel: 'fragment',
          description:
            'Dwuręczne Intro w oktawach oraz pełna, 16-taktowa część A z kultowym chromatyzowanym zwrotem F/A–Fm/Ab i lekkim akompaniamentem stride.',
        },
        [buildIntro(2), buildA('fin', 2, 'Część A — Temat główny')]
      ),
      3: assembleTier(
        {
          bpm: 116,
          scope: 'extended',
          scopeLabel: 'rozszerzony',
          description:
            'Rozszerzona forma Intro–A–B w C-dur — synkopowane dwudźwięki w prawej ręce oraz klasyczny, trójdźwiękowy bas stride w lewej.',
        },
        [buildIntro(3), buildA('toB', 3, 'Część A'), buildB('fin', 3, 'Część B')]
      ),
      4: assembleTier(
        {
          bpm: 132,
          scope: 'full',
          scopeLabel: 'całość',
          description:
            'Pełny utwór (Intro–A–B–A–Trio C w F-dur–Przejście–Finał D w C-dur) — wszystkie oryginalne części Joplina z bogatymi akordami i oktawowym basem.',
        },
        [
          buildIntro(4),
          buildA('toB', 4, 'Część A'),
          buildB('toA', 4, 'Część B'),
          buildA('toC', 4, 'Część A (powrót)'),
          buildC('toIntro2', 4, 'Trio C (F-dur)'),
          buildIntro2(4, 'Przejście (F-dur → C-dur)'),
          buildD('fin', 4, 'Część D — Finał (C-dur)'),
        ]
      ),
      5: assembleTier(
        {
          bpm: 152,
          scope: 'full',
          scopeLabel: 'całość · koncert',
          description:
            'Pełna wersja koncertowa (152 takty, wydanie 1902): Intro–AA–BB (8va)–A–CC (Trio F-dur)–Przejście–DD z wirtuozowskimi oktawami, pełnym stride i repetycjami.',
        },
        [
          buildIntro(5),
          buildA('toA', 5, 'Część A'),
          buildA('toB', 6, 'Część A (powtórzenie)'),
          buildB('toB8va', 5, 'Część B', 0),
          buildB('toA', 5, 'Część B (8va)', 1),
          buildA('toC', 5, 'Część A (powrót)'),
          buildC('toC', 5, 'Trio C (F-dur)'),
          buildC('toIntro2', 6, 'Trio C (powtórzenie)'),
          buildIntro2(5, 'Przejście (F-dur → C-dur)'),
          buildD('toD', 5, 'Część D (C-dur)'),
          buildD('fin', 6, 'Część D — Wielki finał'),
        ]
      ),
    },
  },
};
