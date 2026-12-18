/**
 * Bespoke full-length multi-tier piano arrangements (Casio LK-280, C2–C7, MIDI 36–96).
 * World Pack 6:
 *   - jackson-billie-jean    (Michael Jackson — Billie Jean, fis-moll, 4/4)
 *   - cohen-hallelujah       (Leonard Cohen — Hallelujah, C-dur, 3/4)
 *   - aha-take-on-me         (a-ha — Take On Me, A-dur, 4/4)
 *   - europe-final-countdown (Europe — The Final Countdown, fis-moll, 4/4)
 */

// Iconic 1-bar Billie Jean bass ostinato (transposed safely into F#2–F#3 for Casio LK-280 C2–C7)
const BJ_BASS_FM = (bars = 1, vel = 82) => {
  const out = [];
  for (let i = 0; i < bars; i++) {
    out.push(
      ['F#3', 0.5, 1, vel + 4, 0.62],
      ['C#3', 0.5, 4, vel - 6, 0.6],
      ['E3', 0.5, 2, vel - 2, 0.6],
      ['F#3', 0.5, 1, vel + 2, 0.62],
      ['E3', 0.5, 2, vel - 4, 0.6],
      ['C#3', 0.5, 4, vel - 6, 0.6],
      ['B2', 0.5, 5, vel - 2, 0.6],
      ['C#3', 0.5, 4, vel - 4, 0.6]
    );
  }
  return out;
};

const BJ_BASS_BM = (bars = 1, vel = 82) => {
  const out = [];
  for (let i = 0; i < bars; i++) {
    out.push(
      ['B2', 0.5, 1, vel + 4, 0.62],
      ['F#2', 0.5, 4, vel - 6, 0.6],
      ['A2', 0.5, 2, vel - 2, 0.6],
      ['B2', 0.5, 1, vel + 2, 0.62],
      ['A2', 0.5, 2, vel - 4, 0.6],
      ['F#2', 0.5, 4, vel - 6, 0.6],
      ['E2', 0.5, 5, vel - 2, 0.6],
      ['F#2', 0.5, 4, vel - 4, 0.6]
    );
  }
  return out;
};

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. MICHAEL JACKSON — BILLIE JEAN (fis-moll, 4/4, 117 BPM)
  // ═══════════════════════════════════════════════════════════════════════════
  'jackson-billie-jean': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 92, 2: 102, 3: 110, 4: 117, 5: 120 },
    tierDescriptions: {
      1: 'Rozpoznawalny motyw zwrotki w fis-moll z prostym basem i spokojniejszym tempem.',
      2: 'Kultowy groove zwrotki oraz refren z równym akompaniamentem dwuręcznym.',
      3: 'Rozszerzona wersja ze słynnym wstępem basowym, rozwiniętą zwrotką i synkopowanym outro.',
      4: 'Pełny utwór: wstęp z riffem basowym, zwrotki, przedrefren, mostek i energetyczny finał.',
      5: 'Pełna aranżacja koncertowa z wirtuozowskim solo funk-rock, oktawami i pełnymi akordami.',
    },
    parts: {
      // 4 bars = 16 beats: authentic Dorian synth-string stabs over the iconic bassline
      intro: {
        label: 'Wstęp (kultowy bas i smyczki)',
        style: 'rock',
        preserveLeft: true,
        preserveRight: true,
        chords: [
          ['F#m7', 4],
          ['F#m7', 4],
          ['F#m7', 4],
          ['F#m7', 4],
        ],
        left: BJ_BASS_FM(4, 82),
        right: [
          // Bar 1: F#m7 -> G#m (Dorian colour)
          [['F#4', 'A4', 'C#5'], 1.5, [1, 2, 4], 90, 0.42],
          [['G#4', 'B4', 'D#5'], 1, [1, 3, 5], 88, 0.42],
          [null, 1.5],
          // Bar 2: A -> G#m
          [['A4', 'C#5', 'E5'], 1.5, [1, 2, 4], 92, 0.42],
          [['G#4', 'B4', 'D#5'], 1, [1, 3, 5], 88, 0.42],
          [null, 1.5],
          // Bar 3: repeat with subtle melodic answer
          [['F#4', 'A4', 'C#5'], 1.5, [1, 2, 4], 94, 0.42],
          [['G#4', 'B4', 'D#5'], 1, [1, 3, 5], 90, 0.42],
          [null, 0.5],
          ['C#5', 0.5, 4, 84, 0.72],
          ['B4', 0.5, 3, 82, 0.72],
          // Bar 4: drive into verse
          [['A4', 'C#5', 'E5'], 1.5, [1, 2, 4], 96, 0.42],
          [['G#4', 'B4', 'D#5'], 1, [1, 3, 5], 92, 0.42],
          ['A4', 0.5, 3, 84, 0.75],
          ['G#4', 0.5, 2, 82, 0.75],
          ['E4', 0.5, 1, 80, 0.75],
        ],
      },

      // 8 bars = 32 beats: classic pre-chorus tension ("People always told me...")
      preChorus: {
        label: 'Przedrefren',
        style: 'rock',
        chords: [
          ['D', 4],
          ['F#m', 4],
          ['D', 4],
          ['F#m', 4],
          ['D', 4],
          ['F#m', 4],
          ['Bm', 4],
          ['C#7', 4],
        ],
        right: [
          // Bar 1 (D)
          ['F#4', 0.5, 1], ['A4', 0.5, 2], ['D5', 1, 4], ['C#5', 0.5, 3], ['A4', 0.5, 2], ['F#4', 1, 1],
          // Bar 2 (F#m)
          ['A4', 1, 2], ['C#5', 1, 4], ['A4', 1.5, 2], ['F#4', 0.5, 1],
          // Bar 3 (D)
          ['A4', 0.5, 2], ['D5', 0.5, 4], ['E5', 0.5, 5], ['D5', 1, 4], ['C#5', 0.5, 3], ['A4', 1, 2],
          // Bar 4 (F#m)
          ['C#5', 1, 4], ['B4', 0.5, 3], ['A4', 0.5, 2], ['F#4', 2, 1],
          // Bar 5 (D)
          ['D5', 0.5, 3], ['E5', 0.5, 4], ['F#5', 1, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['A4', 1, 1],
          // Bar 6 (F#m)
          ['C#5', 1, 4], ['A4', 0.5, 2], ['F#4', 0.5, 1], ['A4', 2, 2],
          // Bar 7 (Bm)
          ['B4', 0.5, 1], ['D5', 0.5, 3], ['F#5', 1, 5], ['E5', 1, 4], ['D5', 1, 3],
          // Bar 8 (C#7) — leading tone F5 (=E#5) pulls strongly into F#m
          ['C#5', 1, 2], ['F5', 1, 4], ['G#5', 1, 5], ['F5', 1, 4],
        ],
      },

      // 8 bars = 32 beats: syncopated developed second verse
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'rock',
        chords: [
          ['F#m7', 4],
          ['F#m7', 4],
          ['Bm7', 4],
          ['F#m7', 4],
          ['F#m7', 4],
          ['Bm7', 4],
          ['D', 4],
          ['C#7', 4],
        ],
        right: [
          // Bar 1 (F#m7)
          ['C#5', 0.5, 4], ['C#5', 0.5, 4], ['A4', 0.5, 2], ['F#4', 1, 1], ['A4', 0.5, 2], ['B4', 1, 3],
          // Bar 2 (F#m7)
          ['A4', 0.5, 2], ['F#4', 0.5, 1], ['E4', 0.5, 1], ['F#4', 1.5, 2], ['A4', 0.5, 3], ['C#5', 0.5, 5],
          // Bar 3 (Bm7)
          ['D5', 0.5, 4], ['D5', 0.5, 4], ['C#5', 0.5, 3], ['B4', 1, 2], ['A4', 0.5, 1], ['B4', 1, 2],
          // Bar 4 (F#m7)
          ['A4', 1, 3], ['F#4', 0.5, 1], ['E4', 0.5, 1], ['F#4', 2, 2],
          // Bar 5 (F#m7)
          ['F#5', 0.5, 5], ['E5', 0.5, 4], ['C#5', 0.5, 2], ['A4', 0.5, 1], ['B4', 1, 2], ['C#5', 1, 3],
          // Bar 6 (Bm7)
          ['D5', 1, 4], ['F#5', 0.5, 5], ['D5', 0.5, 4], ['B4', 1.5, 2], ['A4', 0.5, 1],
          // Bar 7 (D)
          ['A4', 0.5, 1], ['D5', 0.5, 3], ['F#5', 1, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['B4', 1, 2],
          // Bar 8 (C#7)
          ['C#5', 1, 2], ['G#4', 0.5, 1], ['C#5', 0.5, 2], ['F5', 1.5, 4], ['G#5', 0.5, 5],
        ],
      },

      // 8 bars = 32 beats: dramatic orchestral/synth breakdown bridge
      bridge: {
        label: 'Mostek i napięcie',
        style: 'pop',
        chords: [
          ['Dmaj7', 4],
          ['C#m7', 4],
          ['Bm7', 4],
          ['C#7', 4],
          ['Dmaj7', 4],
          ['E', 4],
          ['F#m7', 4],
          ['C#7', 4],
        ],
        right: [
          // Bar 1 (Dmaj7)
          ['F#5', 1.5, 4], ['E5', 0.5, 3], ['D5', 1, 2], ['C#5', 1, 1],
          // Bar 2 (C#m7)
          ['E5', 1.5, 4], ['C#5', 0.5, 2], ['B4', 1, 1], ['G#4', 1, 1],
          // Bar 3 (Bm7)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['F#5', 1, 4], ['E5', 1, 3], ['D5', 1, 2],
          // Bar 4 (C#7)
          ['C#5', 1.5, 2], ['B4', 0.5, 1], ['G#4', 1, 1], ['F5', 1, 5],
          // Bar 5 (Dmaj7)
          ['A5', 1.5, 5], ['F#5', 0.5, 4], ['D5', 1, 2], ['F#5', 1, 4],
          // Bar 6 (E)
          ['G#5', 1, 5], ['E5', 1, 3], ['B4', 1, 1], ['E5', 1, 3],
          // Bar 7 (F#m7)
          ['F#5', 0.5, 4], ['E5', 0.5, 3], ['C#5', 0.5, 2], ['A4', 0.5, 1], ['C#5', 1, 2], ['F#5', 1, 4],
          // Bar 8 (C#7)
          ['G#5', 1, 5], ['F5', 1, 4], ['C#5', 1, 2], ['G#5', 1, 5],
        ],
      },

      // 8 bars = 32 beats: virtuosic funk-rock piano/synth solo in F# minor pentatonic & Dorian
      solo: {
        label: 'Solo koncertowe (funk-rock)',
        style: 'rock',
        chords: [
          ['F#m7', 4],
          ['Bm7', 4],
          ['F#m7', 4],
          ['C#m7', 4],
          ['D', 4],
          ['E', 4],
          ['Bm7', 4],
          ['C#7', 4],
        ],
        right: [
          // Bar 1 (F#m7)
          ['F#5', 0.25, 4], ['E5', 0.25, 3], ['C#5', 0.25, 2], ['A4', 0.25, 1],
          ['B4', 0.5, 2], ['C#5', 0.5, 3], ['F#5', 0.5, 5], ['E5', 0.5, 4], ['C#5', 1, 2],
          // Bar 2 (Bm7)
          ['D5', 0.5, 3], ['F#5', 0.5, 5], ['E5', 0.25, 4], ['D5', 0.25, 3], ['B4', 0.5, 1],
          ['A4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['F#5', 0.5, 5],
          // Bar 3 (F#m7)
          ['A5', 0.5, 5], ['F#5', 0.5, 4], ['E5', 0.25, 3], ['F#5', 0.25, 4], ['E5', 0.25, 3], ['C#5', 0.25, 2],
          ['D#5', 0.5, 3], ['C#5', 0.5, 2], ['A4', 0.5, 1], ['C#5', 0.5, 2],
          // Bar 4 (C#m7)
          ['E5', 0.5, 4], ['G#5', 0.5, 5], ['E5', 0.5, 4], ['C#5', 0.5, 2],
          ['B4', 0.5, 1], ['C#5', 0.5, 2], ['E5', 1, 4],
          // Bar 5 (D)
          ['F#5', 0.25, 3], ['A5', 0.25, 5], ['F#5', 0.25, 3], ['D5', 0.25, 1],
          ['A5', 0.5, 5], ['F#5', 0.5, 4], ['E5', 0.5, 3], ['D5', 0.5, 2], ['F#5', 1, 4],
          // Bar 6 (E)
          ['G#5', 0.25, 4], ['B5', 0.25, 5], ['G#5', 0.25, 4], ['E5', 0.25, 2],
          ['B5', 0.5, 5], ['G#5', 0.5, 4], ['F#5', 0.5, 3], ['E5', 0.5, 2], ['G#5', 1, 4],
          // Bar 7 (Bm7)
          ['B5', 0.5, 5], ['A5', 0.5, 4], ['F#5', 0.5, 3], ['D5', 0.5, 1],
          ['F#5', 0.5, 3], ['A5', 0.5, 4], ['B5', 0.5, 5], ['A5', 0.5, 4],
          // Bar 8 (C#7) — dazzling harmonic-minor climb
          ['G#5', 0.25, 3], ['B5', 0.25, 5], ['G#5', 0.25, 3], ['F5', 0.25, 2],
          ['C#5', 0.25, 1], ['F5', 0.25, 2], ['G#5', 0.25, 3], ['B5', 0.25, 4],
          ['C#6', 1, 5], ['G#5', 0.5, 3], ['F5', 0.5, 2],
        ],
      },

      // 8 bars = 32 beats: triumphant high-register final chorus
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'rock',
        chords: [
          ['F#m', 4],
          ['Bm', 4],
          ['F#m', 4],
          ['C#m', 4],
          ['D', 4],
          ['Bm', 4],
          ['C#7', 4],
          ['F#m', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['F#5', 1, 4], ['F#5', 0.5, 4], ['E5', 0.5, 3], ['C#5', 1, 2], ['A4', 1, 1],
          // Bar 2 (Bm)
          ['D5', 1, 3], ['C#5', 1, 2], ['B4', 1.5, 1], ['D5', 0.5, 3],
          // Bar 3 (F#m)
          ['C#5', 0.5, 2], ['F#5', 0.5, 4], ['A5', 1, 5], ['F#5', 1, 4], ['C#5', 1, 2],
          // Bar 4 (C#m)
          ['E5', 1, 3], ['G#5', 1, 5], ['E5', 1, 3], ['C#5', 1, 2],
          // Bar 5 (D)
          ['F#5', 1, 4], ['A5', 1, 5], ['F#5', 0.5, 4], ['E5', 0.5, 3], ['D5', 1, 2],
          // Bar 6 (Bm)
          ['D5', 0.5, 2], ['F#5', 0.5, 4], ['B5', 1, 5], ['A5', 1, 4], ['F#5', 1, 3],
          // Bar 7 (C#7)
          ['G#5', 1, 4], ['F5', 1, 3], ['G#5', 1, 4], ['C#6', 1, 5],
          // Bar 8 (F#m)
          ['A5', 1, 4], ['F#5', 1, 3], ['F#5', 2, 3],
        ],
      },

      // 4 bars = 16 beats: iconic bass groove coda resolving cleanly on F#m
      outro: {
        label: 'Outro (groovowa koda)',
        style: 'rock',
        preserveLeft: true,
        preserveRight: true,
        chords: [
          ['F#m7', 4],
          ['F#m7', 4],
          ['Bm7', 4],
          ['F#m', 4],
        ],
        left: [
          ...BJ_BASS_FM(2, 80),
          ...BJ_BASS_BM(1, 80),
          ['F#3', 0.5, 1, 84, 0.65],
          ['C#3', 0.5, 4, 78, 0.62],
          ['E3', 0.5, 2, 80, 0.62],
          ['F#3', 0.5, 1, 84, 0.65],
          [['F#2', 'C#3', 'F#3'], 2, [5, 2, 1], 92, 0.92],
        ],
        right: [
          // Bar 1
          [['F#4', 'A4', 'C#5'], 1.5, [1, 2, 4], 90, 0.42],
          [['G#4', 'B4', 'D#5'], 1, [1, 3, 5], 86, 0.42],
          [null, 1.5],
          // Bar 2
          [['A4', 'C#5', 'E5'], 1.5, [1, 2, 4], 88, 0.42],
          [['G#4', 'B4', 'D#5'], 1, [1, 3, 5], 84, 0.42],
          [null, 1.5],
          // Bar 3 (Bm)
          [['F#4', 'B4', 'D5'], 1.5, [1, 3, 5], 86, 0.48],
          ['C#5', 0.5, 4, 82, 0.72],
          ['B4', 1, 3, 80, 0.75],
          ['A4', 0.5, 2, 78, 0.72],
          ['G#4', 0.5, 1, 76, 0.72],
          // Bar 4 (F#m resolution)
          ['F#4', 1, 2, 86, 0.75],
          ['C#5', 0.5, 5, 84, 0.72],
          ['A4', 0.5, 3, 82, 0.72],
          [['F#4', 'A4', 'C#5'], 2, [1, 2, 4], 92, 0.94],
        ],
      },
    },
    forms: {
      3: [
        { part: 'intro', label: 'Wstęp (bas i smyczki)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (bas i smyczki)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'preChorus', label: 'Przedrefren', intensity: 2 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek i napięcie', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'preChorus', label: 'Przedrefren 1', intensity: 2 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'solo', label: 'Interludium funk-rock', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'preChorus', label: 'Przedrefren 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. LEONARD COHEN — HALLELUJAH (C-dur, 3/4, 110 BPM)
  // ═══════════════════════════════════════════════════════════════════════════
  'cohen-hallelujah': {
    defaultTier: 1,
    style: 'waltz',
    tierBpms: { 1: 88, 2: 96, 3: 104, 4: 110, 5: 114 },
    tierDescriptions: {
      1: 'Spokojna melodia zwrotki w C-dur (3/4) z pojedynczym basem — idealna na start.',
      2: 'Pełny temat zwrotki i refrenu „Hallelujah” z kołyszącym akompaniamentem walcowym.',
      3: 'Rozszerzona ballada z nastrojowym wstępem, drugą zwrotką (F–G–Am–F) i cichym finałem.',
      4: 'Pełny utwór: wstęp, zwrotki, poruszający mostek, schodzący bas w finale i delikatna koda.',
      5: 'Wersja koncertowa z lirycznym interludium ósemkowym, bogatą harmonią i finałem w oktawach.',
    },
    parts: {
      // 8 bars = 24 beats: warm, hymn-like 3/4 introduction (4 compound 6/8 bars)
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['C', 3],
          ['Am', 3],
          ['Am', 3],
          ['C', 3],
          ['Am', 3],
          ['Fmaj7', 3],
          ['G', 3],
        ],
        right: [
          ['E4', 1, 1], ['G4', 1, 3], ['C5', 1, 5],
          ['B4', 1, 4], ['G4', 1, 2], ['E4', 1, 1],
          ['E4', 1, 1], ['A4', 1, 3], ['C5', 1, 5],
          ['B4', 1, 4], ['A4', 1, 3], ['E4', 1, 1],
          ['G4', 1, 2], ['C5', 1, 4], ['E5', 1, 5],
          ['D5', 1, 4], ['C5', 1, 3], ['A4', 1, 1],
          ['A4', 1.5, 4], ['G4', 0.5, 3], ['E4', 1, 1],
          ['G4', 2, 3], ['D4', 1, 1],
        ],
      },

      // 8 bars = 24 beats: iconic "the fourth, the fifth, the minor fall, the major lift..."
      verse2: {
        label: 'Zwrotka 2 (rozwinięcie)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Am', 3],
          ['F', 3],
          ['G', 3],
          ['Am', 3],
          ['F', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 1-2 (C -> Am)
          ['G4', 1, 2], ['G4', 1, 2], ['C5', 1, 5],
          ['C5', 2, 5], ['B4', 0.5, 4], ['A4', 0.5, 3],
          // Bar 3-4 (F -> G: fourth, fifth)
          ['A4', 1, 3], ['C5', 1, 5], ['C5', 1, 5],
          ['B4', 1, 4], ['D5', 1, 5], ['D5', 1, 5],
          // Bar 5-6 (Am -> F: minor fall, major lift)
          ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 1, 2],
          ['A4', 1, 2], ['C5', 1, 4], ['F5', 1, 5],
          // Bar 7-8 (E7 -> Am: baffled king)
          ['E5', 1, 5], ['D5', 0.5, 4], ['B4', 0.5, 2], ['G#4', 1, 1],
          ['A4', 1.5, 2], ['C5', 0.5, 4], ['A4', 1, 2],
        ],
      },

      // 8 bars = 24 beats: emotive crescendo bridge with inversions & secondary dominant
      bridge: {
        label: 'Mostek i crescendo',
        style: 'waltz',
        chords: [
          ['Fmaj7', 3],
          ['C/E', 3],
          ['Dm7', 3],
          ['G', 3],
          ['E7', 3],
          ['Am', 3],
          ['F', 3],
          ['G7', 3],
        ],
        right: [
          ['A4', 1, 2], ['C5', 1, 4], ['E5', 1, 5],
          ['E5', 2, 5], ['C5', 1, 3],
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['A4', 1, 1],
          ['B4', 2, 2], ['D5', 1, 4],
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['B4', 1, 2],
          ['C5', 1, 3], ['E5', 1, 5], ['C5', 1, 3],
          ['A4', 1, 1], ['C5', 1, 3], ['F5', 1, 5],
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 1, 1],
        ],
      },

      // 8 bars = 24 beats: lyrical, flowing 8th-note concert piano interlude
      solo: {
        label: 'Interludium liryczne',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Am', 3],
          ['Fmaj7', 3],
          ['G', 3],
          ['Am', 3],
          ['F', 3],
          ['Dm7', 3],
          ['G7', 3],
        ],
        right: [
          ['E5', 0.5, 4], ['G5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['G4', 0.5, 1], ['C5', 0.5, 2],
          ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['A4', 0.5, 1], ['C5', 0.5, 3],
          ['F5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4],
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 0.5, 1], ['B4', 0.5, 2],
          ['C5', 0.5, 1], ['E5', 0.5, 2], ['A5', 0.5, 5], ['G5', 0.5, 4], ['E5', 0.5, 2], ['C5', 0.5, 1],
          ['A5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3], ['C5', 0.5, 1], ['F5', 0.5, 3],
          ['E5', 0.5, 4], ['F5', 0.5, 5], ['D5', 0.5, 3], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 0.5, 2],
          ['D5', 0.5, 3], ['F5', 0.5, 5], ['D5', 0.5, 3], ['B4', 0.5, 2], ['G4', 1, 1],
        ],
      },

      // 8 bars = 24 beats: soaring upper-register final chorus with descending bass line
      chorusFinal: {
        label: 'Refren finałowy (Hallelujah)',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['Fmaj7', 3],
          ['Am', 3],
          ['Am/G', 3],
          ['F', 3],
          ['C/E', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A4', 1, 1], ['C5', 1, 3], ['F5', 1, 5],
          ['E5', 2, 4], ['C5', 1, 2],
          ['C5', 1, 1], ['E5', 1, 3], ['A5', 1, 5],
          ['G5', 2, 4], ['E5', 1, 2],
          ['C5', 1, 1], ['F5', 1, 3], ['A5', 1, 5],
          ['G5', 2, 4], ['E5', 1, 2],
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['D5', 1, 3],
          ['C5', 3, 2],
        ],
      },

      // 4 bars = 12 beats: tender borrowed-minor plagal cadence (F -> Fm -> C/G -> C)
      outro: {
        label: 'Zakończenie (wyciszenie)',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['Fm', 3],
          ['C/G', 3],
          ['C', 3],
        ],
        right: [
          ['C5', 1, 5], ['A4', 1, 3], ['F4', 1, 1],
          ['C5', 1, 5], ['Ab4', 1, 3], ['F4', 1, 1],
          ['E4', 1, 1], ['G4', 1, 3], ['E4', 1, 1],
          ['C4', 3, 1],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. A-HA — TAKE ON ME (A-dur, 4/4, 160 BPM)
  // ═══════════════════════════════════════════════════════════════════════════
  'aha-take-on-me': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 120, 2: 136, 3: 148, 4: 160, 5: 164 },
    tierDescriptions: {
      1: 'Kultowy riff synth-pop w A-dur w wygodniejszym tempie i z prostym basem.',
      2: 'Riff przewodni oraz refren „Take on me” z lekkim, pulsacyjnym akompaniamentem.',
      3: 'Rozszerzona aranżacja ze wstępem arpeggiowym, śpiewną zwrotką i powrotem riffu.',
      4: 'Pełny hit lat 80. w oryginalnym tempie 160 BPM: wstęp, riff, zwrotki, mostek i finał.',
      5: 'Wersja koncertowa z iskrzącym solo syntezatorowym, oktawami i wysokim finałem falsetowym.',
    },
    parts: {
      // 8 bars = 32 beats: sparkling 80s synth-pop arpeggio intro building into the iconic riff
      intro: {
        label: 'Wstęp synth-pop',
        style: 'pop',
        chords: [
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['D', 4],
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1-4: crisp shimmering arpeggios
          ['B4', 1, 1], ['D5', 1, 2], ['F#5', 1, 4], ['D5', 1, 2],
          ['B4', 1, 1], ['E5', 1, 3], ['G#5', 1, 5], ['E5', 1, 3],
          ['C#5', 1, 1], ['E5', 1, 2], ['A5', 1, 5], ['E5', 1, 2],
          ['D5', 1, 1], ['F#5', 1, 3], ['A5', 1, 5], ['F#5', 1, 3],
          // Bar 5-8: energised 8th-note rise launching into the main riff
          ['F#5', 0.5, 4], ['D5', 0.5, 2], ['B4', 0.5, 1], ['D5', 0.5, 2], ['F#5', 1, 4], ['D5', 1, 2],
          ['G#5', 0.5, 5], ['E5', 0.5, 3], ['B4', 0.5, 1], ['E5', 0.5, 3], ['G#5', 1, 5], ['E5', 1, 3],
          ['A5', 0.5, 5], ['E5', 0.5, 2], ['C#5', 0.5, 1], ['E5', 0.5, 2], ['A5', 1, 5], ['E5', 1, 2],
          ['G#5', 1, 4], ['B5', 1, 5], ['G#5', 1, 4], ['E5', 1, 2],
        ],
      },

      // 8 bars = 32 beats: bright, bouncy synth-pop verse ("Talking away...")
      verse2: {
        label: 'Zwrotka (Talking away)',
        style: 'pop',
        chords: [
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['D', 4],
          ['Bm', 4],
          ['E', 4],
          ['F#m', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1 (Bm)
          ['F#4', 1, 1], ['B4', 1, 2], ['D5', 1, 4], ['C#5', 1, 3],
          // Bar 2 (E)
          ['B4', 1.5, 2], ['G#4', 0.5, 1], ['B4', 2, 2],
          // Bar 3 (A)
          ['A4', 1, 1], ['C#5', 1, 2], ['E5', 1, 4], ['C#5', 1, 2],
          // Bar 4 (D)
          ['D5', 1.5, 3], ['F#5', 0.5, 5], ['D5', 2, 3],
          // Bar 5 (Bm)
          ['D5', 0.5, 3], ['C#5', 0.5, 2], ['B4', 1, 1], ['D5', 1, 3], ['F#5', 1, 5],
          // Bar 6 (E)
          ['E5', 1, 4], ['B4', 1, 1], ['G#5', 1, 5], ['E5', 1, 3],
          // Bar 7 (F#m)
          ['F#5', 1, 4], ['E5', 0.5, 3], ['C#5', 0.5, 2], ['A4', 1, 1], ['C#5', 1, 2],
          // Bar 8 (E)
          ['E5', 1.5, 4], ['G#5', 0.5, 5], ['E5', 2, 4],
        ],
      },

      // 4 bars = 16 beats: punchy lift before the chorus ("I'll be gone in a day or two!")
      preChorus: {
        label: 'Przedrefren',
        style: 'pop',
        chords: [
          ['Bm', 4],
          ['E', 4],
          ['C#m', 4],
          ['D', 4],
        ],
        right: [
          ['B4', 1, 1], ['D5', 1, 2], ['F#5', 1, 4], ['D5', 1, 2],
          ['E5', 1, 3], ['G#5', 1, 5], ['E5', 1, 3], ['B4', 1, 1],
          ['C#5', 1, 1], ['E5', 1, 3], ['G#5', 1, 5], ['E5', 1, 3],
          ['F#5', 1, 4], ['A5', 1, 5], ['F#5', 1, 4], ['D5', 1, 2],
        ],
      },

      // 8 bars = 32 beats: atmospheric 80s synth-pad bridge shifting through relative minor
      bridge: {
        label: 'Mostek (klimat lat 80.)',
        style: 'ballad',
        chords: [
          ['F#m', 4],
          ['C#m', 4],
          ['D', 4],
          ['E', 4],
          ['Bm', 4],
          ['F#m', 4],
          ['D', 4],
          ['E7', 4],
        ],
        right: [
          ['C#5', 2, 2], ['F#5', 1, 4], ['A5', 1, 5],
          ['G#5', 2, 4], ['E5', 1, 2], ['C#5', 1, 1],
          ['D5', 1.5, 2], ['F#5', 0.5, 4], ['A5', 1, 5], ['F#5', 1, 4],
          ['G#5', 2, 4], ['E5', 2, 2],
          ['F#5', 1.5, 3], ['D5', 0.5, 1], ['B4', 1, 1], ['F#5', 1, 3],
          ['A5', 1.5, 5], ['F#5', 0.5, 3], ['C#5', 1, 1], ['A5', 1, 5],
          ['F#5', 1, 3], ['A5', 1, 5], ['F#5', 1, 3], ['D5', 1, 1],
          ['E5', 1, 2], ['G#5', 1, 4], ['B5', 1, 5], ['D6', 1, 5],
        ],
      },

      // 8 bars = 32 beats: dazzling, nimble synth-pop keyboard solo
      solo: {
        label: 'Solo syntezatorowe',
        style: 'pop',
        chords: [
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['D', 4],
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1 (Bm)
          ['F#5', 0.5, 4], ['D5', 0.5, 2], ['B4', 0.5, 1], ['D5', 0.5, 2],
          ['F#5', 0.5, 3], ['B5', 0.5, 5], ['F#5', 0.5, 3], ['D5', 0.5, 1],
          // Bar 2 (E)
          ['G#5', 0.5, 4], ['E5', 0.5, 2], ['B4', 0.5, 1], ['E5', 0.5, 2],
          ['G#5', 0.5, 4], ['B5', 0.5, 5], ['G#5', 0.5, 4], ['E5', 0.5, 2],
          // Bar 3 (A)
          ['A5', 0.5, 5], ['E5', 0.5, 2], ['C#5', 0.5, 1], ['E5', 0.5, 2],
          ['A5', 0.5, 4], ['C#6', 0.5, 5], ['A5', 0.5, 4], ['E5', 0.5, 2],
          // Bar 4 (D)
          ['D6', 0.5, 5], ['A5', 0.5, 3], ['F#5', 0.5, 2], ['D5', 0.5, 1],
          ['F#5', 0.5, 2], ['A5', 0.5, 4], ['D6', 1, 5],
          // Bar 5 (Bm)
          ['B5', 0.5, 4], ['A5', 0.5, 3], ['F#5', 0.5, 2], ['D5', 0.5, 1],
          ['F#5', 0.5, 2], ['B5', 0.5, 4], ['D6', 0.5, 5], ['B5', 0.5, 4],
          // Bar 6 (E)
          ['G#5', 0.5, 3], ['B5', 0.5, 4], ['E6', 0.5, 5], ['B5', 0.5, 4],
          ['G#5', 0.5, 3], ['E5', 0.5, 1], ['G#5', 0.5, 3], ['B5', 0.5, 4],
          // Bar 7 (A)
          ['C#6', 0.5, 4], ['B5', 0.5, 3], ['A5', 0.5, 2], ['E5', 0.5, 1],
          ['A5', 0.5, 2], ['C#6', 0.5, 4], ['E6', 1, 5],
          // Bar 8 (E)
          ['B5', 0.5, 3], ['G#5', 0.5, 2], ['E5', 0.5, 1], ['G#5', 0.5, 2],
          ['B5', 0.5, 3], ['D6', 0.5, 4], ['E6', 1, 5],
        ],
      },

      // 8 bars = 32 beats: triumphant final chorus soaring to high E6 falsetto peak
      chorusFinal: {
        label: 'Refren finałowy (Take on me!)',
        style: 'pop',
        chords: [
          ['A', 4],
          ['E', 4],
          ['F#m', 4],
          ['D', 4],
          ['A', 4],
          ['E', 4],
          ['Bm', 4],
          ['A', 4],
        ],
        right: [
          // Bar 1 (A): Take on me
          ['A5', 2, 3], ['E5', 1, 1], ['A5', 1, 3],
          // Bar 2 (E): Take me on
          ['G#5', 2, 3], ['E5', 1, 1], ['B5', 1, 5],
          // Bar 3 (F#m): I'll be gone
          ['A5', 1.5, 3], ['C#6', 0.5, 4], ['A5', 1, 3], ['F#5', 1, 2],
          // Bar 4 (D): in a day or two
          ['D5', 1, 1], ['F#5', 1, 2], ['A5', 1, 4], ['D6', 1, 5],
          // Bar 5 (A): soaring climax
          ['C#6', 2, 4], ['E6', 1, 5], ['C#6', 1, 4],
          // Bar 6 (E)
          ['B5', 2, 3], ['G#5', 1, 2], ['B5', 1, 3],
          // Bar 7 (Bm)
          ['A5', 1, 2], ['B5', 1, 3], ['D6', 1, 5], ['B5', 1, 3],
          // Bar 8 (A)
          ['C#6', 1, 4], ['A5', 1, 2], ['A5', 2, 2],
        ],
      },

      // 8 bars = 32 beats: jubilant riff-echo coda ending brightly on A major
      outro: {
        label: 'Outro (powrót riffu i finał)',
        style: 'pop',
        chords: [
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['D', 4],
          ['Bm', 4],
          ['E', 4],
          ['A', 4],
          ['A', 4],
        ],
        right: [
          ['F#5', 0.5, 4], ['F#5', 0.5, 4], ['D5', 0.5, 2], ['B4', 1, 1], ['B4', 1, 1], ['E5', 0.5, 3],
          ['E5', 1, 3], ['E5', 0.5, 3], ['G#5', 0.5, 4], ['G#5', 0.5, 4], ['A5', 0.5, 5], ['B5', 1, 5],
          ['A5', 0.5, 4], ['A5', 0.5, 4], ['A5', 0.5, 4], ['E5', 1, 2], ['D5', 1, 1], ['F#5', 0.5, 3],
          ['F#5', 1, 3], ['F#5', 0.5, 3], ['E5', 0.5, 2], ['D5', 1, 1], ['F#5', 1, 3],
          ['F#5', 1, 4], ['D5', 1, 2], ['B4', 1, 1], ['D5', 1, 2],
          ['E5', 1, 3], ['G#5', 1, 4], ['B5', 1, 5], ['G#5', 1, 4],
          ['A5', 1, 4], ['E5', 1, 2], ['C#5', 1, 1], ['E5', 1, 2],
          ['A5', 4, 5],
        ],
      },
    },
    forms: {
      3: [
        { part: 'intro', label: 'Wstęp synth-pop', intensity: 0 },
        { part: 'base1', label: 'Kultowy riff synth', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 2 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp synth-pop', intensity: 0 },
        { part: 'base1', label: 'Kultowy riff synth 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 1', intensity: 1 },
        { part: 'preChorus', label: 'Przedrefren', intensity: 2 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'base1', label: 'Kultowy riff synth 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (lat 80.)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Kultowy riff synth 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 1', intensity: 2 },
        { part: 'preChorus', label: 'Przedrefren 1', intensity: 2 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'base1', label: 'Kultowy riff synth 2', intensity: 3 },
        { part: 'solo', label: 'Interludium synth', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. EUROPE — THE FINAL COUNTDOWN (fis-moll, 4/4, 118 BPM)
  // ═══════════════════════════════════════════════════════════════════════════
  'europe-final-countdown': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 92, 2: 102, 3: 110, 4: 118, 5: 122 },
    tierDescriptions: {
      1: 'Słynny motyw klawiszowy w fis-moll w wolniejszym tempie z prostym, stabilnym basem.',
      2: 'Główna fanfara oraz heroiczny refren „The Final Countdown” w układzie na dwie ręce.',
      3: 'Rozszerzona wersja ze wstępem fanfarowym, zwrotką i mocnym rockowym zakończeniem.',
      4: 'Pełny utwór w tempie 118 BPM: kosmiczny wstęp, motyw, zwrotka, przedrefren, mostek i finał.',
      5: 'Pełna wersja koncertowa z neoklasycznym solo szesnastkowym, oktawami i potężną kodą.',
    },
    parts: {
      // 4 bars = 16 beats: cinematic descending space-synth fanfare intro
      intro: {
        label: 'Wstęp (kosmiczna fanfara)',
        style: 'rock',
        chords: [
          ['F#m', 4],
          ['E', 4],
          ['D', 4],
          ['C#7', 4],
        ],
        right: [
          ['F#4', 2, 1], ['C#5', 1.5, 4], ['A4', 0.5, 2],
          ['G#4', 2, 1], ['E5', 1.5, 5], ['B4', 0.5, 2],
          ['A4', 2, 1], ['F#5', 1, 5], ['D5', 1, 3],
          ['C#5', 1, 2], ['F5', 1, 4], ['G#5', 1.5, 5], ['F5', 0.5, 4],
        ],
      },

      // 8 bars = 32 beats: driving arena-rock verse ("We're leaving together...")
      verse2: {
        label: 'Zwrotka (We are leaving together)',
        style: 'rock',
        chords: [
          ['F#m', 4],
          ['E', 4],
          ['D', 4],
          ['E', 4],
          ['F#m', 4],
          ['Bm', 4],
          ['D', 4],
          ['C#7', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['F#4', 0.5, 1], ['F#4', 0.5, 1], ['A4', 1, 2], ['C#5', 1, 4], ['A4', 1, 2],
          // Bar 2 (E)
          ['G#4', 0.5, 1], ['B4', 0.5, 3], ['E5', 1.5, 5], ['B4', 1.5, 3],
          // Bar 3 (D)
          ['A4', 1, 1], ['D5', 1, 3], ['F#5', 1, 5], ['D5', 1, 3],
          // Bar 4 (E)
          ['E5', 1.5, 4], ['B4', 0.5, 2], ['G#4', 1, 1], ['B4', 1, 2],
          // Bar 5 (F#m)
          ['C#5', 0.5, 3], ['C#5', 0.5, 3], ['F#5', 1, 5], ['E5', 0.5, 4], ['C#5', 0.5, 3], ['A4', 1, 1],
          // Bar 6 (Bm)
          ['B4', 0.5, 1], ['D5', 0.5, 3], ['F#5', 1.5, 5], ['D5', 0.5, 3], ['B4', 1, 1],
          // Bar 7 (D)
          ['D5', 1, 2], ['E5', 0.5, 3], ['F#5', 0.5, 4], ['A5', 1, 5], ['F#5', 1, 4],
          // Bar 8 (C#7)
          ['G#5', 1.5, 5], ['F5', 0.5, 4], ['C#5', 1, 2], ['F5', 1, 4],
        ],
      },

      // 4 bars = 16 beats: heroic lift ("With so many light years to go...")
      preChorus: {
        label: 'Przedrefren',
        style: 'rock',
        chords: [
          ['D', 4],
          ['C#m', 4],
          ['Bm', 4],
          ['E', 4],
        ],
        right: [
          ['A4', 0.5, 1], ['D5', 0.5, 2], ['F#5', 1.5, 4], ['A5', 0.5, 5], ['F#5', 1, 4],
          ['E5', 1.5, 3], ['G#5', 0.5, 5], ['E5', 1, 3], ['C#5', 1, 2],
          ['D5', 1, 2], ['F#5', 1, 4], ['B5', 1, 5], ['F#5', 1, 4],
          ['G#5', 1, 4], ['E5', 1, 2], ['G#5', 1, 4], ['B5', 1, 5],
        ],
      },

      // 8 bars = 32 beats: monumental symphonic-rock bridge building to the solo
      bridge: {
        label: 'Mostek symfoniczny',
        style: 'rock',
        chords: [
          ['D', 4],
          ['E', 4],
          ['F#m', 4],
          ['A', 4],
          ['Bm', 4],
          ['E', 4],
          ['D', 4],
          ['C#7', 4],
        ],
        right: [
          ['F#5', 2, 4], ['D5', 1, 2], ['A4', 1, 1],
          ['G#5', 2, 5], ['E5', 1, 3], ['B4', 1, 1],
          ['A5', 1.5, 5], ['F#5', 0.5, 3], ['C#5', 1, 1], ['F#5', 1, 3],
          ['A5', 2, 4], ['C#6', 1, 5], ['A5', 1, 4],
          ['B5', 1.5, 5], ['F#5', 0.5, 3], ['D5', 1, 1], ['F#5', 1, 3],
          ['G#5', 1.5, 4], ['E5', 0.5, 2], ['B4', 1, 1], ['E5', 1, 2],
          ['F#5', 1, 3], ['A5', 1, 4], ['D6', 1, 5], ['A5', 1, 4],
          ['G#5', 1, 4], ['F5', 1, 3], ['C#5', 1, 1], ['G#5', 1, 4],
        ],
      },

      // 8 bars = 32 beats: blazing neoclassical arena-rock 16th-note solo in F# harmonic/natural minor
      solo: {
        label: 'Solo koncertowe (neoklasyczne)',
        style: 'rock',
        chords: [
          ['F#m', 4],
          ['D', 4],
          ['Bm', 4],
          ['C#7', 4],
          ['F#m', 4],
          ['E', 4],
          ['D', 4],
          ['C#7', 4],
        ],
        right: [
          // Bar 1 (F#m arpeggio cascade)
          ['F#4', 0.25, 1], ['A4', 0.25, 2], ['C#5', 0.25, 3], ['F#5', 0.25, 5],
          ['C#5', 0.25, 3], ['A4', 0.25, 2], ['C#5', 0.25, 3], ['F#5', 0.25, 5],
          ['A5', 0.5, 5], ['F#5', 0.5, 4], ['C#5', 0.5, 2], ['A4', 0.5, 1],
          // Bar 2 (D)
          ['D5', 0.25, 1], ['F#5', 0.25, 2], ['A5', 0.25, 4], ['D6', 0.25, 5],
          ['A5', 0.25, 4], ['F#5', 0.25, 2], ['A5', 0.25, 4], ['D6', 0.25, 5],
          ['A5', 0.5, 4], ['F#5', 0.5, 2], ['D5', 1, 1],
          // Bar 3 (Bm)
          ['B4', 0.25, 1], ['D5', 0.25, 2], ['F#5', 0.25, 3], ['B5', 0.25, 5],
          ['F#5', 0.25, 3], ['D5', 0.25, 2], ['F#5', 0.25, 3], ['B5', 0.25, 5],
          ['D6', 0.5, 5], ['B5', 0.5, 4], ['F#5', 1, 2],
          // Bar 4 (C#7 harmonic minor — F = E#)
          ['G#5', 0.25, 3], ['F5', 0.25, 2], ['C#5', 0.25, 1], ['F5', 0.25, 2],
          ['G#5', 0.25, 3], ['B5', 0.25, 4], ['C#6', 0.25, 5], ['B5', 0.25, 4],
          ['G#5', 0.5, 3], ['F5', 0.5, 2], ['C#5', 1, 1],
          // Bar 5 (F#m soaring sequence)
          ['F#5', 0.5, 2], ['G#5', 0.5, 3], ['A5', 0.5, 4], ['C#6', 0.5, 5],
          ['A5', 0.25, 4], ['G#5', 0.25, 3], ['A5', 0.25, 4], ['C#6', 0.25, 5],
          ['F#6', 1, 5],
          // Bar 6 (E)
          ['E6', 0.25, 5], ['C#6', 0.25, 4], ['B5', 0.25, 3], ['G#5', 0.25, 2],
          ['B5', 0.25, 3], ['E6', 0.25, 5], ['B5', 0.25, 3], ['G#5', 0.25, 2],
          ['E5', 0.5, 1], ['G#5', 0.5, 2], ['B5', 1, 4],
          // Bar 7 (D)
          ['D6', 0.25, 5], ['C#6', 0.25, 4], ['A5', 0.25, 2], ['F#5', 0.25, 1],
          ['A5', 0.25, 2], ['D6', 0.25, 5], ['A5', 0.25, 2], ['F#5', 0.25, 1],
          ['D5', 0.5, 1], ['F#5', 0.5, 2], ['A5', 1, 4],
          // Bar 8 (C#7) — heroic final scalar launch
          ['G#5', 0.25, 1], ['A5', 0.25, 2], ['B5', 0.25, 3], ['C#6', 0.25, 4],
          ['B5', 0.25, 3], ['G#5', 0.25, 2], ['F5', 0.25, 1], ['G#5', 0.25, 2],
          ['C#6', 1, 5], ['G#5', 1, 3],
        ],
      },

      // 8 bars = 32 beats: triumphant upper-octave fanfare & heroic final chorus
      chorusFinal: {
        label: 'Wielki finał (fanfara i refren)',
        style: 'rock',
        chords: [
          ['F#m', 4],
          ['D', 4],
          ['Bm', 4],
          ['E', 4],
          ['F#m', 4],
          ['D', 4],
          ['E', 4],
          ['F#m', 4],
        ],
        right: [
          // Bar 1 (F#m): iconic fanfare an octave higher
          [null, 1], ['C#6', 0.25, 4], ['B5', 0.25, 3], ['C#6', 1, 4], ['F#5', 1.5, 1],
          // Bar 2 (D)
          [null, 1], ['D6', 0.25, 5], ['C#6', 0.25, 4], ['D6', 0.5, 5], ['C#6', 0.5, 4], ['B5', 1.5, 3],
          // Bar 3 (Bm)
          [null, 1], ['D6', 0.25, 5], ['C#6', 0.25, 4], ['D6', 1, 5], ['F#5', 1.5, 1],
          // Bar 4 (E)
          [null, 1], ['B5', 0.25, 3], ['A5', 0.25, 2], ['B5', 0.5, 3], ['A5', 0.5, 2],
          ['G#5', 0.5, 1], ['B5', 0.5, 3], ['A5', 0.5, 2],
          // Bar 5 (F#m): soaring anthemic cadence
          ['C#6', 0.5, 4], ['B5', 0.5, 3], ['C#6', 1, 4], ['F#6', 1, 5], ['C#6', 1, 3],
          // Bar 6 (D)
          ['D6', 0.5, 4], ['C#6', 0.5, 3], ['D6', 1, 4], ['F#6', 1, 5], ['D6', 1, 3],
          // Bar 7 (E)
          ['E6', 1, 5], ['C#6', 1, 4], ['B5', 1, 3], ['G#5', 1, 2],
          // Bar 8 (F#m)
          ['A5', 1, 3], ['C#6', 1, 4], ['F#5', 2, 1],
        ],
      },

      // 4 bars = 16 beats: grandiose arena-rock resolving coda on F#m
      outro: {
        label: 'Outro (finałowa fanfara)',
        style: 'rock',
        chords: [
          ['D', 4],
          ['E', 4],
          ['F#m', 4],
          ['F#m', 4],
        ],
        right: [
          ['D5', 0.5, 2], ['F#5', 0.5, 3], ['A5', 1.5, 5], ['F#5', 1.5, 3],
          ['E5', 0.5, 1], ['G#5', 0.5, 3], ['B5', 1.5, 5], ['G#5', 1.5, 3],
          ['C#5', 0.25, 2], ['B4', 0.25, 1], ['C#5', 0.5, 2], ['F#5', 1, 4], ['A5', 1, 5], ['C#6', 1, 5],
          ['F#5', 4, 3],
        ],
      },
    },
    forms: {
      3: [
        { part: 'intro', label: 'Wstęp (fanfara)', intensity: 0 },
        { part: 'base1', label: 'Motyw klawiszowy', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 2 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (kosmiczna fanfara)', intensity: 0 },
        { part: 'base1', label: 'Motyw klawiszowy 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka', intensity: 1 },
        { part: 'preChorus', label: 'Przedrefren', intensity: 2 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'base1', label: 'Motyw klawiszowy 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek symfoniczny', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Motyw klawiszowy 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka', intensity: 2 },
        { part: 'preChorus', label: 'Przedrefren 1', intensity: 2 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'base1', label: 'Motyw klawiszowy 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek symfoniczny', intensity: 2 },
        { part: 'solo', label: 'Solo neoklasyczne', intensity: 3 },
        { part: 'preChorus', label: 'Przedrefren 2', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },
};
