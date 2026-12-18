/**
 * Ludwig van Beethoven — Piano Sonata No. 14 in C-sharp minor, Op. 27 No. 2
 * Movement I: Adagio sostenuto ("Moonlight Sonata" / "Sonata Księżycowa")
 *
 * 100% public-domain classical masterwork (1801).
 * 5-tier graded arrangement for Piano Studio (Casio LK-280, 61 keys C2–C7, MIDI 36–96).
 *
 * Enharmonic spellings follow the 61-key single-accidental parser:
 *   B# -> C, E# -> F, F## -> G.
 * Bass octaves originally below C2 (F#1–B1) are cleanly adapted to C2–F#3
 * while preserving the authentic descending/ascending bass contour and spans <= 12 st.
 *
 * Complete canonical 69-bar form (276 beats, 4/4):
 *   mm.  1– 4  Introduction (C#m descending bass + Neapolitan D/F#)       [beat   0]
 *   mm.  5– 9  Exposition — Theme Ia (C#m -> E major)                      [beat  16]
 *   mm. 10–14  Exposition — Transition / Theme Ib (Em -> C -> Bm)          [beat  36]
 *   mm. 15–23  Exposition — Theme II (Bm -> C/B pedal -> B major)          [beat  56]
 *   mm. 24–31  Development — Sequential motif (F#m -> G#m -> A -> D/F#)    [beat  92]
 *   mm. 32–41  Retransition — G# dominant pedal & cascading arpeggios      [beat 124]
 *   mm. 42–51  Recapitulation — Intro + Theme I + Neapolitan D/F#          [beat 164]
 *   mm. 52–59  Recapitulation — Theme II (C#m -> D/C# pedal -> C# major)   [beat 204]
 *   mm. 60–69  Coda — Tenor dotted motif, rising/falling arpeggio & close  [beat 236]
 */

const T = 1 / 3;
const T2 = 2 / 3;

// Plain 1-beat triplet (3 × 1/3 beat)
const tr = (a, b, c, v = 64, f = [1, 2, 4], g = 0.98) => [
  [a, T, f[0], v, g],
  [b, T, f[1], Math.max(40, v - 3), g],
  [c, T, f[2], Math.min(120, v + 2), g],
];

// Repeat the same triplet `n` times
const trN = (n, a, b, c, v = 64, f = [1, 2, 4], g = 0.98) => {
  const out = [];
  for (let i = 0; i < n; i += 1) out.push(...tr(a, b, c, v, f, g));
  return out;
};

// Triplet with singing melody note struck on the 1st triplet eighth
const trM = (a, b, c, m, v = 64, mv = 86, f = [1, 2, 4, 5], g = 0.98) => [
  [[a, m], T, [f[0], f[3]], mv, 1.25],
  [b, T, f[1], Math.max(40, v - 3), g],
  [c, T, f[2], Math.min(120, v + 2), g],
];

// Concert-voiced triplet with fuller inner resonance on key downbeats (span <= 12 st)
const trMC = (a, b, c, m, v = 64, mv = 90, f = [1, 2, 4, 5], g = 0.98) => [
  [[a, b, m], T, [f[0], f[1], f[3]], mv, 1.25],
  [b, T, f[1], Math.max(40, v - 4), g],
  [c, T, f[2], Math.min(120, v + 2), g],
];

// Triplet carrying Beethoven's dotted-eighth + sixteenth motif (1st & 3rd triplet eighths)
const trD = (a, b, c, m1, m2 = m1, v = 64, mv1 = 84, mv2 = 80, f = [1, 2, 3, 5], g = 0.98) => [
  [[a, m1], T, [f[0], f[3]], mv1, 1.08],
  [b, T, f[1], Math.max(40, v - 3), g],
  [[c, m2], T, [f[2], f[3]], mv2, 0.98],
];

// Sustained left-hand event
const lh = (note, beats, finger = 5, vel = 68, gate = 0.95) => [note, beats, finger, vel, gate];

// ── Modular Right-Hand Sections (all exact multiples of 4 beats) ─────────────

// mm. 1–4: Introduction (16 beats)
function buildIntroRH() {
  return [
    // m. 1: C#m
    ...trN(4, 'G#3', 'C#4', 'E4', 60),
    // m. 2: C#m/B
    ...trN(4, 'G#3', 'C#4', 'E4', 60),
    // m. 3: A (2) -> D/F# Neapolitan (2)
    ...trN(2, 'A3', 'C#4', 'E4', 62),
    ...trN(2, 'A3', 'D4', 'F#4', 64),
    // m. 4: G#7 -> C#m/G# -> G#7sus4 -> G#7
    ...tr('G#3', 'C4', 'F#4', 64),
    ...tr('G#3', 'C#4', 'E4', 62),
    ...tr('G#3', 'C#4', 'D#4', 60),
    ...tr('F#3', 'C4', 'D#4', 58),
  ];
}

// mm. 5–9: Theme Ia — C#m -> E major (20 beats)
function buildTheme1aRH(concert = false) {
  const mk = concert ? trMC : trM;
  return [
    // m. 5: C#m (melody pickup G#4..G#4 on beat 4)
    ...tr('E3', 'G#3', 'C#4', 58),
    ...trN(2, 'G#3', 'C#4', 'E4', 60),
    ...trD('G#3', 'C#4', 'E4', 'G#4', 'G#4', 62, 84, 80),
    // m. 6: G#7/B# (bass C2+C3)
    ...mk('G#3', 'D#4', 'F#4', 'G#4', 64, 88),
    ...trN(2, 'G#3', 'D#4', 'F#4', 62),
    ...trD('G#3', 'D#4', 'F#4', 'G#4', 'G#4', 62, 84, 80),
    // m. 7: C#m (2) -> F#m (2)
    ...trM('G#3', 'C#4', 'E4', 'G#4', 62, 86),
    ...tr('G#3', 'C#4', 'E4', 62),
    ...mk('A3', 'C#4', 'F#4', 'A4', 66, 92),
    ...tr('A3', 'C#4', 'F#4', 64),
    // m. 8: E/B (2) -> B7 (2)
    ...trM('G#3', 'B3', 'E4', 'G#4', 64, 86),
    ...tr('G#3', 'B3', 'E4', 62),
    ...trM('F#3', 'B3', 'D#4', 'F#4', 60, 82),
    ...tr('F#3', 'A3', 'D#4', 58),
    // m. 9: E major
    ...trM('G#3', 'B3', 'E4', 'E4', 60, 80),
    ...trN(3, 'G#3', 'B3', 'E4', 58),
  ];
}

// mm. 10–14: Theme Ib / Transition — Em -> G7/B -> C -> Bm prep (20 beats)
function buildTheme1bRH(concert = false) {
  const mk = concert ? trMC : trM;
  return [
    // m. 10: E minor (modal darkening, pickup G4..G4 on beat 4)
    ...trN(3, 'G3', 'B3', 'E4', 58),
    ...trD('G3', 'B3', 'E4', 'G4', 'G4', 60, 82, 78),
    // m. 11: G7/B
    ...mk('G3', 'D4', 'F4', 'G4', 62, 86),
    ...trN(2, 'G3', 'D4', 'F4', 60),
    ...trD('G3', 'D4', 'F4', 'G4', 'G4', 62, 84, 80),
    // m. 12: C major (2) -> A#dim7/C# (2)
    ...mk('G3', 'C4', 'E4', 'G4', 64, 88),
    ...tr('G3', 'C4', 'E4', 62),
    ...trM('G3', 'A#3', 'E4', 'G4', 64, 86),
    ...tr('G3', 'A#3', 'E4', 62),
    // m. 13: Bm/D (2) -> Em (2)
    ...trM('F#3', 'B3', 'D4', 'F#4', 62, 84),
    ...tr('F#3', 'B3', 'D4', 60),
    ...trM('G3', 'B3', 'E4', 'G4', 64, 86),
    ...tr('G3', 'B3', 'E4', 62),
    // m. 14: Bm/F# (2) -> F#7 (2)
    ...trM('F#3', 'B3', 'D4', 'F#4', 62, 84),
    ...tr('F#3', 'B3', 'D4', 60),
    ...trM('F#3', 'A#3', 'C#4', 'E4', 60, 82),
    ...tr('F#3', 'A#3', 'C#4', 58),
  ];
}

// mm. 15–23: Theme II — Bm -> C/B pedal -> B major (36 beats)
function buildTheme2ExpoRH(concert = false, resolveEnd = false) {
  const mk = concert ? trMC : trM;
  const bar23 = resolveEnd
    ? [[['F#3', 'B3', 'D#4'], 4, [1, 2, 4], 74, 0.96]]
    : [
        ...trM('F#3', 'B3', 'D#4', 'D#4', 58, 78),
        ...trN(3, 'F#3', 'B3', 'D#4', 56),
      ];
  return [
    // m. 15: Bm arrival
    ...trM('F#3', 'B3', 'D4', 'D4', 58, 78),
    ...trN(3, 'F#3', 'B3', 'D4', 58),
    // m. 16: C/B (Neapolitan over B pedal, 2) -> Bm (2)
    ...mk('C4', 'E4', 'G4', 'C5', 66, 90),
    ...tr('C4', 'E4', 'G4', 64),
    ...trM('B3', 'D4', 'F#4', 'B4', 62, 84),
    ...tr('B3', 'D4', 'F#4', 60),
    // m. 17: F#7/B (2) -> Bm (2)
    ...trM('A#3', 'C#4', 'F#4', 'A#4', 62, 84),
    ...tr('A#3', 'C#4', 'F#4', 60),
    ...trM('B3', 'D4', 'F#4', 'B4', 64, 86),
    ...tr('B3', 'D4', 'F#4', 62),
    // m. 18: C/B (2) -> Bm/D (2) — rising swell
    ...trM('C4', 'E4', 'G4', 'C5', 68, 90),
    ...tr('C4', 'E4', 'G4', 68),
    ...mk('D4', 'F#4', 'B4', 'D5', 70, 94),
    ...tr('D4', 'F#4', 'B4', 68),
    // m. 19: C#m7b5/E (2) -> F#7 (2)
    ...trM('E4', 'G4', 'B4', 'C#5', 68, 90),
    ...tr('E4', 'G4', 'B4', 64),
    ...trM('C#4', 'E4', 'F#4', 'A#4', 62, 84),
    ...tr('C#4', 'E4', 'F#4', 60),
    // m. 20: B major (Picardy-like brightening)
    ...mk('B3', 'D#4', 'F#4', 'B4', 64, 88),
    ...trN(2, 'B3', 'D#4', 'F#4', 62),
    ...trD('B3', 'D#4', 'F#4', 'B4', 'B4', 62, 84, 80),
    // m. 21: E/B (2) -> F#7/B (2)
    ...trM('B3', 'E4', 'G#4', 'B4', 64, 86),
    ...tr('B3', 'E4', 'G#4', 62),
    ...trM('A#3', 'C#4', 'F#4', 'A#4', 62, 84),
    ...tr('A#3', 'C#4', 'F#4', 60),
    // m. 22: G#m (2) -> F#7 (2)
    ...trM('B3', 'D#4', 'G#4', 'G#4', 62, 84),
    ...tr('B3', 'D#4', 'G#4', 60),
    ...trM('A#3', 'C#4', 'E4', 'F#4', 60, 82),
    ...trM('A#3', 'C#4', 'F#4', 'E4', 58, 78),
    // m. 23: B major cadence
    ...bar23,
  ];
}

// mm. 24–31: Development — Sequential motif F#m -> G#m -> A -> D/F# (32 beats)
function buildDevSequenceRH(concert = false) {
  const mk = concert ? trMC : trM;
  return [
    // m. 24: C#7 (V7/iv, pickup G#4..G#4)
    ...trN(3, 'G#3', 'B3', 'F4', 60),
    ...trD('G#3', 'B3', 'F4', 'G#4', 'G#4', 62, 84, 80),
    // m. 25: F#m (melody A4, pickup A4..A4)
    ...mk('A3', 'C#4', 'F#4', 'A4', 64, 88),
    ...trN(2, 'A3', 'C#4', 'F#4', 62),
    ...trD('A3', 'C#4', 'F#4', 'A4', 'A4', 64, 86, 82),
    // m. 26: D#7 (2, G4 = F##4) -> D#7/F## (2)
    ...trM('A#3', 'C#4', 'G4', 'A#4', 66, 88),
    ...tr('A#3', 'C#4', 'G4', 64),
    ...trM('A#3', 'C#4', 'D#4', 'A#4', 66, 88),
    ...tr('A#3', 'C#4', 'D#4', 64),
    // m. 27: G#m (melody B4, pickup B4..B4)
    ...mk('B3', 'D#4', 'G#4', 'B4', 68, 92),
    ...trN(2, 'B3', 'D#4', 'G#4', 66),
    ...trD('B3', 'D#4', 'G#4', 'B4', 'B4', 68, 88, 84),
    // m. 28: G#m (2) -> E7/G# (2)
    ...trM('B3', 'D#4', 'G#4', 'B4', 68, 90),
    ...tr('B3', 'D#4', 'G#4', 68),
    ...trM('D4', 'E4', 'G#4', 'B4', 70, 92),
    ...tr('D4', 'E4', 'G#4', 70),
    // m. 29: A major (2) -> A7/G (2)
    ...mk('C#4', 'E4', 'A4', 'C#5', 72, 94),
    ...tr('C#4', 'E4', 'A4', 72),
    ...trM('C#4', 'E4', 'G4', 'C#5', 72, 94),
    ...tr('C#4', 'E4', 'G4', 72),
    // m. 30: D/F# Neapolitan (2, peak D5) -> B#dim7/F# (2, C5)
    ...mk('D4', 'F#4', 'A4', 'D5', 76, 98),
    ...tr('D4', 'F#4', 'A4', 74),
    ...mk('C4', 'D#4', 'A4', 'C5', 74, 96),
    ...tr('C4', 'D#4', 'A4', 70),
    // m. 31: C#m/G# (2) -> G#7 (2)
    ...trM('C#4', 'E4', 'G#4', 'C#5', 70, 92),
    ...tr('C#4', 'E4', 'G#4', 66),
    ...trM('C4', 'D#4', 'F#4', 'C5', 66, 86),
    ...trM('G#3', 'C4', 'D#4', 'G#4', 62, 82),
  ];
}

// mm. 32–41: Retransition — G# dominant pedal & cascading arpeggios (40 beats)
function buildPedalRH(concert = false) {
  const accent = concert ? 6 : 0;
  return [
    // m. 32: C#m/G# rising wave
    ...tr('G#3', 'C#4', 'E4', 62 + accent),
    ...tr('C#4', 'E4', 'G#4', 68 + accent),
    ...tr('E4', 'G#4', 'C#5', 76 + accent, [1, 3, 5]),
    ...tr('G#4', 'E4', 'C#4', 68 + accent, [4, 2, 1]),
    // m. 33: G#7 rising/falling wave
    ...tr('G#3', 'C4', 'D#4', 62 + accent),
    ...tr('C4', 'D#4', 'F#4', 68 + accent),
    ...tr('D#4', 'F#4', 'C5', 74 + accent, [1, 2, 5]),
    ...tr('F#4', 'D#4', 'C4', 66 + accent, [4, 2, 1]),
    // m. 34: F#m over G# pedal
    ...tr('A3', 'C#4', 'F#4', 66 + accent),
    ...tr('C#4', 'F#4', 'A4', 72 + accent, [1, 3, 5]),
    ...tr('F#4', 'C#4', 'A3', 66 + accent, [4, 2, 1]),
    ...tr('C#4', 'A3', 'F#3', 60 + accent, [4, 2, 1]),
    // m. 35: G#7b9 over G# pedal
    ...tr('G#3', 'C4', 'D#4', 64 + accent),
    ...tr('C4', 'D#4', 'A4', 72 + accent, [1, 2, 5]),
    ...tr('F#4', 'D#4', 'C4', 66 + accent, [4, 2, 1]),
    ...tr('D#4', 'C4', 'G#3', 60 + accent, [4, 2, 1]),
    // m. 36: C#m/G# high wave to E5
    ...tr('G#3', 'C#4', 'E4', 66 + accent),
    ...tr('C#4', 'E4', 'G#4', 72 + accent),
    ...tr('E4', 'G#4', 'E5', 80 + accent, [1, 2, 5]),
    ...tr('C#5', 'G#4', 'E4', 72 + accent, [5, 2, 1]),
    // m. 37: F#m -> G#7 descent from C#5
    ...tr('C#5', 'A4', 'F#4', 70 + accent, [5, 3, 1]),
    ...tr('A4', 'F#4', 'C#4', 66 + accent, [5, 3, 1]),
    ...tr('F#4', 'D#4', 'C4', 62 + accent, [4, 2, 1]),
    ...tr('D#4', 'C4', 'G#3', 58 + accent, [4, 2, 1]),
    // m. 38: C#m/G# <-> G#7 broken echoes
    ...tr('G#3', 'C#4', 'E4', 60),
    ...tr('C#4', 'G#3', 'E3', 56, [4, 2, 1]),
    ...tr('G#3', 'C4', 'D#4', 58),
    ...tr('C4', 'G#3', 'F#3', 54, [4, 2, 1]),
    // m. 39: Lower whisper C#m/G# <-> G#7
    ...tr('E3', 'G#3', 'C#4', 56),
    ...tr('G#3', 'E3', 'C#3', 52, [4, 2, 1]),
    ...tr('F#3', 'C4', 'D#4', 54),
    ...tr('C4', 'G#3', 'F#3', 52, [4, 2, 1]),
    // m. 40: Chromatic unwinding onto G#7
    ...tr('G#3', 'C#4', 'E4', 56),
    ...tr('G#3', 'C#4', 'D#4', 54),
    ...tr('G#3', 'C4', 'D#4', 52),
    ...tr('F#3', 'C4', 'D#4', 50),
    // m. 41: Deepest pp dominant hush
    ...tr('F#3', 'C4', 'D#4', 50),
    ...tr('G#3', 'C4', 'D#4', 50),
    ...tr('G#3', 'C4', 'F#4', 48),
    ...tr('F#3', 'C4', 'D#4', 46),
  ];
}

// mm. 46–51: Recapitulation Theme I staying in C#m + Neapolitan D/F# (24 beats)
function buildRecapTheme1RH(concert = false) {
  const mk = concert ? trMC : trM;
  return [
    // m. 46 (= m. 5): C#m
    ...tr('E3', 'G#3', 'C#4', 58),
    ...trN(2, 'G#3', 'C#4', 'E4', 60),
    ...trD('G#3', 'C#4', 'E4', 'G#4', 'G#4', 62, 84, 80),
    // m. 47 (= m. 6): G#7/B#
    ...mk('G#3', 'D#4', 'F#4', 'G#4', 64, 88),
    ...trN(2, 'G#3', 'D#4', 'F#4', 62),
    ...trD('G#3', 'D#4', 'F#4', 'G#4', 'G#4', 62, 84, 80),
    // m. 48 (= m. 7): C#m (2) -> F#m (2)
    ...trM('G#3', 'C#4', 'E4', 'G#4', 62, 86),
    ...tr('G#3', 'C#4', 'E4', 62),
    ...mk('A3', 'C#4', 'F#4', 'A4', 66, 92),
    ...tr('A3', 'C#4', 'F#4', 64),
    // m. 49: C#m/G# (2) -> A major (2, deceptive)
    ...trM('G#3', 'C#4', 'E4', 'G#4', 64, 86),
    ...tr('G#3', 'C#4', 'E4', 62),
    ...trM('A3', 'C#4', 'E4', 'A4', 66, 90),
    ...tr('A3', 'C#4', 'E4', 64),
    // m. 50: D/F# Neapolitan 6th (2) -> C#m/G# (1) -> G#7 (1)
    ...mk('A3', 'D4', 'F#4', 'A4', 68, 92),
    ...tr('A3', 'D4', 'F#4', 66),
    ...trM('G#3', 'C#4', 'E4', 'G#4', 64, 86),
    ...trM('F#3', 'C4', 'D#4', 'F#4', 60, 82),
    // m. 51: C#m tonic resolution
    ...trM('E3', 'G#3', 'C#4', 'E4', 58, 80),
    ...trN(3, 'G#3', 'C#4', 'E4', 58),
  ];
}

// mm. 52–59: Recapitulation Theme II in C#m / C# major (32 beats)
function buildTheme2RecapRH(concert = false) {
  const mk = concert ? trMC : trM;
  return [
    // m. 52: D/C# (Neapolitan over C# pedal, 2) -> C#m (2)
    ...mk('D4', 'F#4', 'A4', 'D5', 66, 92),
    ...tr('D4', 'F#4', 'A4', 64),
    ...trM('C#4', 'E4', 'G#4', 'C#5', 62, 86),
    ...tr('C#4', 'E4', 'G#4', 60),
    // m. 53: G#7/C# (2) -> C#m (2)
    ...trM('C4', 'D#4', 'G#4', 'C5', 62, 86),
    ...tr('C4', 'D#4', 'G#4', 60),
    ...trM('C#4', 'E4', 'G#4', 'C#5', 64, 88),
    ...tr('C#4', 'E4', 'G#4', 62),
    // m. 54: D/C# (2) -> C#m/E (2, climax E5)
    ...trM('D4', 'F#4', 'A4', 'D5', 70, 94),
    ...tr('D4', 'F#4', 'A4', 70),
    ...mk('E4', 'G#4', 'C#5', 'E5', 74, 98),
    ...tr('E4', 'G#4', 'C#5', 70),
    // m. 55: D#m7b5/F# (2) -> G#7 (2)
    ...trM('F#4', 'A4', 'C#5', 'D#5', 70, 92),
    ...tr('F#4', 'A4', 'C#5', 66),
    ...trM('D#4', 'F#4', 'G#4', 'C5', 64, 86),
    ...tr('D#4', 'F#4', 'G#4', 60),
    // m. 56: C# major (bittersweet Picardy glow, F4 = E#4)
    ...mk('C#4', 'F4', 'G#4', 'C#5', 64, 88),
    ...trN(2, 'C#4', 'F4', 'G#4', 62),
    ...trD('C#4', 'F4', 'G#4', 'C#5', 'C#5', 62, 84, 80),
    // m. 57: F#m/C# (2) -> G#7/C# (2)
    ...trM('C#4', 'F#4', 'A4', 'C#5', 64, 88),
    ...tr('C#4', 'F#4', 'A4', 62),
    ...trM('C4', 'D#4', 'G#4', 'C5', 62, 84),
    ...tr('C4', 'D#4', 'G#4', 60),
    // m. 58: A major (2) -> C#m/G# (1) -> G#7 (1)
    ...trM('A3', 'C#4', 'E4', 'A4', 64, 86),
    ...tr('A3', 'C#4', 'E4', 60),
    ...trM('G#3', 'C#4', 'E4', 'G#4', 60, 82),
    ...trM('F#3', 'C4', 'D#4', 'F#4', 56, 78),
    // m. 59: C#m
    ...trM('E3', 'G#3', 'C#4', 'E4', 56, 76),
    ...trN(3, 'G#3', 'C#4', 'E4', 54),
  ];
}

// mm. 60–69: Coda — Tenor dotted motif, rising/falling arpeggio & solemn close (40 beats)
function buildCodaRH() {
  return [
    // m. 60: C#m
    ...trN(4, 'G#3', 'C#4', 'E4', 54),
    // m. 61: G#7/B#
    ...trN(4, 'G#3', 'D#4', 'F#4', 56),
    // m. 62: C#m (2) -> F#m/C# (2)
    ...trN(2, 'G#3', 'C#4', 'E4', 54),
    ...trN(2, 'A3', 'C#4', 'F#4', 56),
    // m. 63: C#m/C# (2) -> G#7 (2)
    ...trN(2, 'G#3', 'C#4', 'E4', 54),
    ...tr('G#3', 'C4', 'D#4', 52),
    ...tr('F#3', 'C4', 'D#4', 50),
    // m. 64: C#m
    ...tr('E3', 'G#3', 'C#4', 50),
    ...trN(3, 'G#3', 'C#4', 'E4', 50),
    // m. 65: G#7 echo (2) -> C#m (2)
    ...tr('G#3', 'C4', 'F#4', 50),
    ...tr('F#3', 'C4', 'D#4', 48),
    ...tr('E3', 'G#3', 'C#4', 48),
    ...tr('G#3', 'C#4', 'E4', 48),
    // m. 66: Luminous rising C#m arpeggio
    ...tr('G#3', 'C#4', 'E4', 50),
    ...tr('C#4', 'E4', 'G#4', 54),
    ...tr('E4', 'G#4', 'C#5', 56, [1, 3, 5]),
    ...tr('G#4', 'C#5', 'E5', 54, [1, 3, 5]),
    // m. 67: Fading descending C#m arpeggio (morendo)
    ...tr('C#5', 'G#4', 'E4', 50, [5, 3, 1]),
    ...tr('G#4', 'E4', 'C#4', 46, [5, 3, 1]),
    ...tr('E4', 'C#4', 'G#3', 44, [4, 2, 1]),
    ...tr('C#4', 'G#3', 'E3', 42, [4, 2, 1]),
    // m. 68: Two solemn closing C#m chords
    [['E3', 'G#3', 'C#4', 'E4'], 1.5, [1, 2, 4, 5], 54, 0.9],
    [null, 0.5],
    [['E3', 'G#3', 'C#4'], 2, [1, 2, 4], 50, 0.92],
    // m. 69: Final held C#m triad (pp)
    [['E3', 'G#3', 'C#4'], 4, [1, 2, 4], 48, 0.96],
  ];
}

// ── Modular Left-Hand Sections (graded: simple -> standard -> concert) ───────

// level: 'simple' (T2), 'medium' (T3), 'full' (T4), 'concert' (T5)
function buildIntroLH(level) {
  const cSharp = level === 'simple'
    ? lh('C#3', 4, 1, 66)
    : level === 'concert'
      ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 72)
      : lh(['C#2', 'C#3'], 4, [5, 1], 70);
  const m2 = level === 'concert'
    ? [lh('B2', 2, 5, 66), lh('B2', 2, 5, 60)]
    : [lh('B2', 4, 3, 66)];
  const m3 = level === 'concert'
    ? [lh(['A2', 'E3'], 2, [5, 1], 68), lh(['F#2', 'F#3'], 2, [5, 1], 70)]
    : level === 'simple'
      ? [lh('A2', 2, 4, 66), lh('F#2', 2, 5, 66)]
      : [lh('A2', 2, 4, 66), lh('F#2', 2, 5, 68)];
  const m4 = level === 'concert'
    ? [lh('G#2', 2, 5, 68), lh(['G#2', 'D#3'], 2, [5, 1], 68)]
    : level === 'simple'
      ? [lh('G#2', 4, 4, 66)]
      : [lh('G#2', 2, 4, 66), lh('G#2', 2, 4, 64)];
  return [cSharp, ...m2, ...m3, ...m4];
}

function buildTheme1aLH(level) {
  const oct = (lo, hi, b, v = 70) =>
    level === 'simple' ? lh(lo, b, 5, v - 4) : lh([lo, hi], b, [5, 1], v);
  const isC = level === 'concert';
  return [
    // m. 5: C#m
    isC ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 72) : oct('C#2', 'C#3', 4, 70),
    // m. 6: G#7/B# (C2+C3)
    level === 'simple' ? lh('C3', 4, 2, 66) : lh(['C2', 'C3'], 4, [5, 1], 70),
    // m. 7: C#m (2) -> F#m (2)
    oct('C#2', 'C#3', 2, 68),
    isC ? lh(['F#2', 'F#3'], 2, [5, 1], 72) : lh('F#2', 2, 5, 68),
    // m. 8: E/B (2) -> B7 (2)
    isC ? lh(['B2', 'E3'], 2, [5, 1], 68) : lh('B2', 2, 3, 66),
    isC ? lh(['B2', 'D#3'], 2, [5, 2], 66) : lh('B2', 2, 3, 64),
    // m. 9: E major
    isC ? lh(['E2', 'B2', 'E3'], 4, [5, 2, 1], 70) : oct('E2', 'E3', 4, 68),
  ];
}

function buildTheme1bLH(level) {
  const isC = level === 'concert';
  const oct = (lo, hi, b, v = 68) =>
    level === 'simple' || level === 'medium' ? lh(lo, b, 5, v - 4) : lh([lo, hi], b, [5, 1], v);
  return [
    // m. 10: Em
    isC ? lh(['E2', 'B2', 'E3'], 4, [5, 2, 1], 68) : oct('E2', 'E3', 4, 68),
    // m. 11: G7/B
    isC ? lh(['B2', 'D3'], 4, [5, 2], 68) : lh('B2', 4, 3, 66),
    // m. 12: C (2) -> A#dim7/C# (2)
    isC ? lh(['C2', 'G2', 'C3'], 2, [5, 2, 1], 70) : oct('C2', 'C3', 2, 68),
    isC ? lh(['C#2', 'C#3'], 2, [5, 1], 70) : oct('C#2', 'C#3', 2, 68),
    // m. 13: Bm/D (2) -> Em (2)
    isC ? lh(['D2', 'B2', 'D3'], 2, [5, 2, 1], 70) : oct('D2', 'D3', 2, 68),
    isC ? lh(['E2', 'B2', 'E3'], 2, [5, 2, 1], 70) : oct('E2', 'E3', 2, 68),
    // m. 14: Bm/F# (2) -> F#7 (2)
    isC ? lh(['F#2', 'D3'], 2, [5, 1], 68) : lh('F#2', 2, 5, 66),
    isC ? lh(['F#2', 'C#3'], 2, [5, 1], 68) : lh('F#2', 2, 5, 64),
  ];
}

function buildTheme2ExpoLH(level, resolveEnd = false) {
  const isC = level === 'concert';
  const isF = level === 'full' || isC;
  const bar23 = resolveEnd
    ? [isC ? lh(['B2', 'D#3'], 4, [5, 2], 66, 0.96) : lh('B2', 4, 3, 64, 0.96)]
    : [isC ? lh(['B2', 'D#3'], 4, [5, 2], 66) : lh('B2', 4, 3, 64)];
  return [
    // m. 15: Bm
    isC ? lh(['B2', 'D3'], 4, [5, 2], 66) : lh('B2', 4, 3, 64),
    // m. 16: C/B -> Bm
    isC ? lh(['B2', 'E3'], 2, [5, 1], 68) : lh('B2', 4, 3, 64),
    ...(isC ? [lh(['B2', 'F#3'], 2, [5, 1], 66)] : []),
    // m. 17: F#7/B -> Bm
    isC ? lh(['B2', 'F#3'], 4, [5, 1], 66) : lh('B2', 4, 3, 64),
    // m. 18: C/B (2) -> Bm/D (2)
    isC ? lh(['B2', 'E3'], 2, [5, 1], 68) : lh('B2', 2, 3, 66),
    isC ? lh(['D2', 'B2', 'D3'], 2, [5, 2, 1], 72) : isF ? lh(['D2', 'D3'], 2, [5, 1], 70) : lh('D3', 2, 1, 66),
    // m. 19: C#m7b5/E (2) -> F#7 (2)
    isC ? lh(['E2', 'B2', 'E3'], 2, [5, 2, 1], 70) : isF ? lh(['E2', 'E3'], 2, [5, 1], 68) : lh('E2', 2, 5, 66),
    isC ? lh(['F#2', 'F#3'], 2, [5, 1], 70) : lh('F#2', 2, 5, 66),
    // m. 20: B major
    isC ? lh(['B2', 'D#3', 'F#3'], 4, [5, 3, 1], 68) : lh('B2', 4, 3, 66),
    // m. 21: E/B (2) -> F#7/B (2)
    isC ? lh(['B2', 'G#3'], 2, [5, 1], 68) : lh('B2', 2, 3, 66),
    isC ? lh(['B2', 'F#3'], 2, [5, 1], 66) : lh('B2', 2, 3, 64),
    // m. 22: G#m (2) -> F#7 (2)
    isC ? lh(['G#2', 'D#3', 'G#3'], 2, [5, 2, 1], 68) : lh('G#2', 2, 4, 66),
    isC ? lh(['F#2', 'C#3', 'F#3'], 2, [5, 2, 1], 68) : lh('F#2', 2, 5, 66),
    // m. 23: B major
    ...bar23,
  ];
}

function buildDevSequenceLH(concert = false) {
  return [
    // m. 24: C#7
    concert ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 70) : lh(['C#2', 'C#3'], 4, [5, 1], 68),
    // m. 25: F#m
    concert ? lh(['F#2', 'C#3', 'F#3'], 4, [5, 2, 1], 72) : lh('F#2', 4, 5, 68),
    // m. 26: D#7 (2) -> D#7/F## (G2, 2)
    concert ? lh(['D#2', 'A#2', 'D#3'], 2, [5, 2, 1], 72) : lh(['D#2', 'D#3'], 2, [5, 1], 70),
    concert ? lh(['G2', 'D#3'], 2, [5, 1], 72) : lh('G2', 2, 4, 70),
    // m. 27: G#m
    concert ? lh(['G#2', 'D#3', 'G#3'], 4, [5, 2, 1], 74) : lh('G#2', 4, 4, 70),
    // m. 28: G#m (2) -> E7/G# (2)
    concert ? lh(['G#2', 'D#3', 'G#3'], 2, [5, 2, 1], 74) : lh('G#2', 2, 4, 70),
    concert ? lh(['G#2', 'E3', 'G#3'], 2, [5, 2, 1], 76) : lh('G#2', 2, 4, 72),
    // m. 29: A (2) -> A7/G (2)
    concert ? lh(['A2', 'E3', 'A3'], 2, [5, 2, 1], 76) : lh('A2', 2, 3, 72),
    concert ? lh(['G2', 'E3', 'G3'], 2, [5, 2, 1], 76) : lh('G2', 2, 4, 72),
    // m. 30: D/F# (2) -> B#dim7/F# (2)
    concert ? lh(['F#2', 'D3', 'F#3'], 2, [5, 2, 1], 80) : lh(['F#2', 'F#3'], 2, [5, 1], 76),
    concert ? lh(['F#2', 'D#3', 'F#3'], 2, [5, 2, 1], 78) : lh(['F#2', 'F#3'], 2, [5, 1], 74),
    // m. 31: C#m/G# (2) -> G#7 (2)
    concert ? lh(['G#2', 'E3'], 2, [5, 1], 74) : lh('G#2', 2, 4, 70),
    concert ? lh(['G#2', 'D#3'], 2, [5, 1], 72) : lh('G#2', 2, 4, 68),
  ];
}

function buildPedalLH(concert = false) {
  if (!concert) {
    return [
      lh('G#2', 4, 4, 68), // m. 32
      lh('G#2', 4, 4, 68), // m. 33
      lh('G#2', 4, 4, 68), // m. 34
      lh('G#2', 4, 4, 68), // m. 35
      lh('G#2', 4, 4, 70), // m. 36
      lh('G#2', 4, 4, 66), // m. 37
      lh('G#2', 2, 4, 64), lh('G#2', 2, 4, 62), // m. 38
      lh('G#2', 2, 4, 60), lh('G#2', 2, 4, 58), // m. 39
      lh('G#2', 2, 4, 56), lh('G#2', 2, 4, 54), // m. 40
      lh('G#2', 4, 4, 52), // m. 41
    ];
  }
  return [
    // m. 32: C#m/G#
    lh(['G#2', 'E3'], 2, [5, 1], 72), lh(['G#2', 'C#3'], 2, [5, 2], 66),
    // m. 33: G#7
    lh(['G#2', 'D#3'], 2, [5, 1], 72), lh(['G#2', 'D#3'], 2, [5, 1], 66),
    // m. 34: F#m/G#
    lh(['G#2', 'C#3'], 2, [5, 2], 72), lh('G#2', 2, 5, 64),
    // m. 35: G#7b9
    lh(['G#2', 'D#3'], 2, [5, 1], 72), lh(['G#2', 'D#3'], 2, [5, 1], 64),
    // m. 36: C#m/G# high wave
    lh(['G#2', 'E3'], 2, [5, 1], 76), lh(['G#2', 'C#3', 'E3'], 2, [5, 2, 1], 70),
    // m. 37: F#m -> G#7
    lh(['G#2', 'C#3'], 2, [5, 2], 70), lh(['G#2', 'D#3'], 2, [5, 1], 64),
    // m. 38: C#m/G# <-> G#7
    lh(['G#2', 'C#3'], 2, [5, 2], 64), lh(['G#2', 'D#3'], 2, [5, 1], 60),
    // m. 39: Lower whisper (RH hits C#3 on beat 2)
    lh('G#2', 2, 5, 60), lh(['G#2', 'D#3'], 2, [5, 1], 58),
    // m. 40: Quarter-note quiet pedal pulse
    lh(['G#2', 'C#3'], 1, [5, 2], 58),
    lh('G#2', 1, 5, 54),
    lh(['G#2', 'D#3'], 1, [5, 1], 54),
    lh('G#2', 1, 5, 50),
    // m. 41: Deepest hush
    lh(['G#2', 'D#3'], 2, [5, 1], 52), lh(['G#2', 'D#3'], 2, [5, 1], 48),
  ];
}

function buildRecapTheme1LH(concert = false) {
  return [
    // m. 46: C#m
    concert ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 72) : lh(['C#2', 'C#3'], 4, [5, 1], 70),
    // m. 47: G#7/B#
    concert ? lh(['C2', 'G#2', 'C3'], 4, [5, 2, 1], 72) : lh(['C2', 'C3'], 4, [5, 1], 70),
    // m. 48: C#m (2) -> F#m (2)
    lh(['C#2', 'C#3'], 2, [5, 1], 70),
    concert ? lh(['F#2', 'C#3', 'F#3'], 2, [5, 2, 1], 72) : lh('F#2', 2, 5, 68),
    // m. 49: C#m/G# (2) -> A (2)
    concert ? lh(['G#2', 'E3'], 2, [5, 1], 70) : lh('G#2', 2, 4, 68),
    concert ? lh(['A2', 'E3'], 2, [5, 1], 72) : lh('A2', 2, 3, 68),
    // m. 50: D/F# Neapolitan 6th (2) -> G# (2)
    concert ? lh(['F#2', 'D3', 'F#3'], 2, [5, 2, 1], 74) : lh(['F#2', 'F#3'], 2, [5, 1], 70),
    concert ? lh('G#2', 1, 5, 68) : lh('G#2', 2, 4, 66),
    ...(concert ? [lh(['G#2', 'D#3'], 1, [5, 1], 66)] : []),
    // m. 51: C#m
    concert ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 70) : lh(['C#2', 'C#3'], 4, [5, 1], 68),
  ];
}

function buildTheme2RecapLH(concert = false) {
  return [
    // m. 52: D/C# -> C#m
    concert ? lh(['C#2', 'A2', 'C#3'], 2, [5, 2, 1], 72) : lh(['C#2', 'C#3'], 4, [5, 1], 68),
    ...(concert ? [lh(['C#2', 'G#2', 'C#3'], 2, [5, 2, 1], 70)] : []),
    // m. 53: G#7/C# -> C#m
    concert ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 70) : lh(['C#2', 'C#3'], 4, [5, 1], 68),
    // m. 54: D/C# (2) -> C#m/E (2)
    concert ? lh(['C#2', 'A2', 'C#3'], 2, [5, 2, 1], 74) : lh(['C#2', 'C#3'], 2, [5, 1], 70),
    concert ? lh(['E2', 'C#3', 'E3'], 2, [5, 2, 1], 78) : lh(['E2', 'E3'], 2, [5, 1], 74),
    // m. 55: D#m7b5/F# (2) -> G#7 (2)
    concert ? lh(['F#2', 'C#3', 'F#3'], 2, [5, 2, 1], 74) : lh(['F#2', 'F#3'], 2, [5, 1], 70),
    concert ? lh(['G#2', 'D#3', 'G#3'], 2, [5, 2, 1], 72) : lh('G#2', 2, 4, 68),
    // m. 56: C# major
    concert ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 70) : lh(['C#2', 'C#3'], 4, [5, 1], 68),
    // m. 57: F#m/C# (2) -> G#7/C# (2)
    concert ? lh(['C#2', 'A2', 'C#3'], 2, [5, 2, 1], 70) : lh(['C#2', 'C#3'], 2, [5, 1], 68),
    concert ? lh(['C#2', 'G#2', 'C#3'], 2, [5, 2, 1], 68) : lh(['C#2', 'C#3'], 2, [5, 1], 66),
    // m. 58: A (2) -> C#m/G# (1) -> G#7 (1)
    concert ? lh(['A2', 'E3'], 2, [5, 1], 70) : lh('A2', 2, 3, 66),
    concert ? lh('G#2', 1, 5, 66) : lh('G#2', 2, 4, 64),
    ...(concert ? [lh(['G#2', 'D#3'], 1, [5, 1], 64)] : []),
    // m. 59: C#m
    concert ? lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 68) : lh(['C#2', 'C#3'], 4, [5, 1], 66),
  ];
}

function buildCodaLH(concert = false) {
  if (!concert) {
    return [
      // m. 60: C#m + tenor dotted motif G#2..G#2
      lh(['C#2', 'C#3'], 3, [5, 1], 64), lh('G#2', T2, 2, 66), lh('G#2', T, 2, 62),
      // m. 61: G#7/B# + tenor G#2..G#2
      lh('G#2', 3, 2, 68), lh('G#2', T2, 2, 64), lh('G#2', T, 2, 60),
      // m. 62: G#2 -> A2
      lh('G#2', 2, 2, 66), lh('A2', 2, 1, 68),
      // m. 63: G#2 -> F#2
      lh('G#2', 2, 2, 66), lh('F#2', 2, 3, 62),
      // m. 64: E2 + final whispered G#2..G#2
      lh('E2', 3, 4, 60), lh('G#2', T2, 2, 58), lh('G#2', T, 2, 54),
      // m. 65: G#7 echo (2) -> C#m (2)
      lh('G#2', 2, 2, 58), lh(['C#2', 'C#3'], 2, [5, 1], 60),
      // m. 66–67: C#m arpeggios
      lh(['C#2', 'C#3'], 4, [5, 1], 60),
      lh(['C#2', 'C#3'], 4, [5, 1], 56),
      // m. 68–69: Solemn close
      lh(['C#2', 'C#3'], 1.5, [5, 1], 54, 0.9),
      [null, 0.5],
      lh(['C#2', 'C#3'], 2, [5, 1], 50, 0.92),
      lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 48, 0.96),
    ];
  }
  return [
    // m. 60: Two-voice C# pedal + tenor dotted motif
    lh(['C#2', 'G#2', 'C#3'], 3, [5, 2, 1], 66), lh(['C#2', 'G#2'], T2, [5, 2], 68), lh('G#2', T, 2, 62),
    // m. 61: B#1 (C2) + tenor G#2..G#2
    lh(['C2', 'G#2'], 3, [5, 1], 70), lh(['C2', 'G#2'], T2, [5, 1], 66), lh('G#2', T, 1, 60),
    // m. 62: C# pedal + tenor G#2 -> A2
    lh(['C#2', 'G#2'], 2, [5, 2], 68), lh(['C#2', 'A2'], 2, [5, 1], 70),
    // m. 63: C#2+G#2 -> C2+F#2
    lh(['C#2', 'G#2'], 2, [5, 2], 66), lh(['C2', 'F#2'], 2, [5, 2], 64),
    // m. 64: C#2+E2 + whispered G#2..G#2
    lh(['C#2', 'E2'], 3, [5, 3], 62), lh(['C#2', 'G#2'], T2, [5, 2], 60), lh('G#2', T, 2, 54),
    // m. 65: C#2+G#2 -> C#2+G#2+C#3
    lh(['C#2', 'G#2'], 2, [5, 2], 60), lh(['C#2', 'G#2', 'C#3'], 2, [5, 2, 1], 62),
    // m. 66–67: Deep resonant C#m arpeggios
    lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 62),
    lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 56),
    // m. 68–69: Solemn concert close
    lh(['C#2', 'G#2', 'C#3'], 1.5, [5, 2, 1], 56, 0.9),
    [null, 0.5],
    lh(['C#2', 'G#2', 'C#3'], 2, [5, 2, 1], 50, 0.92),
    lh(['C#2', 'G#2', 'C#3'], 4, [5, 2, 1], 48, 0.96),
  ];
}

// ── Tier 1 (Beginner): Gentle single-line RH + simple LH bass (mm. 1–9) ──────

const tier1RH = [
  // m. 1: C#m (slow quarter-note broken chord)
  ['G#3', 1, 1, 66, 0.94], ['C#4', 1, 2, 68, 0.94], ['E4', 1, 4, 72, 0.94], ['C#4', 1, 2, 66, 0.94],
  // m. 2: C#m/B
  ['G#3', 1, 1, 66, 0.94], ['C#4', 1, 2, 68, 0.94], ['E4', 1, 4, 72, 0.94], ['C#4', 1, 2, 66, 0.94],
  // m. 3: A -> D/F#
  ['A3', 1, 1, 68, 0.94], ['C#4', 1, 2, 70, 0.94], ['A3', 1, 1, 68, 0.94], ['D4', 1, 3, 72, 0.94],
  // m. 4: G#7
  ['G#3', 1, 1, 68, 0.94], ['C4', 1, 2, 70, 0.94], ['C#4', 1, 3, 68, 0.94], ['D#4', 1, 4, 66, 0.94],
  // m. 5: C#m + iconic pickup G#4..G#4
  ['G#3', 1, 1, 66, 0.94], ['C#4', 1, 2, 68, 0.94], ['E4', 1, 3, 72, 0.94],
  ['G#4', 0.5, 5, 82, 0.9], ['G#4', 0.5, 5, 78, 0.9],
  // m. 6: G#7/B#
  ['G#4', 3, 5, 84, 0.95], ['G#4', 0.5, 5, 82, 0.9], ['G#4', 0.5, 5, 78, 0.9],
  // m. 7: C#m -> F#m
  ['G#4', 2, 4, 82, 0.95], ['A4', 2, 5, 86, 0.95],
  // m. 8: E/B -> B7
  ['G#4', 2, 4, 82, 0.95], ['F#4', 2, 3, 78, 0.95],
  // m. 9: E major resolution
  ['E4', 4, 2, 76, 0.96],
];

const tier1LH = [
  lh('C#3', 4, 1, 64),
  lh('B2', 4, 2, 64),
  lh('A2', 2, 3, 64), lh('F#2', 2, 5, 64),
  lh('G#2', 4, 4, 64),
  lh('C#3', 4, 1, 64),
  lh('C3', 4, 2, 64),
  lh('C#3', 2, 1, 64), lh('F#2', 2, 5, 64),
  lh('B2', 4, 2, 64),
  lh('E2', 4, 5, 64, 0.96),
];

// ── Shared Full-Piece Sections (mm. 1–69, 276 beats) ─────────────────────────

const FULL_SECTIONS = [
  { label: 'Wstęp (Triole)', beat: 0 },
  { label: 'Ekspozycja — Temat I (cis-moll → E-dur)', beat: 16 },
  { label: 'Ekspozycja — Temat II (h-moll → H-dur)', beat: 56 },
  { label: 'Przetworzenie (fis-moll → gis-moll)', beat: 92 },
  { label: 'Powrót na nucie pedałowej Gis', beat: 124 },
  { label: 'Repryza (cis-moll)', beat: 164 },
  { label: 'Repryza — Temat II (cis-moll / Cis-dur)', beat: 204 },
  { label: 'Koda (Motyw w basie i wygaszenie)', beat: 236 },
];

const buildFullRH = (concert) => [
  ...buildIntroRH(),
  ...buildTheme1aRH(concert),
  ...buildTheme1bRH(concert),
  ...buildTheme2ExpoRH(concert, false),
  ...buildDevSequenceRH(concert),
  ...buildPedalRH(concert),
  ...buildIntroRH(),
  ...buildRecapTheme1RH(concert),
  ...buildTheme2RecapRH(concert),
  ...buildCodaRH(),
];

const buildFullLH = (concert) => {
  const lvl = concert ? 'concert' : 'full';
  return [
    ...buildIntroLH(lvl),
    ...buildTheme1aLH(lvl),
    ...buildTheme1bLH(lvl),
    ...buildTheme2ExpoLH(lvl, false),
    ...buildDevSequenceLH(concert),
    ...buildPedalLH(concert),
    ...buildIntroLH(lvl),
    ...buildRecapTheme1LH(concert),
    ...buildTheme2RecapLH(concert),
    ...buildCodaLH(concert),
  ];
};

export default {
  'moonlight-sonata': {
    defaultTier: 2,
    tierBpms: { 1: 52, 2: 54, 3: 56, 4: 58, 5: 58 },
    tiers: {
      1: {
        bpm: 52,
        timeSignature: [4, 4],
        keySignature: 'cis-moll',
        scope: 'fragment',
        scopeLabel: 'fragment',
        description: 'Łagodny, uproszczony początek (takty 1–9): rozłożone ćwierćnuty i główna melodia w prawej ręce oraz pojedyncze nuty basowe w lewej.',
        sections: [
          { label: 'Wstęp (4 takty)', beat: 0 },
          { label: 'Główny temat (cis-moll → E-dur)', beat: 16 },
        ],
        right: tier1RH,
        left: tier1LH,
      },
      2: {
        bpm: 54,
        timeSignature: [4, 4],
        keySignature: 'cis-moll',
        scope: 'fragment',
        scopeLabel: 'fragment',
        description: 'Ikoniczny początek i obie frazy pierwszego tematu (takty 1–15) z oryginalnymi triolami w prawej ręce i spokojnym pojedynczym basem.',
        sections: [
          { label: 'Wstęp (Triole)', beat: 0 },
          { label: 'Wejście melodii (cis-moll → E-dur)', beat: 16 },
          { label: 'Przejście (e-moll → h-moll)', beat: 36 },
        ],
        right: [
          ...buildIntroRH(),
          ...buildTheme1aRH(false),
          ...buildTheme1bRH(false),
          [['F#3', 'B3', 'D4'], 4, [1, 2, 4], 74, 0.96],
        ],
        left: [
          ...buildIntroLH('simple'),
          ...buildTheme1aLH('simple'),
          ...buildTheme1bLH('simple'),
          lh('B2', 4, 3, 64, 0.96),
        ],
      },
      3: {
        bpm: 56,
        timeSignature: [4, 4],
        keySignature: 'cis-moll',
        scope: 'extended',
        scopeLabel: 'rozszerzony',
        description: 'Pełna ekspozycja (takty 1–23): wstęp, temat I, przejście przez e-moll oraz liryczny temat II z przejaśnieniem w H-dur i oktawami w basie.',
        sections: [
          { label: 'Wstęp (Triole)', beat: 0 },
          { label: 'Temat I (cis-moll → E-dur)', beat: 16 },
          { label: 'Przejście (e-moll → h-moll)', beat: 36 },
          { label: 'Temat II (h-moll → H-dur)', beat: 56 },
        ],
        right: [
          ...buildIntroRH(),
          ...buildTheme1aRH(false),
          ...buildTheme1bRH(false),
          ...buildTheme2ExpoRH(false, true),
        ],
        left: [
          ...buildIntroLH('medium'),
          ...buildTheme1aLH('medium'),
          ...buildTheme1bLH('medium'),
          ...buildTheme2ExpoLH('medium', true),
        ],
      },
      4: {
        bpm: 58,
        timeSignature: [4, 4],
        keySignature: 'cis-moll',
        scope: 'full',
        scopeLabel: 'całość',
        description: 'Kompletna pierwsza część (wszystkie 69 taktów): ekspozycja, przetworzenie, długa nuta pedałowa Gis, repryza z akordem neapolitańskim i koda.',
        sections: FULL_SECTIONS,
        right: buildFullRH(false),
        left: buildFullLH(false),
      },
      5: {
        bpm: 58,
        timeSignature: [4, 4],
        keySignature: 'cis-moll',
        scope: 'full',
        scopeLabel: 'całość · koncert',
        description: 'Pełna wersja koncertowa (69 taktów) z głębokimi akordami i oktawami w basie, pełniejszym rezonansem fraz melodii, pulsującym pedałem Gis i dwugłosową kodą.',
        sections: FULL_SECTIONS,
        right: buildFullRH(true),
        left: buildFullLH(true),
      },
    },
  },
};
