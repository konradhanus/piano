/**
 * Metallica — "Enter Sandman" (The Black Album, 1991).
 * Complete 5-tier hand-authored rock piano arrangement for Casio LK-280 (61 keys, C2–C7, MIDI 36–96).
 *
 * Key: E minor (e-moll) · Time Signature: 4/4 · Original Tempo: 123 BPM.
 *
 * Difficulty ladder:
 *   Tier 1 (Początkujący · fragment, 92 BPM):
 *     Iconic clean intro motif, main heavy riff, Verse 1, Chorus 1 ("Exit light, enter night") & outro —
 *     clean single-note melody + simple 1-note bass anchors per bar.
 *   Tier 2 (Podstawowy · fragment, 102 BPM):
 *     Clean intro arpeggio, main riff, Verse 1, Pre-Chorus ("Sleep with one eye open"), Chorus 1 & riff outro —
 *     steady rock quarter/half-note bass pulse + power fifths.
 *   Tier 3 (Średni · rozszerzony, 112 BPM):
 *     Extended rock arrangement: Clean intro, build-up, Main Riff, Verse 1, Pre-Chorus 1, Chorus 1,
 *     Riff interlude, Verse 2, Pre-Chorus 2, Chorus 2, "Now I lay me down to sleep" prayer bridge,
 *     Final Chorus & Outro — rock power-chord LH + harmonized chorus accents.
 *   Tier 4 (Zaawansowany · całość, 118 BPM):
 *     FULL COMPLETE SONG (all 14 iconic sections including Kirk Hammett's guitar solo adapted for piano,
 *     full "Now I lay me down to sleep" + "Hush little baby" crescendo bridge, Final Chorus & full Outro) —
 *     driving eighth-note rock bass + rich power chords & double-stops.
 *   Tier 5 (Mistrzowski · całość · koncert, 123 BPM):
 *     FULL CONCERT ROCK PIANO MASTERPIECE at Metallica's original 123 BPM —
 *     all 14 sections + extended virtuosic 16th-note solo & concert coda, thunderous palm-muted octaves
 *     and power chords in LH, octave-doubled riffs/choruses in RH, and razor-sharp p → ff rock dynamics.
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

// ── Left-Hand Rock Groove & Power-Chord Helpers (all strictly C2–C7, exact 4 beats/bar) ──

// 1-bar LH patterns (4.0 beats)
const lhWhole = (note, v = 64, finger = 5) => [[note, 4, finger, v, 0.92]];

const lhHalfPulse = (root, v = 70, finger = 5) => [
  [root, 2, finger, v, 0.82],
  [root, 2, finger, v - 4, 0.82],
];

const lhPowerHalf = (p5, v = 78) => [
  [p5, 2, [5, 1], v, 0.78],
  [p5, 2, [5, 1], v - 4, 0.78],
];

const lhQuarterDrive = (root, p5, v = 80) => [
  [p5, 1, [5, 1], v, 0.72],
  [root, 1, 5, v - 8, 0.62],
  [p5, 1, [5, 1], v - 2, 0.72],
  [root, 1, 5, v - 8, 0.62],
];

// Authentic Metallica eighth-note palm-muted chug bar (4.0 beats)
const lhChug8 = (root, p5, v = 82) => [
  [p5, 0.5, [5, 1], v, 0.62],
  [root, 0.5, 5, v - 12, 0.52],
  [root, 0.5, 5, v - 10, 0.52],
  [p5, 0.5, [5, 1], v - 2, 0.62],
  [root, 0.5, 5, v - 12, 0.52],
  [root, 0.5, 5, v - 10, 0.52],
  [p5, 0.5, [5, 1], v - 1, 0.62],
  [root, 0.5, 5, v - 8, 0.55],
];

// Concert Tier-5 thunderous octave + power-chord chug bar (4.0 beats)
const lhConcertChug = (root, fifth, oct, v = 88) => [
  [[root, fifth, oct], 0.5, [5, 2, 1], v, 0.65],
  [root, 0.5, 5, v - 14, 0.5],
  [root, 0.5, 5, v - 12, 0.5],
  [[root, fifth], 0.5, [5, 2], v - 4, 0.62],
  [root, 0.5, 5, v - 14, 0.5],
  [[root, fifth, oct], 0.5, [5, 2, 1], v - 2, 0.65],
  [root, 0.5, 5, v - 12, 0.5],
  [[root, fifth], 0.5, [5, 2], v - 4, 0.6],
];

const E5 = ['E2', 'B2'];
const Fs5 = ['F#2', 'C#3'];
const G5 = ['G2', 'D3'];
const A5 = ['A2', 'E3'];
const B5 = ['B2', 'F#3'];

// ── Iconic Intro & Main Riff Bar Builders (exact 4.0 beats/bar) ──────────────

// Tier 1 simplified clean riff (slow, crystal-clear single notes, 4 beats)
const riffCleanBarSimpleR = (v = 74) => [
  ['E4', 1, 1, v, 0.9],
  ['G4', 1, 3, v - 2, 0.9],
  ['Bb4', 1, 4, v + 2, 0.88],
  ['A4', 1, 3, v - 2, 0.92],
];

// Authentic Enter Sandman clean/heavy arpeggio bar: E -> E5 -> G -> Bb -> A -> E (4.0 beats)
const riffBarAuthR = (v = 80, gate = 0.88) => [
  ['E4', 0.5, 1, v, gate],
  ['E5', 0.5, 5, v + 4, gate],
  ['G4', 0.5, 2, v - 2, gate],
  ['Bb4', 0.5, 4, v + 4, gate],
  ['A4', 1, 3, v + 2, 0.9],
  ['E4', 1, 1, v - 4, 0.82],
];

// Heavy octave-punch Enter Sandman riff bar for Tier 4/5 (4.0 beats)
const riffBarHeavyR = (v = 92) => [
  [['E4', 'B4'], 0.5, [1, 4], v, 0.72],
  ['E5', 0.5, 5, v + 4, 0.78],
  ['G4', 0.5, 2, v - 2, 0.78],
  [['E4', 'Bb4'], 0.5, [1, 4], v + 5, 0.75],
  [['E4', 'A4'], 1, [1, 3], v + 3, 0.82],
  [['E4', 'B4'], 1, [1, 4], v - 2, 0.7],
];

// Master Tier-5 concert octave riff bar (4.0 beats)
const riffBarMasterR = (v = 96) => [
  [['E4', 'E5'], 0.5, [1, 5], v, 0.7],
  [['B4', 'E5'], 0.5, [3, 5], v + 2, 0.75],
  [['G4', 'G5'], 0.5, [1, 5], v, 0.75],
  [['Bb4', 'E5'], 0.5, [2, 5], v + 6, 0.75],
  [['A4', 'E5'], 1, [2, 5], v + 4, 0.82],
  [['E4', 'B4', 'E5'], 0.5, [1, 3, 5], v, 0.65],
  ['E4', 0.5, 1, v - 8, 0.6],
];

// Iconic Bar-4 Main Riff Turnaround: F# - E - G - F# - G - F# - E (4.0 beats)
const riffTagSimpleR = (v = 82) => [
  ['F#4', 1, 2, v, 0.82],
  ['G4', 1, 3, v + 2, 0.82],
  ['F#4', 1, 2, v, 0.82],
  ['E4', 1, 1, v + 2, 0.88],
];

const riffTagAuthR = (v = 88) => [
  ['F#4', 0.5, 2, v, 0.72],
  ['E4', 0.5, 1, v - 4, 0.68],
  ['G4', 0.5, 3, v + 2, 0.72],
  ['F#4', 0.5, 2, v, 0.72],
  ['G4', 0.5, 3, v + 4, 0.72],
  ['F#4', 0.5, 2, v + 2, 0.72],
  ['E4', 1, 1, v + 4, 0.85],
];

const riffTagHeavyR = (v = 94) => [
  [['F#4', 'C#5'], 0.5, [1, 5], v, 0.7],
  ['E4', 0.5, 1, v - 8, 0.6],
  [['G4', 'D5'], 0.5, [1, 5], v + 3, 0.7],
  [['F#4', 'C#5'], 0.5, [1, 5], v + 1, 0.7],
  [['G4', 'D5'], 0.5, [1, 5], v + 4, 0.7],
  [['F#4', 'C#5'], 0.5, [1, 5], v + 2, 0.7],
  [['E4', 'B4', 'E5'], 1, [1, 3, 5], v + 6, 0.82],
];

const riffTagL_Simple = (v = 72) => [
  ['F#2', 1, 4, v, 0.8],
  ['G2', 1, 3, v + 2, 0.8],
  ['F#2', 1, 4, v, 0.8],
  ['E2', 1, 5, v + 2, 0.85],
];

const riffTagL_Power = (v = 84) => [
  [Fs5, 0.5, [4, 1], v, 0.7],
  ['E2', 0.5, 5, v - 10, 0.55],
  [G5, 0.5, [3, 1], v + 2, 0.7],
  [Fs5, 0.5, [4, 1], v, 0.7],
  [G5, 0.5, [3, 1], v + 4, 0.7],
  [Fs5, 0.5, [4, 1], v + 2, 0.7],
  [E5, 1, [5, 1], v + 4, 0.82],
];

const riffTagL_Concert = (v = 92) => [
  [['F#2', 'C#3', 'F#3'], 0.5, [5, 2, 1], v, 0.7],
  ['E2', 0.5, 5, v - 12, 0.55],
  [['G2', 'D3', 'G3'], 0.5, [5, 2, 1], v + 3, 0.7],
  [['F#2', 'C#3', 'F#3'], 0.5, [5, 2, 1], v + 1, 0.7],
  [['G2', 'D3', 'G3'], 0.5, [5, 2, 1], v + 5, 0.7],
  [['F#2', 'C#3', 'F#3'], 0.5, [5, 2, 1], v + 3, 0.7],
  [['E2', 'B2', 'E3'], 1, [5, 2, 1], v + 6, 0.84],
];

// ── Section Builders ─────────────────────────────────────────────────────────

// 1. Clean Intro (4 bars = 16 beats; or 8 bars = 32 beats in T5)
function makeIntroClean(tier, bars = 4) {
  if (tier === 1) {
    return {
      label: 'Intro — Czysty riff',
      r: repeatEvents(() => riffCleanBarSimpleR(72), bars),
      l: repeatEvents(() => lhWhole('E2', 58), bars),
    };
  }
  const rEvs = [];
  const lEvs = [];
  for (let i = 0; i < bars; i++) {
    const dyn = 64 + Math.min(18, i * 4);
    rEvs.push(...riffBarAuthR(dyn, 0.92));
    if (tier >= 4 && i >= bars / 2) {
      lEvs.push(...lhHalfPulse('E2', dyn - 4));
    } else {
      lEvs.push(...lhWhole('E2', dyn - 8));
    }
  }
  return { label: 'Intro — Czysty riff', r: rEvs, l: lEvs };
}

// 2. Intro Build-up (4 or 8 bars: driving drums/bass pulse + heavy crash break)
function makeIntroBuild(tier, bars = 8) {
  const rEvs = [];
  const lEvs = [];
  const half = bars - 2;
  for (let i = 0; i < half; i++) {
    const v = 74 + Math.min(20, i * 3);
    rEvs.push(...(tier >= 5 && i >= 2 ? riffBarMasterR(v) : tier >= 4 ? riffBarHeavyR(v) : riffBarAuthR(v, 0.82)));
    if (tier >= 5) lEvs.push(...lhConcertChug('E2', 'B2', 'E3', v - 4));
    else if (tier >= 4) lEvs.push(...lhChug8('E2', E5, v - 4));
    else lEvs.push(...lhQuarterDrive('E2', E5, v - 6));
  }
  // 2-bar iconic syncopated heavy launch break (8 beats)
  rEvs.push(
    ...(tier >= 4
      ? [
          [['E4', 'B4'], 0.5, [1, 4], 92, 0.65], ['E4', 0.5, 1, 80, 0.55],
          [['G4', 'D5'], 0.5, [1, 5], 94, 0.65], [['F#4', 'C#5'], 0.5, [1, 5], 92, 0.65],
          [['E4', 'B4'], 1, [1, 4], 94, 0.72], [['F#4', 'C#5'], 0.5, [1, 5], 92, 0.65], [['G4', 'D5'], 0.5, [1, 5], 96, 0.7],
        ]
      : [
          ['E4', 0.5, 1, 86, 0.65], ['E4', 0.5, 1, 80, 0.55],
          ['G4', 0.5, 3, 88, 0.65], ['F#4', 0.5, 2, 86, 0.65],
          ['E4', 1, 1, 88, 0.72], ['F#4', 0.5, 2, 86, 0.65], ['G4', 0.5, 3, 90, 0.7],
        ]),
    ...(tier >= 4 ? riffTagHeavyR(96) : riffTagAuthR(90))
  );
  lEvs.push(
    ...(tier >= 5
      ? lhConcertChug('E2', 'B2', 'E3', 90)
      : tier >= 4
      ? lhChug8('E2', E5, 86)
      : lhQuarterDrive('E2', E5, 82)),
    ...(tier >= 5 ? riffTagL_Concert(94) : riffTagL_Power(88))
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
        rEvs.push(...riffCleanBarSimpleR(80));
        lEvs.push(...lhWhole('E2', 66));
      } else if (tier === 2) {
        rEvs.push(...riffBarAuthR(84, 0.84));
        lEvs.push(...lhHalfPulse('E2', 74));
      } else if (tier === 3) {
        rEvs.push(...riffBarAuthR(88, 0.8));
        lEvs.push(...lhQuarterDrive('E2', E5, 82));
      } else if (tier === 4) {
        rEvs.push(...riffBarHeavyR(92));
        lEvs.push(...lhChug8('E2', E5, 86));
      } else {
        rEvs.push(...riffBarMasterR(96));
        lEvs.push(...lhConcertChug('E2', 'B2', 'E3', 92));
      }
    }
    // Bar 4 turnaround tag
    if (tier === 1) {
      rEvs.push(...riffTagSimpleR(82));
      lEvs.push(...riffTagL_Simple(68));
    } else if (tier === 2) {
      rEvs.push(...riffTagAuthR(86));
      lEvs.push(...riffTagL_Simple(76));
    } else if (tier === 3) {
      rEvs.push(...riffTagAuthR(90));
      lEvs.push(...riffTagL_Power(84));
    } else if (tier === 4) {
      rEvs.push(...riffTagHeavyR(94));
      lEvs.push(...riffTagL_Power(88));
    } else {
      rEvs.push(...riffTagHeavyR(98));
      lEvs.push(...riffTagL_Concert(94));
    }
  }
  return { label, r: rEvs, l: lEvs };
}

// 4. Verse 1 ("Say your prayers, little one… Tuck you in, warm within…") — 8 bars = 32 beats
function makeVerse1(tier) {
  if (tier === 1) {
    // Simplified beginner rhythm (quarters & halves, 8 bars = 32 beats)
    const rEvs = [
      // "Say your prayers, little one"
      ['G4', 1, 3, 82, 0.86], ['G4', 1, 3, 80, 0.86], ['A4', 1, 4, 84, 0.86], ['E4', 1, 1, 80, 0.9],
      // "Don't forget, my son"
      ['G4', 1, 3, 82, 0.86], ['A4', 1, 4, 84, 0.86], ['E4', 2, 1, 80, 0.92],
      // "To include everyone"
      ['G4', 1, 3, 82, 0.86], ['A4', 1, 4, 84, 0.86], ['F#4', 1, 2, 82, 0.86], ['E4', 1, 1, 80, 0.9],
      // Riff fill
      ['E4', 1, 1, 78, 0.88], ['G4', 1, 3, 80, 0.88], ['Bb4', 1, 4, 82, 0.88], ['A4', 1, 3, 80, 0.9],
      // "Tuck you in, warm within"
      ['G4', 1, 3, 82, 0.86], ['G4', 1, 3, 80, 0.86], ['A4', 1, 4, 84, 0.86], ['E4', 1, 1, 80, 0.9],
      // "Keep you free from sin"
      ['G4', 1, 3, 82, 0.86], ['A4', 1, 4, 84, 0.86], ['E4', 2, 1, 80, 0.92],
      // "'Til the Sandman he comes"
      ['G4', 1, 2, 82, 0.86], ['A4', 1, 3, 84, 0.86], ['B4', 1, 4, 86, 0.86], ['F#4', 1, 2, 82, 0.9],
      // Turnaround
      ['E4', 4, 1, 82, 0.92],
    ];
    const lEvs = [
      ...lhWhole('E2', 64), ...lhWhole('E2', 64), ...lhWhole('G2', 64), ...lhWhole('E2', 64),
      ...lhWhole('E2', 64), ...lhWhole('E2', 64), ...lhWhole('G2', 66), ...lhWhole('E2', 64),
    ];
    return { label: 'Zwrotka 1 (Say your prayers)', r: rEvs, l: lEvs };
  }

  const v = tier >= 5 ? 92 : tier >= 4 ? 88 : 84;
  const hi = (n, alt) => (tier >= 5 ? [n, alt] : n);
  const fHi = (f1, f2) => (tier >= 5 ? [f1, f2] : f1);

  const rEvs = [
    // Bar 1: "Say your prayers, little one" (4 beats)
    r(0.5), ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v - 2, 0.78], ['G4', 0.5, 3, v, 0.78],
    ['A4', 0.5, 4, v + 3, 0.82], ['G4', 0.5, 3, v, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.85],
    // Bar 2: "Don't forget, my son" (4 beats)
    r(0.5), ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v - 2, 0.78], ['A4', 0.5, 4, v + 3, 0.82],
    ['G4', 0.5, 3, v, 0.8], [hi('E4', 'B4'), 1.5, fHi(1, 5), v + 2, 0.88],
    // Bar 3: "To include everyone" (4 beats)
    r(0.5), ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 0.5, 4, v + 4, 0.82],
    ['G4', 0.5, 3, v + 1, 0.8], ['F#4', 0.5, 2, v, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.85],
    // Bar 4: Iconic verse guitar fill (4 beats)
    ...(tier >= 4 ? riffBarHeavyR(v + 2) : riffBarAuthR(v, 0.82)),
    // Bar 5: "Tuck you in, warm within" (4 beats)
    r(0.5), ['G4', 0.5, 3, v + 1, 0.78], ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v + 1, 0.78],
    ['A4', 0.5, 4, v + 4, 0.82], ['G4', 0.5, 3, v + 1, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 3, 0.85],
    // Bar 6: "Keep you free from sin" (4 beats)
    r(0.5), ['G4', 0.5, 3, v + 1, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 0.5, 4, v + 4, 0.82],
    ['G4', 0.5, 3, v + 1, 0.8], [hi('E4', 'B4'), 1.5, fHi(1, 5), v + 3, 0.88],
    // Bar 7: "'Til the Sandman he comes" (4 beats)
    r(0.5), ['G4', 0.5, 2, v + 2, 0.8], ['A4', 0.5, 3, v + 4, 0.82], [hi('B4', 'E5'), 0.5, fHi(4, 5), v + 6, 0.84],
    ['A4', 0.5, 3, v + 3, 0.8], ['G4', 0.5, 2, v + 1, 0.8], ['F#4', 1, 1, v + 2, 0.86],
    // Bar 8: Turnaround punch (4 beats)
    ...(tier >= 4 ? riffTagHeavyR(v + 4) : riffTagAuthR(v + 2)),
  ];

  const makeBarL = (root, p5, oct) => {
    if (tier === 2) return lhHalfPulse(root, 72);
    if (tier === 3) return lhPowerHalf(p5, 80);
    if (tier === 4) return lhChug8(root, p5, 84);
    return lhConcertChug(root, p5[1], oct, 88);
  };

  const lEvs = [
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('G2', G5, 'G3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('G2', G5, 'G3'),
    ...(tier >= 5 ? riffTagL_Concert(90) : tier >= 3 ? riffTagL_Power(84) : riffTagL_Simple(74)),
  ];

  return { label: 'Zwrotka 1 (Say your prayers)', r: rEvs, l: lEvs };
}

// 5. Verse 2 ("Something's wrong, shut the light… Dreams of war, dreams of liars…") — 8 bars = 32 beats
function makeVerse2(tier) {
  const v = tier >= 5 ? 94 : tier >= 4 ? 90 : 86;
  const hi = (n, alt) => (tier >= 5 ? [n, alt] : n);
  const fHi = (f1, f2) => (tier >= 5 ? [f1, f2] : f1);

  const rEvs = [
    // Bar 1: "Something's wrong, shut the light" (4)
    ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 1, 4, v + 3, 0.82],
    ['G4', 0.5, 3, v, 0.8], ['F#4', 0.5, 2, v, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.86],
    // Bar 2: "Heavy thoughts tonight" (4)
    r(0.5), ['G4', 0.5, 3, v, 0.78], ['G4', 0.5, 3, v, 0.78], ['A4', 0.5, 4, v + 4, 0.82],
    ['B4', 0.5, 5, v + 5, 0.82], ['A4', 0.5, 4, v + 2, 0.8], ['G4', 1, 3, v, 0.85],
    // Bar 3: "And they aren't of Snow White" (4)
    r(0.5), ['G4', 0.5, 2, v, 0.78], ['A4', 0.5, 3, v + 2, 0.8], ['B4', 0.5, 4, v + 5, 0.84],
    ['A4', 0.5, 3, v + 2, 0.8], ['G4', 0.5, 2, v, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 2, 0.86],
    // Bar 4: Heavy fill bar (4)
    ...(tier >= 5 ? riffBarMasterR(v + 2) : tier >= 4 ? riffBarHeavyR(v + 2) : riffBarAuthR(v, 0.82)),
    // Bar 5: "Dreams of war, dreams of liars" (4)
    ['G4', 0.5, 2, v + 2, 0.8], ['A4', 0.5, 3, v + 3, 0.8], [hi('B4', 'E5'), 1, fHi(4, 5), v + 5, 0.84],
    ['G4', 0.5, 2, v + 2, 0.8], ['A4', 0.5, 3, v + 3, 0.8], [hi('B4', 'E5'), 1, fHi(4, 5), v + 6, 0.84],
    // Bar 6: "Dreams of dragon's fire" (4)
    r(0.5), ['B4', 0.5, 4, v + 4, 0.8], ['A4', 0.5, 3, v + 3, 0.8], ['G4', 0.5, 2, v + 2, 0.8],
    ['A4', 0.5, 3, v + 4, 0.82], ['G4', 0.5, 2, v + 2, 0.8], [hi('E4', 'B4'), 1, fHi(1, 5), v + 4, 0.86],
    // Bar 7: "And of things that will bite, yeah!" (4)
    ['G4', 0.5, 2, v + 3, 0.8], ['A4', 0.5, 3, v + 4, 0.82], [hi('B4', 'E5'), 0.5, fHi(4, 5), v + 6, 0.82],
    ['D5', 0.5, 5, v + 8, 0.84], ['B4', 0.5, 4, v + 5, 0.82], ['A4', 0.5, 3, v + 3, 0.8], ['G4', 1, 2, v + 4, 0.86],
    // Bar 8: Launch turnaround (4)
    ...(tier >= 4 ? riffTagHeavyR(v + 4) : riffTagAuthR(v + 2)),
  ];

  const makeBarL = (root, p5, oct) => {
    if (tier === 3) return lhQuarterDrive(root, p5, 82);
    if (tier === 4) return lhChug8(root, p5, 86);
    return lhConcertChug(root, p5[1], oct, 90);
  };

  const lEvs = [
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('G2', G5, 'G3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('E2', E5, 'E3'),
    ...makeBarL('G2', G5, 'G3'),
    ...makeBarL('A2', A5, 'A3'),
    ...(tier >= 5 ? riffTagL_Concert(92) : riffTagL_Power(86)),
  ];

  return { label: 'Zwrotka 2 (Something’s wrong)', r: rEvs, l: lEvs };
}

// 6. Pre-Chorus ("Sleep with one eye open, gripping your pillow tight!") — 4 bars = 16 beats
function makePreChorus(tier, label = 'Pre-Chorus (Sleep with one eye open)') {
  const v = tier >= 5 ? 94 : tier >= 4 ? 90 : 86;
  const rEvs =
    tier >= 4
      ? [
          // Bar 1: "Sleep with one eye open"
          [['F#4', 'C#5'], 1, [1, 5], v, 0.78], ['F#4', 0.5, 1, v - 4, 0.72], ['F#4', 0.5, 1, v - 2, 0.72],
          [['A4', 'C#5'], 0.5, [2, 5], v + 3, 0.78], ['G4', 0.5, 2, v, 0.78], [['F#4', 'C#5'], 1, [1, 5], v + 2, 0.84],
          // Bar 2: Guitar answer climb
          r(0.5), ['E4', 0.5, 1, v - 2, 0.75], ['F#4', 0.5, 2, v, 0.75], ['G4', 0.5, 3, v + 2, 0.75],
          [['G4', 'D5'], 1, [1, 5], v + 4, 0.8], [['F#4', 'C#5'], 1, [1, 5], v + 2, 0.82],
          // Bar 3: "Gripping your pillow tight!"
          ['F#4', 0.5, 1, v, 0.74], ['F#4', 0.5, 1, v, 0.74], ['F#4', 0.5, 1, v + 2, 0.74],
          [['A4', 'C#5'], 0.5, [2, 5], v + 4, 0.78], ['G4', 0.5, 2, v + 2, 0.78], ['F#4', 0.5, 1, v + 2, 0.78],
          [['B4', 'F#5'], 1, [1, 5], v + 8, 0.88],
          // Bar 4: Tension snare/chord hits launching into Chorus!
          [['B4', 'F#5'], 1.5, [1, 5], v + 8, 0.85], r(0.5),
          [['B4', 'D5', 'F#5'], 0.5, [1, 2, 5], v + 6, 0.65], [['B4', 'D5', 'F#5'], 0.5, [1, 2, 5], v + 8, 0.65],
          [['B4', 'F#5'], 1, [1, 5], v + 10, 0.78],
        ]
      : [
          ['F#4', 1, 2, v, 0.82], ['F#4', 0.5, 2, v - 2, 0.78], ['F#4', 0.5, 2, v, 0.78],
          ['A4', 0.5, 4, v + 3, 0.82], ['G4', 0.5, 3, v, 0.8], ['F#4', 1, 2, v + 2, 0.86],
          r(1), ['E4', 0.5, 1, v - 2, 0.78], ['F#4', 0.5, 2, v, 0.78], ['G4', 1, 3, v + 2, 0.84], ['F#4', 1, 2, v + 2, 0.84],
          ['F#4', 0.5, 2, v, 0.78], ['F#4', 0.5, 2, v, 0.78], ['F#4', 0.5, 2, v + 2, 0.78],
          ['A4', 0.5, 4, v + 4, 0.82], ['G4', 0.5, 3, v + 2, 0.8], ['F#4', 0.5, 2, v + 2, 0.8], ['B4', 1, 5, v + 6, 0.88],
          ['B4', 2, 5, v + 6, 0.88], ['B4', 1, 5, v + 4, 0.78], ['B4', 1, 5, v + 6, 0.82],
        ];

  const lEvs =
    tier === 2
      ? [...lhHalfPulse('F#2', 76), ...lhHalfPulse('F#2', 78), ...lhHalfPulse('F#2', 80), ...lhHalfPulse('B2', 84)]
      : tier === 3
      ? [
          ...lhQuarterDrive('F#2', Fs5, 82),
          [Fs5, 2, [4, 1], 82, 0.78], [G5, 1, [3, 1], 84, 0.75], [Fs5, 1, [4, 1], 82, 0.75],
          ...lhQuarterDrive('F#2', Fs5, 84),
          ...lhPowerHalf(B5, 88),
        ]
      : tier === 4
      ? [
          ...lhChug8('F#2', Fs5, 86),
          [Fs5, 1, [4, 1], 86, 0.7], ['F#2', 1, 5, 76, 0.6], [G5, 1, [3, 1], 88, 0.72], [Fs5, 1, [4, 1], 86, 0.72],
          ...lhChug8('F#2', Fs5, 88),
          ...lhChug8('B2', B5, 92),
        ]
      : [
          ...lhConcertChug('F#2', 'C#3', 'F#3', 90),
          [['F#2', 'C#3', 'F#3'], 1, [5, 2, 1], 90, 0.7], ['F#2', 1, 5, 78, 0.58],
          [['G2', 'D3', 'G3'], 1, [5, 2, 1], 92, 0.72], [['F#2', 'C#3', 'F#3'], 1, [5, 2, 1], 90, 0.72],
          ...lhConcertChug('F#2', 'C#3', 'F#3', 92),
          ...lhConcertChug('B2', 'F#3', 'B3', 96),
        ];

  return { label, r: rEvs, l: lEvs };
}

// 7. Chorus ("Exit light! Enter night! Take my hand! We're off to Never-Never Land!") — 8 bars = 32 beats
function makeChorus(tier, label = 'Refren (Exit light, enter night)') {
  if (tier === 1) {
    const rEvs = [
      // "Exit light!"
      ['F#4', 1, 2, 84, 0.86], ['A4', 1, 4, 86, 0.86], ['B4', 2, 5, 90, 0.92],
      ['E4', 1, 1, 80, 0.88], ['G4', 1, 3, 82, 0.88], ['A4', 2, 4, 84, 0.9],
      // "Enter night!"
      ['F#4', 1, 2, 84, 0.86], ['A4', 1, 4, 86, 0.86], ['B4', 2, 5, 90, 0.92],
      ['E4', 1, 1, 80, 0.88], ['G4', 1, 3, 82, 0.88], ['A4', 2, 4, 84, 0.9],
      // "Take my hand!"
      ['A4', 1, 3, 86, 0.86], ['B4', 1, 4, 88, 0.86], ['D5', 2, 5, 92, 0.92],
      ['B4', 2, 4, 86, 0.9], ['G4', 2, 2, 84, 0.9],
      // "Off to Never-Never Land!"
      ['B4', 1, 4, 88, 0.86], ['A4', 1, 3, 86, 0.86], ['G4', 1, 2, 84, 0.86], ['F#4', 1, 2, 84, 0.86],
      ['E4', 4, 1, 88, 0.94],
    ];
    const lEvs = [
      ...lhWhole('F#2', 68), ...lhWhole('E2', 66),
      ...lhWhole('F#2', 68), ...lhWhole('E2', 66),
      ...lhWhole('F#2', 70), ...lhWhole('E2', 68),
      ['G2', 2, 3, 70, 0.86], ['F#2', 2, 4, 70, 0.86],
      ...lhWhole('E2', 70),
    ];
    return { label, r: rEvs, l: lEvs };
  }

  const v = tier >= 5 ? 98 : tier >= 4 ? 94 : tier >= 3 ? 90 : 86;
  const hook = (n1, n2, n3, octTop) => {
    if (tier >= 5) {
      return [
        [[n1, octTop], 0.5, [1, 5], v, 0.78],
        [[n2, octTop], 0.5, [2, 5], v + 2, 0.78],
        [[n3, octTop], 1, [3, 5], v + 5, 0.84],
        [[n3, octTop], 2, [3, 5], v + 3, 0.86],
      ];
    }
    if (tier >= 3) {
      return [
        [n1, 0.5, 1, v, 0.8],
        [n2, 0.5, 3, v + 2, 0.8],
        [[n3, octTop], 1, [2, 5], v + 5, 0.85],
        [[n3, octTop], 2, [2, 5], v + 2, 0.88],
      ];
    }
    return [
      [n1, 0.5, 2, v, 0.82],
      [n2, 0.5, 3, v + 2, 0.82],
      [n3, 1, 5, v + 4, 0.86],
      [n3, 2, 5, v + 2, 0.9],
    ];
  };

  const riffAns = () =>
    tier >= 5 ? riffBarMasterR(v - 2) : tier >= 4 ? riffBarHeavyR(v - 2) : riffBarAuthR(v - 4, 0.82);

  const rEvs = [
    // Bars 1–2: "Exit light!" + heavy riff answer
    ...hook('F#4', 'A4', 'B4', 'F#5'),
    ...riffAns(),
    // Bars 3–4: "Enter night!" + heavy riff answer
    ...hook('F#4', 'A4', 'B4', 'F#5'),
    ...riffAns(),
    // Bars 5–6: "Take my hand!" (soars up to D5/G5) + heavy riff answer
    ...(tier >= 5
      ? [
          [['A4', 'A5'], 0.5, [1, 5], v + 2, 0.78],
          [['B4', 'B5'], 0.5, [1, 5], v + 4, 0.78],
          [['D5', 'G5'], 1, [2, 5], v + 6, 0.85],
          [['B4', 'E5', 'B5'], 2, [1, 2, 5], v + 4, 0.88],
        ]
      : tier >= 3
      ? [
          ['A4', 0.5, 2, v + 2, 0.8],
          ['B4', 0.5, 3, v + 4, 0.8],
          [['B4', 'D5'], 1, [3, 5], v + 6, 0.85],
          [['G4', 'B4'], 2, [2, 4], v + 3, 0.88],
        ]
      : [
          ['A4', 0.5, 3, v + 2, 0.82],
          ['B4', 0.5, 4, v + 4, 0.82],
          ['D5', 1, 5, v + 6, 0.86],
          ['B4', 2, 4, v + 2, 0.9],
        ]),
    ...riffAns(),
    // Bars 7–8: "We're off to Never-Never Land!"
    ...(tier >= 4
      ? [
          [['B4', 'E5'], 0.5, [2, 5], v + 4, 0.75],
          [['A4', 'D5'], 0.5, [1, 4], v + 2, 0.75],
          [['G4', 'D5'], 0.5, [1, 5], v + 3, 0.75],
          [['F#4', 'C#5'], 0.5, [1, 5], v + 2, 0.75],
          [['G4', 'D5'], 0.5, [1, 5], v + 4, 0.75],
          [['F#4', 'C#5'], 0.5, [1, 5], v + 3, 0.75],
          [['E4', 'B4', 'E5'], 1, [1, 3, 5], v + 6, 0.85],
        ]
      : [
          ['B4', 0.5, 5, v + 2, 0.8],
          ['A4', 0.5, 4, v, 0.8],
          ['G4', 0.5, 3, v + 1, 0.8],
          ['F#4', 0.5, 2, v, 0.8],
          ['G4', 0.5, 3, v + 2, 0.8],
          ['F#4', 0.5, 2, v + 1, 0.8],
          ['E4', 1, 1, v + 4, 0.88],
        ]),
    ...(tier >= 5 ? riffTagHeavyR(v + 4) : tier >= 3 ? riffTagAuthR(v + 2) : [['E4', 4, 1, v, 0.9]]),
  ];

  const barPairL = () => {
    if (tier === 2) {
      return [
        ['F#2', 2, 4, 78, 0.8], ['B2', 2, 2, 80, 0.8],
        ...lhHalfPulse('E2', 78),
      ];
    }
    if (tier === 3) {
      return [
        [Fs5, 2, [4, 1], 86, 0.78], [B5, 2, [3, 1], 88, 0.78],
        ...lhQuarterDrive('E2', E5, 86),
      ];
    }
    if (tier === 4) {
      return [
        [Fs5, 1, [4, 1], 90, 0.72], ['F#2', 1, 5, 78, 0.6], [B5, 1, [3, 1], 92, 0.72], ['B2', 1, 4, 80, 0.6],
        ...lhChug8('E2', E5, 90),
      ];
    }
    return [
      [['F#2', 'C#3', 'F#3'], 1, [5, 2, 1], 94, 0.72], ['F#2', 0.5, 5, 80, 0.55], [Fs5, 0.5, [5, 2], 88, 0.62],
      [['B2', 'F#3', 'B3'], 1, [5, 2, 1], 96, 0.72], ['B2', 0.5, 4, 82, 0.55], [B5, 0.5, [4, 1], 90, 0.62],
      ...lhConcertChug('E2', 'B2', 'E3', 94),
    ];
  };

  const lEvs = [
    ...barPairL(),
    ...barPairL(),
    ...barPairL(),
    ...(tier >= 5
      ? [
          [['G2', 'D3', 'G3'], 1, [5, 2, 1], 94, 0.72],
          [['F#2', 'C#3', 'F#3'], 1, [5, 2, 1], 94, 0.72],
          [['E2', 'B2', 'E3'], 2, [5, 2, 1], 96, 0.82],
          ...riffTagL_Concert(96),
        ]
      : tier >= 3
      ? [
          [G5, 1, [3, 1], 88, 0.75], [Fs5, 1, [4, 1], 88, 0.75], [E5, 2, [5, 1], 90, 0.82],
          ...riffTagL_Power(90),
        ]
      : [
          ['G2', 1, 3, 80, 0.8], ['F#2', 1, 4, 80, 0.8], ['E2', 2, 5, 82, 0.85],
          ...lhHalfPulse('E2', 78),
        ]),
  ];

  return { label, r: rEvs, l: lEvs };
}

// 8. Kirk Hammett Guitar Solo (Piano Adaptation) — 16 bars (64 beats) in T4, 20 bars (80 beats) in T5!
function makeGuitarSolo(tier) {
  const isMaster = tier >= 5;
  const v = isMaster ? 96 : 90;

  // Bars 1–4: Opening E-minor pentatonic wah cry + blues tritone Bb5 bend
  const phrase1R = isMaster
    ? [
        // Bar 1 (4)
        ['E5', 0.5, 1, v, 0.82], ['G5', 0.5, 2, v + 2, 0.82], ['A5', 0.5, 3, v + 4, 0.82], ['Bb5', 0.5, 4, v + 6, 0.85],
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

  // Bars 5–8: Driving sequential pentatonic lick over F#5 -> G5 -> A5 -> B5
  const phrase2R = isMaster
    ? [
        // Bar 5 (F#5)
        ['F#5', 0.25, 2, v, 0.78], ['A5', 0.25, 3, v + 2, 0.78], ['B5', 0.25, 4, v + 4, 0.78], ['C#6', 0.25, 5, v + 6, 0.78],
        ['B5', 0.5, 4, v + 3, 0.8], ['A5', 0.5, 3, v + 1, 0.8], ['F#5', 0.5, 2, v, 0.8], ['A5', 0.5, 3, v + 2, 0.8], ['F#5', 1, 2, v + 2, 0.85],
        // Bar 6 (G5)
        ['G5', 0.25, 1, v + 2, 0.78], ['B5', 0.25, 3, v + 4, 0.78], ['D6', 0.25, 4, v + 6, 0.78], ['E6', 0.25, 5, v + 8, 0.78],
        ['D6', 0.5, 4, v + 5, 0.8], ['B5', 0.5, 3, v + 3, 0.8], ['G5', 0.5, 1, v + 1, 0.8], ['B5', 0.5, 3, v + 3, 0.8], ['D6', 1, 5, v + 5, 0.86],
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
        ['F#5', 0.5, 2, v, 0.82], ['A5', 0.5, 3, v + 2, 0.82], ['F#5', 1, 2, v + 2, 0.86],
        // Bar 6 (G5)
        ['G5', 0.5, 1, v + 2, 0.82], ['B5', 0.5, 3, v + 4, 0.82], ['D6', 1, 5, v + 6, 0.86],
        ['B5', 0.5, 3, v + 3, 0.82], ['G5', 0.5, 1, v + 1, 0.82], ['D6', 1, 5, v + 4, 0.86],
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
        // Bar 11 (4)
        ['Bb5', 0.5, 4, v + 8, 0.82], ['A5', 0.25, 3, v + 5, 0.78], ['G5', 0.25, 2, v + 4, 0.78],
        ['E5', 0.5, 1, v + 3, 0.8], ['G5', 0.5, 3, v + 4, 0.8],
        ['A5', 0.25, 4, v + 6, 0.78], ['Bb5', 0.25, 5, v + 8, 0.78], ['A5', 0.5, 4, v + 5, 0.8], ['G5', 0.5, 3, v + 4, 0.8], ['E5', 0.5, 1, v + 4, 0.82],
        // Bar 12 (4)
        [['E5', 'B5'], 1, [1, 5], v + 8, 0.84], [['D5', 'A5'], 1, [1, 5], v + 6, 0.84],
        [['B4', 'G5'], 1, [1, 5], v + 6, 0.84], [['A4', 'F#5'], 1, [1, 5], v + 8, 0.86],
      ]
    : [
        // Bar 9 (4)
        ['E4', 0.5, 1, v, 0.82], ['G4', 0.5, 2, v, 0.82], ['A4', 0.5, 3, v + 2, 0.82], ['B4', 0.5, 1, v + 2, 0.82],
        ['D5', 0.5, 2, v + 4, 0.82], ['E5', 0.5, 3, v + 5, 0.84], ['G5', 1, 5, v + 6, 0.86],
        // Bar 10 (4)
        ['B5', 0.5, 5, v + 8, 0.84], ['A5', 0.5, 4, v + 5, 0.82], ['G5', 0.5, 3, v + 4, 0.82], ['E5', 0.5, 1, v + 3, 0.82],
        ['A5', 0.5, 4, v + 6, 0.84], ['G5', 0.5, 3, v + 4, 0.82], ['E5', 1, 1, v + 4, 0.88],
        // Bar 11 (4)
        ['Bb5', 0.5, 4, v + 6, 0.84], ['A5', 0.5, 3, v + 4, 0.82], ['G5', 0.5, 2, v + 3, 0.82], ['E5', 0.5, 1, v + 2, 0.82],
        ['G5', 0.5, 3, v + 4, 0.82], ['F#5', 0.5, 2, v + 3, 0.82], ['E5', 1, 1, v + 4, 0.88],
        // Bar 12 (4)
        ['E5', 1, 5, v + 6, 0.84], ['D5', 1, 4, v + 4, 0.84], ['B4', 1, 2, v + 4, 0.84], ['A4', 1, 1, v + 4, 0.86],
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
    // Bar 15: Heavy syncopated tritone riff climax (4)
    ...riffBarMasterR(v + 4),
    // Bar 16: High octave crash into closing solo descent (4)
    [['G5', 'G6'], 1, [1, 5], v + 10, 0.82], [['F#5', 'F#6'], 1, [1, 5], v + 10, 0.82],
    [['E5', 'E6'], 2, [1, 5], v + 12, 0.88],
  ];

  // Final 4 bars of solo: iconic descending heavy unison turnaround into hushed Prayer Bridge!
  const phrase4R = [
    ...riffBarHeavyR(v + 2),
    ...(isMaster ? riffBarMasterR(v + 4) : riffBarHeavyR(v + 2)),
    ...riffTagHeavyR(v + 6),
    [isMaster ? ['E4', 'B4', 'E5'] : ['E4', 'B4'], 2, isMaster ? [1, 3, 5] : [1, 4], v + 4, 0.85], r(2),
  ];

  const chug = (root, p5, oct) =>
    isMaster ? lhConcertChug(root, p5[1], oct, 92) : lhChug8(root, p5, 86);

  const lEvs = [
    // Phrase 1 (4 bars: Em x4)
    ...chug('E2', E5, 'E3'), ...chug('E2', E5, 'E3'), ...chug('E2', E5, 'E3'), ...chug('E2', E5, 'E3'),
    // Phrase 2 (4 bars: F#5 -> G5 -> A5 -> B5)
    ...chug('F#2', Fs5, 'F#3'), ...chug('G2', G5, 'G3'), ...chug('A2', A5, 'A3'), ...chug('B2', B5, 'B3'),
    // Phrase 3 (4 bars: Em -> G5 -> A5 -> B5)
    ...chug('E2', E5, 'E3'), ...chug('G2', G5, 'G3'), ...chug('A2', A5, 'A3'), ...chug('B2', B5, 'B3'),
    // Extra 4 bars in Tier 5 (Em -> G5 -> Em -> G5/F#5/E5)
    ...(isMaster
      ? [
          ...chug('E2', E5, 'E3'),
          ...chug('G2', G5, 'G3'),
          ...chug('E2', E5, 'E3'),
          [['G2', 'D3', 'G3'], 1, [5, 2, 1], 94, 0.78],
          [['F#2', 'C#3', 'F#3'], 1, [5, 2, 1], 94, 0.78],
          [['E2', 'B2', 'E3'], 2, [5, 2, 1], 96, 0.84],
        ]
      : []),
    // Phrase 4 (4 bars: heavy riff turnaround + sudden drop to silence before Prayer Bridge)
    ...chug('E2', E5, 'E3'),
    ...chug('E2', E5, 'E3'),
    ...(isMaster ? riffTagL_Concert(94) : riffTagL_Power(90)),
    [['E2', 'B2', 'E3'], 2, [5, 2, 1], 92, 0.85], r(2),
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
    // Bars 1–4: Hushed, eerie clean intro arpeggio under "Now I lay me down to sleep..." (p)
    ...riffBarAuthR(56, 0.94),
    ...riffBarAuthR(58, 0.94),
    ...riffBarAuthR(60, 0.94),
    ...riffBarAuthR(62, 0.94),
    // Bars 5–8: "Hush little baby, don't say a word / And never mind that noise you heard" (building mf -> f)
    ['G4', 0.5, 3, 72, 0.84], ['G4', 0.5, 3, 72, 0.84], ['A4', 0.5, 4, 76, 0.84], ['G4', 0.5, 3, 74, 0.84],
    ['F#4', 0.5, 2, 74, 0.84], ['E4', 0.5, 1, 72, 0.84], ['E4', 1, 1, 74, 0.86],
    ['G4', 0.5, 3, 76, 0.84], ['G4', 0.5, 3, 76, 0.84], ['A4', 0.5, 4, 80, 0.84], ['B4', 0.5, 5, 82, 0.84],
    ['A4', 0.5, 4, 78, 0.84], ['G4', 0.5, 3, 76, 0.84], ['E4', 1, 1, 78, 0.86],
    // Bars 7–8: "It's just the beasts under your bed, in your closet, in your head!" (crescendo to ff!)
    ['G4', 0.5, 2, 82, 0.8], ['A4', 0.5, 3, 84, 0.8], ['B4', 0.5, 4, 88, 0.82], ['B4', 0.5, 4, 88, 0.82],
    ['A4', 0.5, 3, 86, 0.8], ['G4', 0.5, 2, 84, 0.8], ['F#4', 1, 1, 86, 0.84],
    ...(tier >= 4
      ? [
          [['F#4', 'C#5'], 0.5, [1, 5], 90, 0.72], [['F#4', 'C#5'], 0.5, [1, 5], 92, 0.72],
          [['G4', 'D5'], 0.5, [1, 5], 94, 0.72], [['A4', 'E5'], 0.5, [1, 5], 96, 0.72],
          [['B4', 'F#5'], 2, [1, 5], 100, 0.88],
        ]
      : [
          ['F#4', 0.5, 2, 86, 0.78], ['F#4', 0.5, 2, 88, 0.78],
          ['G4', 0.5, 3, 90, 0.78], ['A4', 0.5, 4, 92, 0.78],
          ['B4', 2, 5, 96, 0.88],
        ]),
    // Bars 9–12: Explosive riff explosion launching directly into Final Chorus!
    ...(tier >= 5 ? riffBarMasterR(96) : tier >= 4 ? riffBarHeavyR(94) : riffBarAuthR(90, 0.8)),
    ...(tier >= 5 ? riffBarMasterR(98) : tier >= 4 ? riffBarHeavyR(96) : riffBarAuthR(92, 0.8)),
    ...(tier >= 4 ? riffTagHeavyR(98) : riffTagAuthR(94)),
    ...(tier >= 4
      ? [[['B4', 'F#5'], 1, [1, 5], 98, 0.72], [['B4', 'F#5'], 1, [1, 5], 100, 0.72], [['B4', 'D5', 'F#5'], 2, [1, 2, 5], 102, 0.84]]
      : [['B4', 1, 5, 92, 0.78], ['B4', 1, 5, 94, 0.78], ['B4', 2, 5, 96, 0.86]]),
  ];

  const lEvs = [
    // Bars 1–4: Quiet ominous low E pedal
    ...lhWhole('E2', 52), ...lhWhole('E2', 54), ...lhWhole('E2', 56), ...lhWhole('E2', 60),
    // Bars 5–8: Growing pulse -> crashing build
    ...lhHalfPulse('E2', 70),
    ...lhPowerHalf(E5, 78),
    ...(tier >= 4 ? lhChug8('G2', G5, 86) : lhQuarterDrive('G2', G5, 82)),
    ...(tier >= 5
      ? lhConcertChug('B2', 'F#3', 'B3', 94)
      : tier >= 4
      ? lhChug8('B2', B5, 90)
      : lhPowerHalf(B5, 86)),
    // Bars 9–12: Full explosion
    ...(tier >= 5 ? lhConcertChug('E2', 'B2', 'E3', 94) : tier >= 4 ? lhChug8('E2', E5, 90) : lhQuarterDrive('E2', E5, 86)),
    ...(tier >= 5 ? lhConcertChug('E2', 'B2', 'E3', 96) : tier >= 4 ? lhChug8('E2', E5, 92) : lhQuarterDrive('E2', E5, 88)),
    ...(tier >= 5 ? riffTagL_Concert(96) : riffTagL_Power(92)),
    ...(tier >= 5
      ? [['B2', 1, 5, 92, 0.7], [['B2', 'F#3', 'B3'], 1, [5, 2, 1], 96, 0.72], [['B2', 'F#3', 'B3'], 2, [5, 2, 1], 100, 0.84]]
      : [[B5, 1, [3, 1], 90, 0.72], [B5, 1, [3, 1], 92, 0.72], [B5, 2, [3, 1], 96, 0.84]]),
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
        ...riffCleanBarSimpleR(78),
        ...riffCleanBarSimpleR(72),
        ...riffTagSimpleR(76),
        ['E4', 4, 1, 80, 0.96],
      ],
      l: [
        ...lhWhole('E2', 64),
        ...lhWhole('E2', 60),
        ...riffTagL_Simple(66),
        [['E2', 'B2'], 4, [5, 1], 72, 0.96],
      ],
    };
  }

  if (tier === 2) {
    // 8 bars = 32 beats
    return {
      label: 'Outro (Powrót riffu i wyciszenie)',
      r: [
        ...riffBarAuthR(86, 0.82),
        ...riffBarAuthR(86, 0.82),
        ...riffBarAuthR(84, 0.82),
        ...riffTagAuthR(88),
        ...riffBarAuthR(74, 0.9),
        ...riffBarAuthR(64, 0.92),
        ...riffBarAuthR(56, 0.94),
        [['E4', 'B4'], 4, [1, 4], 76, 0.96],
      ],
      l: [
        ...lhHalfPulse('E2', 78),
        ...lhHalfPulse('E2', 78),
        ...lhHalfPulse('E2', 76),
        ...riffTagL_Simple(80),
        ...lhWhole('E2', 66),
        ...lhWhole('E2', 58),
        ...lhWhole('E2', 52),
        [['E2', 'B2', 'E3'], 4, [5, 2, 1], 78, 0.96],
      ],
    };
  }

  if (tier === 3 || tier === 4) {
    // 8 bars = 32 beats (4 heavy reprise + 3 haunting clean fade + final dark chord)
    const heavyR = tier >= 4 ? () => riffBarHeavyR(94) : () => riffBarAuthR(90, 0.8);
    const heavyL = tier >= 4 ? () => lhChug8('E2', E5, 90) : () => lhQuarterDrive('E2', E5, 84);
    return {
      label: 'Outro (Finał i wyciszenie)',
      r: [
        ...heavyR(), ...heavyR(), ...heavyR(),
        ...(tier >= 4 ? riffTagHeavyR(96) : riffTagAuthR(92)),
        ...riffBarAuthR(76, 0.9),
        ...riffBarAuthR(64, 0.92),
        ...riffBarAuthR(54, 0.95),
        [['E4', 'G4', 'B4', 'E5'], 4, [1, 2, 3, 5], 88, 0.98],
      ],
      l: [
        ...heavyL(), ...heavyL(), ...heavyL(),
        ...riffTagL_Power(92),
        ...lhWhole('E2', 66),
        ...lhWhole('E2', 58),
        ...lhWhole('E2', 50),
        [['E2', 'B2', 'E3'], 4, [5, 2, 1], 92, 0.98],
      ],
    };
  }

  // Tier 5 Concert Coda: 12 bars = 48 beats (8 bars thunderous double-riff finale + 3 bars haunting whisper + massive closing Em)
  return {
    label: 'Outro koncertowe i wyciszenie',
    r: [
      ...riffBarMasterR(98), ...riffBarMasterR(98), ...riffBarMasterR(100), ...riffTagHeavyR(102),
      ...riffBarMasterR(96), ...riffBarMasterR(94), ...riffBarHeavyR(90), ...riffTagHeavyR(96),
      ...riffBarAuthR(72, 0.92),
      ...riffBarAuthR(60, 0.94),
      ...riffBarAuthR(50, 0.96),
      [['E4', 'G4', 'B4', 'E5'], 4, [1, 2, 3, 5], 96, 0.98],
    ],
    l: [
      ...lhConcertChug('E2', 'B2', 'E3', 96),
      ...lhConcertChug('E2', 'B2', 'E3', 96),
      ...lhConcertChug('E2', 'B2', 'E3', 98),
      ...riffTagL_Concert(100),
      ...lhConcertChug('E2', 'B2', 'E3', 94),
      ...lhConcertChug('E2', 'B2', 'E3', 90),
      ...lhChug8('E2', E5, 86),
      ...riffTagL_Concert(94),
      ...lhWhole('E2', 64),
      ...lhWhole('E2', 56),
      ...lhWhole('E2', 48),
      [['E2', 'B2', 'E3'], 4, [5, 2, 1], 98, 0.98],
    ],
  };
}

// ── Assemble All 5 Graded Tiers ──────────────────────────────────────────────

const tier1 = assemble([
  makeIntroClean(1, 4),                                     // 4 bars
  makeMainRiff(1, 2, 'Riff główny'),                        // 8 bars
  makeVerse1(1),                                            // 8 bars
  makeChorus(1, 'Refren (Exit light, enter night)'),        // 8 bars
  makeOutro(1),                                             // 4 bars -> 32 bars (~84s)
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
  makeIntroClean(5, 8),                                     // 8 bars (full eerie slow-burn build!)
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
      1: 'Łatwe wejście w Enter Sandman (92 BPM): kultowy riff, Zwrotka 1, Refren „Exit light” i prosty bas po 1 nucie na takt.',
      2: 'Podstawowy aranż (102 BPM): oryginalne arpeggio w Intro, riff główny, Zwrotka 1, Pre-Chorus, Refren i pulsacyjny bas rockowy.',
      3: 'Rozszerzona forma (112 BPM): obie zwrotki, refreny, mostek z modlitwą „Now I lay me down to sleep” i power chordy w lewej ręce.',
      4: 'Pełny utwór (118 BPM, wszystkie 14 sekcji): Intro, narastanie, obie zwrotki, refreny, pełne solo gitarowe Kirka Hammetta, modlitwa i Outro.',
      5: 'Pełna wersja koncertowa (oryginalne 123 BPM): wszystkie 14 sekcji z wirtuozowskim solo szesnastkowym, gęstym palm-mute w basie i refrenami w oktawach.',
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
