/**
 * Erik Satie — Gymnopédie Nr 1 (1888, Lent et douloureux, public domain).
 * Full authentic 78-bar score (3/4, D-dur / d-moll modal coda; 31 + 8 + 31 + 8 = 78 bars)
 * graded across 5 tiers for Piano Studio (Casio LK-280, 61 keys C2–C7, MIDI 36–96).
 *
 * All single-hand chords are strictly sorted ascending, <= 4 notes, span <= 12 semitones.
 * Urtext low B1 (bars 18, 34, 57) and A1 (bars 22, 61) are cleanly octave-lifted to B2 / A2.
 */

// ── Compact Score Helpers ────────────────────────────────────────────────────

const rep = (arr, n) => Array.from({ length: n }, () => arr.map((ev) => ev.slice())).flat();

/** Standard 3/4 Gymnopédie bar: beat-1 bass (1 beat) + beat-2 chord (2 beats). */
const w = (bass, chord, bf = 5, cf = [5, 3, 1], bv = 58, cv = 52) => [
  [bass, 1, bf, bv, 0.92],
  [chord, 2, cf, cv, 0.95],
];

/** Rolled 3/4 Gymnopédie bar for authentic wide 9th/10th Urtext chords (1 + 0.25 + 1.75 = 3). */
const wr = (bass, low, chord, bf = 5, lf = 5, cf = [4, 2, 1], bv = 60, lv = 48, cv = 54) => [
  [bass, 1, bf, bv, 0.92],
  [low, 0.25, lf, lv, 0.96],
  [chord, 1.75, cf, cv, 0.95],
];

/** Single-note 3-beat beginner bass bar. */
const b3 = (note, f = 5, v = 58, g = 0.94) => [[note, 3, f, v, g]];

// ── Reusable Right-Hand Phrases (3/4) ────────────────────────────────────────

// Bars 5–8: iconic opening motif (4 bars = 12 beats)
const rhMotif = [
  [null, 1],
  ['F#5', 1, 3, 70, 0.94],
  ['A5', 1, 5, 76, 0.94],
  ['G5', 1, 4, 74, 0.94],
  ['F#5', 1, 3, 70, 0.94],
  ['C#5', 1, 1, 66, 0.94],
  ['B4', 1, 1, 64, 0.94],
  ['C#5', 1, 2, 68, 0.94],
  ['D5', 1, 3, 72, 0.94],
  ['A4', 3, 1, 64, 0.96],
];

// Bars 5–12: Theme A1 beginner version (re-articulated 6+6 F#4 hold for steady bar pulse) = 24 beats
const rhThemeA1Easy = [
  ...rhMotif,
  ['F#4', 6, 1, 62, 0.94],
  ['F#4', 6, 1, 56, 0.94],
];

// Bars 5–12: Theme A1 Urtext (12-beat tied F#4 across bars 9–12) = 24 beats
const rhThemeA1 = [
  ...rhMotif,
  ['F#4', 12, 1, 58, 0.97],
];

// Bars 13–19: Theme A2 leading onto E4 (7 bars = 21 beats, for Tier 2)
const rhThemeA2Short = [
  ...rhMotif,
  ['C#5', 3, 2, 70, 0.96],
  ['F#5', 3, 5, 76, 0.96],
  ['E4', 3, 1, 60, 0.95],
];

// Bars 13–21: Theme A2 full Urtext (9-beat tied E4 across bars 19–21) = 27 beats
const rhThemeA2 = [
  ...rhMotif,
  ['C#5', 3, 2, 72, 0.96],
  ['F#5', 3, 5, 78, 0.96],
  ['E4', 9, 1, 58, 0.97],
];

// Bars 22–31: Episode B (C-natural / D-pedal lyricism, 10 bars = 30 beats)
const rhEpisodeB = [
  ['A4', 1, 1, 66, 0.94], ['B4', 1, 2, 70, 0.94], ['C5', 1, 3, 74, 0.94], // bar 22
  ['E5', 1, 5, 76, 0.94], ['D5', 1, 4, 72, 0.94], ['B4', 1, 2, 68, 0.94], // bar 23
  ['D5', 1, 4, 74, 0.94], ['C5', 1, 3, 70, 0.94], ['B4', 1, 2, 66, 0.94], // bar 24
  ['D5', 5, 3, 72, 0.96], ['D5', 1, 3, 68, 0.9],                          // bars 25–26
  ['E5', 1, 3, 74, 0.94], ['F5', 1, 4, 78, 0.94], ['G5', 1, 5, 82, 0.94], // bar 27
  ['A5', 1, 5, 86, 0.94], ['C5', 1, 1, 70, 0.94], ['D5', 1, 2, 72, 0.94], // bar 28
  ['E5', 1, 4, 74, 0.94], ['D5', 1, 3, 70, 0.94], ['B4', 1, 1, 66, 0.94], // bar 29
  ['D5', 5, 3, 70, 0.96], ['D5', 1, 3, 68, 0.9],                          // bars 30–31
];

// Bars 32–36: 1st ending melodic ascent (5 bars = 15 beats)
const rhEnd1Head = [
  ['G5', 3, 5, 84, 0.96],                                                  // bar 32
  ['F#5', 3, 4, 78, 0.96],                                                 // bar 33
  ['B4', 1, 2, 68, 0.94], ['A4', 1, 1, 64, 0.94], ['B4', 1, 2, 68, 0.94], // bar 34
  ['C#5', 1, 2, 70, 0.94], ['D5', 1, 3, 74, 0.94], ['E5', 1, 5, 76, 0.94],// bar 35
  ['C#5', 1, 2, 68, 0.94], ['D5', 1, 3, 66, 0.94], ['E5', 1, 5, 64, 0.94],// bar 36
];

// Bars 71–75: 2nd ending modal minor-color phrase (5 bars = 15 beats)
const rhEnd2Head = [
  ['G5', 3, 5, 82, 0.96],                                                  // bar 71
  ['F5', 3, 4, 76, 0.96],                                                  // bar 72
  ['B4', 1, 1, 68, 0.94], ['C5', 1, 2, 72, 0.94], ['F5', 1, 5, 78, 0.94], // bar 73
  ['E5', 1, 4, 74, 0.94], ['D5', 1, 3, 70, 0.94], ['C5', 1, 2, 66, 0.94], // bar 74
  ['E5', 1, 4, 66, 0.94], ['D5', 1, 3, 62, 0.94], ['C5', 1, 2, 58, 0.94], // bar 75
];

// Tier 5 concert-shaded RH phrases for Part II (Debussy-inspired luminous inner voicings)
const rhMotifShaded = [
  [null, 1],
  ['F#5', 1, 3, 72, 0.95],
  ['A5', 1, 5, 78, 0.95],
  ['G5', 1, 4, 76, 0.95],
  ['F#5', 1, 3, 72, 0.95],
  ['C#5', 1, 2, 68, 0.95],
  ['B4', 1, 1, 66, 0.95],
  ['C#5', 1, 2, 70, 0.95],
  ['D5', 1, 4, 74, 0.95],
  [['F#4', 'A4'], 3, [1, 3], 66, 0.97],                                    // bar 47 / 55
];

const rhThemeA1Concert = [
  ...rhMotifShaded,
  ['F#4', 12, 1, 58, 0.97],                                                // bars 48–51
];

const rhThemeA2Concert = [
  ...rhMotifShaded,
  [['A4', 'C#5'], 3, [1, 3], 74, 0.97],                                    // bar 56
  [['B4', 'D5', 'F#5'], 3, [1, 2, 5], 80, 0.97],                           // bar 57
  ['E4', 9, 1, 58, 0.97],                                                  // bars 58–60
];

const rhEpisodeBConcert = [
  ['A4', 1, 1, 68, 0.95], ['B4', 1, 2, 72, 0.95], ['C5', 1, 3, 76, 0.95], // bar 61
  ['E5', 1, 5, 78, 0.95], ['D5', 1, 4, 74, 0.95], ['B4', 1, 2, 70, 0.95], // bar 62
  ['D5', 1, 4, 76, 0.95], ['C5', 1, 3, 72, 0.95], ['B4', 1, 2, 68, 0.95], // bar 63
  [['A4', 'D5'], 5, [1, 4], 74, 0.97], ['D5', 1, 3, 68, 0.9],             // bars 64–65
  ['E5', 1, 3, 76, 0.95], ['F5', 1, 4, 80, 0.95], ['G5', 1, 5, 84, 0.95], // bar 66
  [['E5', 'A5'], 1, [2, 5], 88, 0.95], ['C5', 1, 1, 72, 0.95], ['D5', 1, 2, 74, 0.95], // bar 67
  ['E5', 1, 4, 76, 0.95], ['D5', 1, 3, 72, 0.95], ['B4', 1, 1, 68, 0.95], // bar 68
  [['A4', 'D5'], 5, [1, 4], 72, 0.97], ['D5', 1, 3, 68, 0.9],             // bars 69–70
];

const rhEnd1Concert = [
  [['E5', 'G5'], 3, [3, 5], 84, 0.97],                                     // bar 32
  [['C#5', 'F#5'], 3, [2, 5], 78, 0.97],                                   // bar 33
  ['B4', 1, 2, 68, 0.94], ['A4', 1, 1, 64, 0.94], ['B4', 1, 2, 68, 0.94], // bar 34
  ['C#5', 1, 2, 70, 0.94], ['D5', 1, 3, 74, 0.94], ['E5', 1, 5, 76, 0.94],// bar 35
  ['C#5', 1, 2, 68, 0.94], ['D5', 1, 3, 66, 0.94], ['E5', 1, 5, 64, 0.94],// bar 36
  ['F#4', 3, 1, 62, 0.97],                                                 // bar 37 (pure Urtext over LH rolls)
  [['C4', 'E4', 'A4', 'C5'], 3, [1, 2, 4, 5], 74, 0.97],                   // bar 38 (Am7)
  [['D4', 'F#4', 'A4', 'D5'], 3, [1, 2, 3, 5], 78, 0.97],                  // bar 39 (D)
];

const rhEnd2Concert = [
  [['B4', 'E5', 'G5'], 3, [1, 3, 5], 82, 0.97],                            // bar 71
  [['A4', 'D5', 'F5'], 3, [1, 3, 5], 76, 0.97],                            // bar 72
  ['B4', 1, 1, 68, 0.95], ['C5', 1, 2, 72, 0.95], [['C5', 'F5'], 1, [2, 5], 78, 0.95], // bar 73
  [['C5', 'E5'], 1, [2, 4], 74, 0.95], ['D5', 1, 3, 70, 0.95], ['C5', 1, 2, 66, 0.95], // bar 74
  [['C5', 'E5'], 1, [2, 4], 66, 0.95], ['D5', 1, 3, 62, 0.95], [['A4', 'C5'], 1, [1, 3], 58, 0.95], // bar 75
  ['F4', 3, 1, 54, 0.97],                                                  // bar 76 (pure Urtext over LH rolls)
  [['C4', 'E4', 'A4', 'C5'], 3, [1, 2, 4, 5], 68, 0.97],                   // bar 77 (Am7)
  [['D4', 'F4', 'A4', 'D5'], 3, [1, 2, 3, 5], 62, 0.98],                   // bar 78 (Dm morendo)
];

// ── Reusable Left-Hand Pairs & Progressions (3/4) ────────────────────────────

// Tier 1: alternating single bass roots (2 bars = 6 beats)
const lhPairT1 = [...b3('G2', 2, 58), ...b3('D2', 5, 56)];

// Tier 2: gentle dyad waltz (Gmaj7 / Dmaj7 shell voicings, 2 bars = 6 beats)
const lhPairT2 = [
  ...w('G2', ['B3', 'F#4'], 5, [4, 1], 56, 50),
  ...w('D2', ['C#4', 'F#4'], 5, [3, 1], 54, 48),
];

// Tier 3 & 4: authentic Satie 3-note maj7 pair (2 bars = 6 beats)
const lhPairUrtext = [
  ...w('G2', ['B3', 'D4', 'F#4'], 5, [4, 2, 1], 58, 52),
  ...w('D2', ['A3', 'C#4', 'F#4'], 5, [5, 3, 1], 56, 50),
];

// Tier 5 Part II: lush Debussy-inspired open-5th bass + 4-note octave-framed maj7 pair (6 beats)
const lhPairConcert = [
  ...w(['G2', 'D3'], ['F#3', 'B3', 'D4', 'F#4'], [5, 1], [5, 3, 2, 1], 58, 50),
  ...w(['D2', 'A2'], ['F#3', 'A3', 'C#4', 'F#4'], [5, 1], [5, 4, 2, 1], 56, 48),
];

// Bars 17–21 (5 bars = 15 beats)
const lhBridgeUrtext = [
  ...w('F#2', ['A3', 'C#4', 'F#4'], 5, [5, 3, 1], 60, 54), // bar 17: F#m
  ...w('B2', ['B3', 'D4', 'F#4'], 5, [4, 2, 1], 60, 54),   // bar 18: Bm (B1->B2)
  ...w('E2', ['G3', 'B3'], 5, [3, 1], 56, 50),             // bar 19: Em
  ...w('E2', ['B3', 'D4', 'G4'], 5, [5, 3, 1], 56, 52),    // bar 20: Em7
  ...w('D2', ['F3', 'A3', 'D4'], 5, [5, 3, 1], 56, 52),    // bar 21: Dm
];

const lhBridgeConcert = [
  ...w(['F#2', 'C#3'], ['F#3', 'A3', 'C#4', 'F#4'], [5, 1], [5, 4, 2, 1], 62, 54), // bar 17/56: F#m
  ...w(['B2', 'F#3'], ['F#3', 'B3', 'D4', 'F#4'], [5, 1], [5, 3, 2, 1], 62, 54),   // bar 18/57: Bm
  ...w(['E2', 'B2'], ['G3', 'B3'], [5, 1], [3, 1], 58, 50),                        // bar 19/58: Em
  ...w(['E2', 'B2'], ['B3', 'D4', 'G4'], [5, 1], [5, 3, 1], 58, 52),               // bar 20/59: Em7
  ...w(['D2', 'A2'], ['F3', 'A3', 'D4'], [5, 1], [5, 3, 1], 58, 52),               // bar 21/60: Dm
];

// Bars 22–31 Episode B — Tier 3 (ergonomic 3-note voicings, 10 bars = 30 beats)
const lhEpB_T3 = [
  ...w('A2', ['A3', 'C4', 'E4'], 5, [5, 3, 1], 58, 52),  // bar 22: Am
  ...w('D2', ['G3', 'B3', 'E4'], 5, [5, 3, 1], 58, 52),  // bar 23: Em/D
  ...w('D2', ['G3', 'B3', 'E4'], 5, [5, 3, 1], 58, 54),  // bar 24: Em7/D
  ...w('D2', ['A3', 'C4', 'D4'], 5, [4, 2, 1], 58, 52),  // bar 25: D9sus4
  ...w('D2', ['F#3', 'C4', 'D4'], 5, [5, 2, 1], 58, 54), // bar 26: D7
  ...w('D2', ['A3', 'C4', 'F4'], 5, [5, 3, 1], 60, 56),  // bar 27: F/D (Dm7)
  ...w('D2', ['A3', 'C4', 'E4'], 5, [5, 3, 1], 60, 56),  // bar 28: Am/D
  ...w('D2', ['G3', 'B3', 'E4'], 5, [5, 3, 1], 58, 54),  // bar 29: Em7/D
  ...w('D2', ['A3', 'C4', 'D4'], 5, [4, 2, 1], 58, 52),  // bar 30: D9sus4
  ...w('D2', ['F#3', 'C4', 'D4'], 5, [5, 2, 1], 58, 54), // bar 31: D7
];

// Bars 22–31 Episode B — Tier 4 (full 4-note pitch-class voicings within <= 10 st, 30 beats)
const lhEpB_T4 = [
  ...w('A2', ['A3', 'C4', 'E4'], 5, [5, 3, 1], 58, 52),             // bar 22: Am
  ...w('D2', ['G3', 'B3', 'E4'], 5, [5, 3, 1], 58, 52),             // bar 23: Em/D
  ...w('D2', ['G3', 'B3', 'D4', 'E4'], 5, [5, 3, 2, 1], 58, 54),    // bar 24: Em7/D
  ...w('D2', ['E3', 'A3', 'C4', 'D4'], 5, [5, 3, 2, 1], 58, 52),    // bar 25: D9sus4
  ...w('D2', ['F#3', 'A3', 'C4', 'D4'], 5, [5, 4, 2, 1], 58, 54),   // bar 26: D7
  ...w('D2', ['A3', 'C4', 'F4'], 5, [5, 3, 1], 60, 56),             // bar 27: F/D
  ...w('D2', ['A3', 'C4', 'E4'], 5, [5, 3, 1], 60, 56),             // bar 28: Am/D
  ...w('D2', ['G3', 'B3', 'D4', 'E4'], 5, [5, 3, 2, 1], 58, 54),    // bar 29: Em7/D
  ...w('D2', ['E3', 'A3', 'C4', 'D4'], 5, [5, 3, 2, 1], 58, 52),    // bar 30: D9sus4
  ...w('D2', ['F#3', 'A3', 'C4', 'D4'], 5, [5, 4, 2, 1], 58, 54),   // bar 31: D7
];

// Bars 22–31 / 61–70 Episode B — Tier 5 (exact Urtext wide 9ths executed as graceful rolls, 30 beats)
const buildLhEpB_T5 = (rich) => [
  ...w(rich ? ['A2', 'E3'] : 'A2', ['A3', 'C4', 'E4'], rich ? [5, 1] : 5, [5, 3, 1], 60, 54), // 22/61
  ...w(rich ? ['D2', 'D3'] : 'D2', ['G3', 'B3', 'E4'], rich ? [5, 1] : 5, [5, 3, 1], 60, 54), // 23/62
  ...wr('D2', 'D3', ['G3', 'B3', 'E4'], 5, 5, [4, 2, 1], 60, 48, 54),                         // 24/63
  ...wr(rich ? ['D2', 'A2'] : 'D2', 'C3', ['E3', 'A3', 'D4'], rich ? [5, 1] : 5, 5, [4, 2, 1], 60, 48, 52), // 25/64
  ...wr(rich ? ['D2', 'A2'] : 'D2', 'C3', ['F#3', 'A3', 'D4'], rich ? [5, 1] : 5, 5, [4, 2, 1], 60, 48, 54),// 26/65
  ...w(rich ? ['D2', 'A2'] : 'D2', ['A3', 'C4', 'F4'], rich ? [5, 1] : 5, [5, 3, 1], 62, 56), // 27/66
  ...w(rich ? ['D2', 'A2'] : 'D2', ['A3', 'C4', 'E4'], rich ? [5, 1] : 5, [5, 3, 1], 62, 56), // 28/67
  ...wr('D2', 'D3', ['G3', 'B3', 'E4'], 5, 5, [4, 2, 1], 60, 48, 54),                         // 29/68
  ...wr(rich ? ['D2', 'A2'] : 'D2', 'C3', ['E3', 'A3', 'D4'], rich ? [5, 1] : 5, 5, [4, 2, 1], 60, 48, 52), // 30/69
  ...wr(rich ? ['D2', 'A2'] : 'D2', 'C3', ['F#3', 'A3', 'D4'], rich ? [5, 1] : 5, 5, [4, 2, 1], 60, 48, 54),// 31/70
];

// Bars 32–39 (1st ending) & 71–78 (2nd ending) — 8 bars = 24 beats each
const lhEnd1_T3 = [
  ...w('E2', ['B3', 'E4', 'G4'], 5, [5, 2, 1], 62, 56),  // bar 32: Em
  ...w('F#2', ['A3', 'C#4', 'F#4'], 5, [5, 3, 1], 62, 56),// bar 33: F#m
  ...w('B2', ['B3', 'D4', 'F#4'], 5, [4, 2, 1], 60, 54), // bar 34: Bm
  ...w('E2', ['C#4', 'E4', 'A4'], 5, [5, 3, 1], 60, 54), // bar 35: A/E
  ...w('E2', ['A3', 'C#4', 'F#4'], 5, [5, 3, 1], 58, 52),// bar 36: F#m/E
  ['E2', 1, 5, 56, 0.92], ['B2', 1, 3, 52, 0.92], ['E3', 1, 1, 54, 0.92], // bar 37
  [['A2', 'G3'], 3, [5, 1], 62, 0.95],                   // bar 38: Am7
  [['D2', 'A2'], 3, [5, 1], 64, 0.95],                   // bar 39: D
];

const lhEnd1_T4 = [
  ...w('E2', ['B3', 'E4', 'G4'], 5, [5, 2, 1], 62, 56),             // bar 32: Em
  ...w('F#2', ['A3', 'C#4', 'F#4'], 5, [5, 3, 1], 62, 56),          // bar 33: F#m
  ...w('B2', ['B3', 'D4', 'F#4'], 5, [4, 2, 1], 60, 54),            // bar 34: Bm
  ...w('E2', ['C#4', 'E4', 'A4'], 5, [5, 3, 1], 60, 54),            // bar 35: A/E
  ...w('E2', ['A3', 'C#4', 'F#4', 'A4'], 5, [5, 4, 2, 1], 58, 54),  // bar 36: F#m/E
  ['E2', 1, 5, 56, 0.92], [['B2', 'A3'], 1, [5, 1], 52, 0.94], [['E3', 'B3'], 1, [5, 1], 54, 0.94], // bar 37
  [['A2', 'G3'], 3, [5, 1], 62, 0.95],                              // bar 38: Am7
  [['D2', 'A2', 'D3'], 3, [5, 2, 1], 66, 0.95],                     // bar 39: D
];

const lhEnd2_T4 = [
  ...w('E2', ['B3', 'E4', 'G4'], 5, [5, 2, 1], 62, 56),             // bar 71: Em
  ...w('E2', ['A3', 'D4', 'F4', 'A4'], 5, [5, 3, 2, 1], 62, 56),    // bar 72: Dm/E
  ...w('E2', ['A3', 'C4', 'F4'], 5, [5, 3, 1], 60, 54),             // bar 73: F/E
  ...w('E2', ['C4', 'E4', 'A4'], 5, [5, 3, 1], 58, 52),             // bar 74: Am/E
  ...w('E2', ['A3', 'C4', 'F4', 'A4'], 5, [5, 4, 2, 1], 56, 52),    // bar 75: Fmaj7/E
  ['E2', 1, 5, 54, 0.92], [['B2', 'A3'], 1, [5, 1], 50, 0.94], [['E3', 'B3'], 1, [5, 1], 52, 0.94], // bar 76
  [['A2', 'G3'], 3, [5, 1], 60, 0.95],                              // bar 77: Am7
  [['D2', 'A2', 'D3'], 3, [5, 2, 1], 62, 0.95],                     // bar 78: Dm
];

// Authentic rolled 3-voice LH for bars 37 & 76 (3 beats)
const lhCadenceRollBar = [
  ['E2', 1, 5, 56, 0.92],
  ['B2', 0.25, 5, 48, 0.96],
  [['A3', 'D4'], 0.75, [4, 1], 52, 0.94],
  ['E3', 0.25, 5, 48, 0.96],
  [['B3', 'D4', 'G4'], 0.75, [5, 3, 1], 54, 0.94],
];

const lhEnd1_T5 = [
  ...w(['E2', 'B2'], ['B3', 'E4', 'G4'], [5, 1], [5, 2, 1], 64, 56),          // bar 32: Em
  ...w(['F#2', 'C#3'], ['A3', 'C#4', 'F#4'], [5, 1], [5, 3, 1], 64, 56),      // bar 33: F#m
  ...w(['B2', 'F#3'], ['B3', 'D4', 'F#4'], [5, 1], [4, 2, 1], 62, 54),        // bar 34: Bm
  ...w(['E2', 'E3'], ['C#4', 'E4', 'A4'], [5, 1], [5, 3, 1], 62, 54),         // bar 35: A/E
  ...wr(['E2', 'E3'], 'A3', ['C#4', 'F#4', 'A4'], [5, 1], 5, [4, 2, 1], 60, 48, 54), // bar 36: F#m/E
  ...lhCadenceRollBar,                                                         // bar 37
  [['A2', 'E3', 'G3'], 3, [5, 2, 1], 64, 0.97],                               // bar 38: Am7
  [['D2', 'A2', 'D3'], 3, [5, 2, 1], 68, 0.97],                               // bar 39: D
];

const lhEnd2_T5 = [
  ...w(['E2', 'E3'], ['B3', 'E4', 'G4'], [5, 1], [5, 2, 1], 64, 56),          // bar 71: Em (6-bar E pedal)
  ...wr(['E2', 'E3'], 'A3', ['D4', 'F4', 'A4'], [5, 1], 5, [3, 2, 1], 62, 48, 56), // bar 72: Dm/E
  ...w(['E2', 'E3'], ['A3', 'C4', 'F4'], [5, 1], [5, 3, 1], 60, 54),          // bar 73: F/E
  ...w(['E2', 'E3'], ['C4', 'E4', 'A4'], [5, 1], [5, 3, 1], 58, 52),          // bar 74: Am/E
  ...wr(['E2', 'E3'], 'A3', ['C4', 'F4', 'A4'], [5, 1], 5, [4, 2, 1], 56, 48, 52), // bar 75: Fmaj7/E
  ...lhCadenceRollBar,                                                         // bar 76
  [['A2', 'E3', 'G3'], 3, [5, 2, 1], 60, 0.97],                               // bar 77: Am7
  [['D2', 'A2', 'D3'], 3, [5, 2, 1], 60, 0.98],                               // bar 78: Dm morendo
];

// ── Shared Metadata ──────────────────────────────────────────────────────────

const TIME_SIG = [3, 4];
const KEY_SIG = 'D-dur';
const TIER_BPMS = { 1: 64, 2: 68, 3: 74, 4: 74, 5: 74 };

// ── Export Pack ──────────────────────────────────────────────────────────────

export default {
  'gymnopedie-1': {
    defaultTier: 2,
    tierBpms: TIER_BPMS,
    tiers: {
      1: {
        bpm: TIER_BPMS[1],
        timeSignature: TIME_SIG,
        keySignature: KEY_SIG,
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Spokojny fragment otwierający (10 taktów): krótki wstęp i pierwsza fraza słynnej melodii w prawej ręce oraz pojedynczy, kołyszący bas G–D w lewej.',
        sections: [
          { label: 'Wstęp', beat: 0 },
          { label: 'Temat główny A', beat: 6 },
        ],
        right: [
          [null, 6],
          ...rhThemeA1Easy,
        ],
        left: [
          ...rep(lhPairT1, 5), // 10 bars = 30 beats
        ],
      },

      2: {
        bpm: TIER_BPMS[2],
        timeSignature: TIME_SIG,
        keySignature: KEY_SIG,
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Kultowe otwarcie utworu (takty 1–19): pełny czterotaktowy wstęp, obie frazy tematu głównego oraz miękkie dwudźwięki maj7 w walcowym pulsie 3/4.',
        sections: [
          { label: 'Wstęp', beat: 0 },
          { label: 'Temat główny A', beat: 12 },
          { label: "Temat A' (rozwinięcie)", beat: 36 },
        ],
        right: [
          [null, 12],
          ...rhThemeA1,
          ...rhThemeA2Short,
        ],
        left: [
          ...rep(lhPairT2, 8),                                   // bars 1–16 (48 beats)
          ...w('F#2', ['A3', 'C#4'], 5, [3, 1], 58, 52),         // bar 17: F#m
          ...w('B2', ['B3', 'F#4'], 5, [4, 1], 58, 52),          // bar 18: Bm
          ...w('E2', ['G3', 'B3'], 5, [3, 1], 58, 52),           // bar 19: Em
        ],
      },

      3: {
        bpm: TIER_BPMS[3],
        timeSignature: TIME_SIG,
        keySignature: KEY_SIG,
        scope: 'extended',
        scopeLabel: 'rozszerzony',
        description:
          'Kompletna pierwsza część dzieła (takty 1–39): autentyczne trójdźwięki Gmaj7/Dmaj7, modalny epizod B na nucie pedałowej D oraz świetlista kadencja D-dur.',
        sections: [
          { label: 'Wstęp', beat: 0 },
          { label: 'Temat główny A', beat: 12 },
          { label: "Temat A' (przejście)", beat: 36 },
          { label: 'Epizod B (nuta pedałowa D)', beat: 63 },
          { label: 'Kadencja I (D-dur)', beat: 93 },
        ],
        right: [
          [null, 12],
          ...rhThemeA1,
          ...rhThemeA2,
          ...rhEpisodeB,
          ...rhEnd1Head,
          ['F#4', 1, 3, 62, 0.94], [['A3', 'D4'], 1, [1, 3], 58, 0.94], [['D4', 'G4'], 1, [2, 5], 60, 0.94], // bar 37
          [['C4', 'E4', 'A4'], 3, [1, 2, 5], 68, 0.95],          // bar 38: Am7
          [['D4', 'F#4', 'A4'], 3, [1, 3, 5], 72, 0.95],         // bar 39: D
        ],
        left: [
          ...rep(lhPairUrtext, 8),                               // bars 1–16 (48)
          ...lhBridgeUrtext,                                     // bars 17–21 (15)
          ...lhEpB_T3,                                           // bars 22–31 (30)
          ...lhEnd1_T3,                                          // bars 32–39 (24)
        ],
      },

      4: {
        bpm: TIER_BPMS[4],
        timeSignature: TIME_SIG,
        keySignature: KEY_SIG,
        scope: 'full',
        scopeLabel: 'całość',
        description:
          'Pełny, autentyczny utwór (wszystkie 78 taktów): obie części w oryginalnej harmonice Satiego z pełnymi czterodźwiękami nonowymi, pierwszą kadencją D-dur oraz melancholijnym finałem d-moll.',
        sections: [
          { label: 'Część I · Wstęp', beat: 0 },
          { label: 'Część I · Temat główny A', beat: 12 },
          { label: "Część I · Temat A'", beat: 36 },
          { label: 'Część I · Epizod B', beat: 63 },
          { label: 'Zakończenie I (D-dur)', beat: 93 },
          { label: 'Część II · Powrót wstępu', beat: 117 },
          { label: 'Część II · Temat główny A', beat: 129 },
          { label: 'Część II · Epizod B', beat: 180 },
          { label: 'Zakończenie II · Koda (d-moll)', beat: 210 },
        ],
        right: [
          // Part I (bars 1–39 = 117 beats)
          [null, 12],
          ...rhThemeA1,
          ...rhThemeA2,
          ...rhEpisodeB,
          ...rhEnd1Head,
          ['F#4', 1, 3, 62, 0.94], [['D4', 'F#4'], 1, [1, 3], 58, 0.94], [['D4', 'G4'], 1, [2, 5], 60, 0.94], // bar 37
          [['C4', 'E4', 'A4', 'C5'], 3, [1, 2, 4, 5], 72, 0.95], // bar 38: Am7
          [['D4', 'F#4', 'A4', 'D5'], 3, [1, 2, 3, 5], 76, 0.95],// bar 39: D
          // Part II (bars 40–78 = 117 beats)
          [null, 12],
          ...rhThemeA1,
          ...rhThemeA2,
          ...rhEpisodeB,
          ...rhEnd2Head,
          ['F4', 1, 3, 56, 0.94], [['D4', 'F4'], 1, [1, 3], 52, 0.94], [['D4', 'G4'], 1, [2, 5], 54, 0.94],   // bar 76
          [['C4', 'E4', 'A4', 'C5'], 3, [1, 2, 4, 5], 68, 0.95], // bar 77: Am7
          [['D4', 'F4', 'A4', 'D5'], 3, [1, 2, 3, 5], 64, 0.95], // bar 78: Dm
        ],
        left: [
          // Part I (bars 1–39)
          ...rep(lhPairUrtext, 8),
          ...lhBridgeUrtext,
          ...lhEpB_T4,
          ...lhEnd1_T4,
          // Part II (bars 40–78)
          ...rep(lhPairUrtext, 8),
          ...lhBridgeUrtext,
          ...lhEpB_T4,
          ...lhEnd2_T4,
        ],
      },

      5: {
        bpm: TIER_BPMS[5],
        timeSignature: TIME_SIG,
        keySignature: KEY_SIG,
        scope: 'full',
        scopeLabel: 'całość · koncert',
        description:
          'Pełna wersja koncertowa (78 taktów): dokładne arpeggiowane nony Urtextu w epizodzie B, głębokie rezonansowe kwinty i czterodźwięki maj7 w części II oraz impresjonistyczne głosy wewnętrzne zwieńczone kodą d-moll morendo.',
        sections: [
          { label: 'Część I · Wstęp', beat: 0 },
          { label: 'Część I · Temat główny A', beat: 12 },
          { label: "Część I · Temat A'", beat: 36 },
          { label: 'Część I · Epizod B (nony)', beat: 63 },
          { label: 'Zakończenie I (D-dur)', beat: 93 },
          { label: 'Część II · Powrót (sonorystyka)', beat: 117 },
          { label: 'Część II · Temat A i głosy wewnętrzne', beat: 129 },
          { label: 'Część II · Epizod B (kulminacja)', beat: 180 },
          { label: 'Zakończenie II · Koda d-moll (morendo)', beat: 210 },
        ],
        right: [
          // Part I (bars 1–39 = 117 beats)
          [null, 12],
          ...rhThemeA1,
          ...rhThemeA2,
          ...rhEpisodeB,
          ...rhEnd1Concert,
          // Part II (bars 40–78 = 117 beats)
          [null, 12],
          ...rhThemeA1Concert,
          ...rhThemeA2Concert,
          ...rhEpisodeBConcert,
          ...rhEnd2Concert,
        ],
        left: [
          // Part I: crystalline opening, then deep Urtext concert rolls & bass anchors
          ...rep(lhPairUrtext, 8),
          ...lhBridgeConcert,
          ...buildLhEpB_T5(false),
          ...lhEnd1_T5,
          // Part II: luminous Debussy-inspired orchestral piano resonance
          ...rep(lhPairConcert, 8),
          ...lhBridgeConcert,
          ...buildLhEpB_T5(true),
          ...lhEnd2_T5,
        ],
      },
    },
  },
};
