/**
 * Metallica — "Enter Sandman" (The Black Album, 1991).
 * Authentic 5-tier hand-authored rock piano arrangement for Casio LK-280 (61 keys, C2–C7, MIDI 36–96).
 *
 * Key: E minor (e-moll) · Time Signature: 4/4 · Original Tempo: 123 BPM.
 *
 * Verified against Metallica's 1991 studio recording & standard piano/guitar transcriptions:
 *  - Clean Intro & Main Riff (1 bar, 4/4, 1 & 2 & 3 & 4 &):
 *      E3 (1.0) -> E4 (0.5, +12 octave leap) -> G4 (0.5, +3 peak) ->
 *      Bb3 (0.5, -9 sinister tritone) -> A3 (1.0, syncopated across beat 4) -> E4 (0.5, upbeat pickup).
 *  - Main Riff Bar-4 Turnaround:
 *      G5 (1.0) -> E (0.5) -> F#5 (0.5) -> E (0.5) -> F#5 (0.5) -> G5 (0.5) -> F#5 (0.5) -> (E5).
 *  - Verse ("Say your prayers, little one…"):
 *      E-minor brooding vocal melody over authentic E5 -> F5 (beat 4&) Phrygian chug & G5–F#5 cadence.
 *  - Pre-Chorus ("Sleep with one eye open / Gripping your pillow tight"):
 *      Iconic Main Riff transposed UP a whole step into F# minor:
 *      F#3 (1.0) -> F#4 (0.5) -> A4 (0.5) -> C4 (0.5, tritone) -> B3 (1.0) -> F#4 (0.5)!
 *  - Chorus ("Exit light! Enter night! Take my hand! We're off to never-never land!"):
 *      Massive F#5 -> C5 -> B5 tritone power-chord punches answered by the E-minor Main Riff,
 *      climaxing in the unison G5–E–F#5–E–F#5–G5–F#5 -> E5 turnaround.
 *  - Zero harmonic clashes (LH drops cleanly to Bb2 -> A2 in unison with RH — never clashing B2 against Bb3)
 *    and zero muddy sub-C3 triads so it cuts sharply on both Acoustic Piano and Distortion Guitar tones.
 *
 * Difficulty ladder:
 *   Tier 1 (Początkujący · fragment, 92 BPM):
 *     Unmistakable authentic intro riff, Main Riff, Verse 1, Chorus 1 & Outro —
 *     clean single-note melody + calm 1-note bass anchors.
 *   Tier 2 (Podstawowy · fragment, 102 BPM):
 *     Clean intro, Main Riff (2 cycles), Verse 1, transposed F# Pre-Chorus, Chorus 1, Riff Reprise & Outro —
 *     authentic single-note bass riff following E -> Bb -> A & F# -> C -> B.
 *   Tier 3 (Średni · rozszerzony, 112 BPM):
 *     Extended rock arrangement: Intro, Build-up, Main Riff, Verse 1, Pre-Chorus 1, Chorus 1,
 *     Riff Interlude, Verse 2, Pre-Chorus 2, Chorus 2, Prayer Bridge, Final Chorus & Outro —
 *     punchy power fifths in LH + clean harmonic accents in RH.
 *   Tier 4 (Zaawansowany · całość, 118 BPM):
 *     FULL COMPLETE SONG (all 14 iconic sections including Kirk Hammett's E/F#-minor pentatonic guitar solo,
 *     full "Now I lay me down to sleep" + "Hush little baby" crescendo bridge, Final Chorus & Outro) —
 *     palm-muted 8th-note rock chug in LH + double-stop power chords in RH.
 *   Tier 5 (Mistrzowski · całość · koncert, 123 BPM):
 *     FULL CONCERT ROCK PIANO MASTERPIECE at Metallica's original 123 BPM —
 *     all 14 sections + extended 20-bar 16th-note concert solo & concert coda, thunderous octave/power-fifth
 *     bass drive, octave-doubled riffs & choruses in RH, and razor-sharp pp -> ff dynamics.
 */

const r = (beats) => [null, beats];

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
      throw new Error(`metallica-enter-sandman unbalanced block "${b.label || ''}": R=${rb} L=${lb}`);
    }
    if (b.label) sections.push({ label: b.label, beat: Number(cursor.toFixed(4)) });
    right.push(...b.r);
    left.push(...b.l);
    cursor += rb;
  }
  return { right, left, sections };
}

function repeatEvents(fn, count) {
  const out = [];
  for (let i = 0; i < count; i++) out.push(...fn(i));
  return out;
}

// ── Clean Power-Fifth Vocabularies (strictly C2–C7, zero muddy sub-C3 triads) ──

const E5 = ['E2', 'B2'];
const F5 = ['F2', 'C3'];
const Fs5 = ['F#2', 'C#3'];
const G5 = ['G2', 'D3'];
const A5 = ['A2', 'E3'];
const Bb5 = ['Bb2', 'F3'];
const B5 = ['B2', 'F#3'];
const C5 = ['C3', 'G3'];

// ── Left-Hand Rhythm & Rock Groove Builders (exact 4.0 beats/bar) ────────────

const lhWhole = (note, v = 60, finger = 5) => [[note, 4, finger, v, 0.94]];

const lhHalfPulse = (root, v = 68, finger = 5) => [
  [root, 2, finger, v, 0.84],
  [root, 2, finger, v - 4, 0.84],
];

const lhQuarterPulse = (root, v = 70, finger = 5) => [
  [root, 1, finger, v, 0.72],
  [root, 1, finger, v - 5, 0.7],
  [root, 1, finger, v - 2, 0.72],
  [root, 1, finger, v - 5, 0.7],
];

const lhPowerHalf = (p5, v = 78) => [
  [p5, 2, [5, 1], v, 0.78],
  [p5, 2, [5, 1], v - 4, 0.78],
];

const lhQuarterDrive = (root, p5, v = 80) => [
  [p5, 1, [5, 1], v, 0.72],
  [root, 1, 5, v - 8, 0.6],
  [p5, 1, [5, 1], v - 2, 0.72],
  [root, 1, 5, v - 8, 0.6],
];

// Clean 8th-note palm-muted chug bar (4.0 beats) — crisp root + 5th, zero mud
const lhChug8 = (root, p5, v = 84) => [
  [p5, 0.5, [5, 1], v, 0.62],
  [root, 0.5, 5, v - 12, 0.5],
  [root, 0.5, 5, v - 10, 0.5],
  [p5, 0.5, [5, 1], v - 2, 0.62],
  [root, 0.5, 5, v - 12, 0.5],
  [root, 0.5, 5, v - 10, 0.5],
  [p5, 0.5, [5, 1], v - 1, 0.62],
  [root, 0.5, 5, v - 8, 0.54],
];

// Concert Tier-5 driving chug with clean octave punch (root + 5th or root + octave, 4.0 beats)
const lhConcertChug = (root, p5, oct, v = 90) => [
  [p5, 0.5, [5, 2], v, 0.64],
  [root, 0.5, 5, v - 14, 0.48],
  [root, 0.5, 5, v - 12, 0.48],
  [[root, oct], 0.5, [5, 1], v - 2, 0.62],
  [root, 0.5, 5, v - 14, 0.48],
  [p5, 0.5, [5, 2], v - 1, 0.64],
  [root, 0.5, 5, v - 12, 0.48],
  [[root, oct], 0.5, [5, 1], v - 4, 0.6],
];

// Authentic Metallica Verse E5 -> F5 (beat 4&) Phrygian chug bar (0-0-0-0-0-0-0-1)
const lhVerseChugT3 = (v = 80) => [
  [E5, 1, [5, 1], v, 0.7],
  ['E2', 1, 5, v - 8, 0.6],
  [E5, 1, [5, 1], v - 2, 0.7],
  ['E2', 0.5, 5, v - 8, 0.55],
  [F5, 0.5, [4, 1], v + 3, 0.72],
];

const lhVerseChugT4 = (v = 86) => [
  [E5, 0.5, [5, 1], v, 0.62],
  ['E2', 0.5, 5, v - 12, 0.5],
  ['E2', 0.5, 5, v - 10, 0.5],
  [E5, 0.5, [5, 1], v - 2, 0.62],
  ['E2', 0.5, 5, v - 12, 0.5],
  ['E2', 0.5, 5, v - 10, 0.5],
  [E5, 0.5, [5, 1], v - 2, 0.62],
  [F5, 0.5, [4, 1], v + 4, 0.72],
];

const lhVerseChugT5 = (v = 92) => [
  [E5, 0.5, [5, 2], v, 0.64],
  ['E2', 0.5, 5, v - 14, 0.48],
  ['E2', 0.5, 5, v - 12, 0.48],
  [['E2', 'E3'], 0.5, [5, 1], v - 2, 0.62],
  ['E2', 0.5, 5, v - 14, 0.48],
  [E5, 0.5, [5, 2], v - 2, 0.64],
  ['E2', 0.5, 5, v - 12, 0.48],
  [F5, 0.5, [4, 1], v + 5, 0.74],
];

// ── Iconic Intro & Main Riff Builders (EXACT pitch contour & rhythm: 4.0 beats) ──
// Authentic Kirk Hammett guitar riff: E2 (1.0) -> E3 (0.5) -> G3 (0.5) -> Bb2 (0.5) -> A2 (1.0) -> E3 (0.5)
// Mapped +1 octave to golden piano mid-register: E3 -> E4 -> G4 (peak!) -> Bb3 -> A3 -> E4.

const riffCleanR = (v = 76, gate = 0.9) => [
  ['E3', 1, 1, v, gate],
  ['E4', 0.5, 4, v + 3, gate],
  ['G4', 0.5, 5, v + 5, gate],
  ['Bb3', 0.5, 2, v + 4, 0.86],
  ['A3', 1, 1, v + 1, 0.9],
  ['E4', 0.5, 4, v - 2, 0.84],
];

// Tier 3 punchy rock riff (adds crisp E3+B3 power hit on beat 1, crystal-clear contour!)
const riffPunchR = (v = 86) => [
  [['E3', 'B3'], 1, [1, 3], v, 0.78],
  ['E4', 0.5, 4, v + 3, 0.84],
  ['G4', 0.5, 5, v + 5, 0.84],
  ['Bb3', 0.5, 2, v + 5, 0.8],
  ['A3', 1, 1, v + 2, 0.86],
  ['E4', 0.5, 4, v, 0.8],
];

// Tier 4 heavy double-stop riff (E5 -> E4 -> G4 -> Bb5 -> A5 -> E4 — ZERO clash!)
const riffHeavyR = (v = 92) => [
  [['E3', 'B3'], 1, [1, 3], v, 0.74],
  ['E4', 0.5, 4, v + 4, 0.8],
  ['G4', 0.5, 5, v + 6, 0.82],
  [['Bb3', 'F4'], 0.5, [1, 4], v + 6, 0.76],
  [['A3', 'E4'], 1, [1, 4], v + 3, 0.84],
  ['E4', 0.5, 4, v, 0.78],
];

// Tier 5 concert octave riff (preserves exact rising E->E'->G' and plummeting Bb->A contour!)
const riffMasterR = (v = 96) => [
  [['E3', 'B3', 'E4'], 0.5, [1, 3, 5], v + 2, 0.68],
  ['E3', 0.5, 1, v - 10, 0.52],
  [['E4', 'E5'], 0.5, [1, 5], v + 4, 0.78],
  [['G4', 'G5'], 0.5, [1, 5], v + 6, 0.8],
  [['Bb3', 'Bb4'], 0.5, [1, 5], v + 6, 0.74],
  [['A3', 'A4'], 1, [1, 5], v + 4, 0.84],
  [['E4', 'E5'], 0.5, [1, 5], v + 2, 0.76],
];

// Authentic LH Bass for Main Riff (strictly drops to Bb2 -> A2 in unison — ZERO B2/Bb3 clash!)
const lhRiffT2 = (v = 74) => [
  ['E2', 1, 5, v, 0.82],
  ['E2', 1, 5, v - 4, 0.78],
  ['Bb2', 0.5, 2, v + 3, 0.8],
  ['A2', 1, 3, v + 1, 0.86],
  ['E2', 0.5, 5, v - 2, 0.76],
];

const lhRiffT3 = (v = 82) => [
  [E5, 1, [5, 1], v, 0.74],
  ['E2', 0.5, 5, v - 10, 0.55],
  ['E2', 0.5, 5, v - 8, 0.55],
  ['Bb2', 0.5, 2, v + 4, 0.78],
  ['A2', 1, 3, v + 2, 0.84],
  ['E2', 0.5, 5, v - 2, 0.72],
];

const lhRiffT4 = (v = 88) => [
  [E5, 0.5, [5, 1], v, 0.64],
  ['E2', 0.5, 5, v - 12, 0.5],
  ['E2', 0.5, 5, v - 10, 0.5],
  ['E2', 0.5, 5, v - 8, 0.52],
  [Bb5, 0.5, [4, 1], v + 4, 0.72],
  [A5, 1, [4, 1], v + 2, 0.82],
  ['E2', 0.5, 5, v - 4, 0.62],
];

const lhRiffT5 = (v = 94) => [
  [E5, 0.5, [5, 2], v + 2, 0.64],
  ['E2', 0.5, 5, v - 14, 0.48],
  [['E2', 'E3'], 0.5, [5, 1], v - 2, 0.6],
  ['E2', 0.5, 5, v - 12, 0.48],
  [Bb5, 0.5, [4, 1], v + 5, 0.74],
  [A5, 0.5, [4, 1], v + 3, 0.74],
  ['A2', 0.5, 4, v - 8, 0.54],
  [E5, 0.5, [5, 2], v, 0.64],
];

// ── Pre-Chorus Transposed F# Minor Riff (EXACT Enter Sandman riff +2 semitones!) ──
// F#3 (1.0) -> F#4 (0.5) -> A4 (0.5) -> C4 (0.5, tritone!) -> B3 (1.0) -> F#4 (0.5)

const riffFsCleanR = (v = 84) => [
  ['F#3', 1, 1, v, 0.86],
  ['F#4', 0.5, 4, v + 3, 0.86],
  ['A4', 0.5, 5, v + 5, 0.86],
  ['C4', 0.5, 2, v + 4, 0.82],
  ['B3', 1, 1, v + 2, 0.88],
  ['F#4', 0.5, 4, v, 0.82],
];

const riffFsHeavyR = (v = 92) => [
  [['F#3', 'C#4'], 1, [1, 3], v, 0.74],
  ['F#4', 0.5, 4, v + 4, 0.8],
  ['A4', 0.5, 5, v + 6, 0.82],
  [['C4', 'G4'], 0.5, [1, 4], v + 6, 0.76],
  [['B3', 'F#4'], 1, [1, 4], v + 3, 0.84],
  ['F#4', 0.5, 4, v, 0.78],
];

const riffFsMasterR = (v = 96) => [
  [['F#3', 'C#4', 'F#4'], 0.5, [1, 3, 5], v + 2, 0.68],
  ['F#3', 0.5, 1, v - 10, 0.52],
  [['F#4', 'F#5'], 0.5, [1, 5], v + 4, 0.78],
  [['A4', 'A5'], 0.5, [1, 5], v + 6, 0.8],
  [['C4', 'C5'], 0.5, [1, 5], v + 6, 0.74],
  [['B3', 'B4'], 1, [1, 5], v + 4, 0.84],
  [['F#4', 'F#5'], 0.5, [1, 5], v + 2, 0.76],
];

const lhRiffFsT2 = (v = 76) => [
  ['F#2', 1, 4, v, 0.82],
  ['F#2', 1, 4, v - 4, 0.78],
  ['C3', 0.5, 1, v + 4, 0.8],
  ['B2', 1, 2, v + 2, 0.86],
  ['F#2', 0.5, 4, v - 2, 0.76],
];

const lhRiffFsT3 = (v = 84) => [
  [Fs5, 1, [4, 1], v, 0.74],
  ['F#2', 0.5, 5, v - 10, 0.55],
  ['F#2', 0.5, 5, v - 8, 0.55],
  ['C3', 0.5, 1, v + 4, 0.78],
  ['B2', 1, 2, v + 2, 0.84],
  ['F#2', 0.5, 5, v - 2, 0.72],
];

const lhRiffFsT4 = (v = 88) => [
  [Fs5, 0.5, [4, 1], v, 0.64],
  ['F#2', 0.5, 5, v - 12, 0.5],
  ['F#2', 0.5, 5, v - 10, 0.5],
  ['F#2', 0.5, 5, v - 8, 0.52],
  [C5, 0.5, [3, 1], v + 4, 0.72],
  [B5, 1, [4, 1], v + 2, 0.82],
  ['F#2', 0.5, 5, v - 4, 0.62],
];

const lhRiffFsT5 = (v = 94) => [
  [Fs5, 0.5, [5, 2], v + 2, 0.64],
  ['F#2', 0.5, 5, v - 14, 0.48],
  [['F#2', 'F#3'], 0.5, [5, 1], v - 2, 0.6],
  ['F#2', 0.5, 5, v - 12, 0.48],
  [C5, 0.5, [3, 1], v + 5, 0.74],
  [B5, 0.5, [4, 1], v + 3, 0.74],
  ['B2', 0.5, 4, v - 8, 0.54],
  [Fs5, 0.5, [5, 2], v, 0.64],
];

// ── Authentic Bar-4 Main Riff Turnaround: G5 (1.0) -> E -> F#5 -> E -> F#5 -> G5 -> F#5 (4.0 beats) ──

const riffTurnSimpleR = (v = 82) => [
  ['G4', 1, 3, v + 2, 0.82],
  ['F#4', 1, 2, v, 0.82],
  ['G4', 0.5, 3, v + 2, 0.8],
  ['F#4', 0.5, 2, v, 0.8],
  ['E4', 1, 1, v + 2, 0.88],
];

const riffTurnAuthR = (v = 88) => [
  ['G4', 1, 3, v + 3, 0.76],
  ['E4', 0.5, 1, v - 6, 0.62],
  ['F#4', 0.5, 2, v + 1, 0.72],
  ['E4', 0.5, 1, v - 6, 0.62],
  ['F#4', 0.5, 2, v + 2, 0.72],
  ['G4', 0.5, 3, v + 4, 0.74],
  ['F#4', 0.5, 2, v + 2, 0.74],
];

const riffTurnHeavyR = (v = 94) => [
  [['G4', 'D5'], 1, [1, 5], v + 4, 0.74],
  ['E4', 0.5, 1, v - 10, 0.56],
  [['F#4', 'C#5'], 0.5, [1, 5], v + 2, 0.7],
  ['E4', 0.5, 1, v - 10, 0.56],
  [['F#4', 'C#5'], 0.5, [1, 5], v + 3, 0.7],
  [['G4', 'D5'], 0.5, [1, 5], v + 5, 0.72],
  [['F#4', 'C#5'], 0.5, [1, 5], v + 3, 0.72],
];

const riffTurnMasterR = (v = 98) => [
  [['G4', 'D5', 'G5'], 1, [1, 3, 5], v + 5, 0.74],
  ['E4', 0.5, 1, v - 12, 0.54],
  [['F#4', 'C#5', 'F#5'], 0.5, [1, 3, 5], v + 3, 0.7],
  ['E4', 0.5, 1, v - 12, 0.54],
  [['F#4', 'C#5', 'F#5'], 0.5, [1, 3, 5], v + 4, 0.7],
  [['G4', 'D5', 'G5'], 0.5, [1, 3, 5], v + 6, 0.72],
  [['F#4', 'C#5', 'F#5'], 0.5, [1, 3, 5], v + 4, 0.72],
];

const lhTurnSimple = (v = 72) => [
  ['G2', 1, 3, v + 2, 0.8],
  ['F#2', 1, 4, v, 0.8],
  ['G2', 0.5, 3, v + 2, 0.78],
  ['F#2', 0.5, 4, v, 0.78],
  ['E2', 1, 5, v + 2, 0.86],
];

const lhTurnSingle = (v = 78) => [
  ['G2', 1, 3, v + 2, 0.76],
  ['E2', 0.5, 5, v - 8, 0.58],
  ['F#2', 0.5, 4, v, 0.72],
  ['E2', 0.5, 5, v - 8, 0.58],
  ['F#2', 0.5, 4, v + 1, 0.72],
  ['G2', 0.5, 3, v + 3, 0.74],
  ['F#2', 0.5, 4, v + 2, 0.74],
];

const lhTurnPower = (v = 86) => [
  [G5, 1, [3, 1], v + 3, 0.74],
  ['E2', 0.5, 5, v - 10, 0.54],
  [Fs5, 0.5, [4, 1], v + 1, 0.7],
  ['E2', 0.5, 5, v - 10, 0.54],
  [Fs5, 0.5, [4, 1], v + 2, 0.7],
  [G5, 0.5, [3, 1], v + 4, 0.72],
  [Fs5, 0.5, [4, 1], v + 2, 0.72],
];

const lhTurnConcert = (v = 94) => [
  [['G2', 'G3'], 1, [5, 1], v + 4, 0.74],
  ['E2', 0.5, 5, v - 12, 0.52],
  [['F#2', 'F#3'], 0.5, [5, 1], v + 2, 0.7],
  ['E2', 0.5, 5, v - 12, 0.52],
  [['F#2', 'F#3'], 0.5, [5, 1], v + 3, 0.7],
  [['G2', 'G3'], 0.5, [5, 1], v + 5, 0.72],
  [['F#2', 'F#3'], 0.5, [5, 1], v + 3, 0.72],
];

// ── Section Builders ─────────────────────────────────────────────────────────

// 1. Clean Intro (4 bars = 16 beats; 8 bars = 32 beats in T5 with tom heartbeat build)
function makeIntroClean(tier, bars = 4) {
  if (tier === 1) {
    return {
      label: 'Intro — Czysty riff',
      r: repeatEvents(() => riffCleanR(74, 0.92), bars),
      l: repeatEvents(() => lhWhole('E2', 56), bars),
    };
  }
  const rEvs = [];
  const lEvs = [];
  for (let i = 0; i < bars; i++) {
    const dyn = 62 + Math.min(20, i * 4);
    rEvs.push(...riffCleanR(dyn, 0.92));
    if (tier >= 5 && i >= bars / 2) {
      // Lars Ulrich's iconic quarter-note floor-tom pulse entering on bars 5–8!
      lEvs.push(...lhQuarterPulse('E2', dyn + 2));
    } else if (tier >= 4 && i >= bars / 2) {
      lEvs.push(...lhHalfPulse('E2', dyn - 2));
    } else {
      lEvs.push(...lhWhole('E2', dyn - 6));
    }
  }
  return { label: 'Intro — Czysty riff', r: rEvs, l: lEvs };
}

// 2. Intro Build-up (4 bars in T3, 8 bars in T4/T5: drums + bass enter, heavy crash break!)
function makeIntroBuild(tier, bars = 8) {
  const rEvs = [];
  const lEvs = [];
  const buildBars = bars - 2;
  for (let i = 0; i < buildBars; i++) {
    const v = 76 + Math.min(18, i * 3);
    if (tier >= 5 && i >= 2) {
      rEvs.push(...riffMasterR(v));
      lEvs.push(...lhRiffT5(v - 2));
    } else if (tier >= 4) {
      rEvs.push(...riffHeavyR(v));
      lEvs.push(...lhRiffT4(v - 2));
    } else {
      rEvs.push(...riffPunchR(v));
      lEvs.push(...lhRiffT3(v - 4));
    }
  }
  // Final 2 bars of Intro Build: iconic heavy syncopated crash + G5–E–F#5–E–F#5–G5–F#5 launch!
  rEvs.push(
    ...(tier >= 5
      ? [
          [['E4', 'B4', 'E5'], 1, [1, 3, 5], 96, 0.72],
          [['G4', 'D5'], 0.5, [1, 5], 96, 0.68],
          [['F#4', 'C#5'], 0.5, [1, 5], 94, 0.68],
          [['E4', 'B4', 'E5'], 1, [1, 3, 5], 98, 0.72],
          [['F#4', 'C#5'], 0.5, [1, 5], 96, 0.68],
          [['G4', 'D5'], 0.5, [1, 5], 98, 0.72],
        ]
      : tier >= 4
      ? [
          [['E4', 'B4'], 1, [1, 4], 92, 0.72],
          [['G4', 'D5'], 0.5, [1, 5], 94, 0.68],
          [['F#4', 'C#5'], 0.5, [1, 5], 92, 0.68],
          [['E4', 'B4'], 1, [1, 4], 94, 0.72],
          [['F#4', 'C#5'], 0.5, [1, 5], 92, 0.68],
          [['G4', 'D5'], 0.5, [1, 5], 96, 0.72],
        ]
      : [
          ['E4', 1, 1, 88, 0.74],
          ['G4', 0.5, 3, 90, 0.7],
          ['F#4', 0.5, 2, 88, 0.7],
          ['E4', 1, 1, 90, 0.74],
          ['F#4', 0.5, 2, 88, 0.7],
          ['G4', 0.5, 3, 92, 0.72],
        ]),
    ...(tier >= 5 ? riffTurnMasterR(98) : tier >= 4 ? riffTurnHeavyR(94) : riffTurnAuthR(90))
  );
  lEvs.push(
    ...(tier >= 5
      ? [
          [E5, 1, [5, 1], 92, 0.7],
          [G5, 0.5, [3, 1], 94, 0.68],
          [Fs5, 0.5, [4, 1], 92, 0.68],
          [E5, 1, [5, 1], 94, 0.7],
          [Fs5, 0.5, [4, 1], 92, 0.68],
          [G5, 0.5, [3, 1], 96, 0.7],
        ]
      : [
          [E5, 1, [5, 1], 88, 0.7],
          [G5, 0.5, [3, 1], 90, 0.68],
          [Fs5, 0.5, [4, 1], 88, 0.68],
          [E5, 1, [5, 1], 90, 0.7],
          [Fs5, 0.5, [4, 1], 88, 0.68],
          [G5, 0.5, [3, 1], 92, 0.7],
        ]),
    ...(tier >= 5 ? lhTurnConcert(96) : lhTurnPower(90))
  );
  return { label: 'Narastanie (Wejście basu i perkusji)', r: rEvs, l: lEvs };
}

// 3. Heavy Main Riff (1 or 2 cycles of 4 bars = 16 or 32 beats)
function makeMainRiff(tier, cycles = 2, label = 'Riff główny') {
  const rEvs = [];
  const lEvs = [];
  for (let c = 0; c < cycles; c++) {
    for (let b = 0; b < 3; b++) {
      if (tier === 1) {
        rEvs.push(...riffCleanR(82, 0.88));
        lEvs.push(...lhWhole('E2', 64));
      } else if (tier === 2) {
        rEvs.push(...riffCleanR(86, 0.84));
        lEvs.push(...lhRiffT2(76));
      } else if (tier === 3) {
        rEvs.push(...riffPunchR(88));
        lEvs.push(...lhRiffT3(84));
      } else if (tier === 4) {
        rEvs.push(...riffHeavyR(92));
        lEvs.push(...lhRiffT4(88));
      } else {
        rEvs.push(...riffMasterR(96));
        lEvs.push(...lhRiffT5(94));
      }
    }
    // Bar 4 iconic G5 -> E -> F#5 -> E -> F#5 -> G5 -> F#5 turnaround
    if (tier === 1) {
      rEvs.push(...riffTurnSimpleR(84));
      lEvs.push(...lhTurnSimple(68));
    } else if (tier === 2) {
      rEvs.push(...riffTurnAuthR(88));
      lEvs.push(...lhTurnSingle(78));
    } else if (tier === 3) {
      rEvs.push(...riffTurnAuthR(90));
      lEvs.push(...lhTurnPower(86));
    } else if (tier === 4) {
      rEvs.push(...riffTurnHeavyR(94));
      lEvs.push(...lhTurnPower(90));
    } else {
      rEvs.push(...riffTurnMasterR(98));
      lEvs.push(...lhTurnConcert(96));
    }
  }
  return { label, r: rEvs, l: lEvs };
}

// 4. Verse 1 ("Say your prayers, little one… Tuck you in, warm within…") — 8 bars = 32 beats
function makeVerse1(tier) {
  if (tier === 1) {
    // Beginner-friendly clear vocal phrasing + real riff fill + single bass roots (8 bars = 32 beats)
    const rEvs = [
      // Bar 1: "Say your prayers, little one"
      ['E4', 1, 1, 80, 0.86], ['G4', 1, 3, 82, 0.86], ['A4', 1, 4, 84, 0.86], ['E4', 1, 1, 80, 0.9],
      // Bar 2: "Don't forget, my son"
      ['E4', 1, 1, 80, 0.86], ['G4', 1, 3, 82, 0.86], ['E4', 2, 1, 80, 0.92],
      // Bar 3: "To include everyone"
      ['E4', 1, 1, 80, 0.86], ['G4', 1, 3, 84, 0.86], ['F#4', 1, 2, 82, 0.86], ['E4', 1, 1, 80, 0.9],
      // Bar 4: Iconic Enter Sandman riff fill
      ...riffCleanR(80, 0.88),
      // Bar 5: "I tuck you in, warm within"
      ['E4', 1, 1, 80, 0.86], ['G4', 1, 3, 82, 0.86], ['A4', 1, 4, 84, 0.86], ['E4', 1, 1, 80, 0.9],
      // Bar 6: "Keep you free from sin"
      ['E4', 1, 1, 80, 0.86], ['G4', 1, 3, 82, 0.86], ['E4', 2, 1, 80, 0.92],
      // Bar 7: "'Til the Sandman, he comes"
      ['G4', 1, 2, 82, 0.86], ['A4', 1, 3, 84, 0.86], ['B4', 1, 4, 86, 0.86], ['F#4', 1, 2, 84, 0.9],
      // Bar 8: Turnaround
      ...riffTurnSimpleR(84),
    ];
    const lEvs = [
      ...lhWhole('E2', 64), ...lhWhole('E2', 64),
      ['G2', 2, 3, 66, 0.86], ['F#2', 2, 4, 66, 0.86],
      ...lhWhole('E2', 64),
      ...lhWhole('E2', 64), ...lhWhole('E2', 64),
      ['G2', 2, 3, 66, 0.86], ['F#2', 2, 4, 68, 0.86],
      ...lhTurnSimple(68),
    ];
    return { label: 'Zwrotka 1 (Say your prayers)', r: rEvs, l: lEvs };
  }

  const v = tier >= 5 ? 92 : tier >= 4 ? 88 : 84;
  const hi = (n, alt) => (tier >= 5 ? [n, alt] : n);
  const fHi = (f1, f2) => (tier >= 5 ? [f1, f2] : f1);

  const rEvs = [
    // Bar 1: "Say your prayers, little one" (rest on 4& lets LH F5 Phrygian punch speak cleanly!)
    ['E4', 0.5, 1, v - 2, 0.78], ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 0.5, 4, v + 3, 0.82],
    ['G4', 0.5, 3, v, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.84], r(0.5),
    // Bar 2: "Don't forget, my son"
    r(0.5), ['E4', 0.5, 1, v - 2, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 0.5, 4, v + 3, 0.82],
    ['G4', 0.5, 3, v, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.86], r(0.5),
    // Bar 3: "To include everyone" (aligned with E5 -> G5 -> F#5 -> G5 -> F#5)
    ['E4', 0.5, 1, v - 1, 0.78], ['G4', 0.5, 3, v + 1, 0.78], ['A4', 0.5, 4, v + 4, 0.8], ['G4', 0.5, 3, v + 1, 0.78],
    ['G4', 0.5, 3, v + 2, 0.78], ['F#4', 0.5, 2, v + 1, 0.78], ['G4', 0.5, 3, v + 2, 0.78], ['F#4', 0.5, 2, v + 1, 0.8],
    // Bar 4: Iconic verse guitar riff fill
    ...(tier >= 5 ? riffMasterR(v + 2) : tier >= 4 ? riffHeavyR(v + 2) : tier >= 3 ? riffPunchR(v) : riffCleanR(v, 0.84)),
    // Bar 5: "I tuck you in, warm within"
    ['E4', 0.5, 1, v, 0.78], ['G4', 0.5, 3, v + 1, 0.78], ['G4', 0.5, 3, v + 1, 0.78], ['A4', 0.5, 4, v + 4, 0.82],
    ['G4', 0.5, 3, v + 1, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 3, 0.84], r(0.5),
    // Bar 6: "Keep you free from sin"
    r(0.5), ['E4', 0.5, 1, v, 0.78], ['G4', 0.5, 3, v + 1, 0.78], ['A4', 0.5, 4, v + 4, 0.82],
    ['G4', 0.5, 3, v + 1, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 3, 0.86], r(0.5),
    // Bar 7: "'Til the Sandman, he comes..."
    ['E4', 0.5, 1, v + 1, 0.8], ['G4', 0.5, 2, v + 2, 0.8], ['A4', 0.5, 3, v + 4, 0.82], [hi('B4', 'E5'), 0.5, fHi(4, 5), v + 6, 0.84],
    ['G4', 0.5, 2, v + 3, 0.8], ['B4', 0.5, 4, v + 5, 0.82], ['F#4', 1, 1, v + 3, 0.86],
    // Bar 8: Heavy G5 -> E -> F#5 -> E -> F#5 -> G5 -> F#5 turnaround
    ...(tier >= 5 ? riffTurnMasterR(v + 4) : tier >= 4 ? riffTurnHeavyR(v + 4) : riffTurnAuthR(v + 2)),
  ];

  const verseBarL = () => {
    if (tier === 2) return [['E2', 2, 5, 74, 0.8], ['E2', 1.5, 5, 72, 0.76], ['F2', 0.5, 4, 78, 0.74]];
    if (tier === 3) return lhVerseChugT3(82);
    if (tier === 4) return lhVerseChugT4(86);
    return lhVerseChugT5(92);
  };

  const bar3L = () => {
    if (tier === 2) return [['E2', 2, 5, 74, 0.8], ['G2', 0.5, 3, 76, 0.74], ['F#2', 0.5, 4, 76, 0.74], ['G2', 0.5, 3, 78, 0.74], ['F#2', 0.5, 4, 78, 0.74]];
    if (tier === 3) return [[E5, 1, [5, 1], 82, 0.72], ['E2', 1, 5, 74, 0.62], [G5, 0.5, [3, 1], 84, 0.7], [Fs5, 0.5, [4, 1], 82, 0.7], [G5, 0.5, [3, 1], 84, 0.7], [Fs5, 0.5, [4, 1], 82, 0.7]];
    return [[E5, 0.5, [5, 1], 88, 0.64], ['E2', 0.5, 5, 74, 0.5], ['E2', 0.5, 5, 76, 0.5], [E5, 0.5, [5, 1], 86, 0.64], [G5, 0.5, [3, 1], 90, 0.7], [Fs5, 0.5, [4, 1], 88, 0.7], [G5, 0.5, [3, 1], 90, 0.7], [Fs5, 0.5, [4, 1], 88, 0.7]];
  };

  const bar7L = () => {
    if (tier === 2) return [['E2', 2, 5, 76, 0.8], ['G2', 1, 3, 78, 0.78], ['F#2', 1, 4, 80, 0.8]];
    if (tier === 3) return [[E5, 2, [5, 1], 84, 0.76], [G5, 1, [3, 1], 86, 0.74], [Fs5, 1, [4, 1], 86, 0.78]];
    return [[E5, 1, [5, 1], 88, 0.7], ['E2', 1, 5, 78, 0.6], [G5, 1, [3, 1], 90, 0.74], [Fs5, 1, [4, 1], 90, 0.76]];
  };

  const lEvs = [
    ...verseBarL(),
    ...verseBarL(),
    ...bar3L(),
    ...(tier >= 5 ? lhRiffT5(92) : tier >= 4 ? lhRiffT4(86) : tier >= 3 ? lhRiffT3(82) : lhRiffT2(76)),
    ...verseBarL(),
    ...verseBarL(),
    ...bar7L(),
    ...(tier >= 5 ? lhTurnConcert(94) : tier >= 3 ? lhTurnPower(86) : lhTurnSingle(78)),
  ];

  return { label: 'Zwrotka 1 (Say your prayers)', r: rEvs, l: lEvs };
}

// 5. Verse 2 ("Something's wrong, shut the light… Dreams of war, dreams of liars…") — 8 bars = 32 beats
function makeVerse2(tier) {
  const v = tier >= 5 ? 94 : tier >= 4 ? 90 : 86;
  const hi = (n, alt) => (tier >= 5 ? [n, alt] : n);
  const fHi = (f1, f2) => (tier >= 5 ? [f1, f2] : f1);

  const rEvs = [
    // Bar 1: "Something's wrong, shut the light" (rest on 4& for F5 stab)
    ['E4', 0.5, 1, v, 0.78], ['G4', 0.5, 3, v + 1, 0.78], ['A4', 1, 4, v + 3, 0.82],
    ['G4', 0.5, 3, v + 1, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.84], r(0.5),
    // Bar 2: "Heavy thoughts tonight"
    r(0.5), ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 0.5, 4, v + 4, 0.82],
    ['B4', 0.5, 5, v + 5, 0.82], ['G4', 1, 3, v + 1, 0.84], r(0.5),
    // Bar 3: "And they aren't of Snow White"
    ['E4', 0.5, 1, v, 0.78], ['G4', 0.5, 2, v + 1, 0.78], ['A4', 0.5, 3, v + 3, 0.8], ['B4', 0.5, 4, v + 5, 0.82],
    ['G4', 0.5, 2, v + 2, 0.78], ['F#4', 0.5, 1, v + 1, 0.78], ['G4', 0.5, 2, v + 2, 0.78], ['F#4', 0.5, 1, v + 1, 0.8],
    // Bar 4: Heavy Main Riff fill
    ...(tier >= 5 ? riffMasterR(v + 2) : tier >= 4 ? riffHeavyR(v + 2) : riffPunchR(v)),
    // Bar 5: "Dreams of war, dreams of liars"
    ['G4', 0.5, 2, v + 2, 0.8], ['A4', 0.5, 3, v + 3, 0.8], [hi('B4', 'E5'), 0.5, fHi(4, 5), v + 5, 0.82],
    ['G4', 0.5, 2, v + 2, 0.8], ['A4', 0.5, 3, v + 3, 0.8], [hi('B4', 'E5'), 1, fHi(4, 5), v + 6, 0.84], r(0.5),
    // Bar 6: "Dreams of dragon's fire"
    r(0.5), ['B4', 0.5, 4, v + 4, 0.8], ['A4', 0.5, 3, v + 3, 0.8], ['G4', 0.5, 2, v + 2, 0.8],
    ['A4', 0.5, 3, v + 4, 0.82], [hi('E4', 'B4'), 1, fHi(1, 5), v + 4, 0.84], r(0.5),
    // Bar 7: "And of things that will bite, yeah!"
    ['G4', 0.5, 2, v + 3, 0.8], ['A4', 0.5, 3, v + 4, 0.82], [hi('B4', 'E5'), 0.5, fHi(4, 5), v + 6, 0.82],
    ['D5', 0.5, 5, v + 8, 0.84], ['B4', 0.5, 4, v + 5, 0.82], ['G4', 0.5, 2, v + 3, 0.8], ['F#4', 1, 1, v + 4, 0.86],
    // Bar 8: Heavy turnaround
    ...(tier >= 5 ? riffTurnMasterR(v + 4) : tier >= 4 ? riffTurnHeavyR(v + 4) : riffTurnAuthR(v + 2)),
  ];

  const verseBarL = () => (tier >= 5 ? lhVerseChugT5(92) : tier >= 4 ? lhVerseChugT4(88) : lhVerseChugT3(84));
  const lEvs = [
    ...verseBarL(),
    ...verseBarL(),
    ...(tier >= 4
      ? [[E5, 0.5, [5, 1], 88, 0.64], ['E2', 0.5, 5, 76, 0.5], ['E2', 0.5, 5, 78, 0.5], [E5, 0.5, [5, 1], 88, 0.64], [G5, 0.5, [3, 1], 92, 0.7], [Fs5, 0.5, [4, 1], 90, 0.7], [G5, 0.5, [3, 1], 92, 0.7], [Fs5, 0.5, [4, 1], 90, 0.7]]
      : [[E5, 1, [5, 1], 84, 0.72], ['E2', 1, 5, 76, 0.62], [G5, 0.5, [3, 1], 86, 0.7], [Fs5, 0.5, [4, 1], 84, 0.7], [G5, 0.5, [3, 1], 86, 0.7], [Fs5, 0.5, [4, 1], 84, 0.7]]),
    ...(tier >= 5 ? lhRiffT5(94) : tier >= 4 ? lhRiffT4(88) : lhRiffT3(84)),
    ...verseBarL(),
    ...verseBarL(),
    ...(tier >= 4
      ? [[E5, 1, [5, 1], 90, 0.7], ['E2', 1, 5, 80, 0.6], [G5, 1, [3, 1], 92, 0.74], [Fs5, 1, [4, 1], 92, 0.76]]
      : [[E5, 2, [5, 1], 86, 0.76], [G5, 1, [3, 1], 88, 0.74], [Fs5, 1, [4, 1], 88, 0.78]]),
    ...(tier >= 5 ? lhTurnConcert(96) : lhTurnPower(88)),
  ];

  return { label: 'Zwrotka 2 (Something’s wrong)', r: rEvs, l: lEvs };
}

// 6. Pre-Chorus ("Sleep with one eye open, gripping your pillow tight!") — 4 bars = 16 beats
// AUTHENTIC Metallica F# minor transposed riff: F# -> F#' -> A' -> C (tritone!) -> B -> F#'!
function makePreChorus(tier, label = 'Pre-Chorus (Sleep with one eye open)') {
  const v = tier >= 5 ? 94 : tier >= 4 ? 90 : 86;

  const rEvs =
    tier >= 5
      ? [
          // Bar 1: "Sleep with one eye o-pen" (100% consonant over F# -> C -> B!)
          [['F#4', 'A4'], 0.5, [2, 4], v, 0.76], ['A4', 0.5, 4, v - 2, 0.74],
          [['F#4', 'A4'], 0.5, [2, 4], v, 0.76], ['A4', 0.5, 4, v + 2, 0.76],
          [['C4', 'G4'], 0.5, [1, 4], v + 4, 0.76], [['B3', 'F#4'], 1.5, [1, 4], v + 3, 0.86],
          // Bar 2: Iconic F# minor transposed riff instrumental answer!
          ...riffFsMasterR(v + 2),
          // Bar 3: "Grip-ping your pil-low tight!"
          [['F#4', 'A4'], 0.5, [2, 4], v + 2, 0.76], ['A4', 0.5, 4, v, 0.74],
          [['F#4', 'A4'], 0.5, [2, 4], v + 2, 0.76], ['A4', 0.5, 4, v + 4, 0.78],
          [['C4', 'G4'], 0.5, [1, 4], v + 5, 0.76], [['B3', 'F#4'], 0.5, [1, 4], v + 4, 0.78],
          [['B4', 'F#5'], 1, [1, 5], v + 8, 0.86],
          // Bar 4: Explosive launch hits into "EX-IT LIGHT!"
          [['B4', 'F#5'], 1.5, [1, 5], v + 8, 0.84], r(0.5),
          [['F#4', 'C#5'], 0.5, [1, 5], v + 6, 0.68], [['G4', 'D5'], 0.5, [1, 5], v + 8, 0.68],
          [['F#4', 'C#5', 'F#5'], 1, [1, 3, 5], v + 10, 0.8],
        ]
      : tier >= 4
      ? [
          // Bar 1: "Sleep with one eye o-pen"
          [['F#4', 'A4'], 0.5, [2, 4], v, 0.78], ['A4', 0.5, 4, v - 2, 0.74],
          ['A4', 0.5, 4, v, 0.76], ['A4', 0.5, 4, v + 2, 0.76],
          [['C4', 'G4'], 0.5, [1, 4], v + 4, 0.78], [['B3', 'F#4'], 1.5, [1, 4], v + 2, 0.86],
          // Bar 2: Iconic F# minor transposed riff!
          ...riffFsHeavyR(v + 2),
          // Bar 3: "Grip-ping your pil-low tight!"
          [['F#4', 'A4'], 0.5, [2, 4], v + 2, 0.78], ['A4', 0.5, 4, v, 0.74],
          ['A4', 0.5, 4, v + 2, 0.76], ['A4', 0.5, 4, v + 3, 0.78],
          [['C4', 'G4'], 0.5, [1, 4], v + 5, 0.78], ['F#4', 0.5, 2, v + 3, 0.78],
          [['B4', 'F#5'], 1, [1, 5], v + 8, 0.86],
          // Bar 4: Tension build into Chorus
          [['B4', 'F#5'], 1.5, [1, 5], v + 8, 0.84], r(0.5),
          [['F#4', 'C#5'], 0.5, [1, 5], v + 6, 0.7], [['G4', 'D5'], 0.5, [1, 5], v + 8, 0.7],
          [['F#4', 'C#5'], 1, [1, 5], v + 9, 0.8],
        ]
      : [
          // Bar 1: "Sleep with one eye o-pen" (clean single line over F# -> C -> B!)
          ['A4', 0.5, 4, v, 0.8], ['A4', 0.5, 4, v - 2, 0.78],
          ['A4', 0.5, 4, v, 0.8], ['A4', 0.5, 4, v + 2, 0.8],
          ['G4', 0.5, 3, v + 3, 0.82], ['F#4', 1.5, 2, v + 2, 0.88],
          // Bar 2: Iconic F# minor transposed riff!
          ...riffFsCleanR(v),
          // Bar 3: "Grip-ping your pil-low tight!"
          ['A4', 0.5, 4, v + 1, 0.8], ['A4', 0.5, 4, v, 0.78],
          ['A4', 0.5, 4, v + 2, 0.8], ['A4', 0.5, 4, v + 3, 0.82],
          ['G4', 0.5, 3, v + 4, 0.82], ['F#4', 0.5, 2, v + 2, 0.82],
          ['B4', 1, 5, v + 6, 0.88],
          // Bar 4: Build into Chorus
          ['B4', 1.5, 5, v + 6, 0.86], r(0.5),
          ['F#4', 0.5, 2, v + 4, 0.76], ['G4', 0.5, 3, v + 6, 0.76], ['F#4', 1, 2, v + 8, 0.84],
        ];

  const bar13L = () =>
    tier >= 5 ? lhRiffFsT5(92) : tier >= 4 ? lhRiffFsT4(88) : tier >= 3 ? lhRiffFsT3(84) : lhRiffFsT2(76);

  const lEvs = [
    ...bar13L(),
    ...bar13L(),
    ...(tier >= 4
      ? [[Fs5, 1, [4, 1], 90, 0.7], ['F#2', 1, 5, 78, 0.6], [C5, 0.5, [3, 1], 92, 0.72], [B5, 1.5, [4, 1], 94, 0.84]]
      : tier === 3
      ? [[Fs5, 2, [4, 1], 84, 0.76], ['C3', 0.5, 1, 88, 0.76], [B5, 1.5, [4, 1], 88, 0.84]]
      : [['F#2', 2, 4, 78, 0.8], ['C3', 0.5, 1, 80, 0.78], ['B2', 1.5, 2, 82, 0.86]]),
    ...(tier >= 4
      ? [[B5, 2, [4, 1], 92, 0.78], [Fs5, 0.5, [4, 1], 90, 0.7], [G5, 0.5, [3, 1], 94, 0.7], [Fs5, 1, [4, 1], 96, 0.82]]
      : tier === 3
      ? [[B5, 2, [4, 1], 86, 0.78], [Fs5, 0.5, [4, 1], 86, 0.7], [G5, 0.5, [3, 1], 88, 0.7], [Fs5, 1, [4, 1], 90, 0.82]]
      : [['B2', 2, 2, 82, 0.8], ['F#2', 0.5, 4, 80, 0.74], ['G2', 0.5, 3, 82, 0.74], ['F#2', 1, 4, 84, 0.82]]),
  ];

  return { label, r: rEvs, l: lEvs };
}

// 7. Chorus ("Exit light! Enter night! Take my hand! We're off to Never-Never Land!") — 8 bars = 32 beats
// AUTHENTIC Metallica F#5 -> C5 -> B5 tritone hooks + E-minor Main Riff answers + G5–E–F#5–E–F#5–G5–F#5 -> E5!
function makeChorus(tier, label = 'Refren (Exit light, enter night)') {
  if (tier === 1) {
    const rEvs = [
      // Bar 1: "Ex-it: LIGHT!" (F#4 -> G4 -> F#4 over F# -> C -> B)
      ['F#4', 1, 2, 84, 0.84], ['F#4', 1, 2, 82, 0.84], ['G4', 0.5, 3, 90, 0.84], ['F#4', 1.5, 2, 88, 0.9],
      // Bar 2: Authentic E-minor Main Riff answer!
      ...riffCleanR(82, 0.88),
      // Bar 3: "En-ter: NIGHT!"
      ['F#4', 1, 2, 84, 0.84], ['F#4', 1, 2, 82, 0.84], ['G4', 0.5, 3, 90, 0.84], ['F#4', 1.5, 2, 88, 0.9],
      // Bar 4: Authentic E-minor Main Riff answer!
      ...riffCleanR(82, 0.88),
      // Bar 5: "Take my HAND!"
      ['A4', 1, 4, 88, 0.84], ['A4', 1, 4, 86, 0.84], ['G4', 0.5, 3, 90, 0.84], ['F#4', 1.5, 2, 88, 0.9],
      // Bar 6: "We're off to..."
      r(1), ['E4', 1, 1, 82, 0.86], ['G4', 1, 3, 86, 0.86], ['F#4', 1, 2, 84, 0.86],
      // Bar 7: "...ne-ver-ne-ver..."
      ...riffTurnSimpleR(88),
      // Bar 8: "...LAND!"
      ['E4', 4, 1, 90, 0.94],
    ];
    const lEvs = [
      ['F#2', 2, 4, 68, 0.84], ['C3', 0.5, 1, 72, 0.8], ['B2', 1.5, 2, 70, 0.88],
      ...lhWhole('E2', 66),
      ['F#2', 2, 4, 68, 0.84], ['C3', 0.5, 1, 72, 0.8], ['B2', 1.5, 2, 70, 0.88],
      ...lhWhole('E2', 66),
      ['F#2', 2, 4, 70, 0.84], ['C3', 0.5, 1, 72, 0.8], ['B2', 1.5, 2, 72, 0.88],
      ...lhWhole('E2', 68),
      ...lhTurnSimple(72),
      ...lhWhole('E2', 72),
    ];
    return { label, r: rEvs, l: lEvs };
  }

  const v = tier >= 5 ? 98 : tier >= 4 ? 94 : tier >= 3 ? 90 : 86;

  // Clean zero-clash chorus hook builder: "Ex-it / En-ter" (F#5) -> "LIGHT! / NIGHT!" (C5 -> B5)
  const chorusHookR = (startNote = 'F#4') => {
    const startOct = startNote === 'A4' ? 'A5' : 'F#5';
    if (tier >= 5) {
      return [
        [[startNote, startOct], 0.5, [1, 5], v, 0.76],
        [[startNote, startOct], 0.5, [1, 5], v - 2, 0.76],
        r(1),
        [['G4', 'C5', 'G5'], 0.5, [1, 2, 5], v + 6, 0.78],
        [['F#4', 'B4', 'F#5'], 1.5, [1, 2, 5], v + 4, 0.88],
      ];
    }
    if (tier >= 4) {
      return [
        [[startNote === 'A4' ? 'F#4' : 'C#4', startNote], 0.5, [1, 4], v, 0.78],
        [[startNote === 'A4' ? 'F#4' : 'C#4', startNote], 0.5, [1, 4], v - 2, 0.78],
        r(1),
        [['C4', 'G4'], 0.5, [1, 4], v + 6, 0.8],
        [['B3', 'F#4'], 1.5, [1, 4], v + 4, 0.88],
      ];
    }
    if (tier === 3) {
      return [
        [startNote, 0.5, startNote === 'A4' ? 4 : 2, v, 0.8],
        [startNote, 0.5, startNote === 'A4' ? 4 : 2, v - 2, 0.8],
        r(1),
        [['C4', 'G4'], 0.5, [1, 4], v + 5, 0.82],
        [['B3', 'F#4'], 1.5, [1, 4], v + 3, 0.88],
      ];
    }
    return [
      [startNote, 0.5, startNote === 'A4' ? 4 : 2, v, 0.82],
      [startNote, 0.5, startNote === 'A4' ? 4 : 2, v - 2, 0.82],
      r(1),
      ['G4', 0.5, 3, v + 5, 0.84],
      ['F#4', 1.5, 2, v + 3, 0.9],
    ];
  };

  const riffAnsR = () =>
    tier >= 5 ? riffMasterR(v - 2) : tier >= 4 ? riffHeavyR(v - 2) : tier === 3 ? riffPunchR(v - 2) : riffCleanR(v - 2, 0.84);

  const riffAnsL = () =>
    tier >= 5 ? lhRiffT5(94) : tier >= 4 ? lhRiffT4(88) : tier === 3 ? lhRiffT3(84) : lhRiffT2(78);

  const hookL = () => {
    if (tier === 2) {
      return [['F#2', 1.5, 4, 80, 0.8], ['F#2', 0.5, 4, 76, 0.72], ['C3', 0.5, 1, 84, 0.78], ['B2', 1.5, 2, 82, 0.88]];
    }
    if (tier === 3) {
      return [[Fs5, 1, [4, 1], 88, 0.74], ['F#2', 0.5, 5, 76, 0.58], [Fs5, 0.5, [4, 1], 86, 0.68], [C5, 0.5, [3, 1], 92, 0.76], [B5, 1.5, [4, 1], 90, 0.86]];
    }
    if (tier === 4) {
      return [
        [Fs5, 0.5, [4, 1], 92, 0.68], ['F#2', 0.5, 5, 78, 0.52],
        [Fs5, 0.5, [4, 1], 90, 0.66], ['F#2', 0.5, 5, 78, 0.52],
        [C5, 0.5, [3, 1], 96, 0.74], [B5, 1, [4, 1], 94, 0.8], ['B2', 0.5, 4, 82, 0.6],
      ];
    }
    return [
      [Fs5, 0.5, [5, 2], 96, 0.68], ['F#2', 0.5, 5, 80, 0.5],
      [['F#2', 'F#3'], 0.5, [5, 1], 94, 0.66], ['F#2', 0.5, 5, 80, 0.5],
      [C5, 0.5, [3, 1], 100, 0.76], [B5, 0.5, [4, 1], 98, 0.74],
      [['B2', 'B3'], 0.5, [5, 1], 94, 0.72], ['B2', 0.5, 5, 84, 0.58],
    ];
  };

  const rEvs = [
    // Bars 1–2: "Ex-it: LIGHT!" (F#5 -> C5 -> B5) + E-minor Main Riff answer
    ...chorusHookR('F#4'),
    ...riffAnsR(),
    // Bars 3–4: "En-ter: NIGHT!" (F#5 -> C5 -> B5) + E-minor Main Riff answer
    ...chorusHookR('F#4'),
    ...riffAnsR(),
    // Bars 5–6: "Take my HAND!" (soars to A4 over F#5 -> G4/C5 -> F#4/B5) + "We're off to..."
    ...chorusHookR('A4'),
    ...(tier >= 5
      ? [
          r(2),
          [['E4', 'E5'], 0.5, [1, 5], v + 2, 0.76],
          [['G4', 'G5'], 0.5, [1, 5], v + 4, 0.76],
          [['G4', 'G5'], 0.5, [1, 5], v + 4, 0.76],
          [['F#4', 'F#5'], 0.5, [1, 5], v + 3, 0.76],
        ]
      : tier >= 4
      ? [
          r(2),
          ['E4', 0.5, 1, v, 0.78],
          [['G4', 'D5'], 0.5, [1, 5], v + 3, 0.78],
          [['G4', 'D5'], 0.5, [1, 5], v + 3, 0.78],
          [['F#4', 'C#5'], 0.5, [1, 5], v + 2, 0.78],
        ]
      : [
          r(2),
          ['E4', 0.5, 1, v - 2, 0.8],
          ['G4', 0.5, 3, v + 2, 0.8],
          ['G4', 0.5, 3, v + 2, 0.8],
          ['F#4', 0.5, 2, v + 1, 0.8],
        ]),
    // Bar 7: "...ne-ver-ne-ver..." (iconic G5 -> E -> F#5 -> E -> F#5 -> G5 -> F#5 unison lock!)
    ...(tier >= 5 ? riffTurnMasterR(v + 4) : tier >= 4 ? riffTurnHeavyR(v + 4) : riffTurnAuthR(v + 2)),
    // Bar 8: "...LAND!" (massive E5 resolution + launch)
    ...(tier >= 5
      ? [[['E4', 'B4', 'E5'], 2, [1, 3, 5], v + 8, 0.88], ['E4', 0.5, 1, v - 4, 0.6], [['E4', 'B4'], 0.5, [1, 4], v + 2, 0.66], [['E4', 'B4', 'E5'], 1, [1, 3, 5], v + 6, 0.78]]
      : tier >= 4
      ? [[['E4', 'B4'], 2, [1, 4], v + 6, 0.88], ['E4', 1, 1, v, 0.74], [['E4', 'B4'], 1, [1, 4], v + 4, 0.78]]
      : tier === 3
      ? [[['E4', 'B4'], 2, [1, 4], v + 4, 0.9], ['E4', 2, 1, v, 0.86]]
      : [['E4', 4, 1, v + 2, 0.92]]),
  ];

  const lEvs = [
    ...hookL(),
    ...riffAnsL(),
    ...hookL(),
    ...riffAnsL(),
    ...hookL(),
    ...(tier >= 5 ? lhConcertChug('E2', E5, 'E3', 94) : tier >= 4 ? lhChug8('E2', E5, 90) : tier === 3 ? lhQuarterDrive('E2', E5, 84) : lhHalfPulse('E2', 78)),
    ...(tier >= 5 ? lhTurnConcert(98) : tier >= 3 ? lhTurnPower(90) : lhTurnSingle(80)),
    ...(tier >= 5
      ? [[E5, 2, [5, 1], 98, 0.86], ['E2', 0.5, 5, 82, 0.56], [E5, 0.5, [5, 1], 92, 0.68], [['E2', 'E3'], 1, [5, 1], 96, 0.8]]
      : tier >= 4
      ? [[E5, 2, [5, 1], 94, 0.86], ['E2', 1, 5, 82, 0.68], [E5, 1, [5, 1], 92, 0.78]]
      : tier === 3
      ? [[E5, 2, [5, 1], 90, 0.86], [E5, 2, [5, 1], 86, 0.84]]
      : lhHalfPulse('E2', 80)),
  ];

  return { label, r: rEvs, l: lEvs };
}

// 8. Kirk Hammett Guitar Solo (Piano Adaptation) — 16 bars (64 beats) in T4, 20 bars (80 beats) in T5!
function makeGuitarSolo(tier) {
  const isMaster = tier >= 5;
  const v = isMaster ? 96 : 90;

  // Bars 1–4: Opening E-minor pentatonic wah cry + blues tritone Bb5 bend over E5 backing
  const phrase1R = isMaster
    ? [
        // Bar 1 (4)
        ['E5', 0.5, 1, v, 0.82], ['G5', 0.5, 2, v + 2, 0.82], ['A5', 0.5, 3, v + 4, 0.82], ['Bb5', 0.5, 4, v + 6, 0.84],
        ['A5', 0.25, 3, v + 4, 0.78], ['G5', 0.25, 2, v + 2, 0.78], ['A5', 0.5, 3, v + 4, 0.82], ['G5', 0.5, 2, v, 0.8], ['E5', 0.5, 1, v, 0.82],
        // Bar 2 (4)
        ['G5', 0.25, 2, v, 0.78], ['A5', 0.25, 3, v + 2, 0.78], ['B5', 0.5, 4, v + 5, 0.84], ['A5', 0.5, 3, v + 2, 0.8], ['G5', 0.5, 2, v, 0.8],
        ['E5', 0.5, 1, v - 2, 0.8], ['D5', 0.5, 2, v - 2, 0.8], ['E5', 1, 3, v + 2, 0.88],
        // Bar 3 (4)
        ['B5', 0.5, 4, v + 4, 0.82], ['D6', 0.5, 5, v + 6, 0.84], ['B5', 0.25, 4, v + 4, 0.78], ['A5', 0.25, 3, v + 2, 0.78], ['G5', 0.5, 2, v, 0.8],
        ['A5', 0.25, 3, v + 2, 0.78], ['Bb5', 0.25, 4, v + 5, 0.78], ['A5', 0.5, 3, v + 2, 0.8], ['G5', 0.5, 2, v, 0.8], ['E5', 0.5, 1, v, 0.82],
        // Bar 4 (4)
        ['G5', 0.5, 3, v + 2, 0.8], ['E5', 0.5, 2, v, 0.8], ['D5', 0.5, 1, v - 2, 0.8], ['B4', 0.5, 2, v - 2, 0.8],
        ['D5', 0.5, 3, v, 0.82], ['E5', 1.5, 4, v + 4, 0.9],
      ]
    : [
        // Bar 1 (4)
        ['E5', 0.5, 1, v, 0.84], ['G5', 0.5, 2, v + 2, 0.84], ['A5', 0.5, 3, v + 4, 0.84], ['Bb5', 0.5, 4, v + 6, 0.86],
        ['A5', 1, 3, v + 4, 0.86], ['G5', 0.5, 2, v, 0.82], ['E5', 0.5, 1, v, 0.84],
        // Bar 2 (4)
        ['G5', 0.5, 2, v, 0.82], ['A5', 0.5, 3, v + 2, 0.84], ['B5', 1, 4, v + 5, 0.86],
        ['A5', 0.5, 3, v + 2, 0.82], ['G5', 0.5, 2, v, 0.82], ['E5', 1, 1, v + 2, 0.88],
        // Bar 3 (4)
        ['B5', 0.5, 4, v + 4, 0.84], ['D6', 0.5, 5, v + 6, 0.86], ['B5', 0.5, 4, v + 3, 0.82], ['A5', 0.5, 3, v + 2, 0.82],
        ['G5', 0.5, 2, v, 0.82], ['A5', 0.5, 3, v + 2, 0.82], ['G5', 0.5, 2, v, 0.82], ['E5', 0.5, 1, v, 0.84],
        // Bar 4 (4)
        ['G5', 0.5, 3, v + 2, 0.82], ['E5', 0.5, 2, v, 0.82], ['D5', 0.5, 1, v - 2, 0.82], ['B4', 0.5, 2, v - 2, 0.82],
        ['D5', 0.5, 3, v, 0.84], ['E5', 1.5, 4, v + 4, 0.9],
      ];

  // Bars 5–8: Authentic shift up to F# minor pentatonic / blues over F#5 -> C5 -> B5 backing!
  const phrase2R = isMaster
    ? [
        // Bar 5 (F#5)
        ['F#5', 0.25, 2, v, 0.78], ['A5', 0.25, 3, v + 2, 0.78], ['B5', 0.25, 4, v + 4, 0.78], ['C#6', 0.25, 5, v + 6, 0.78],
        ['B5', 0.5, 4, v + 3, 0.8], ['A5', 0.5, 3, v + 1, 0.8], ['C6', 0.5, 4, v + 4, 0.8], ['B5', 0.5, 3, v + 2, 0.8], ['F#5', 1, 2, v + 2, 0.85],
        // Bar 6 (G5 -> F#5)
        ['G5', 0.25, 1, v + 2, 0.78], ['B5', 0.25, 3, v + 4, 0.78], ['D6', 0.25, 4, v + 6, 0.78], ['E6', 0.25, 5, v + 8, 0.78],
        ['D6', 0.5, 4, v + 5, 0.8], ['B5', 0.5, 3, v + 3, 0.8], ['C#6', 0.5, 4, v + 4, 0.8], ['A5', 0.5, 2, v + 2, 0.8], ['F#5', 1, 1, v + 4, 0.86],
        // Bar 7 (A5)
        ['E6', 0.5, 5, v + 8, 0.84], ['D6', 0.25, 4, v + 5, 0.78], ['C6', 0.25, 3, v + 4, 0.78],
        ['B5', 0.25, 2, v + 3, 0.78], ['A5', 0.25, 1, v + 2, 0.78], ['B5', 0.5, 3, v + 4, 0.82],
        ['A5', 0.5, 2, v + 2, 0.8], ['G5', 0.5, 1, v + 1, 0.8], ['A5', 1, 2, v + 4, 0.86],
        // Bar 8 (B5 tension climax)
        ['B5', 0.5, 4, v + 6, 0.82], ['D6', 0.5, 5, v + 8, 0.84], ['C#6', 0.5, 4, v + 6, 0.82], ['B5', 0.5, 3, v + 4, 0.82],
        [['F#5', 'B5'], 1, [2, 5], v + 8, 0.86], [['F#5', 'B5'], 1, [2, 5], v + 10, 0.88],
      ]
    : [
        // Bar 5 (F#5)
        ['F#5', 0.5, 2, v, 0.82], ['A5', 0.5, 3, v + 2, 0.82], ['B5', 0.5, 4, v + 4, 0.82], ['A5', 0.5, 3, v + 2, 0.82],
        ['C6', 0.5, 5, v + 4, 0.82], ['B5', 0.5, 4, v + 2, 0.82], ['F#5', 1, 2, v + 2, 0.86],
        // Bar 6 (G5 -> F#5)
        ['G5', 0.5, 1, v + 2, 0.82], ['B5', 0.5, 3, v + 4, 0.82], ['D6', 1, 5, v + 6, 0.86],
        ['C#6', 0.5, 4, v + 4, 0.82], ['A5', 0.5, 2, v + 2, 0.82], ['F#5', 1, 1, v + 4, 0.86],
        // Bar 7 (A5)
        ['E6', 0.5, 5, v + 6, 0.84], ['D6', 0.5, 4, v + 4, 0.82], ['C6', 0.5, 3, v + 3, 0.82], ['B5', 0.5, 2, v + 2, 0.82],
        ['A5', 0.5, 1, v + 2, 0.82], ['G5', 0.5, 2, v, 0.82], ['A5', 1, 3, v + 4, 0.86],
        // Bar 8 (B5)
        ['B5', 0.5, 3, v + 5, 0.84], ['D6', 0.5, 5, v + 7, 0.84], ['C#6', 0.5, 4, v + 5, 0.84], ['B5', 0.5, 3, v + 4, 0.84],
        ['B5', 2, 4, v + 8, 0.9],
      ];

  // Bars 9–12: Blazing ascending E-minor run & screaming high peak (strictly ≤ G6 / MIDI 91 < C7=96!)
  const phrase3R = isMaster
    ? [
        // Bar 9 (4)
        ['E4', 0.25, 1, v, 0.78], ['G4', 0.25, 2, v, 0.78], ['A4', 0.25, 3, v + 2, 0.78], ['B4', 0.25, 1, v + 2, 0.78],
        ['D5', 0.25, 2, v + 3, 0.78], ['E5', 0.25, 3, v + 4, 0.78], ['G5', 0.25, 4, v + 5, 0.78], ['A5', 0.25, 1, v + 6, 0.78],
        ['B5', 0.5, 2, v + 6, 0.82], ['D6', 0.5, 4, v + 8, 0.84], ['E6', 1, 5, v + 10, 0.88],
        // Bar 10 (4)
        ['G6', 0.5, 5, v + 10, 0.84], ['E6', 0.5, 4, v + 6, 0.82], ['D6', 0.5, 3, v + 5, 0.82], ['B5', 0.5, 2, v + 4, 0.82],
        ['E6', 0.5, 5, v + 8, 0.84], ['D6', 0.5, 4, v + 6, 0.82], ['B5', 0.5, 2, v + 4, 0.82], ['A5', 0.5, 1, v + 3, 0.82],
        // Bar 11 (4) — soaring A-minor / E-minor pentatonic lick over A5
        ['A5', 0.5, 3, v + 8, 0.82], ['C6', 0.25, 5, v + 6, 0.78], ['B5', 0.25, 4, v + 5, 0.78],
        ['A5', 0.5, 3, v + 4, 0.8], ['G5', 0.5, 2, v + 4, 0.8],
        ['A5', 0.25, 3, v + 6, 0.78], ['C6', 0.25, 5, v + 8, 0.78], ['A5', 0.5, 3, v + 5, 0.8], ['G5', 0.5, 2, v + 4, 0.8], ['E5', 0.5, 1, v + 4, 0.82],
        // Bar 12 (4)
        [['E5', 'B5'], 1, [1, 5], v + 8, 0.84], [['D5', 'A5'], 1, [1, 5], v + 6, 0.84],
        [['D5', 'B5'], 1, [1, 5], v + 7, 0.84], [['B4', 'F#5'], 1, [1, 5], v + 8, 0.86],
      ]
    : [
        // Bar 9 (4)
        ['E4', 0.5, 1, v, 0.82], ['G4', 0.5, 2, v, 0.82], ['A4', 0.5, 3, v + 2, 0.82], ['B4', 0.5, 1, v + 2, 0.82],
        ['D5', 0.5, 2, v + 4, 0.82], ['E5', 0.5, 3, v + 5, 0.84], ['G5', 1, 5, v + 6, 0.86],
        // Bar 10 (4)
        ['B5', 0.5, 5, v + 8, 0.84], ['A5', 0.5, 4, v + 5, 0.82], ['G5', 0.5, 3, v + 4, 0.82], ['E5', 0.5, 1, v + 3, 0.82],
        ['A5', 0.5, 4, v + 6, 0.84], ['G5', 0.5, 3, v + 4, 0.82], ['E5', 1, 1, v + 4, 0.88],
        // Bar 11 (4)
        ['A5', 0.5, 3, v + 6, 0.84], ['C6', 0.5, 5, v + 6, 0.82], ['B5', 0.5, 4, v + 4, 0.82], ['A5', 0.5, 3, v + 3, 0.82],
        ['G5', 0.5, 2, v + 4, 0.82], ['E5', 0.5, 1, v + 3, 0.82], ['A5', 1, 3, v + 5, 0.88],
        // Bar 12 (4)
        ['E5', 1, 5, v + 6, 0.84], ['D5', 1, 4, v + 4, 0.84], ['B4', 1, 2, v + 4, 0.84], ['B4', 1, 2, v + 6, 0.86],
      ];

  // Extra 4 concert shred bars ONLY in Tier 5 (bars 13–16 in T5)
  const extraMasterR = [
    // Bar 13: Dramatic wah double-stop climb (4)
    [['B4', 'E5'], 0.5, [1, 4], v + 4, 0.78], [['D5', 'G5'], 0.5, [1, 4], v + 6, 0.78],
    [['E5', 'A5'], 0.5, [1, 4], v + 8, 0.78], [['G5', 'B5'], 0.5, [1, 4], v + 9, 0.78],
    [['A5', 'D6'], 1, [1, 5], v + 10, 0.84], [['B5', 'E6'], 1, [1, 5], v + 12, 0.88],
    // Bar 14: Rapid cascading 16th-note blues-rock descent (4)
    ['E6', 0.25, 5, v + 10, 0.76], ['D6', 0.25, 4, v + 8, 0.76], ['B5', 0.25, 3, v + 6, 0.76], ['A5', 0.25, 2, v + 5, 0.76],
    ['Bb5', 0.25, 4, v + 7, 0.76], ['A5', 0.25, 3, v + 5, 0.76], ['G5', 0.25, 2, v + 4, 0.76], ['E5', 0.25, 1, v + 3, 0.76],
    ['G5', 0.25, 4, v + 5, 0.76], ['E5', 0.25, 3, v + 4, 0.76], ['D5', 0.25, 2, v + 3, 0.76], ['B4', 0.25, 1, v + 2, 0.76],
    ['A4', 0.5, 2, v + 3, 0.8], ['G4', 0.5, 1, v + 4, 0.82],
    // Bar 15: Heavy iconic Enter Sandman riff climax (4)
    ...riffMasterR(v + 4),
    // Bar 16: High octave crash into closing solo descent (4)
    [['G5', 'G6'], 1, [1, 5], v + 10, 0.82], [['F#5', 'F#6'], 1, [1, 5], v + 10, 0.82],
    [['E5', 'E6'], 2, [1, 5], v + 12, 0.88],
  ];

  // Final 4 bars of solo: 2 bars heavy riff + iconic G5-E-F#5 turnaround + dramatic drop to silence before Prayer Bridge!
  const phrase4R = [
    ...(isMaster ? riffMasterR(v + 2) : riffHeavyR(v + 2)),
    ...(isMaster ? riffMasterR(v + 4) : riffHeavyR(v + 2)),
    ...(isMaster ? riffTurnMasterR(v + 6) : riffTurnHeavyR(v + 4)),
    [isMaster ? ['E4', 'B4', 'E5'] : ['E4', 'B4'], 2, isMaster ? [1, 3, 5] : [1, 4], v + 4, 0.86], r(2),
  ];

  const chug = (root, p5, oct) =>
    isMaster ? lhConcertChug(root, p5, oct, 92) : lhChug8(root, p5, 86);

  // Clean E-root chug for Bar 1 so RH's blues Bb5 bend on beat 2& never clashes with B2
  const soloBar1L = [
    [E5, 0.5, [5, 1], isMaster ? 92 : 86, 0.64],
    ['E2', 0.5, 5, 76, 0.5],
    ['E2', 0.5, 5, 78, 0.5],
    [['E2', 'E3'], 0.5, [5, 1], isMaster ? 90 : 84, 0.62],
    ['E2', 0.5, 5, 76, 0.5],
    [E5, 0.5, [5, 1], isMaster ? 90 : 86, 0.64],
    ['E2', 0.5, 5, 78, 0.5],
    ['E2', 0.5, 5, 80, 0.54],
  ];

  const lEvs = [
    // Phrase 1 (4 bars: E5 x4)
    ...soloBar1L, ...chug('E2', E5, 'E3'), ...chug('E2', E5, 'E3'), ...chug('E2', E5, 'E3'),
    // Phrase 2 (4 bars: F#5 -> G5/F#5 -> A5 -> B5)
    ...chug('F#2', Fs5, 'F#3'),
    [G5, 1, [3, 1], 90, 0.72], ['G2', 1, 4, 80, 0.6], [Fs5, 1, [4, 1], 90, 0.72], ['F#2', 1, 5, 80, 0.6],
    ...chug('A2', A5, 'A3'), ...chug('B2', B5, 'B3'),
    // Phrase 3 (4 bars: E5 -> G5 -> A5 -> B5)
    ...chug('E2', E5, 'E3'), ...chug('G2', G5, 'G3'), ...chug('A2', A5, 'A3'), ...chug('B2', B5, 'B3'),
    // Extra 4 bars in Tier 5
    ...(isMaster
      ? [
          ...chug('E2', E5, 'E3'),
          ...chug('G2', G5, 'G3'),
          ...lhRiffT5(94),
          [['G2', 'G3'], 1, [5, 1], 94, 0.78],
          [['F#2', 'F#3'], 1, [5, 1], 94, 0.78],
          [['E2', 'E3'], 2, [5, 1], 96, 0.84],
        ]
      : []),
    // Phrase 4 (4 bars: heavy riff x2 + G5-E-F#5 turnaround + sudden drop to silence before Prayer Bridge)
    ...(isMaster ? lhRiffT5(94) : lhRiffT4(88)),
    ...(isMaster ? lhRiffT5(96) : lhRiffT4(90)),
    ...(isMaster ? lhTurnConcert(96) : lhTurnPower(90)),
    [['E2', 'B2'], 2, [5, 1], 92, 0.86], r(2),
  ];

  const rEvs = [...phrase1R, ...phrase2R, ...phrase3R, ...(isMaster ? extraMasterR : []), ...phrase4R];
  return {
    label: isMaster ? 'Solo gitarowe (Wersja koncertowa)' : 'Solo gitarowe (Kirk Hammett)',
    r: rEvs,
    l: lEvs,
  };
}

// 9. Prayer Bridge ("Now I lay me down to sleep…" -> "Hush little baby, don't say a word…") — 12 bars = 48 beats
function makePrayerBridge(tier) {
  const rEvs = [
    // Bars 1–4: Hushed, eerie clean intro riff under "Now I lay me down to sleep..." (pp -> mp)
    ...riffCleanR(54, 0.94),
    ...riffCleanR(58, 0.94),
    ...riffCleanR(62, 0.94),
    ...riffCleanR(66, 0.94),
    // Bars 5–8: "Hush little baby, don't say a word / And never mind that noise you heard /
    //            It's just the beasts under your bed / In your closet, in your HEAD!" (crescendo mf -> ff!)
    ['E4', 0.5, 1, 72, 0.84], ['G4', 0.5, 3, 74, 0.84], ['G4', 0.5, 3, 74, 0.84], ['A4', 0.5, 4, 78, 0.84],
    ['G4', 0.5, 3, 76, 0.84], ['E4', 1.5, 1, 74, 0.88],
    ['E4', 0.5, 1, 76, 0.84], ['G4', 0.5, 2, 78, 0.84], ['A4', 0.5, 3, 82, 0.84], ['B4', 0.5, 4, 84, 0.84],
    ['A4', 0.5, 3, 80, 0.84], ['G4', 0.5, 2, 78, 0.84], ['E4', 1, 1, 80, 0.86],
    ['G4', 0.5, 2, 84, 0.8], ['A4', 0.5, 3, 86, 0.8], ['B4', 0.5, 4, 90, 0.82], ['B4', 0.5, 4, 90, 0.82],
    ['A4', 0.5, 3, 88, 0.8], ['G4', 0.5, 2, 86, 0.8], ['F#4', 1, 1, 88, 0.84],
    ...(tier >= 4
      ? [
          [['A4', 'E5'], 0.5, [1, 5], 92, 0.74], [['A4', 'E5'], 0.5, [1, 5], 94, 0.74],
          [['G4', 'C5'], 0.5, [1, 4], 96, 0.74], [['G4', 'C5'], 0.5, [1, 4], 98, 0.74],
          [['F#4', 'B4', 'F#5'], 2, [1, 2, 5], 102, 0.88],
        ]
      : [
          ['A4', 0.5, 3, 88, 0.78], ['A4', 0.5, 3, 90, 0.78],
          ['C5', 0.5, 5, 92, 0.78], ['C5', 0.5, 5, 94, 0.78],
          ['B4', 2, 4, 98, 0.88],
        ]),
    // Bars 9–12: Explosive riff explosion launching straight into Final Chorus!
    ...(tier >= 5 ? riffMasterR(96) : tier >= 4 ? riffHeavyR(94) : riffPunchR(90)),
    ...(tier >= 5 ? riffMasterR(98) : tier >= 4 ? riffHeavyR(96) : riffPunchR(92)),
    ...(tier >= 5 ? riffTurnMasterR(100) : tier >= 4 ? riffTurnHeavyR(96) : riffTurnAuthR(92)),
    ...(tier >= 4
      ? [[['F#4', 'C#5'], 1, [1, 5], 98, 0.72], [['G4', 'D5'], 1, [1, 5], 100, 0.72], [['F#4', 'C#5', 'F#5'], 2, [1, 3, 5], 102, 0.86]]
      : [['F#4', 1, 2, 92, 0.78], ['G4', 1, 3, 94, 0.78], ['F#4', 2, 2, 96, 0.86]]),
  ];

  const lEvs = [
    // Bars 1–4: Quiet ominous low E pedal
    ...lhWhole('E2', 50), ...lhWhole('E2', 54), ...lhWhole('E2', 58), ...lhWhole('E2', 62),
    // Bars 5–8: Growing pulse -> A5 -> C5 -> B5 crash build!
    ...lhHalfPulse('E2', 70),
    ...lhPowerHalf(E5, 78),
    ...(tier >= 4
      ? [[G5, 1, [3, 1], 86, 0.72], ['G2', 1, 4, 78, 0.6], [G5, 1, [3, 1], 86, 0.72], [Fs5, 1, [4, 1], 88, 0.8]]
      : [[G5, 2, [3, 1], 82, 0.76], ['G2', 1, 4, 78, 0.72], [Fs5, 1, [4, 1], 84, 0.8]]),
    ...(tier >= 4
      ? [[A5, 1, [4, 1], 92, 0.74], [C5, 1, [3, 1], 96, 0.74], [B5, 2, [4, 1], 100, 0.86]]
      : [[A5, 1, [4, 1], 88, 0.74], [C5, 1, [3, 1], 92, 0.74], [B5, 2, [4, 1], 96, 0.86]]),
    // Bars 9–12: Full explosion
    ...(tier >= 5 ? lhRiffT5(96) : tier >= 4 ? lhRiffT4(92) : lhRiffT3(88)),
    ...(tier >= 5 ? lhRiffT5(98) : tier >= 4 ? lhRiffT4(94) : lhRiffT3(90)),
    ...(tier >= 5 ? lhTurnConcert(98) : lhTurnPower(92)),
    ...(tier >= 4
      ? [[Fs5, 1, [4, 1], 94, 0.72], [G5, 1, [3, 1], 96, 0.72], [Fs5, 2, [4, 1], 100, 0.86]]
      : [[Fs5, 1, [4, 1], 90, 0.74], [G5, 1, [3, 1], 92, 0.74], [Fs5, 2, [4, 1], 96, 0.86]]),
  ];

  return { label: 'Modlitwa / Mostek (Now I lay me down to sleep)', r: rEvs, l: lEvs };
}

// 10. Outro (Heavy main riff reprise + eerie clean intro fade-out + dark E-minor final chord)
function makeOutro(tier) {
  if (tier === 1) {
    // 4 bars = 16 beats
    return {
      label: 'Zakończenie',
      r: [
        ...riffCleanR(80, 0.9),
        ...riffCleanR(72, 0.92),
        ...riffTurnSimpleR(78),
        ['E4', 4, 1, 82, 0.96],
      ],
      l: [
        ...lhWhole('E2', 64),
        ...lhWhole('E2', 58),
        ...lhTurnSimple(68),
        [['E2', 'B2'], 4, [5, 1], 74, 0.96],
      ],
    };
  }

  if (tier === 2) {
    // 8 bars = 32 beats
    return {
      label: 'Outro (Powrót riffu i wyciszenie)',
      r: [
        ...riffCleanR(86, 0.84),
        ...riffCleanR(86, 0.84),
        ...riffCleanR(84, 0.84),
        ...riffTurnAuthR(88),
        ...riffCleanR(74, 0.9),
        ...riffCleanR(64, 0.92),
        ...riffCleanR(56, 0.94),
        [['E3', 'B3', 'E4'], 4, [1, 3, 5], 78, 0.96],
      ],
      l: [
        ...lhRiffT2(78),
        ...lhRiffT2(78),
        ...lhRiffT2(76),
        ...lhTurnSingle(80),
        ...lhWhole('E2', 64),
        ...lhWhole('E2', 56),
        ...lhWhole('E2', 50),
        [['E2', 'B2'], 4, [5, 1], 78, 0.96],
      ],
    };
  }

  if (tier === 3 || tier === 4) {
    // 8 bars = 32 beats (3 heavy reprise + turnaround + 3 haunting clean fade + final Em chord)
    const heavyR = tier >= 4 ? () => riffHeavyR(94) : () => riffPunchR(90);
    const heavyL = tier >= 4 ? () => lhRiffT4(90) : () => lhRiffT3(84);
    return {
      label: 'Outro (Finał i wyciszenie)',
      r: [
        ...heavyR(), ...heavyR(), ...heavyR(),
        ...(tier >= 4 ? riffTurnHeavyR(96) : riffTurnAuthR(92)),
        ...riffCleanR(74, 0.92),
        ...riffCleanR(62, 0.94),
        ...riffCleanR(52, 0.96),
        [['E4', 'G4', 'B4', 'E5'], 4, [1, 2, 3, 5], 88, 0.98],
      ],
      l: [
        ...heavyL(), ...heavyL(), ...heavyL(),
        ...lhTurnPower(92),
        ...lhWhole('E2', 64),
        ...lhWhole('E2', 56),
        ...lhWhole('E2', 48),
        [['E2', 'B2', 'E3'], 4, [5, 2, 1], 92, 0.98],
      ],
    };
  }

  // Tier 5 Concert Coda: 12 bars = 48 beats (8 bars thunderous double-riff finale + 3 bars haunting whisper + massive closing Em)
  return {
    label: 'Outro koncertowe i wyciszenie',
    r: [
      ...riffMasterR(98), ...riffMasterR(98), ...riffMasterR(100), ...riffTurnMasterR(102),
      ...riffMasterR(96), ...riffMasterR(94), ...riffHeavyR(90), ...riffTurnHeavyR(96),
      ...riffCleanR(70, 0.92),
      ...riffCleanR(58, 0.94),
      ...riffCleanR(48, 0.96),
      [['E4', 'G4', 'B4', 'E5'], 4, [1, 2, 3, 5], 96, 0.98],
    ],
    l: [
      ...lhRiffT5(96),
      ...lhRiffT5(96),
      ...lhRiffT5(98),
      ...lhTurnConcert(100),
      ...lhRiffT5(94),
      ...lhRiffT5(90),
      ...lhRiffT4(86),
      ...lhTurnPower(94),
      ...lhWhole('E2', 62),
      ...lhWhole('E2', 54),
      ...lhWhole('E2', 46),
      [['E2', 'B2', 'E3'], 4, [5, 2, 1], 98, 0.98],
    ],
  };
}

// ── Assemble All 5 Graded Tiers ──────────────────────────────────────────────

const tier1 = assemble([
  makeIntroClean(1, 4),                                     // 4 bars
  makeMainRiff(1, 1, 'Riff główny'),                        // 4 bars
  makeVerse1(1),                                            // 8 bars
  makeChorus(1, 'Refren (Exit light, enter night)'),        // 8 bars
  makeOutro(1),                                             // 4 bars -> 28 bars (~74s)
]);

const tier2 = assemble([
  makeIntroClean(2, 4),                                     // 4 bars
  makeMainRiff(2, 2, 'Riff główny'),                        // 8 bars
  makeVerse1(2),                                            // 8 bars
  makePreChorus(2, 'Pre-Chorus (Sleep with one eye open)'), // 4 bars
  makeChorus(2, 'Refren (Exit light, enter night)'),        // 8 bars
  makeMainRiff(2, 1, 'Powrót riffu'),                       // 4 bars
  makeOutro(2),                                             // 8 bars -> 44 bars (~104s)
]);

const tier3 = assemble([
  makeIntroClean(3, 4),                                     // 4 bars
  makeIntroBuild(3, 4),                                     // 4 bars
  makeMainRiff(3, 2, 'Riff główny'),                        // 8 bars
  makeVerse1(3),                                            // 8 bars
  makePreChorus(3, 'Pre-Chorus 1'),                         // 4 bars
  makeChorus(3, 'Refren 1 (Exit light, enter night)'),      // 8 bars
  makeMainRiff(3, 1, 'Riff przejściowy'),                   // 4 bars
  makeVerse2(3),                                            // 8 bars
  makePreChorus(3, 'Pre-Chorus 2'),                         // 4 bars
  makeChorus(3, 'Refren 2'),                                // 8 bars
  makePrayerBridge(3),                                      // 12 bars
  makeChorus(3, 'Refren finałowy'),                         // 8 bars
  makeOutro(3),                                             // 8 bars -> 88 bars (~189s)
]);

const tier4 = assemble([
  makeIntroClean(4, 4),                                     // 4 bars
  makeIntroBuild(4, 8),                                     // 8 bars
  makeMainRiff(4, 2, 'Riff główny'),                        // 8 bars
  makeVerse1(4),                                            // 8 bars
  makePreChorus(4, 'Pre-Chorus 1 (Sleep with one eye open)'), // 4 bars
  makeChorus(4, 'Refren 1 (Exit light, enter night)'),      // 8 bars
  makeMainRiff(4, 1, 'Riff główny (Przejście)'),            // 4 bars
  makeVerse2(4),                                            // 8 bars
  makePreChorus(4, 'Pre-Chorus 2'),                         // 4 bars
  makeChorus(4, 'Refren 2'),                                // 8 bars
  makeGuitarSolo(4),                                        // 16 bars
  makePrayerBridge(4),                                      // 12 bars
  makeChorus(4, 'Refren finałowy'),                         // 8 bars
  makeOutro(4),                                             // 8 bars -> 108 bars (~220s = 3m 40s!)
]);

const tier5 = assemble([
  makeIntroClean(5, 8),                                     // 8 bars (full eerie slow-burn + tom pulse!)
  makeIntroBuild(5, 8),                                     // 8 bars
  makeMainRiff(5, 2, 'Riff główny (Heavy)'),                // 8 bars
  makeVerse1(5),                                            // 8 bars
  makePreChorus(5, 'Pre-Chorus 1 (Sleep with one eye open)'), // 4 bars
  makeChorus(5, 'Refren 1 (Exit light, enter night)'),      // 8 bars
  makeMainRiff(5, 1, 'Riff główny (Przejście)'),            // 4 bars
  makeVerse2(5),                                            // 8 bars
  makePreChorus(5, 'Pre-Chorus 2'),                         // 4 bars
  makeChorus(5, 'Refren 2'),                                // 8 bars
  makeGuitarSolo(5),                                        // 20 bars (extended concert solo!)
  makePrayerBridge(5),                                      // 12 bars
  makeChorus(5, 'Refren finałowy (Oktawy)'),                // 8 bars
  makeOutro(5),                                             // 12 bars -> 120 bars (~235s = 3m 55s!)
]);

export default {
  'metallica-enter-sandman': {
    defaultTier: 3,
    timeSignature: [4, 4],
    keySignature: 'e-moll',
    tierBpms: { 1: 92, 2: 102, 3: 112, 4: 118, 5: 123 },
    tierDescriptions: {
      1: 'Łatwe wejście w Enter Sandman (92 BPM): oryginalny riff E–E’–G’–Bb–A–E’, Zwrotka 1, Refren „Exit light” (F#–C–B) i prosty bas.',
      2: 'Podstawowy aranż (102 BPM): czyste intro, riff główny z linią basu E–Bb–A, Zwrotka 1, Pre-Chorus w fis-moll, Refren i Outro.',
      3: 'Rozszerzona forma (112 BPM): obie zwrotki z chugiem E5–F5, transponowany Pre-Chorus, Refreny F#5–C5–B5, mostek modlitewny i power fifths.',
      4: 'Pełny utwór (118 BPM, wszystkie 14 sekcji): Intro, narastanie, obie zwrotki, Pre-Chorus fis-moll, refreny, pełne solo gitarowe Kirka Hammetta, modlitwa i Outro.',
      5: 'Pełna wersja koncertowa (oryginalne 123 BPM): wszystkie 14 sekcji z wirtuozowskim solo szesnastkowym, ostrym palm-mute w basie i refrenami w oktawach.',
    },
    tiers: {
      1: { scope: 'fragment', scopeLabel: 'fragment', bpm: 92, ...tier1 },
      2: { scope: 'fragment', scopeLabel: 'fragment', bpm: 102, ...tier2 },
      3: { scope: 'extended', scopeLabel: 'rozszerzony', bpm: 112, ...tier3 },
      4: { scope: 'full', scopeLabel: 'całość', bpm: 118, ...tier4 },
      5: { scope: 'full', scopeLabel: 'całość · koncert', bpm: 123, ...tier5 },
    },
  },
};
