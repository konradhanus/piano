/**
 * World Film-Music Arrangement Pack 1 (Casio LK-280, C2–C7, MIDI 36–96).
 *
 * Covers:
 *  - mancini-rozowa-pantera   (The Pink Panther Theme — e-moll, 4/4)
 *  - zimmer-interstellar      (Cornfield Chase — a-moll, 3/4)
 *  - tiersen-comptine-amelia  (Comptine d'un autre été — e-moll, 4/4)
 *  - williams-harry-potter    (Hedwig's Theme — e-moll, 3/4)
 */

// ── Pink Panther idiomatic jazz-noir LH helpers (exact 4 beats per bar) ──────

/** Iconic sneaky Em → Em(b6) two-beat staccato ostinato bar (4 beats). */
function pantherVampBar(vel = 76) {
  return [
    ['E2', 1, 5, vel, 0.65],
    [['B2', 'G3'], 1, [2, 1], vel - 8, 0.5],
    ['E2', 1, 5, vel - 2, 0.65],
    [['C3', 'G3'], 1, [2, 1], vel - 8, 0.5],
  ];
}

/** Richer 3-note noir vamp with crisp chromatic tension (4 beats). */
function pantherVampRichBar(vel = 78) {
  return [
    ['E2', 1, 5, vel, 0.65],
    [['B2', 'D3', 'G3'], 1, [4, 2, 1], vel - 6, 0.48],
    ['E2', 1, 5, vel - 2, 0.65],
    [['C3', 'E3', 'G3'], 1, [4, 2, 1], vel - 6, 0.48],
  ];
}

/** Repeat a single 4-beat LH bar builder `count` times. */
function repeatBar(barFn, count) {
  const out = [];
  for (let i = 0; i < count; i++) out.push(...barFn());
  return out;
}

// ── Blueprint Pack ───────────────────────────────────────────────────────────

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Henry Mancini — Różowa Pantera (The Pink Panther Theme)
  // ═══════════════════════════════════════════════════════════════════════════
  'mancini-rozowa-pantera': {
    defaultTier: 2,
    style: 'stride',
    tierBpms: { 1: 92, 2: 104, 3: 112, 4: 116, 5: 120 },
    tierDescriptions: {
      1: 'Skradający się wstęp i główny motyw A z prostym basem na początek każdego taktu.',
      2: 'Kultowy, pulsacyjny bas Manciniego i oba zdania tematu głównego z bluesowym zejściem.',
      3: 'Rozszerzona wersja z jazzową wariacją, dwudźwiękami w prawej ręce i cichym finałem.',
      4: 'Pełny utwór filmowy: wstęp, tematy, zadymiony mostek jazzowy, finał w oktawach i koda.',
      5: 'Pełna aranżacja koncertowa z wirtuozowską improwizacją solo, kroczącym basem i pełnymi akordami.',
    },
    forms: {
      1: [
        { part: 'intro', label: 'Skradający się wstęp', intensity: 0 },
        { part: 'verse1', label: 'Temat główny A', intensity: 0 },
      ],
      2: [
        { part: 'intro', label: 'Skradający się wstęp', intensity: 0 },
        { part: 'verse1', label: 'Temat główny A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B (kulminacja)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Skradający się wstęp', intensity: 0 },
        { part: 'verse1', label: 'Temat główny A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B (kulminacja)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja jazzowa', intensity: 2 },
        { part: 'outro', label: 'Finał na palcach', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Skradający się wstęp', intensity: 0 },
        { part: 'verse1', label: 'Temat główny A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B (kulminacja)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja jazzowa', intensity: 2 },
        { part: 'bridge', label: 'Mostek noir', intensity: 2 },
        { part: 'chorusFinal', label: 'Temat finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda jazzowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Temat główny A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B (kulminacja)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja jazzowa', intensity: 2 },
        { part: 'bridge', label: 'Mostek noir', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe (blues-jazz)', intensity: 2 },
        { part: 'chorus1', label: 'Powrót tematu B', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda na palcach', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars = 16 beats
      intro: {
        label: 'Skradający się wstęp',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['B7', 2],
        ],
        left: [
          ...repeatBar(() => pantherVampBar(74), 3),
          ['E2', 1, 5, 74, 0.6],
          [['B2', 'G3'], 1, [2, 1], 66, 0.5],
          ['B2', 1, 4, 78, 0.55],
          [['D#3', 'A3'], 1, [2, 1], 72, 0.45],
        ],
        right: [
          // Bar 1 (4)
          [null, 2], ['D#4', 0.5, 2, 74, 0.65], ['E4', 1, 3, 82, 0.5], [null, 0.5],
          // Bar 2 (4)
          [null, 1], ['F#4', 0.5, 3, 76, 0.65], ['G4', 1, 4, 84, 0.5], [null, 1.5],
          // Bar 3 (4)
          [null, 0.5], ['D#4', 0.5, 2, 78, 0.65], ['E4', 0.5, 3, 84, 0.55], [null, 0.5],
          ['F#4', 0.5, 3, 80, 0.65], ['G4', 0.5, 4, 86, 0.55], ['B4', 1, 5, 88, 0.45],
          // Bar 4 (4)
          [null, 1], ['Bb4', 0.5, 4, 82, 0.55], ['A4', 0.5, 3, 78, 0.6],
          ['G4', 0.5, 2, 76, 0.6], ['F#4', 0.5, 2, 80, 0.55], [null, 1],
        ],
      },

      // 4 bars = 16 beats (Theme A1, ending cleanly on E4 for Tier 1)
      verse1: {
        label: 'Temat główny A',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['Am7', 2], ['B7', 2],
          ['Em', 2], ['Cmaj7', 2],
        ],
        left: [
          ...pantherVampRichBar(78),
          ...pantherVampRichBar(78),
          ['A2', 1, 5, 78, 0.65], [['E3', 'G3', 'C4'], 1, [4, 2, 1], 70, 0.5],
          ['B2', 1, 4, 80, 0.65], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 72, 0.5],
          ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.5],
          ['E2', 1, 5, 74, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.5],
        ],
        right: [
          // Bar 1 (4)
          ['D#4', 0.5, 2, 82, 0.7], ['E4', 0.5, 3, 88, 0.6], [null, 1],
          ['F#4', 0.5, 3, 82, 0.7], ['G4', 0.5, 4, 88, 0.6], [null, 1],
          // Bar 2 (4)
          ['D#4', 0.5, 2, 82, 0.7], ['E4', 0.5, 3, 88, 0.6], [null, 0.5],
          ['F#4', 0.5, 3, 82, 0.7], ['G4', 0.5, 4, 88, 0.65], ['C5', 0.5, 5, 92, 0.65], ['B4', 1, 4, 90, 0.75],
          // Bar 3 (4)
          ['E4', 0.5, 1, 84, 0.7], ['G4', 0.5, 2, 86, 0.7], ['B4', 1, 4, 90, 0.7], ['Bb4', 2, 3, 94, 0.85],
          // Bar 4 (4)
          ['A4', 0.5, 2, 86, 0.75], ['G4', 0.5, 1, 84, 0.75],
          ['E4', 0.5, 2, 82, 0.7], ['D4', 0.5, 1, 80, 0.7], ['E4', 2, 2, 88, 0.8],
        ],
      },

      // 8 bars = 32 beats (Theme A2 climbing to E5-D#5 + blues shake resolution)
      chorus1: {
        label: 'Temat B (kulminacja)',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['B7', 2],
          ['B7', 4],
          ['Am7', 2], ['C7', 2],
          ['B7', 2], ['Em', 2],
          ['Am7', 2], ['B7', 2],
          ['Em', 4],
        ],
        left: [
          ...pantherVampRichBar(78),
          ...pantherVampRichBar(78),
          // Bar 3: Em -> B7
          ['E2', 1, 5, 80, 0.65], [['B2', 'G3'], 1, [2, 1], 72, 0.5],
          ['B2', 1, 4, 82, 0.65], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 74, 0.5],
          // Bar 4: B7 suspense + pickup
          ['B2', 1, 4, 80, 0.65], [['F#3', 'A3'], 1, [2, 1], 70, 0.5],
          ['B2', 1, 4, 78, 0.6], ['A2', 1, 5, 76, 0.6],
          // Bar 5: Am7 -> C7
          ['A2', 1, 5, 82, 0.65], [['E3', 'G3', 'C4'], 1, [4, 2, 1], 74, 0.5],
          ['C3', 1, 3, 82, 0.65], [['G3', 'Bb3', 'E4'], 1, [4, 2, 1], 74, 0.5],
          // Bar 6: B7 -> Em
          ['B2', 1, 4, 80, 0.65], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 72, 0.5],
          ['E2', 1, 5, 80, 0.65], [['B2', 'G3'], 1, [2, 1], 70, 0.5],
          // Bar 7: Am7 -> B7 turnaround
          ['A2', 1, 5, 80, 0.65], [['E3', 'G3'], 1, [2, 1], 72, 0.5],
          ['B2', 1, 4, 82, 0.65], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 74, 0.5],
          // Bar 8: Em
          [['E2', 'B2', 'E3'], 3, [5, 2, 1], 84, 0.85], [null, 1],
        ],
        right: [
          // Bar 1 (4)
          ['D#4', 0.5, 1, 82, 0.7], ['E4', 0.5, 2, 88, 0.6], [null, 1],
          ['F#4', 0.5, 3, 82, 0.7], ['G4', 0.5, 4, 88, 0.6], [null, 1],
          // Bar 2 (4)
          ['D#4', 0.5, 1, 82, 0.7], ['E4', 0.5, 2, 88, 0.6], [null, 0.5],
          ['F#4', 0.5, 2, 84, 0.7], ['G4', 0.5, 3, 88, 0.65], ['C5', 0.5, 5, 92, 0.65], ['B4', 1, 4, 90, 0.75],
          // Bar 3 (4)
          ['G4', 0.5, 2, 86, 0.7], ['B4', 0.5, 3, 90, 0.7], ['E5', 1, 5, 98, 0.75], ['D#5', 2, 4, 96, 0.85],
          // Bar 4 (4)
          [null, 1], ['E5', 0.5, 5, 92, 0.75], ['D5', 0.5, 4, 90, 0.75],
          ['B4', 0.5, 2, 88, 0.75], ['A4', 0.5, 1, 86, 0.75], ['G4', 0.5, 2, 84, 0.75], ['E4', 0.5, 1, 82, 0.75],
          // Bar 5 (4) — iconic Bb-A blues shake
          ['Bb4', 0.5, 4, 92, 0.7], ['A4', 0.5, 3, 86, 0.7], ['Bb4', 0.5, 4, 92, 0.7], ['A4', 0.5, 3, 86, 0.7],
          ['Bb4', 0.5, 4, 92, 0.7], ['A4', 0.5, 3, 86, 0.7], ['G4', 0.5, 2, 84, 0.7], ['E4', 0.5, 1, 82, 0.7],
          // Bar 6 (4)
          ['D4', 0.5, 1, 82, 0.7], ['E4', 1.5, 2, 88, 0.75], [null, 1],
          ['D#4', 0.5, 1, 82, 0.7], ['E4', 0.5, 2, 86, 0.65],
          // Bar 7 (4)
          ['G4', 0.5, 2, 86, 0.7], ['B4', 0.5, 4, 90, 0.7], ['Bb4', 1, 3, 92, 0.7],
          ['A4', 0.5, 2, 86, 0.75], ['G4', 0.5, 1, 84, 0.75], ['E4', 0.5, 2, 82, 0.7], ['D4', 0.5, 1, 80, 0.7],
          // Bar 8 (4)
          ['E4', 3, 2, 90, 0.85], [null, 1],
        ],
      },

      // 8 bars = 32 beats (Developed syncopated stealth variation + walking bass)
      verse2: {
        label: 'Wariacja jazzowa',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Em', 2], ['Cmaj7', 2],
          ['Em7', 2], ['E7', 2],
          ['Am7', 2], ['D7', 2],
          ['Gmaj7', 2], ['B7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['F#m7b5', 2], ['B7', 2],
          ['Em', 2], ['C7', 2],
          ['B7', 2], ['Em', 2],
        ],
        left: [
          // Bar 1: walking Em -> Cmaj7
          ['E2', 1, 5, 78, 0.75], ['G2', 1, 3, 74, 0.75], ['C3', 1, 1, 78, 0.75], ['B2', 1, 2, 74, 0.75],
          // Bar 2: Em7 -> E7
          ['E2', 1, 5, 78, 0.75], ['D3', 1, 1, 74, 0.75], ['E2', 1, 5, 80, 0.75], ['G#2', 1, 4, 78, 0.75],
          // Bar 3: Am7 -> D7
          ['A2', 1, 5, 80, 0.75], ['C3', 1, 3, 74, 0.75], ['D3', 1, 2, 80, 0.75], ['C3', 1, 3, 74, 0.75],
          // Bar 4: Gmaj7 -> B7
          ['G2', 1, 5, 78, 0.75], ['B2', 1, 3, 74, 0.75], ['B2', 1, 4, 80, 0.75], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 74, 0.5],
          // Bar 5: Em -> Cmaj7
          ['E2', 1, 5, 78, 0.75], ['F#2', 1, 4, 74, 0.75], ['C3', 1, 1, 78, 0.75], ['G2', 1, 3, 74, 0.75],
          // Bar 6: F#m7b5 -> B7
          ['F#2', 1, 5, 80, 0.75], ['A2', 1, 3, 76, 0.75], ['B2', 1, 4, 82, 0.75], ['D#3', 1, 2, 78, 0.75],
          // Bar 7: Em -> C7
          ['E2', 1, 5, 80, 0.75], ['G2', 1, 3, 76, 0.75], ['C3', 1, 1, 80, 0.75], [['G3', 'Bb3'], 1, [2, 1], 74, 0.5],
          // Bar 8: B7 -> Em
          ['B2', 1, 4, 82, 0.7], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 76, 0.5],
          ['E2', 1, 5, 82, 0.7], [['B2', 'G3'], 1, [2, 1], 72, 0.55],
        ],
        right: [
          // Bar 1 (4)
          [null, 0.5], ['D#5', 0.5, 2, 86, 0.7], ['E5', 1, 3, 92, 0.6],
          ['C5', 0.5, 1, 84, 0.7], ['B4', 0.5, 2, 86, 0.7], ['G4', 1, 1, 84, 0.55],
          // Bar 2 (4)
          ['F#4', 0.5, 2, 84, 0.7], ['G4', 0.5, 3, 88, 0.7], ['B4', 0.5, 4, 90, 0.7], ['D5', 0.5, 5, 92, 0.7],
          ['G#4', 0.5, 1, 84, 0.7], ['B4', 0.5, 2, 88, 0.7], ['D5', 1, 4, 92, 0.65],
          // Bar 3 (4)
          ['C5', 1, 3, 92, 0.75], ['E5', 0.5, 5, 94, 0.7], ['D5', 0.5, 4, 90, 0.7],
          ['C5', 1, 3, 90, 0.7], ['A4', 0.5, 1, 84, 0.7], ['C5', 0.5, 3, 88, 0.7],
          // Bar 4 (4)
          ['B4', 1.5, 2, 92, 0.8], ['G4', 0.5, 1, 84, 0.7], ['F#4', 1, 1, 86, 0.65], ['A4', 1, 2, 90, 0.55],
          // Bar 5 (4)
          ['D#5', 0.5, 2, 88, 0.7], ['E5', 0.5, 3, 94, 0.65], [null, 0.5], ['F#5', 0.5, 4, 92, 0.7],
          ['G5', 1, 5, 96, 0.65], ['E5', 0.5, 3, 90, 0.7], ['C5', 0.5, 1, 86, 0.7],
          // Bar 6 (4)
          ['C5', 0.5, 2, 88, 0.7], ['B4', 0.5, 1, 86, 0.7], ['A4', 1, 1, 88, 0.7],
          ['F#5', 0.5, 5, 94, 0.7], ['D#5', 0.5, 4, 90, 0.7], ['B4', 1, 2, 88, 0.65],
          // Bar 7 (4)
          ['E5', 0.5, 4, 92, 0.7], ['D5', 0.5, 3, 88, 0.7], ['B4', 0.5, 1, 86, 0.7], ['G4', 0.5, 1, 84, 0.7],
          ['Bb4', 1, 3, 94, 0.75], ['G4', 0.5, 2, 86, 0.7], ['E4', 0.5, 1, 84, 0.7],
          // Bar 8 (4)
          ['F#4', 1, 2, 88, 0.65], ['D#4', 0.5, 1, 82, 0.7], ['B4', 0.5, 4, 90, 0.65], ['E4', 2, 1, 90, 0.8],
        ],
      },

      // 8 bars = 32 beats (Smoky jazz-noir B-section: cycle of fifths Am7-D7-Gmaj7-Cmaj7-F#m7b5-B7-Em7-B7)
      bridge: {
        label: 'Mostek noir',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Am7', 4],
          ['D7', 4],
          ['Gmaj7', 4],
          ['Cmaj7', 4],
          ['F#m7b5', 4],
          ['B7', 4],
          ['Em7', 4],
          ['B7', 4],
        ],
        left: [
          // Bar 1: Am7
          ['A2', 1, 5, 80, 0.75], [['E3', 'G3', 'C4'], 1, [4, 2, 1], 72, 0.65], ['C3', 1, 3, 76, 0.75], [['E3', 'G3'], 1, [2, 1], 70, 0.6],
          // Bar 2: D7
          ['D3', 1, 5, 80, 0.75], [['F#3', 'A3', 'C4'], 1, [4, 2, 1], 72, 0.65], ['A2', 1, 5, 76, 0.75], [['F#3', 'C4'], 1, [2, 1], 70, 0.6],
          // Bar 3: Gmaj7
          ['G2', 1, 5, 80, 0.75], [['D3', 'F#3', 'B3'], 1, [4, 2, 1], 72, 0.65], ['B2', 1, 3, 76, 0.75], [['D3', 'F#3'], 1, [2, 1], 70, 0.6],
          // Bar 4: Cmaj7
          ['C3', 1, 4, 80, 0.75], [['G3', 'B3', 'E4'], 1, [4, 2, 1], 72, 0.65], ['G2', 1, 5, 76, 0.75], [['E3', 'B3'], 1, [2, 1], 70, 0.6],
          // Bar 5: F#m7b5
          ['F#2', 1, 5, 82, 0.75], [['C3', 'E3', 'A3'], 1, [4, 2, 1], 74, 0.65], ['A2', 1, 3, 78, 0.75], [['C3', 'E3'], 1, [2, 1], 72, 0.6],
          // Bar 6: B7
          ['B2', 1, 4, 82, 0.75], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 76, 0.65], ['F#2', 1, 5, 78, 0.75], [['A2', 'D#3'], 1, [2, 1], 74, 0.6],
          // Bar 7: Em7
          ['E2', 1, 5, 80, 0.75], [['B2', 'D3', 'G3'], 1, [4, 2, 1], 72, 0.65], ['G2', 1, 3, 76, 0.75], [['B2', 'D3'], 1, [2, 1], 70, 0.6],
          // Bar 8: B7 dramatic tension swell
          ['B2', 1, 4, 84, 0.7], [['F#3', 'A3', 'D#4'], 1.5, [4, 2, 1], 78, 0.55],
          ['B2', 0.5, 4, 80, 0.6], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 82, 0.5],
        ],
        right: [
          // Bar 1 (4)
          ['E5', 1.5, 4, 92, 0.85], ['C5', 0.5, 2, 86, 0.8], ['G5', 1, 5, 96, 0.85], ['E5', 1, 4, 90, 0.85],
          // Bar 2 (4)
          ['F#5', 1.5, 5, 94, 0.85], ['D5', 0.5, 3, 88, 0.8], ['C5', 1, 2, 88, 0.8], ['A4', 1, 1, 86, 0.8],
          // Bar 3 (4)
          ['D5', 1.5, 4, 92, 0.85], ['B4', 0.5, 2, 86, 0.8], ['F#5', 1, 5, 96, 0.85], ['D5', 1, 4, 90, 0.85],
          // Bar 4 (4)
          ['E5', 1.5, 5, 94, 0.85], ['C5', 0.5, 3, 88, 0.8], ['B4', 1, 2, 88, 0.8], ['G4', 1, 1, 86, 0.8],
          // Bar 5 (4)
          ['C5', 1, 3, 92, 0.8], ['E5', 1, 5, 96, 0.8], ['D5', 0.5, 4, 90, 0.75], ['C5', 0.5, 3, 88, 0.75], ['A4', 1, 1, 88, 0.8],
          // Bar 6 (4)
          ['B4', 1, 2, 92, 0.8], ['D#5', 1, 3, 94, 0.8], ['F#5', 1.5, 5, 98, 0.85], ['A5', 0.5, 5, 100, 0.75],
          // Bar 7 (4)
          ['G5', 1.5, 5, 96, 0.85], ['E5', 0.5, 3, 90, 0.8], ['D5', 1, 2, 88, 0.8], ['B4', 1, 1, 86, 0.8],
          // Bar 8 (4)
          ['F#5', 1, 4, 96, 0.75], ['E5', 0.5, 3, 90, 0.7], ['D#5', 1.5, 2, 96, 0.8], ['B4', 1, 1, 88, 0.65],
        ],
      },

      // 8 bars = 32 beats (Virtuosic bebop/blues jazz-piano solo + driving walking bass)
      solo: {
        label: 'Solo fortepianowe (blues-jazz)',
        preserveLeft: true,
        preserveRight: true,
        style: 'stride',
        chords: [
          ['Em7', 4],
          ['Cmaj7', 4],
          ['Em7', 4],
          ['E7', 4],
          ['Am7', 4],
          ['D7', 4],
          ['C7', 2], ['B7', 2],
          ['Em', 2], ['B7', 2],
        ],
        left: [
          // Bar 1: Em7
          ['E2', 1, 5, 84, 0.75], ['G2', 1, 3, 78, 0.75], ['B2', 1, 2, 80, 0.75], ['D3', 1, 1, 78, 0.75],
          // Bar 2: Cmaj7
          ['C3', 1, 1, 84, 0.75], ['B2', 1, 2, 78, 0.75], ['G2', 1, 4, 80, 0.75], ['F#2', 1, 4, 78, 0.75],
          // Bar 3: Em7
          ['E2', 1, 5, 84, 0.75], ['F#2', 1, 4, 78, 0.75], ['G2', 1, 3, 80, 0.75], ['B2', 1, 2, 78, 0.75],
          // Bar 4: E7
          ['E2', 1, 5, 84, 0.75], ['G#2', 1, 4, 80, 0.75], ['B2', 1, 2, 80, 0.75], ['D3', 1, 1, 82, 0.75],
          // Bar 5: Am7
          ['A2', 1, 5, 84, 0.75], ['C3', 1, 3, 78, 0.75], ['E3', 1, 1, 80, 0.75], ['G3', 1, 1, 80, 0.75],
          // Bar 6: D7
          ['D3', 1, 3, 84, 0.75], ['F#3', 1, 1, 80, 0.75], ['A2', 1, 5, 80, 0.75], ['C3', 1, 3, 80, 0.75],
          // Bar 7: C7 -> B7
          ['C3', 1, 3, 86, 0.7], ['G3', 1, 1, 80, 0.7], ['B2', 1, 4, 86, 0.7], ['F#3', 1, 1, 82, 0.7],
          // Bar 8: Em -> B7
          ['E2', 1, 5, 86, 0.7], [['B2', 'G3'], 1, [2, 1], 78, 0.5], ['B2', 1, 4, 86, 0.7], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 82, 0.5],
        ],
        right: [
          // Bar 1 (4): rising E blues-bebop enclosure
          ['D#5', 0.25, 2, 90], ['E5', 0.25, 3, 96], ['G5', 0.5, 4, 98],
          ['A5', 0.25, 5, 96], ['Bb5', 0.25, 5, 100], ['B5', 0.5, 5, 102],
          ['A5', 0.5, 4, 94], ['G5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['D5', 0.5, 1, 88],
          // Bar 2 (4): sparkling Cmaj7 upper color
          ['E5', 0.5, 2, 94], ['G5', 0.5, 3, 96], ['B5', 0.5, 4, 100], ['D6', 0.5, 5, 104],
          ['C6', 0.5, 4, 98], ['B5', 0.5, 3, 94], ['G5', 0.5, 2, 92], ['E5', 0.5, 1, 90],
          // Bar 3 (4): syncopated blue-note lick
          ['D#5', 0.5, 1, 92], ['E5', 0.5, 2, 98], ['Bb5', 0.5, 5, 102], ['A5', 0.25, 4, 94], ['G5', 0.25, 3, 92],
          ['E5', 0.5, 2, 94], ['G5', 0.5, 3, 96], ['B5', 1, 5, 102, 0.7],
          // Bar 4 (4): E7 altered cascade
          ['G#5', 0.5, 3, 96], ['B5', 0.5, 4, 100], ['D6', 0.5, 5, 104], ['F6', 0.5, 5, 106],
          ['E6', 0.5, 5, 104], ['D6', 0.5, 4, 98], ['B5', 0.5, 3, 94], ['G#5', 0.5, 2, 92],
          // Bar 5 (4): Am7 rapid turnaround run
          ['A5', 0.5, 3, 98], ['C6', 0.5, 4, 102], ['E6', 0.5, 5, 106], ['D6', 0.25, 4, 98], ['C6', 0.25, 3, 96],
          ['B5', 0.5, 2, 94], ['A5', 0.5, 1, 92], ['G5', 0.5, 2, 92], ['E5', 0.5, 1, 90],
          // Bar 6 (4): D7 double-time flourish
          ['F#5', 0.5, 2, 96], ['A5', 0.5, 3, 100], ['C6', 0.5, 4, 102], ['Eb6', 0.5, 5, 104],
          ['D6', 0.5, 4, 100], ['C6', 0.5, 3, 96], ['A5', 0.5, 2, 92], ['F#5', 0.5, 1, 90],
          // Bar 7 (4): tritone-style C7 -> B7 blues crunch
          ['Bb5', 0.5, 5, 104], ['A5', 0.25, 4, 96], ['G5', 0.25, 3, 94], ['E5', 0.5, 2, 92], ['G5', 0.5, 3, 94],
          ['F#5', 0.5, 2, 98], ['D#5', 0.5, 1, 94], ['A5', 0.5, 4, 102], ['F#5', 0.5, 2, 96],
          // Bar 8 (4): crisp dyad punch + sneaky pickup
          [['B4', 'G5'], 1, [1, 5], 102, 0.55], ['E5', 0.5, 3, 94], ['D5', 0.5, 2, 92],
          [['A4', 'F#5'], 1, [1, 5], 104, 0.55], ['D#5', 0.5, 2, 92], ['E5', 0.5, 3, 96],
        ],
      },

      // 8 bars = 32 beats (Triumphant octave-higher finale)
      chorusFinal: {
        label: 'Wielki finał',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['B7', 2],
          ['B7', 4],
          ['Am7', 2], ['C7', 2],
          ['B7', 2], ['Em', 2],
          ['Am7', 2], ['B7', 2],
          ['Em', 4],
        ],
        left: [
          // Bar 1-2: punchy octave-bass noir vamp
          [['E2', 'E3'], 1, [5, 1], 88, 0.6], [['B2', 'D3', 'G3'], 1, [4, 2, 1], 80, 0.5],
          [['E2', 'E3'], 1, [5, 1], 86, 0.6], [['C3', 'E3', 'G3'], 1, [4, 2, 1], 80, 0.5],
          [['E2', 'E3'], 1, [5, 1], 88, 0.6], [['B2', 'D3', 'G3'], 1, [4, 2, 1], 80, 0.5],
          [['E2', 'E3'], 1, [5, 1], 86, 0.6], [['C3', 'E3', 'G3'], 1, [4, 2, 1], 80, 0.5],
          // Bar 3: Em -> B7
          [['E2', 'E3'], 1, [5, 1], 90, 0.6], [['B2', 'G3'], 1, [2, 1], 82, 0.5],
          [['B2', 'B3'], 1, [5, 1], 92, 0.6], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 84, 0.5],
          // Bar 4: B7 big band stops
          [['B2', 'F#3'], 1, [5, 1], 90, 0.55], [null, 1],
          [['B2', 'F#3'], 1, [5, 1], 88, 0.55], ['A2', 1, 5, 84, 0.6],
          // Bar 5: Am7 -> C7
          [['A2', 'E3'], 1, [5, 1], 90, 0.6], [['G3', 'C4', 'E4'], 1, [4, 2, 1], 82, 0.5],
          [['C3', 'G3'], 1, [5, 1], 92, 0.6], [['G3', 'Bb3', 'E4'], 1, [4, 2, 1], 84, 0.5],
          // Bar 6: B7 -> Em
          [['B2', 'F#3'], 1, [5, 1], 92, 0.6], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 84, 0.5],
          [['E2', 'E3'], 1, [5, 1], 90, 0.6], [['B2', 'D3', 'G3'], 1, [4, 2, 1], 82, 0.5],
          // Bar 7: Am7 -> B7
          [['A2', 'E3'], 1, [5, 1], 90, 0.6], [['E3', 'G3', 'C4'], 1, [4, 2, 1], 84, 0.5],
          [['B2', 'F#3'], 1, [5, 1], 94, 0.6], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 88, 0.5],
          // Bar 8: Em triumphant resolution
          [['E2', 'B2', 'E3'], 3, [5, 2, 1], 96, 0.85], [null, 1],
        ],
        right: [
          // Bar 1 (4)
          ['D#5', 0.5, 1, 94, 0.7], ['E5', 0.5, 2, 100, 0.6], [null, 1],
          ['F#5', 0.5, 3, 94, 0.7], ['G5', 0.5, 4, 100, 0.6], [null, 1],
          // Bar 2 (4)
          ['D#5', 0.5, 1, 94, 0.7], ['E5', 0.5, 2, 100, 0.6], [null, 0.5],
          ['F#5', 0.5, 2, 96, 0.7], ['G5', 0.5, 3, 100, 0.65], ['C6', 0.5, 5, 106, 0.65], ['B5', 1, 4, 104, 0.75],
          // Bar 3 (4)
          ['G5', 0.5, 2, 98, 0.7], ['B5', 0.5, 3, 102, 0.7], ['E6', 1, 5, 112, 0.75], ['D#6', 2, 4, 110, 0.85],
          // Bar 4 (4)
          [null, 1], ['E6', 0.5, 5, 106, 0.75], ['D6', 0.5, 4, 102, 0.75],
          ['B5', 0.5, 2, 100, 0.75], ['A5', 0.5, 1, 98, 0.75], ['G5', 0.5, 2, 96, 0.75], ['E5', 0.5, 1, 94, 0.75],
          // Bar 5 (4)
          ['Bb5', 0.5, 4, 106, 0.7], ['A5', 0.5, 3, 100, 0.7], ['Bb5', 0.5, 4, 106, 0.7], ['A5', 0.5, 3, 100, 0.7],
          ['G5', 1, 2, 102, 0.7], ['E5', 1, 1, 98, 0.7],
          // Bar 6 (4)
          ['D5', 0.5, 1, 94, 0.7], ['E5', 1.5, 2, 102, 0.75], ['G5', 1, 3, 100, 0.7], ['B5', 1, 5, 104, 0.7],
          // Bar 7 (4)
          ['C6', 1, 5, 106, 0.75], ['B5', 0.5, 4, 100, 0.7], ['A5', 0.5, 3, 98, 0.7],
          ['F#5', 1, 2, 102, 0.7], ['D#5', 0.5, 1, 96, 0.7], ['B4', 0.5, 1, 94, 0.7],
          // Bar 8 (4)
          ['E5', 3, 3, 108, 0.85], [null, 1],
        ],
      },

      // 4 bars = 16 beats (Tiptoeing sneaky coda with crisp Em stinger)
      outro: {
        label: 'Koda na palcach',
        preserveLeft: true,
        style: 'stride',
        chords: [
          ['Em', 2], ['Cmaj7', 2],
          ['Em', 2], ['Cmaj7', 2],
          ['Am7', 2], ['B7', 2],
          ['Em', 4],
        ],
        left: [
          ...pantherVampBar(72),
          ...pantherVampBar(68),
          ['A2', 1, 5, 70, 0.6], [['E3', 'G3'], 1, [2, 1], 62, 0.45],
          ['B2', 1, 4, 72, 0.6], [['F#3', 'A3', 'D#4'], 1, [4, 2, 1], 66, 0.45],
          [['E2', 'B2', 'E3'], 3, [5, 2, 1], 80, 0.85], [null, 1],
        ],
        right: [
          // Bar 1 (4)
          ['D#4', 0.5, 2, 74, 0.65], ['E4', 1, 3, 80, 0.5], [null, 0.5],
          ['F#4', 0.5, 3, 74, 0.65], ['G4', 1, 4, 80, 0.5], [null, 0.5],
          // Bar 2 (4)
          [null, 1], ['D#5', 0.5, 2, 72, 0.65], ['E5', 0.5, 3, 78, 0.5],
          ['Bb5', 0.5, 5, 80, 0.55], ['A5', 0.5, 4, 74, 0.6], ['G5', 1, 3, 72, 0.5],
          // Bar 3 (4)
          ['E5', 0.5, 3, 72, 0.65], ['D5', 0.5, 2, 70, 0.65], ['C5', 1, 1, 70, 0.6],
          ['B4', 1, 2, 74, 0.55], ['D#4', 0.5, 1, 72, 0.65], ['B4', 0.5, 4, 76, 0.5],
          // Bar 4 (4)
          ['E4', 2, 2, 82, 0.75], ['E5', 1, 5, 88, 0.4], [null, 1],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Hans Zimmer — Interstellar (Cornfield Chase)
  // ═══════════════════════════════════════════════════════════════════════════
  'zimmer-interstellar': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 86, 2: 98, 3: 106, 4: 108, 5: 112 },
    tierDescriptions: {
      1: 'Spokojny, kosmiczny puls wstępny z prostym basem w metrum 3/4.',
      2: 'Kultowy motyw ósemkowy A–E, B–E oraz śpiewne rozwinięcie w wyższym rejestrze.',
      3: 'Rozszerzona forma z narastającym ostinatem, wstępem i wyciszającą kodą.',
      4: 'Pełny utwór filmowy: wstęp, motyw główny, mostek kosmiczny, finał i powrót w ciszę.',
      5: 'Pełna wersja koncertowa z szesnastkową kulminacją arpeggiową i organowym finałem w oktawach.',
    },
    forms: {
      1: [
        { part: 'intro', label: 'Kosmiczny puls (wstęp)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Motyw zegarowy (A–E, B–E)', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie liryczne', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Kosmiczny puls (wstęp)', intensity: 0 },
        { part: 'base1', label: 'Motyw zegarowy (A–E, B–E)', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie liryczne', intensity: 2 },
        { part: 'verse2', label: 'Narastające ostinato', intensity: 2 },
        { part: 'outro', label: 'Powrót w ciszę', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Kosmiczny puls (wstęp)', intensity: 0 },
        { part: 'base1', label: 'Motyw zegarowy (A–E, B–E)', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie liryczne', intensity: 2 },
        { part: 'verse2', label: 'Narastające ostinato', intensity: 2 },
        { part: 'bridge', label: 'Mostek kosmiczny', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał organowy', intensity: 3 },
        { part: 'outro', label: 'Koda (w głębię przestrzeni)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Motyw zegarowy (A–E, B–E)', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie liryczne', intensity: 2 },
        { part: 'verse2', label: 'Narastające ostinato', intensity: 2 },
        { part: 'bridge', label: 'Mostek kosmiczny', intensity: 2 },
        { part: 'solo', label: 'Kulminacja arpeggiowa', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał organowy', intensity: 3 },
        { part: 'base1', label: 'Wspomnienie motywu', intensity: 1 },
        { part: 'outro', label: 'Koda (cisza gwiazd)', intensity: 0 },
      ],
    },
    parts: {
      // 8 bars of 3/4 = 24 beats (Delicate ticking motif awakening)
      intro: {
        label: 'Kosmiczny puls (wstęp)',
        style: 'waltz',
        chords: [
          ['Fmaj7', 3], ['Fmaj7', 3],
          ['G', 3], ['G', 3],
          ['Am', 3], ['Am', 3],
          ['G', 3], ['G', 3],
        ],
        right: [
          // Bars 1-2: Fmaj7 (6)
          ['A4', 1, 1, 68, 0.92], ['E5', 1, 5, 72, 0.92], ['A4', 1, 1, 66, 0.92],
          ['E5', 1, 5, 72, 0.92], ['A4', 1, 1, 68, 0.92], ['E5', 1, 5, 74, 0.92],
          // Bars 3-4: G (6)
          ['B4', 1, 2, 70, 0.92], ['E5', 1, 5, 74, 0.92], ['B4', 1, 2, 68, 0.92],
          ['E5', 1, 5, 74, 0.92], ['B4', 1, 2, 70, 0.92], ['E5', 1, 5, 76, 0.92],
          // Bars 5-6: Am (6)
          ['C5', 1, 3, 72, 0.92], ['E5', 1, 5, 76, 0.92], ['C5', 1, 3, 70, 0.92],
          ['E5', 1, 5, 76, 0.92], ['C5', 0.5, 3, 72], ['E5', 0.5, 5, 76], ['C5', 0.5, 3, 72], ['E5', 0.5, 5, 78],
          // Bars 7-8: G (6)
          ['D5', 1, 4, 76, 0.92], ['E5', 1, 5, 78, 0.92], ['C5', 1, 3, 74, 0.92],
          ['B4', 0.5, 2, 74], ['E5', 0.5, 5, 78], ['B4', 0.5, 2, 74], ['E5', 0.5, 5, 80], ['B4', 0.5, 2, 76], ['E5', 0.5, 5, 82],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Expanded shimmering clockwork ostinato)
      verse2: {
        label: 'Narastające ostinato',
        preserveRight: true,
        style: 'waltz',
        chords: [
          ['Fmaj7', 3], ['Fmaj7', 3],
          ['G', 3], ['G', 3],
          ['Am', 3], ['Am/G', 3],
          ['Dm7', 3], ['G', 3],
        ],
        right: [
          // Bar 1: Fmaj7 (3)
          ['A4', 0.5, 1, 82], ['E5', 0.5, 4, 86], ['C5', 0.5, 2, 82], ['E5', 0.5, 4, 86], ['A5', 0.5, 5, 92], ['E5', 0.5, 4, 86],
          // Bar 2: Fmaj7 (3)
          ['A4', 0.5, 1, 82], ['E5', 0.5, 4, 86], ['C5', 0.5, 2, 84], ['E5', 0.5, 4, 88], ['G5', 0.5, 5, 92], ['E5', 0.5, 4, 86],
          // Bar 3: G (3)
          ['B4', 0.5, 1, 84], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 84], ['E5', 0.5, 3, 88], ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 88],
          // Bar 4: G (3)
          ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 86], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 90], ['D5', 0.5, 2, 86],
          // Bar 5: Am (3)
          ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['A5', 0.5, 4, 96], ['E5', 0.5, 2, 90], ['C6', 0.5, 5, 100], ['E5', 0.5, 2, 90],
          // Bar 6: Am/G (3)
          ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['B5', 0.5, 5, 98], ['E5', 0.5, 2, 90],
          // Bar 7: Dm7 (3)
          ['D5', 0.5, 1, 88], ['F5', 0.5, 2, 90], ['A5', 0.5, 4, 96], ['F5', 0.5, 2, 90], ['C6', 0.5, 5, 98], ['A5', 0.5, 4, 92],
          // Bar 8: G (3)
          ['D5', 0.5, 1, 88], ['G5', 0.5, 3, 92], ['B5', 0.5, 5, 98], ['G5', 0.5, 3, 92], ['D5', 0.5, 1, 88], ['B4', 0.5, 1, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Sweeping cosmic harmonic lift)
      bridge: {
        label: 'Mostek kosmiczny',
        style: 'waltz',
        chords: [
          ['Dm', 3], ['Fmaj7', 3],
          ['C', 3], ['G', 3],
          ['Dm7', 3], ['Am', 3],
          ['Gsus4', 3], ['G', 3],
        ],
        right: [
          // Bar 1: Dm (3)
          ['A5', 1.5, 4, 92, 0.94], ['F5', 0.5, 2, 86, 0.9], ['D5', 1, 1, 84, 0.92],
          // Bar 2: Fmaj7 (3)
          ['C6', 1.5, 5, 96, 0.94], ['A5', 0.5, 4, 90, 0.9], ['E5', 1, 2, 88, 0.92],
          // Bar 3: C (3)
          ['E6', 1.5, 5, 102, 0.94], ['C6', 0.5, 3, 94, 0.9], ['G5', 1, 1, 90, 0.92],
          // Bar 4: G (3)
          ['D6', 2, 4, 98, 0.94], ['B5', 1, 2, 92, 0.92],
          // Bar 5: Dm7 (3)
          ['C6', 1, 4, 96, 0.92], ['A5', 1, 2, 92, 0.92], ['F5', 1, 1, 88, 0.92],
          // Bar 6: Am (3)
          ['E6', 1.5, 5, 104, 0.94], ['C6', 0.5, 3, 96, 0.9], ['A5', 1, 2, 94, 0.92],
          // Bar 7: Gsus4 (3)
          ['D6', 1.5, 4, 100, 0.94], ['C6', 1.5, 3, 98, 0.94],
          // Bar 8: G (3)
          ['B5', 2, 2, 98, 0.94], ['G5', 1, 1, 94, 0.92],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Relentless 16th-note perpetual-motion arpeggio climax)
      solo: {
        label: 'Kulminacja arpeggiowa',
        preserveRight: true,
        style: 'waltz',
        chords: [
          ['Fmaj7', 3], ['Fmaj7', 3],
          ['G', 3], ['G', 3],
          ['Am', 3], ['Am/G', 3],
          ['Fmaj7', 3], ['G', 3],
        ],
        right: [
          // Bar 1: Fmaj7 (12 × 0.25 = 3)
          ['A4', 0.25, 1, 90], ['C5', 0.25, 2, 86], ['E5', 0.25, 3, 90], ['A5', 0.25, 5, 98],
          ['E5', 0.25, 3, 90], ['C5', 0.25, 2, 86], ['A4', 0.25, 1, 90], ['C5', 0.25, 2, 86],
          ['E5', 0.25, 3, 92], ['A5', 0.25, 5, 100], ['C6', 0.25, 5, 102], ['A5', 0.25, 4, 94],
          // Bar 2: Fmaj7 (3)
          ['F5', 0.25, 2, 92], ['A5', 0.25, 3, 96], ['C6', 0.25, 5, 102], ['E6', 0.25, 5, 106],
          ['C6', 0.25, 4, 98], ['A5', 0.25, 3, 94], ['F5', 0.25, 2, 90], ['C5', 0.25, 1, 88],
          ['E5', 0.25, 2, 92], ['A5', 0.25, 4, 98], ['E5', 0.25, 2, 92], ['C5', 0.25, 1, 88],
          // Bar 3: G (3)
          ['B4', 0.25, 1, 92], ['D5', 0.25, 2, 88], ['G5', 0.25, 3, 94], ['B5', 0.25, 5, 102],
          ['G5', 0.25, 3, 94], ['D5', 0.25, 2, 88], ['B4', 0.25, 1, 92], ['D5', 0.25, 2, 88],
          ['G5', 0.25, 3, 96], ['B5', 0.25, 4, 102], ['D6', 0.25, 5, 106], ['B5', 0.25, 4, 98],
          // Bar 4: G (3)
          ['G5', 0.25, 2, 94], ['B5', 0.25, 3, 98], ['D6', 0.25, 5, 104], ['E6', 0.25, 5, 108],
          ['D6', 0.25, 4, 102], ['B5', 0.25, 3, 96], ['G5', 0.25, 2, 92], ['D5', 0.25, 1, 90],
          ['G5', 0.25, 2, 94], ['B5', 0.25, 4, 100], ['G5', 0.25, 2, 94], ['D5', 0.25, 1, 90],
          // Bar 5: Am (3)
          ['C5', 0.25, 1, 96], ['E5', 0.25, 2, 92], ['A5', 0.25, 4, 100], ['C6', 0.25, 5, 106],
          ['A5', 0.25, 4, 98], ['E5', 0.25, 2, 92], ['C5', 0.25, 1, 96], ['E5', 0.25, 2, 94],
          ['A5', 0.25, 3, 100], ['C6', 0.25, 4, 106], ['E6', 0.25, 5, 110], ['C6', 0.25, 4, 102],
          // Bar 6: Am/G (3)
          ['G5', 0.25, 1, 96], ['C6', 0.25, 3, 102], ['E6', 0.25, 5, 110], ['A5', 0.25, 2, 98],
          ['C6', 0.25, 3, 102], ['E6', 0.25, 5, 108], ['G6', 0.25, 5, 112], ['E6', 0.25, 4, 104],
          ['C6', 0.25, 3, 100], ['A5', 0.25, 2, 96], ['E5', 0.25, 1, 92], ['C5', 0.25, 1, 90],
          // Bar 7: Fmaj7 (3)
          ['A4', 0.25, 1, 96], ['E5', 0.25, 2, 94], ['A5', 0.25, 4, 102], ['C6', 0.25, 5, 108],
          ['A5', 0.25, 4, 100], ['E5', 0.25, 2, 94], ['F5', 0.25, 2, 96], ['A5', 0.25, 3, 102],
          ['C6', 0.25, 4, 108], ['E6', 0.25, 5, 112], ['C6', 0.25, 4, 104], ['A5', 0.25, 3, 98],
          // Bar 8: G (3)
          ['G5', 0.25, 1, 98], ['B5', 0.25, 2, 102], ['D6', 0.25, 4, 108], ['G6', 0.25, 5, 114],
          ['D6', 0.25, 4, 106], ['B5', 0.25, 2, 100], ['G5', 0.25, 1, 96], ['B5', 0.25, 2, 102],
          ['D6', 0.25, 4, 108], ['F6', 0.25, 5, 112], ['E6', 0.25, 4, 108], ['D6', 0.25, 3, 104],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Monumental cathedral-organ climax)
      chorusFinal: {
        label: 'Wielki finał organowy',
        style: 'waltz',
        chords: [
          ['F', 3], ['Fmaj7', 3],
          ['G', 3], ['G', 3],
          ['Am', 3], ['Am/G', 3],
          ['Fmaj7', 3], ['G', 3],
        ],
        right: [
          // Bar 1: F (3)
          ['A5', 1.5, 4, 106, 0.94], ['C6', 0.5, 5, 104, 0.9], ['A5', 1, 4, 102, 0.92],
          // Bar 2: Fmaj7 (3)
          ['G5', 1.5, 3, 102, 0.94], ['E5', 1.5, 2, 100, 0.94],
          // Bar 3: G (3)
          ['B5', 1.5, 4, 108, 0.94], ['D6', 0.5, 5, 110, 0.9], ['B5', 1, 4, 104, 0.92],
          // Bar 4: G (3)
          ['G5', 2, 2, 104, 0.94], ['D6', 1, 5, 108, 0.92],
          // Bar 5: Am (3)
          ['C6', 1.5, 3, 110, 0.94], ['E6', 1, 5, 114, 0.94], ['D6', 0.5, 4, 108, 0.9],
          // Bar 6: Am/G (3)
          ['C6', 1.5, 3, 108, 0.94], ['B5', 0.5, 2, 104, 0.9], ['A5', 1, 1, 104, 0.92],
          // Bar 7: Fmaj7 (3)
          ['E6', 2, 5, 114, 0.94], ['C6', 1, 3, 106, 0.92],
          // Bar 8: G (3)
          ['D6', 1.5, 4, 110, 0.94], ['B5', 1, 2, 106, 0.92], ['G5', 0.5, 1, 102, 0.9],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Floating fade into deep-space tonic Am)
      outro: {
        label: 'Koda (powrót w ciszę)',
        style: 'waltz',
        chords: [
          ['Fmaj7', 3], ['G', 3],
          ['Am', 3], ['Am/G', 3],
          ['Fmaj7', 3], ['G', 3],
          ['Asus2', 3], ['Am', 3],
        ],
        right: [
          // Bar 1: Fmaj7 (3)
          ['A4', 1, 1, 74, 0.94], ['E5', 1, 5, 76, 0.94], ['A4', 1, 1, 70, 0.94],
          // Bar 2: G (3)
          ['B4', 1, 2, 72, 0.94], ['E5', 1, 5, 74, 0.94], ['B4', 1, 2, 68, 0.94],
          // Bar 3: Am (3)
          ['C5', 1, 3, 72, 0.94], ['E5', 1, 5, 74, 0.94], ['C5', 1, 3, 68, 0.94],
          // Bar 4: Am/G (3)
          ['B4', 1.5, 2, 70, 0.94], ['E5', 1.5, 5, 72, 0.94],
          // Bar 5: Fmaj7 (3)
          ['A4', 1.5, 1, 68, 0.95], ['E5', 1.5, 5, 70, 0.95],
          // Bar 6: G (3)
          ['B4', 1.5, 2, 68, 0.95], ['D5', 1.5, 4, 68, 0.95],
          // Bar 7: Asus2 (3)
          ['B4', 2, 2, 66, 0.96], ['E5', 1, 4, 68, 0.95],
          // Bar 8: Am (3)
          ['A5', 3, 5, 72, 0.96],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Yann Tiersen — Comptine d'un autre été (Amelia)
  // ═══════════════════════════════════════════════════════════════════════════
  'tiersen-comptine-amelia': {
    defaultTier: 3,
    style: 'arpeggio',
    tierBpms: { 1: 76, 2: 86, 3: 92, 4: 96, 5: 100 },
    tierDescriptions: {
      1: 'Delikatny paryski wstęp i główny temat liryczny z prostym podkładem basowym.',
      2: 'Temat liryczny oraz wariacja oktawę wyżej z płynnymi arpeggiami Em–G–Bm–D.',
      3: 'Rozszerzona aranżacja z pulsującą wariacją środkową i nastrojowym zakończeniem.',
      4: 'Pełny utwór: wstęp, tematy, wariacja, słodko-gorzki mostek, finał i koda.',
      5: 'Pełna wersja koncertowa z wirtuozowską etiudą szesnastkową i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'intro', label: 'Wstęp paryski', intensity: 0 },
        { part: 'base1', label: 'Temat liryczny', intensity: 0 },
      ],
      2: [
        { part: 'intro', label: 'Wstęp paryski', intensity: 0 },
        { part: 'base1', label: 'Temat liryczny', intensity: 1 },
        { part: 'base2', label: 'Wariacja (oktawa wyżej)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp paryski', intensity: 0 },
        { part: 'base1', label: 'Temat liryczny', intensity: 1 },
        { part: 'base2', label: 'Wariacja (oktawa wyżej)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja pulsująca', intensity: 2 },
        { part: 'outro', label: 'Epilog', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp paryski', intensity: 0 },
        { part: 'base1', label: 'Temat liryczny', intensity: 1 },
        { part: 'base2', label: 'Wariacja (oktawa wyżej)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja pulsująca', intensity: 2 },
        { part: 'bridge', label: 'Mostek melancholijny', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał (oktawa wyżej)', intensity: 3 },
        { part: 'outro', label: 'Koda (e-moll)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Temat liryczny', intensity: 1 },
        { part: 'base2', label: 'Wariacja (oktawa wyżej)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja pulsująca', intensity: 2 },
        { part: 'bridge', label: 'Mostek melancholijny', intensity: 2 },
        { part: 'solo', label: 'Etiuda szesnastkowa (solo)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał koncertowy', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats (Translucent minimalist intro over Em-G-Bm-D)
      intro: {
        label: 'Wstęp paryski',
        style: 'arpeggio',
        chords: [
          ['Em', 4],
          ['G', 4],
          ['Bm', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1: Em (4)
          ['B4', 1.5, 4, 70, 0.92], ['G4', 0.5, 2, 66, 0.9], ['E4', 2, 1, 68, 0.94],
          // Bar 2: G (4)
          ['B4', 1.5, 4, 72, 0.92], ['G4', 0.5, 2, 68, 0.9], ['D4', 2, 1, 68, 0.94],
          // Bar 3: Bm (4)
          ['F#4', 1, 2, 70, 0.92], ['B4', 1, 4, 74, 0.92], ['D4', 2, 1, 68, 0.94],
          // Bar 4: D (4)
          ['F#4', 1.5, 3, 72, 0.92], ['E4', 0.5, 2, 68, 0.9], ['D4', 2, 1, 70, 0.94],
        ],
      },

      // 8 bars of 4/4 = 32 beats (Iconic fluttering repeated-note variation)
      verse2: {
        label: 'Wariacja pulsująca',
        style: 'arpeggio',
        chords: [
          ['Em', 4], ['G', 4], ['Bm', 4], ['D', 4],
          ['Em', 4], ['G/B', 4], ['Bm', 4], ['D/F#', 4],
        ],
        right: [
          // Bar 1: Em (4)
          ['F#5', 0.5, 3, 84], ['G5', 0.5, 4, 88], ['F#5', 0.5, 3, 82], ['E5', 0.5, 2, 84],
          ['B4', 0.5, 1, 78], ['E5', 0.5, 2, 84], ['G5', 0.5, 4, 88], ['E5', 0.5, 2, 82],
          // Bar 2: G (4)
          ['G5', 0.5, 4, 86], ['F#5', 0.5, 3, 82], ['G5', 0.5, 4, 86], ['D5', 0.5, 1, 82],
          ['B4', 0.5, 1, 78], ['D5', 0.5, 2, 84], ['G5', 0.5, 4, 88], ['D5', 0.5, 2, 82],
          // Bar 3: Bm (4)
          ['F#5', 0.5, 3, 86], ['G5', 0.5, 4, 88], ['F#5', 0.5, 3, 84], ['D5', 0.5, 2, 82],
          ['B4', 0.5, 1, 78], ['D5', 0.5, 2, 84], ['F#5', 0.5, 4, 88], ['D5', 0.5, 2, 82],
          // Bar 4: D (4)
          ['F#5', 0.5, 4, 86], ['E5', 0.5, 3, 82], ['D5', 0.5, 2, 82], ['A4', 0.5, 1, 78],
          ['D5', 0.5, 2, 84], ['F#5', 0.5, 4, 88], ['A5', 0.5, 5, 92], ['F#5', 0.5, 4, 84],
          // Bar 5: Em (4)
          ['G5', 0.5, 4, 90], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 88], ['F#5', 0.5, 3, 86],
          ['E5', 1, 2, 90, 0.9], ['G5', 0.5, 4, 88], ['E5', 0.5, 2, 84],
          // Bar 6: G/B (4)
          ['D5', 0.5, 1, 86], ['G5', 0.5, 3, 92], ['B5', 0.5, 5, 96], ['A5', 0.5, 4, 92],
          ['G5', 1, 3, 90, 0.9], ['D5', 1, 1, 86, 0.9],
          // Bar 7: Bm (4)
          ['F#5', 0.5, 3, 90], ['B5', 0.5, 5, 96], ['A5', 0.5, 4, 92], ['F#5', 0.5, 3, 88],
          ['D5', 1, 2, 88, 0.9], ['F#5', 0.5, 4, 88], ['D5', 0.5, 2, 84],
          // Bar 8: D/F# (4)
          ['A5', 1, 5, 94, 0.9], ['F#5', 1, 3, 90, 0.9], ['E5', 1, 2, 88, 0.9], ['D5', 1, 1, 86, 0.9],
        ],
      },

      // 8 bars of 4/4 = 32 beats (Bittersweet Parisian harmonic expansion)
      bridge: {
        label: 'Mostek melancholijny',
        style: 'arpeggio',
        chords: [
          ['Cmaj7', 4], ['G/B', 4], ['Am7', 4], ['Em/B', 4],
          ['Cmaj7', 4], ['G', 4], ['Am7', 4], ['B7', 4],
        ],
        right: [
          // Bar 1: Cmaj7 (4)
          ['B4', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 1.5, 4, 94, 0.92], ['F#5', 0.5, 3, 88], ['E5', 1, 2, 88, 0.92],
          // Bar 2: G/B (4)
          ['D5', 1.5, 1, 90, 0.92], ['G5', 0.5, 3, 92], ['B5', 1, 5, 96, 0.92], ['G5', 1, 3, 90, 0.92],
          // Bar 3: Am7 (4)
          ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['A5', 1.5, 5, 96, 0.92], ['G5', 0.5, 4, 90], ['E5', 1, 2, 88, 0.92],
          // Bar 4: Em/B (4)
          ['G5', 1.5, 4, 92, 0.92], ['F#5', 0.5, 3, 88], ['E5', 1, 2, 88, 0.92], ['B4', 1, 1, 84, 0.92],
          // Bar 5: Cmaj7 (4)
          ['G5', 1, 3, 92, 0.92], ['B5', 1, 5, 98, 0.92], ['C6', 1.5, 5, 100, 0.92], ['B5', 0.5, 4, 94],
          // Bar 6: G (4)
          ['G5', 1.5, 2, 94, 0.92], ['D6', 1.5, 5, 102, 0.92], ['B5', 1, 4, 96, 0.92],
          // Bar 7: Am7 (4)
          ['C6', 1, 5, 98, 0.92], ['B5', 0.5, 4, 92], ['A5', 0.5, 3, 90], ['G5', 1, 2, 90, 0.92], ['E5', 1, 1, 88, 0.92],
          // Bar 8: B7 (4)
          ['F#5', 1.5, 3, 96, 0.92], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 92], ['F#5', 0.5, 3, 92], ['D#5', 1, 2, 92, 0.9],
        ],
      },

      // 8 bars of 4/4 = 32 beats (Iconic sparkling 16th-note Comptine etude section)
      solo: {
        label: 'Etiuda szesnastkowa (solo)',
        preserveRight: true,
        style: 'arpeggio',
        chords: [
          ['Em', 4], ['G', 4], ['Bm', 4], ['D', 4],
          ['Em', 4], ['G', 4], ['Bm', 4], ['D', 4],
        ],
        right: [
          // Bar 1: Em (4) — classic shimmering 16th-note figure
          ['B4', 0.25, 1, 86], ['E5', 0.25, 2, 88], ['G5', 0.25, 4, 94], ['E5', 0.25, 2, 88],
          ['F#5', 0.25, 3, 94], ['E5', 0.25, 2, 88], ['G5', 0.25, 4, 96], ['E5', 0.25, 2, 88],
          ['B5', 0.25, 5, 100], ['G5', 0.25, 4, 92], ['E5', 0.25, 2, 88], ['B4', 0.25, 1, 84],
          ['E5', 0.25, 2, 88], ['G5', 0.25, 4, 94], ['F#5', 0.25, 3, 92], ['E5', 0.25, 2, 88],
          // Bar 2: G (4)
          ['B4', 0.25, 1, 86], ['D5', 0.25, 2, 88], ['G5', 0.25, 4, 94], ['D5', 0.25, 2, 88],
          ['F#5', 0.25, 3, 94], ['D5', 0.25, 2, 88], ['G5', 0.25, 4, 96], ['D5', 0.25, 2, 88],
          ['B5', 0.25, 5, 100], ['G5', 0.25, 4, 92], ['D5', 0.25, 2, 88], ['B4', 0.25, 1, 84],
          ['D5', 0.25, 2, 88], ['G5', 0.25, 4, 94], ['F#5', 0.25, 3, 92], ['D5', 0.25, 2, 88],
          // Bar 3: Bm (4)
          ['B4', 0.25, 1, 86], ['D5', 0.25, 2, 88], ['F#5', 0.25, 4, 94], ['D5', 0.25, 2, 88],
          ['G5', 0.25, 5, 96], ['D5', 0.25, 2, 88], ['F#5', 0.25, 4, 94], ['D5', 0.25, 2, 88],
          ['B5', 0.25, 5, 100], ['F#5', 0.25, 4, 92], ['D5', 0.25, 2, 88], ['B4', 0.25, 1, 84],
          ['D5', 0.25, 2, 88], ['F#5', 0.25, 4, 94], ['E5', 0.25, 3, 92], ['D5', 0.25, 2, 88],
          // Bar 4: D (4)
          ['A4', 0.25, 1, 86], ['D5', 0.25, 2, 88], ['F#5', 0.25, 4, 94], ['D5', 0.25, 2, 88],
          ['A5', 0.25, 5, 98], ['D5', 0.25, 2, 88], ['F#5', 0.25, 4, 94], ['D5', 0.25, 2, 88],
          ['D6', 0.25, 5, 102], ['A5', 0.25, 4, 96], ['F#5', 0.25, 3, 92], ['D5', 0.25, 2, 88],
          ['F#5', 0.5, 3, 94], ['A5', 0.5, 5, 98],
          // Bar 5: Em (4) — soaring high-register peak
          ['E5', 0.25, 1, 92], ['G5', 0.25, 2, 94], ['B5', 0.25, 3, 98], ['E6', 0.25, 5, 106],
          ['B5', 0.25, 3, 98], ['G5', 0.25, 2, 94], ['E6', 0.25, 5, 108], ['D6', 0.25, 4, 102],
          ['B5', 0.25, 3, 98], ['G5', 0.25, 2, 94], ['E5', 0.25, 1, 90], ['G5', 0.25, 2, 94],
          ['B5', 0.25, 3, 98], ['E6', 0.25, 5, 106], ['B5', 0.25, 3, 98], ['G5', 0.25, 2, 94],
          // Bar 6: G (4)
          ['G5', 0.25, 1, 92], ['B5', 0.25, 2, 96], ['D6', 0.25, 4, 102], ['G6', 0.25, 5, 110],
          ['D6', 0.25, 4, 102], ['B5', 0.25, 2, 96], ['F#6', 0.25, 5, 108], ['D6', 0.25, 4, 102],
          ['B5', 0.25, 2, 96], ['G5', 0.25, 1, 92], ['B5', 0.25, 2, 96], ['D6', 0.25, 4, 102],
          ['G6', 0.25, 5, 108], ['D6', 0.25, 4, 100], ['B5', 0.25, 2, 96], ['G5', 0.25, 1, 92],
          // Bar 7: Bm (4)
          ['F#5', 0.25, 1, 92], ['B5', 0.25, 2, 96], ['D6', 0.25, 4, 102], ['F#6', 0.25, 5, 108],
          ['D6', 0.25, 4, 100], ['B5', 0.25, 2, 96], ['E6', 0.25, 5, 106], ['D6', 0.25, 4, 100],
          ['B5', 0.25, 2, 96], ['F#5', 0.25, 1, 92], ['B5', 0.25, 2, 96], ['D6', 0.25, 4, 102],
          ['F#6', 0.5, 5, 106], ['D6', 0.5, 4, 100],
          // Bar 8: D (4)
          ['F#5', 0.25, 1, 92], ['A5', 0.25, 2, 96], ['D6', 0.25, 4, 102], ['F#6', 0.25, 5, 108],
          ['E6', 0.5, 4, 104], ['D6', 0.5, 3, 100], ['A5', 0.5, 2, 96], ['F#5', 0.5, 1, 94],
          ['E5', 0.5, 1, 92], ['D5', 0.5, 1, 90],
        ],
      },

      // 8 bars of 4/4 = 32 beats (Radiant, deeply expressive high-register finale)
      chorusFinal: {
        label: 'Wielki finał koncertowy',
        style: 'arpeggio',
        chords: [
          ['Em', 4], ['G', 4], ['Bm', 4], ['D', 4],
          ['Em', 4], ['G/B', 4], ['Bm7', 4], ['D/F#', 4],
        ],
        right: [
          // Bar 1: Em (4)
          ['F#5', 0.5, 3, 98], ['G5', 0.5, 4, 102], ['F#5', 1, 3, 100, 0.92], ['E5', 2, 2, 102, 0.94],
          // Bar 2: G (4)
          ['G5', 0.5, 4, 100], ['F#5', 0.5, 3, 96], ['D5', 2, 2, 100, 0.94], ['B5', 1, 5, 106, 0.92],
          // Bar 3: Bm (4)
          ['F#5', 0.5, 2, 98], ['G5', 0.5, 3, 102], ['F#5', 1, 2, 100, 0.92], ['D5', 2, 1, 100, 0.94],
          // Bar 4: D (4)
          ['F#5', 1, 3, 102, 0.92], ['A5', 1, 5, 106, 0.92], ['D5', 2, 1, 100, 0.94],
          // Bar 5: Em (4)
          ['B5', 0.5, 3, 104], ['E6', 0.5, 5, 112], ['D6', 1, 4, 108, 0.92], ['B5', 1, 3, 104, 0.92], ['G5', 1, 1, 100, 0.92],
          // Bar 6: G/B (4)
          ['G5', 0.5, 1, 102], ['B5', 0.5, 2, 106], ['D6', 1.5, 4, 110, 0.94], ['B5', 0.5, 2, 104], ['G5', 1, 1, 100, 0.92],
          // Bar 7: Bm7 (4)
          ['F#5', 0.5, 1, 102], ['A5', 0.5, 2, 106], ['B5', 1, 3, 108, 0.92], ['A5', 1, 2, 104, 0.92], ['F#5', 1, 1, 100, 0.92],
          // Bar 8: D/F# (4)
          ['A5', 1.5, 5, 108, 0.94], ['G5', 0.5, 4, 102], ['F#5', 1, 3, 102, 0.92], ['D5', 1, 1, 98, 0.92],
        ],
      },

      // 4 bars of 4/4 = 16 beats (Tender fading epilogue resolving to tonic Em)
      outro: {
        label: 'Koda (e-moll)',
        style: 'arpeggio',
        chords: [
          ['Em', 4],
          ['G', 4],
          ['Bm', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1: Em (4)
          ['F#4', 0.5, 2, 76], ['G4', 0.5, 3, 78], ['F#4', 1, 2, 74, 0.94], ['E4', 2, 1, 74, 0.95],
          // Bar 2: G (4)
          ['G4', 0.5, 3, 74], ['F#4', 0.5, 2, 72], ['D4', 3, 1, 70, 0.95],
          // Bar 3: Bm (4)
          ['F#4', 1, 2, 72, 0.94], ['B4', 1, 4, 74, 0.94], ['F#4', 2, 2, 68, 0.95],
          // Bar 4: Em (4)
          ['E5', 2, 5, 74, 0.96], ['E4', 2, 1, 68, 0.96],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. John Williams — Hedwig's Theme (Harry Potter)
  // ═══════════════════════════════════════════════════════════════════════════
  'williams-harry-potter': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 96, 2: 108, 3: 118, 4: 124, 5: 130 },
    tierDescriptions: {
      1: 'Główny, magiczny temat A w spokojnym tempie z prostym basem w metrum 3/4.',
      2: 'Oba klasyczne zdania tematu Hedwigi z walcowym akompaniamentem i chromatyzmami.',
      3: 'Rozszerzona aranżacja ze wstępem czelesty, drugim tematem walca i magiczną kodą.',
      4: 'Pełny utwór filmowy: wstęp, tematy A i B, chromatyczny mostek, finał i wyciszenie.',
      5: 'Pełna wersja koncertowa z wirtuozowskim lotem szesnastkowym i symfonicznym finałem w oktawach.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Temat A (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Temat A’ (kulminacja)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp czelesty', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Temat A’ (kulminacja)', intensity: 2 },
        { part: 'verse2', label: 'Temat B (magiczny walc)', intensity: 2 },
        { part: 'outro', label: 'Koda (echo czelesty)', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp czelesty', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Temat A’ (kulminacja)', intensity: 2 },
        { part: 'verse2', label: 'Temat B (magiczny walc)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (lot nad Hogwartem)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał symfoniczny', intensity: 3 },
        { part: 'outro', label: 'Koda (echo czelesty)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy (czelesta)', intensity: 1 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Temat A’ (kulminacja)', intensity: 2 },
        { part: 'verse2', label: 'Temat B (magiczny walc)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (lot nad Hogwartem)', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe (lot na miotle)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał symfoniczny', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 8 bars of 3/4 = 24 beats (Mysterious shimmering celesta intro with chromatic mediants)
      intro: {
        label: 'Wstęp czelesty',
        style: 'waltz',
        chords: [
          ['Em', 3], ['Em', 3],
          ['Cm', 3], ['Em', 3],
          ['Am', 3], ['C', 3],
          ['B7', 3], ['B7', 3],
        ],
        right: [
          // Bar 1: Em (3)
          ['E5', 1, 1, 70, 0.9], ['B5', 1, 4, 74, 0.9], ['G5', 1, 2, 70, 0.9],
          // Bar 2: Em (3)
          ['F#5', 1, 2, 72, 0.9], ['E6', 1, 5, 76, 0.9], ['B5', 1, 4, 72, 0.9],
          // Bar 3: Cm (3) — chromatic mediant sparkle
          ['G5', 1, 1, 74, 0.9], ['Eb6', 1, 5, 78, 0.9], ['C6', 1, 4, 74, 0.9],
          // Bar 4: Em (3)
          ['B5', 1.5, 4, 76, 0.92], ['G5', 0.5, 2, 72, 0.9], ['E5', 1, 1, 70, 0.92],
          // Bar 5: Am (3)
          ['A5', 1, 2, 74, 0.9], ['C6', 1, 4, 78, 0.9], ['E6', 1, 5, 80, 0.9],
          // Bar 6: C (3)
          ['C6', 1.5, 4, 78, 0.92], ['G5', 0.5, 2, 74, 0.9], ['E5', 1, 1, 72, 0.92],
          // Bar 7: B7 (3)
          ['D#5', 1, 1, 76, 0.9], ['F#5', 1, 2, 78, 0.9], ['A5', 1, 4, 80, 0.9],
          // Bar 8: B7 (3)
          ['B5', 2, 5, 82, 0.92], [null, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Iconic second strain sweeping waltz theme)
      verse2: {
        label: 'Temat B (magiczny walc)',
        style: 'waltz',
        chords: [
          ['Em', 3], ['Em', 3],
          ['Cm', 3], ['B7', 3],
          ['Em', 3], ['G', 3],
          ['Am', 3], ['B7', 3],
        ],
        right: [
          // Bar 1: Em (3)
          ['G5', 1, 2, 88, 0.9], ['B5', 1, 4, 94, 0.9], ['G5', 1, 2, 88, 0.9],
          // Bar 2: Em (3)
          ['B5', 1, 4, 94, 0.9], ['G5', 1, 2, 88, 0.9], ['B5', 1, 4, 94, 0.9],
          // Bar 3: Cm (3)
          ['C6', 1.5, 5, 98, 0.92], ['B5', 0.5, 4, 92, 0.85], ['G5', 1, 2, 90, 0.9],
          // Bar 4: B7 (3)
          ['F#5', 1.5, 2, 92, 0.92], ['A5', 0.5, 3, 94, 0.85], ['B5', 1, 4, 96, 0.9],
          // Bar 5: Em (3)
          ['G5', 1, 2, 90, 0.9], ['B5', 1, 4, 96, 0.9], ['G5', 1, 2, 90, 0.9],
          // Bar 6: G (3)
          ['B5', 1, 3, 96, 0.9], ['G5', 1, 2, 90, 0.9], ['D6', 1, 5, 102, 0.92],
          // Bar 7: Am (3)
          ['C6', 1.5, 4, 100, 0.92], ['B5', 0.5, 3, 94, 0.85], ['A5', 1, 2, 92, 0.9],
          // Bar 8: B7 (3)
          ['F#5', 1.5, 2, 94, 0.92], ['D#5', 0.5, 1, 88, 0.85], ['B4', 1, 1, 88, 0.9],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Dramatic chromatic-mediant Hogwarts flight bridge)
      bridge: {
        label: 'Mostek (lot nad Hogwartem)',
        style: 'waltz',
        chords: [
          ['C', 3], ['G#m', 3],
          ['Am', 3], ['E7', 3],
          ['Am', 3], ['Cm', 3],
          ['Em/B', 3], ['B7', 3],
        ],
        right: [
          // Bar 1: C (3)
          ['C6', 1.5, 4, 96, 0.94], ['G5', 0.5, 2, 90, 0.9], ['E5', 1, 1, 88, 0.92],
          // Bar 2: G#m (3) — magical chromatic shift
          ['B5', 1.5, 4, 98, 0.94], ['G#5', 0.5, 2, 92, 0.9], ['D#5', 1, 1, 90, 0.92],
          // Bar 3: Am (3)
          ['C6', 1.5, 4, 98, 0.94], ['A5', 0.5, 2, 92, 0.9], ['E5', 1, 1, 90, 0.92],
          // Bar 4: E7 (3)
          ['D6', 1.5, 5, 102, 0.94], ['B5', 0.5, 3, 96, 0.9], ['G#5', 1, 2, 94, 0.92],
          // Bar 5: Am (3)
          ['E6', 1, 5, 106, 0.94], ['C6', 1, 3, 100, 0.92], ['A5', 1, 2, 96, 0.92],
          // Bar 6: Cm (3)
          ['Eb6', 1.5, 5, 106, 0.94], ['C6', 0.5, 3, 100, 0.9], ['G5', 1, 1, 96, 0.92],
          // Bar 7: Em/B (3)
          ['E6', 1, 5, 108, 0.94], ['B5', 1, 3, 102, 0.92], ['G5', 1, 1, 98, 0.92],
          // Bar 8: B7 (3)
          ['F#6', 1, 5, 110, 0.92], ['D#6', 1, 4, 104, 0.92], ['B5', 1, 2, 100, 0.9],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Virtuosic swirling Nimbus 2000 16th-note flight)
      solo: {
        label: 'Solo koncertowe (lot na miotle)',
        preserveRight: true,
        style: 'waltz',
        chords: [
          ['Em', 3], ['Em', 3],
          ['C', 3], ['B7', 3],
          ['Em', 3], ['Cm', 3],
          ['Am', 3], ['B7', 3],
        ],
        right: [
          // Bar 1: Em (3)
          ['E5', 0.25, 1, 92], ['G5', 0.25, 2, 94], ['B5', 0.25, 3, 98], ['E6', 0.25, 5, 104],
          ['D#6', 0.25, 4, 98], ['E6', 0.25, 5, 104], ['G6', 0.25, 5, 108], ['E6', 0.25, 4, 102],
          ['B5', 0.25, 3, 96], ['G5', 0.25, 2, 92], ['F#5', 0.25, 2, 90], ['G5', 0.25, 3, 94],
          // Bar 2: Em (3)
          ['B5', 0.25, 1, 94], ['E6', 0.25, 3, 100], ['G6', 0.25, 5, 108], ['F#6', 0.25, 4, 104],
          ['E6', 0.25, 3, 100], ['D6', 0.25, 2, 96], ['C6', 0.25, 1, 94], ['B5', 0.25, 3, 96],
          ['A5', 0.25, 2, 92], ['G5', 0.25, 1, 90], ['F#5', 0.25, 2, 90], ['E5', 0.25, 1, 88],
          // Bar 3: C (3)
          ['C5', 0.25, 1, 92], ['E5', 0.25, 2, 94], ['G5', 0.25, 3, 98], ['C6', 0.25, 5, 104],
          ['B5', 0.25, 4, 98], ['C6', 0.25, 5, 104], ['E6', 0.25, 5, 108], ['C6', 0.25, 4, 102],
          ['G5', 0.25, 3, 96], ['E5', 0.25, 2, 92], ['G5', 0.25, 3, 94], ['C6', 0.25, 5, 100],
          // Bar 4: B7 (3)
          ['B5', 0.25, 3, 98], ['A5', 0.25, 2, 94], ['F#5', 0.25, 1, 92], ['D#5', 0.25, 1, 90],
          ['F#5', 0.25, 2, 94], ['A5', 0.25, 3, 98], ['B5', 0.25, 4, 102], ['D#6', 0.25, 5, 108],
          ['F#6', 0.25, 5, 110], ['D#6', 0.25, 4, 104], ['B5', 0.25, 3, 98], ['A5', 0.25, 2, 94],
          // Bar 5: Em (3)
          ['G5', 0.25, 1, 96], ['B5', 0.25, 2, 100], ['E6', 0.25, 4, 106], ['G6', 0.25, 5, 112],
          ['F#6', 0.25, 4, 106], ['F6', 0.25, 4, 104], ['E6', 0.25, 3, 102], ['D#6', 0.25, 3, 100],
          ['E6', 0.25, 4, 104], ['B5', 0.25, 2, 98], ['G5', 0.25, 1, 94], ['E5', 0.25, 1, 92],
          // Bar 6: Cm (3)
          ['G5', 0.25, 1, 96], ['C6', 0.25, 2, 102], ['Eb6', 0.25, 4, 108], ['G6', 0.25, 5, 112],
          ['Eb6', 0.25, 4, 106], ['C6', 0.25, 2, 100], ['G5', 0.25, 1, 96], ['C6', 0.25, 2, 100],
          ['Eb6', 0.25, 4, 106], ['D6', 0.25, 3, 102], ['C6', 0.25, 2, 98], ['G5', 0.25, 1, 94],
          // Bar 7: Am (3)
          ['A5', 0.25, 1, 96], ['C6', 0.25, 2, 102], ['E6', 0.25, 4, 108], ['G6', 0.25, 5, 112],
          ['F6', 0.25, 4, 106], ['E6', 0.25, 3, 102], ['C6', 0.25, 2, 98], ['A5', 0.25, 1, 94],
          ['C6', 0.25, 2, 98], ['E6', 0.25, 4, 104], ['C6', 0.25, 2, 98], ['A5', 0.25, 1, 94],
          // Bar 8: B7 (3)
          ['F#5', 0.25, 1, 98], ['A5', 0.25, 2, 102], ['B5', 0.25, 3, 106], ['D#6', 0.25, 5, 110],
          ['F#6', 0.5, 5, 114], ['D#6', 0.5, 4, 108], ['B5', 1, 2, 104, 0.85],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Grand symphonic climax of Hedwig's Theme)
      chorusFinal: {
        label: 'Wielki finał symfoniczny',
        style: 'waltz',
        chords: [
          ['Em', 3], ['Em', 3],
          ['G', 3], ['C', 3],
          ['G#dim', 3], ['Am', 3],
          ['B7', 3], ['Em', 3],
        ],
        right: [
          // Bar 1: Em (3)
          ['E5', 1.5, 2, 104, 0.92], ['G5', 0.5, 3, 102, 0.88], ['F#5', 1, 3, 102, 0.9],
          // Bar 2: Em (3)
          ['E5', 2, 2, 106, 0.94], ['B5', 1, 5, 110, 0.92],
          // Bar 3: G (3)
          ['D6', 2, 5, 112, 0.94], ['B5', 1, 3, 106, 0.92],
          // Bar 4: C (3)
          ['E6', 1.5, 5, 114, 0.94], ['C6', 0.5, 3, 106, 0.9], ['G5', 1, 1, 102, 0.92],
          // Bar 5: G#dim (3)
          ['D6', 1.5, 5, 112, 0.94], ['B5', 0.5, 3, 106, 0.9], ['G#5', 1, 2, 102, 0.92],
          // Bar 6: Am (3)
          ['C6', 1.5, 4, 110, 0.94], ['B5', 0.5, 3, 104, 0.9], ['A5', 1, 2, 102, 0.92],
          // Bar 7: B7 (3)
          ['F#5', 1, 1, 104, 0.9], ['B5', 1, 3, 108, 0.92], ['D#6', 1, 5, 112, 0.92],
          // Bar 8: Em (3)
          ['E6', 3, 5, 114, 0.95],
        ],
      },

      // 8 bars of 3/4 = 24 beats (Enchanted dying-away celesta coda)
      outro: {
        label: 'Koda (echo czelesty)',
        style: 'waltz',
        chords: [
          ['Em', 3], ['Em', 3],
          ['Cm', 3], ['B7', 3],
          ['Em', 3], ['Cmaj7', 3],
          ['Em', 3], ['Em', 3],
        ],
        right: [
          // Bar 1: Em (3)
          ['E5', 1.5, 2, 78, 0.92], ['G5', 0.5, 4, 76, 0.9], ['F#5', 1, 3, 74, 0.92],
          // Bar 2: Em (3)
          ['E5', 2, 2, 74, 0.94], ['B5', 1, 5, 76, 0.92],
          // Bar 3: Cm (3)
          ['C6', 1.5, 5, 76, 0.94], ['G5', 1.5, 3, 72, 0.94],
          // Bar 4: B7 (3)
          ['F#5', 2, 2, 72, 0.94], ['D#5', 1, 1, 70, 0.94],
          // Bar 5: Em (3)
          ['E5', 1, 1, 70, 0.92], ['G5', 1, 2, 72, 0.92], ['B5', 1, 4, 74, 0.92],
          // Bar 6: Cmaj7 (3)
          ['G5', 1.5, 2, 70, 0.94], ['B5', 1.5, 4, 72, 0.94],
          // Bar 7: Em (3)
          ['E6', 2, 5, 72, 0.95], ['B5', 1, 3, 68, 0.95],
          // Bar 8: Em (3)
          ['E5', 3, 1, 70, 0.96],
        ],
      },
    },
  },
};
