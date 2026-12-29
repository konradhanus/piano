/**
 * 30 Iconic World Film Soundtracks & Global Piano Hits (1963–2026)
 * Arranged specifically for 61-key Casio LK-280 (C2–C7) with authentic 2-hand parts & fingerings (1–5).
 * Highlights: Henry Mancini — Różowa Pantera (The Pink Panther Theme), Interstellar, Amelia,
 * Harry Potter, Star Wars, Ojciec Chrzestny, River Flows in You, Imagine, Bohemian Rhapsody,
 * Let It Be, Hallelujah, Clocks, Take On Me, The Final Countdown & more!
 */

import { buildSong, buildLeftAccomp } from './songBuilder.js';

export const WORLD_HITS = [
  // 1. Henry Mancini — Różowa Pantera (The Pink Panther Theme, 1963) — Full iconic chromatic jazz arrangement!
  buildSong({
    id: 'mancini-rozowa-pantera',
    title: 'Różowa Pantera (The Pink Panther Theme)',
    artist: 'Henry Mancini',
    genre: 'Filmowa',
    year: 1963,
    difficulty: 2,
    bpm: 116,
    timeSignature: [4, 4],
    keySignature: 'e-moll',
    description:
      'Kultowy, skradający się temat jazzowy Henry’ego Manciniego z charakterystycznymi półtonami (D#–E, F#–G) i pulsującym basem w e-moll.',
    sections: [
      { label: 'Skradający się wstęp', beat: 0 },
      { label: 'Temat główny A', beat: 8 },
      { label: 'Temat B (kulminacja)', beat: 24 },
      { label: 'Finał jazzowy', beat: 40 },
    ],
    right: [
      // Wstęp (2 takty = 8 uderzeń)
      [null, 3], ['D#4', 0.5, 2], ['E4', 0.5, 3],
      [null, 1], ['F#4', 0.5, 4], ['G4', 0.5, 5], [null, 1], ['D#4', 0.5, 2], ['E4', 0.5, 3],

      // Temat główny A (4 takty = 16 uderzeń)
      [null, 0.5], ['F#4', 0.5, 3], ['G4', 0.5, 4], ['C5', 0.5, 5], ['B4', 1, 4], ['E4', 0.5, 1], ['G4', 0.5, 2],
      ['B4', 1, 4], ['Bb4', 2, 3], ['A4', 0.5, 2], ['G4', 0.5, 1],
      ['E4', 0.5, 1], ['D4', 0.5, 1], ['E4', 2, 2], ['D#4', 0.5, 1], ['E4', 0.5, 2],
      [null, 1], ['F#4', 0.5, 3], ['G4', 0.5, 4], [null, 1], ['D#4', 0.5, 1], ['E4', 0.5, 2],

      // Temat B z wysokim wejściem (4 takty = 16 uderzeń)
      [null, 0.5], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['C5', 0.5, 5], ['B4', 1, 4], ['G4', 0.5, 2], ['B4', 0.5, 3],
      ['E5', 1, 5], ['D#5', 2, 4], [null, 1],
      ['E5', 0.5, 5], ['D5', 0.5, 4], ['B4', 0.5, 2], ['A4', 0.5, 1], ['G4', 0.5, 2], ['E4', 0.5, 1], ['Bb4', 0.5, 4], ['A4', 0.5, 3],
      ['Bb4', 0.5, 4], ['A4', 0.5, 3], ['Bb4', 0.5, 4], ['A4', 0.5, 3], ['G4', 1, 2], ['E4', 1, 1],

      // Powrót tematu i finał (4 takty = 16 uderzeń)
      ['D4', 0.5, 1], ['E4', 2.5, 2], ['D#4', 0.5, 1], ['E4', 0.5, 2],
      [null, 0.5], ['F#4', 0.5, 3], ['G4', 0.5, 4], ['C5', 0.5, 5], ['B4', 1, 4], ['E4', 0.5, 1], ['G4', 0.5, 2],
      ['B4', 1, 4], ['Bb4', 1.5, 3], ['A4', 0.5, 2], ['G4', 0.5, 1], ['D4', 0.5, 1],
      ['E4', 3, 2], [null, 1],
    ],
    left: [
      // Wstęp — charakterystyczny skradający się ostinato bas w e-moll (8 uderzeń)
      ['E2', 1, 5, 76, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['E2', 1, 5, 74, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.55],
      ['E2', 1, 5, 76, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['E2', 1, 5, 74, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.55],
      // Temat A (16 uderzeń)
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['E2', 1, 5, 76, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.55],
      ['A2', 1, 5, 78, 0.65], [['E3', 'G3'], 1, [2, 1], 68, 0.55], ['B2', 1, 4, 76, 0.65], [['F#3', 'A3'], 1, [2, 1], 68, 0.55],
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['E2', 1, 5, 74, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.55],
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['E2', 1, 5, 74, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.55],
      // Temat B (16 uderzeń)
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['C3', 1, 3, 76, 0.65], [['G3', 'B3'], 1, [2, 1], 68, 0.55],
      ['B2', 1, 4, 80, 0.65], [['F#3', 'A3'], 1, [2, 1], 70, 0.55], ['B2', 2, 4, 76, 0.75],
      ['A2', 1, 5, 78, 0.65], [['E3', 'G3'], 1, [2, 1], 68, 0.55], ['C3', 1, 3, 76, 0.65], ['B2', 1, 4, 76, 0.65],
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['B2', 1, 4, 74, 0.65], [['F#3', 'A3'], 1, [2, 1], 68, 0.55],
      // Finał (16 uderzeń)
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['E2', 1, 5, 74, 0.65], [['C3', 'G3'], 1, [2, 1], 68, 0.55],
      ['E2', 1, 5, 78, 0.65], [['B2', 'G3'], 1, [2, 1], 68, 0.55], ['C3', 1, 3, 76, 0.65], [['G3', 'B3'], 1, [2, 1], 68, 0.55],
      ['A2', 1, 5, 78, 0.65], ['B2', 1, 4, 78, 0.65], ['B2', 2, 4, 76, 0.7],
      [['E2', 'B2', 'E3'], 3, [5, 2, 1], 82, 0.85], [null, 1],
    ],
  }),

  // 2. Hans Zimmer — Interstellar (First Step / Cornfield Chase, 2014)
  buildSong({
    id: 'zimmer-interstellar',
    title: 'Interstellar (Cornfield Chase)',
    artist: 'Hans Zimmer',
    genre: 'Filmowa',
    year: 2014,
    difficulty: 2,
    bpm: 108,
    timeSignature: [3, 4],
    keySignature: 'a-moll',
    description:
      'Hipnotyczny kosmiczny motyw fortepianowy z filmu Interstellar — równomierne ósemki i narastające akordy F–G–Am.',
    sections: [
      { label: 'Motyw główny (A–E, B–E)', beat: 0 },
      { label: 'Rozwinięcie (oktawa wyżej)', beat: 24 },
    ],
    right: [
      // 8 taktów w 3/4 = 24 uderzenia
      ['A4', 0.5, 1], ['E5', 0.5, 5], ['A4', 0.5, 1], ['E5', 0.5, 5], ['A4', 0.5, 1], ['E5', 0.5, 5],
      ['A4', 0.5, 1], ['E5', 0.5, 5], ['A4', 0.5, 1], ['E5', 0.5, 5], ['A4', 0.5, 1], ['E5', 0.5, 5],
      ['B4', 0.5, 2], ['E5', 0.5, 5], ['B4', 0.5, 2], ['E5', 0.5, 5], ['B4', 0.5, 2], ['E5', 0.5, 5],
      ['B4', 0.5, 2], ['E5', 0.5, 5], ['B4', 0.5, 2], ['E5', 0.5, 5], ['B4', 0.5, 2], ['E5', 0.5, 5],
      ['C5', 0.5, 3], ['E5', 0.5, 5], ['C5', 0.5, 3], ['E5', 0.5, 5], ['C5', 0.5, 3], ['E5', 0.5, 5],
      ['C5', 0.5, 3], ['E5', 0.5, 5], ['C5', 0.5, 3], ['E5', 0.5, 5], ['C5', 0.5, 3], ['E5', 0.5, 5],
      ['D5', 0.5, 4], ['E5', 0.5, 5], ['D5', 0.5, 4], ['E5', 0.5, 5], ['C5', 0.5, 3], ['E5', 0.5, 5],
      ['B4', 0.5, 2], ['E5', 0.5, 5], ['B4', 0.5, 2], ['E5', 0.5, 5], ['B4', 0.5, 2], ['E5', 0.5, 5],
      // Rozwinięcie (24 uderzenia)
      ['A5', 1.5, 5], ['G5', 1.5, 4],
      ['E5', 2, 2], ['C5', 1, 1],
      ['B5', 1.5, 5], ['G5', 1.5, 3],
      ['D5', 3, 1],
      ['C6', 1.5, 5], ['B5', 1.5, 4],
      ['A5', 2, 3], ['E5', 1, 1],
      ['G5', 1.5, 3], ['F5', 1.5, 2],
      ['E5', 3, 1],
    ],
    left: buildLeftAccomp(
      [
        ['F', 3], ['F', 3], ['G', 3], ['G', 3], ['Am', 3], ['Am', 3], ['G', 3], ['G', 3],
        ['F', 3], ['F', 3], ['G', 3], ['G', 3], ['Am', 3], ['Am', 3], ['G', 3], ['Am', 3],
      ],
      'waltz'
    ),
  }),

  // 3. Yann Tiersen — Comptine d'un autre été (Amelia, 2001)
  buildSong({
    id: 'tiersen-comptine-amelia',
    title: "Comptine d'un autre été (Amelia)",
    artist: 'Yann Tiersen',
    genre: 'Filmowa',
    year: 2001,
    difficulty: 3,
    bpm: 96,
    timeSignature: [4, 4],
    keySignature: 'e-moll',
    description:
      'Słynny paryski walc-etiuda z filmu „Amelia” — charakterystyczny akompaniament Em–G–Bm–D i śpiewna melodia.',
    sections: [
      { label: 'Temat liryczny', beat: 0 },
      { label: 'Wariacja (oktawa wyżej)', beat: 16 },
    ],
    right: [
      ['F#4', 0.5, 2], ['G4', 0.5, 3], ['F#4', 1, 2], ['E4', 2, 1],
      ['G4', 0.5, 3], ['F#4', 0.5, 2], ['D4', 3, 1],
      ['F#4', 0.5, 2], ['G4', 0.5, 3], ['F#4', 1, 2], ['D4', 2, 1],
      ['F#4', 1, 2], ['D4', 3, 1],
      // Wariacja oktawę wyżej
      ['B4', 0.5, 1], ['E5', 0.5, 3], ['G5', 1, 5], ['F#5', 1, 4], ['E5', 1, 3],
      ['D5', 0.5, 2], ['G5', 0.5, 5], ['F#5', 1, 4], ['D5', 2, 2],
      ['B4', 0.5, 1], ['D5', 0.5, 2], ['F#5', 1, 4], ['E5', 1, 3], ['D5', 1, 2],
      ['F#5', 2, 4], ['D5', 2, 2],
    ],
    left: buildLeftAccomp(
      [['Em', 4], ['G', 4], ['Bm', 4], ['D', 4], ['Em', 4], ['G', 4], ['Bm', 4], ['D', 4]],
      'arpeggio'
    ),
  }),

  // 4. John Williams — Hedwig's Theme (Harry Potter, 2001)
  buildSong({
    id: 'williams-harry-potter',
    title: "Hedwig's Theme (Harry Potter)",
    artist: 'John Williams',
    genre: 'Filmowa',
    year: 2001,
    difficulty: 2,
    bpm: 124,
    timeSignature: [3, 4],
    keySignature: 'e-moll',
    description:
      'Magiczny temat ze świata Harry’ego Pottera w metrum 3/4 z charakterystycznymi chromatyzmami.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Temat B (kulminacja)', beat: 24 },
    ],
    right: [
      // Przedtakt + Temat A (24 uderzenia)
      [null, 2], ['B4', 1, 1],
      ['E5', 1.5, 3], ['G5', 0.5, 5], ['F#5', 1, 4],
      ['E5', 2, 3], ['B5', 1, 5],
      ['A5', 3, 4],
      ['F#5', 3, 2],
      ['E5', 1.5, 2], ['G5', 0.5, 4], ['F#5', 1, 3],
      ['D#5', 2, 1], ['F5', 1, 2],
      ['B4', 3, 1],

      // Temat B (24 uderzenia)
      [null, 2], ['B4', 1, 1],
      ['E5', 1.5, 2], ['G5', 0.5, 4], ['F#5', 1, 3],
      ['E5', 2, 2], ['B5', 1, 5],
      ['D6', 2, 5], ['C#6', 1, 4],
      ['C6', 2, 3], ['G#5', 1, 1],
      ['C6', 1.5, 4], ['B5', 0.5, 3], ['Bb5', 1, 2],
      ['Bb4', 2, 1], ['G5', 1, 4],
      ['E5', 3, 2],
    ],
    left: buildLeftAccomp(
      [
        ['Em', 3], ['Em', 3], ['Em', 3], ['Am', 3], ['B7', 3], ['Em', 3], ['B7', 3], ['Em', 3],
        ['Em', 3], ['Em', 3], ['Em', 3], ['G', 3], ['C', 3], ['Am', 3], ['B7', 3], ['Em', 3],
      ],
      'waltz'
    ),
  }),

  // 5. John Williams — Marsz Imperialny (Star Wars, 1980)
  buildSong({
    id: 'williams-marsz-imperialny',
    title: 'Marsz Imperialny (Star Wars)',
    artist: 'John Williams',
    genre: 'Filmowa',
    year: 1980,
    difficulty: 2,
    bpm: 104,
    timeSignature: [4, 4],
    keySignature: 'g-moll',
    description:
      'Potężny, marszowy motyw Dartha Vadera w g-moll z punktowanym rytmem i twardym akompaniamentem basowym.',
    sections: [
      { label: 'Temat główny', beat: 0 },
      { label: 'Kontrast (wysokie G5)', beat: 16 },
    ],
    right: [
      // Temat główny (16 uderzeń)
      ['G4', 1, 3], ['G4', 1, 3], ['G4', 1, 3], ['Eb4', 0.75, 1], ['Bb4', 0.25, 5],
      ['G4', 1, 3], ['Eb4', 0.75, 1], ['Bb4', 0.25, 5], ['G4', 2, 3],
      ['D5', 1, 4], ['D5', 1, 4], ['D5', 1, 4], ['Eb5', 0.75, 5], ['Bb4', 0.25, 2],
      ['F#4', 1, 2], ['Eb4', 0.75, 1], ['Bb4', 0.25, 5], ['G4', 2, 3],
      // Kontrast (16 uderzeń)
      ['G5', 1, 5], ['G4', 0.75, 1], ['G4', 0.25, 1], ['G5', 1, 5], ['F#5', 0.75, 4], ['F5', 0.25, 3],
      ['E5', 0.5, 2], ['Eb5', 0.5, 2], ['E5', 1, 3], ['G#4', 0.5, 1], ['C#5', 1, 4], ['C5', 0.5, 3],
      ['B4', 0.5, 2], ['Bb4', 0.5, 2], ['A4', 0.5, 1], ['Bb4', 0.5, 2], ['Eb4', 1, 1], ['F#4', 1, 2],
      ['Eb4', 0.75, 1], ['Bb4', 0.25, 5], ['G4', 1, 3], ['Eb4', 0.75, 1], ['Bb4', 0.25, 5], ['G4', 1, 3],
    ],
    left: buildLeftAccomp(
      [['Gm', 4], ['Eb', 4], ['Gm', 4], ['Gm', 4], ['Gm', 4], ['Cm', 4], ['D', 4], ['Gm', 4]],
      'rock'
    ),
  }),

  // 6. Nino Rota — Ojciec Chrzestny (Speak Softly Love, 1972)
  buildSong({
    id: 'rota-ojciec-chrzestny',
    title: 'Ojciec Chrzestny (Speak Softly Love)',
    artist: 'Nino Rota',
    genre: 'Filmowa',
    year: 1972,
    difficulty: 2,
    bpm: 84,
    timeSignature: [4, 4],
    keySignature: 'a-moll',
    description:
      'Słynny sycylijski temat z „Ojca Chrzestnego” w nastrojowej tonacji a-moll.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Refren (Speak Softly Love)', beat: 16 },
    ],
    right: [
      [null, 1], ['E4', 0.5, 1], ['A4', 0.5, 3], ['C5', 0.5, 5], ['B4', 0.5, 4], ['A4', 0.5, 3], ['C5', 0.5, 5],
      ['A4', 0.5, 3], ['B4', 0.5, 4], ['A4', 0.5, 3], ['F4', 0.5, 2], ['G4', 0.5, 3], ['E4', 1.5, 1],
      [null, 1], ['E4', 0.5, 1], ['A4', 0.5, 3], ['C5', 0.5, 5], ['B4', 0.5, 4], ['A4', 0.5, 3], ['C5', 0.5, 5],
      ['A4', 0.5, 3], ['B4', 0.5, 4], ['A4', 0.5, 3], ['E4', 0.5, 2], ['Eb4', 0.5, 2], ['D4', 1.5, 1],

      ['D4', 0.5, 1], ['F4', 0.5, 2], ['G#4', 0.5, 3], ['B4', 2.5, 5],
      ['D4', 0.5, 1], ['F4', 0.5, 2], ['G#4', 0.5, 3], ['A4', 2.5, 4],
      ['C4', 0.5, 1], ['E4', 0.5, 2], ['Bb4', 0.5, 5], ['A4', 0.5, 4], ['G4', 0.5, 3], ['A4', 0.5, 4], ['G4', 0.5, 3], ['F4', 0.5, 2],
      ['F4', 1, 2], ['G#4', 1, 3], ['A4', 2, 4],
    ],
    left: buildLeftAccomp(
      [['Am', 4], ['Am', 4], ['Am', 4], ['Dm', 4], ['E7', 4], ['Am', 4], ['Dm', 4], ['Am', 4]],
      'ballad'
    ),
  }),

  // 7. James Horner — My Heart Will Go On (Titanic, 1997)
  buildSong({
    id: 'horner-titanic',
    title: 'My Heart Will Go On (Titanic)',
    artist: 'James Horner / Céline Dion',
    genre: 'Filmowa',
    year: 1997,
    difficulty: 2,
    bpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Najsłynniejsza filmowa ballada lat 90. z płynącym akompaniamentem i podniosłym refrenem.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Near, far, wherever you are)', beat: 16 },
    ],
    right: [
      ['E4', 1.5, 2], ['E4', 0.5, 2], ['E4', 1, 2], ['E4', 1, 2],
      ['D4', 1, 1], ['E4', 2, 2], ['E4', 1, 2],
      ['D4', 1, 1], ['E4', 1, 2], ['F4', 1, 3], ['G4', 1, 4],
      ['F4', 2, 3], ['E4', 2, 2],
      // Refren
      ['E4', 2, 1], ['G4', 2, 3],
      ['A4', 1.5, 4], ['G4', 0.5, 3], ['F4', 1, 2], ['E4', 1, 1],
      ['D4', 1, 1], ['E4', 1, 2], ['F4', 1, 3], ['G4', 1, 4],
      ['C4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['C', 4], ['G', 4], ['F', 4], ['G', 4], ['Am', 4], ['G', 4], ['F', 4], ['C', 4]],
      'ballad'
    ),
  }),

  // 8. Yiruma — River Flows in You (2001)
  buildSong({
    id: 'yiruma-river-flows-in-you',
    title: 'River Flows in You',
    artist: 'Yiruma',
    genre: 'Ballady',
    year: 2001,
    difficulty: 3,
    bpm: 72,
    timeSignature: [4, 4],
    keySignature: 'A-dur',
    description:
      'Najpopularniejszy współczesny utwór fortepianowy świata — krystaliczna melodia z delikatnym falowaniem arpeggio.',
    sections: [
      { label: 'Wstęp i temat A', beat: 0 },
      { label: 'Kulminacja (szesnastki)', beat: 16 },
    ],
    right: [
      ['A5', 0.5, 5], ['G#5', 0.5, 4], ['A5', 0.5, 5], ['G#5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 2], ['A5', 0.5, 5], ['D5', 0.5, 1],
      ['C#5', 2, 2], ['A4', 1, 1], ['B4', 1, 2],
      ['A5', 0.5, 5], ['G#5', 0.5, 4], ['A5', 0.5, 5], ['G#5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 2], ['A5', 0.5, 5], ['D5', 0.5, 1],
      ['C#5', 2, 2], ['E5', 2, 4],
      // Kulminacja
      ['A4', 0.5, 1], ['B4', 0.5, 2], ['C#5', 1, 3], ['C#5', 0.5, 3], ['D5', 0.5, 4], ['E5', 1, 5],
      ['E5', 0.5, 5], ['D5', 0.5, 4], ['C#5', 1, 3], ['B4', 2, 2],
      ['A4', 0.5, 1], ['B4', 0.5, 2], ['C#5', 1, 3], ['E5', 1, 5], ['D5', 1, 4],
      ['C#5', 2, 3], ['A4', 2, 1],
    ],
    left: buildLeftAccomp(
      [['F#m', 4], ['D', 4], ['A', 4], ['E', 4], ['F#m', 4], ['D', 4], ['A', 4], ['E', 4]],
      'ballad'
    ),
  }),

  // 9. Ludovico Einaudi — Nuvole Bianche (2004)
  buildSong({
    id: 'einaudi-nuvole-bianche',
    title: 'Nuvole Bianche',
    artist: 'Ludovico Einaudi',
    genre: 'Filmowa',
    year: 2004,
    difficulty: 2,
    bpm: 88,
    timeSignature: [4, 4],
    keySignature: 'f-moll',
    description:
      'Minimalistyczne, niezwykle wzruszające arcydzieło współczesnej muzyki fortepianowej Ludovica Einaudiego.',
    sections: [
      { label: 'Wstęp (Białe chmury)', beat: 0 },
      { label: 'Temat główny', beat: 16 },
    ],
    right: [
      ['C5', 1, 4], ['Bb4', 1, 3], ['Ab4', 1, 2], ['G4', 1, 1],
      ['Ab4', 2, 2], ['F4', 2, 1],
      ['C5', 1, 4], ['Db5', 1, 5], ['C5', 1, 4], ['Bb4', 1, 3],
      ['G4', 4, 1],
      ['F5', 1.5, 5], ['Eb5', 0.5, 4], ['C5', 1, 2], ['Bb4', 1, 1],
      ['C5', 1, 3], ['Ab4', 1, 1], ['F4', 2, 1],
      ['Bb4', 1, 3], ['Ab4', 1, 2], ['G4', 1, 1], ['Eb4', 1, 1],
      ['F4', 4, 2],
    ],
    left: buildLeftAccomp(
      [['Fm', 4], ['Ab', 4], ['Eb', 4], ['Bb', 4], ['Fm', 4], ['Ab', 4], ['Eb', 4], ['Fm', 4]],
      'arpeggio'
    ),
  }),

  // 10. Ludovico Einaudi — Una Mattina (Nietykalni, 2004)
  buildSong({
    id: 'einaudi-una-mattina',
    title: 'Una Mattina (Nietykalni)',
    artist: 'Ludovico Einaudi',
    genre: 'Filmowa',
    year: 2004,
    difficulty: 2,
    bpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Słynny poranny temat z filmu „Nietykalni” — ciepłe, falujące akordy C–Am–F–G.',
    sections: [
      { label: 'Motyw poranny', beat: 0 },
      { label: 'Rozwinięcie', beat: 16 },
    ],
    right: [
      ['E4', 0.5, 1], ['G4', 0.5, 2], ['C5', 1, 5], ['B4', 1, 4], ['G4', 1, 2],
      ['A4', 1, 3], ['E4', 1, 1], ['G4', 2, 2],
      ['F4', 0.5, 1], ['A4', 0.5, 3], ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3],
      ['G4', 4, 2],
      ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3], ['B4', 1, 2],
      ['C5', 1, 3], ['A4', 1, 1], ['E4', 2, 1],
      ['A4', 1, 3], ['G4', 1, 2], ['F4', 1, 1], ['D4', 1, 1],
      ['C4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['C', 4], ['Am', 4], ['F', 4], ['G', 4], ['C', 4], ['Am', 4], ['F', 4], ['C', 4]],
      'arpeggio'
    ),
  }),

  // 11. Howard Shore — Concerning Hobbits (Władca Pierścieni, 2001)
  buildSong({
    id: 'shore-concerning-hobbits',
    title: 'Concerning Hobbits (Władca Pierścieni)',
    artist: 'Howard Shore',
    genre: 'Filmowa',
    year: 2001,
    difficulty: 2,
    bpm: 106,
    timeSignature: [4, 4],
    keySignature: 'D-dur',
    description:
      'Sielankowy, celtycki temat z Shire („Władca Pierścieni”) w słonecznej tonacji D-dur.',
    sections: [
      { label: 'Temat Shire', beat: 0 },
      { label: 'Rozwinięcie', beat: 16 },
    ],
    right: [
      ['D4', 0.5, 1], ['E4', 0.5, 2], ['F#4', 1, 3], ['A4', 1, 5], ['F#4', 0.5, 3], ['E4', 0.5, 2],
      ['D4', 2, 1], ['F#4', 1, 3], ['A4', 1, 5],
      ['B4', 1, 3], ['D5', 1, 5], ['C#5', 1, 4], ['A4', 1, 2],
      ['F#4', 2, 1], ['G4', 1, 2], ['E4', 1, 1],
      ['D4', 0.5, 1], ['E4', 0.5, 2], ['F#4', 1, 3], ['A4', 1, 5], ['F#4', 0.5, 3], ['E4', 0.5, 2],
      ['D4', 2, 1], ['D5', 1, 5], ['C#5', 1, 4],
      ['B4', 1, 3], ['A4', 1, 2], ['F#4', 1, 1], ['E4', 1, 1],
      ['D4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['D', 4], ['G', 4], ['Bm', 4], ['A', 4], ['D', 4], ['G', 4], ['A', 4], ['D', 4]],
      'ballad'
    ),
  }),

  // 12. Ramin Djawadi — Gra o Tron (Game of Thrones Theme, 2011)
  buildSong({
    id: 'djawadi-game-of-thrones',
    title: 'Gra o Tron (Main Theme)',
    artist: 'Ramin Djawadi',
    genre: 'Filmowa',
    year: 2011,
    difficulty: 2,
    bpm: 152,
    timeSignature: [3, 4],
    keySignature: 'c-moll',
    description:
      'Epicki motyw z czołówki „Gry o Tron” w szybkim metrum 3/4 i mrocznej tonacji c-moll.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Temat B (kulminacja)', beat: 24 },
    ],
    right: [
      ['G4', 3, 5], ['C4', 3, 1],
      ['Eb4', 1, 2], ['F4', 1, 3], ['G4', 1, 5],
      ['C4', 2, 1], ['Eb4', 1, 2],
      ['F4', 1, 3], ['D4', 2, 1],
      ['D4', 3, 1],
      ['F4', 3, 3], ['Bb3', 3, 1],
      ['Eb4', 1, 2], ['D4', 1, 1], ['F4', 1, 3],
      ['Bb3', 2, 1], ['D4', 1, 2],
      ['C4', 3, 1], ['C4', 3, 1],
      ['G5', 3, 5], ['C5', 3, 1],
      ['Eb5', 1, 2], ['F5', 1, 3], ['G5', 1, 5],
      ['C5', 2, 1], ['Eb5', 1, 2],
      ['F5', 1, 3], ['D5', 2, 2],
      ['C5', 3, 1],
    ],
    left: buildLeftAccomp(
      [
        ['Cm', 3], ['Cm', 3], ['Cm', 3], ['Cm', 3], ['Gm', 3], ['Gm', 3], ['Bb', 3], ['Bb', 3],
        ['Eb', 3], ['Bb', 3], ['Cm', 3], ['Cm', 3], ['Cm', 3], ['Cm', 3], ['Gm', 3], ['Cm', 3],
      ],
      'waltz'
    ),
  }),

  // 13. Lalo Schifrin — Mission: Impossible (1966)
  buildSong({
    id: 'schifrin-mission-impossible',
    title: 'Mission: Impossible (Motyw główny)',
    artist: 'Lalo Schifrin',
    genre: 'Filmowa',
    year: 1966,
    difficulty: 2,
    bpm: 138,
    timeSignature: [4, 4],
    keySignature: 'g-moll',
    description:
      'Kultowy szpiegowski motyw z „Mission: Impossible” — napięty rytm i wyraziste frazy w g-moll.',
    sections: [
      { label: 'Motyw szpiegowski', beat: 0 },
      { label: 'Rozwinięcie', beat: 16 },
    ],
    right: [
      ['Bb4', 0.5, 4], ['G4', 0.5, 2], ['D4', 3, 1],
      ['Bb4', 0.5, 4], ['G4', 0.5, 2], ['C#4', 3, 1],
      ['Bb4', 0.5, 4], ['G4', 0.5, 2], ['C4', 2, 1], ['Bb3', 0.5, 1], ['C4', 0.5, 2],
      [null, 4],
      ['D5', 0.5, 5], ['Bb4', 0.5, 3], ['F#4', 3, 1],
      ['D5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 3, 1],
      ['D5', 0.5, 5], ['Bb4', 0.5, 3], ['E4', 2, 1], ['Eb4', 0.5, 1], ['D4', 0.5, 1],
      ['G4', 4, 2],
    ],
    left: buildLeftAccomp(
      [['Gm', 4], ['Gm', 4], ['Cm', 4], ['D', 4], ['Gm', 4], ['Bb', 4], ['D', 4], ['Gm', 4]],
      'tango'
    ),
  }),

  // 14. Joe Hisaishi — Merry-Go-Round of Life (Ruchomy zamek Hauru, 2004)
  buildSong({
    id: 'hisaishi-howls-moving-castle',
    title: 'Merry-Go-Round of Life (Ruchomy zamek Hauru)',
    artist: 'Joe Hisaishi',
    genre: 'Filmowa',
    year: 2004,
    difficulty: 3,
    bpm: 138,
    timeSignature: [3, 4],
    keySignature: 'g-moll',
    description:
      'Romantyczny walc z arcydzieła Studia Ghibli — elegancka melodia w g-moll z klasycznym walcowym basem.',
    sections: [
      { label: 'Temat walca A', beat: 0 },
      { label: 'Temat walca B', beat: 24 },
    ],
    right: [
      ['D4', 1, 1], ['G4', 1, 2], ['Bb4', 1, 3],
      ['D5', 2, 5], ['C5', 1, 4],
      ['Bb4', 1, 3], ['A4', 1, 2], ['G4', 1, 1],
      ['A4', 3, 2],
      ['D4', 1, 1], ['A4', 1, 3], ['C5', 1, 4],
      ['Eb5', 2, 5], ['D5', 1, 4],
      ['C5', 1, 3], ['Bb4', 1, 2], ['A4', 1, 1],
      ['Bb4', 3, 2],
      // Sekcja B
      ['G4', 1, 1], ['Bb4', 1, 2], ['D5', 1, 4],
      ['G5', 2, 5], ['F5', 1, 4],
      ['Eb5', 1, 3], ['D5', 1, 2], ['C5', 1, 1],
      ['D5', 3, 2],
      ['C5', 1, 3], ['Bb4', 1, 2], ['A4', 1, 1],
      ['Bb4', 2, 2], ['G4', 1, 1],
      ['A4', 1, 2], ['F#4', 1, 1], ['A4', 1, 2],
      ['G4', 3, 1],
    ],
    left: buildLeftAccomp(
      [
        ['Gm', 3], ['Gm', 3], ['Cm', 3], ['D', 3], ['D', 3], ['Cm', 3], ['D', 3], ['Gm', 3],
        ['Gm', 3], ['Eb', 3], ['Cm', 3], ['Bb', 3], ['Cm', 3], ['Gm', 3], ['D', 3], ['Gm', 3],
      ],
      'waltz'
    ),
  }),

  // 15. Koji Kondo — Super Mario Bros. (Overworld Theme, 1985)
  buildSong({
    id: 'kondo-super-mario',
    title: 'Super Mario Bros. (Motyw główny)',
    artist: 'Koji Kondo',
    genre: 'Filmowa',
    year: 1985,
    difficulty: 2,
    bpm: 148,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Najsłynniejsza melodia z gier wideo w historii — świetne ćwiczenie staccato i synkopowanego rytmu!',
    sections: [
      { label: 'Kultowe intro', beat: 0 },
      { label: 'Temat główny', beat: 16 },
    ],
    right: [
      ['E5', 0.5, 3], ['E5', 1, 3], ['E5', 1, 3], ['C5', 0.5, 1], ['E5', 1, 3],
      ['G5', 2, 5], ['G4', 2, 1],
      ['C5', 1.5, 3], ['G4', 1.5, 1], ['E4', 1, 1],
      ['A4', 1, 2], ['B4', 1, 3], ['Bb4', 0.5, 2], ['A4', 1.5, 2],
      ['G4', 1, 1], ['E5', 1, 4], ['G5', 1, 5], ['A5', 1, 5],
      ['F5', 0.5, 3], ['G5', 1, 4], ['E5', 1, 2], ['C5', 0.5, 1], ['D5', 0.5, 2], ['B4', 0.5, 1],
      ['C5', 1.5, 3], ['G4', 1.5, 1], ['E4', 1, 1],
      ['C5', 2, 3], ['G4', 1, 1], ['C5', 1, 3],
    ],
    left: buildLeftAccomp(
      [['C', 4], ['G', 4], ['C', 4], ['F', 4], ['C', 4], ['F', 4], ['G', 4], ['C', 4]],
      'tango'
    ),
  }),

  // 16. Survivor — Eye of the Tiger (Rocky, 1982)
  buildSong({
    id: 'survivor-eye-of-the-tiger',
    title: 'Eye of the Tiger (Rocky)',
    artist: 'Survivor',
    genre: 'Filmowa',
    year: 1982,
    difficulty: 2,
    bpm: 109,
    timeSignature: [4, 4],
    keySignature: 'c-moll',
    description:
      'Motywacyjny hymn z filmu „Rocky III” — kultowy ostry riff i energetyczny refren.',
    sections: [
      { label: 'Kultowy riff', beat: 0 },
      { label: 'Refren (Eye of the Tiger)', beat: 16 },
    ],
    right: [
      ['C5', 1.5, 4], ['C5', 0.5, 4], ['Bb4', 0.5, 3], ['C5', 1.5, 4],
      ['C5', 0.5, 4], ['Bb4', 0.5, 3], ['C5', 1, 4], ['C5', 0.5, 4], ['Bb4', 0.5, 3], ['Ab4', 1, 2],
      ['C5', 1.5, 4], ['C5', 0.5, 4], ['Bb4', 0.5, 3], ['C5', 1.5, 4],
      ['Bb4', 1, 3], ['Ab4', 1, 2], ['G4', 2, 1],
      // Refren
      ['G4', 0.5, 1], ['C5', 0.5, 3], ['D5', 1, 4], ['Eb5', 1, 5], ['D5', 1, 4],
      ['C5', 1, 3], ['Bb4', 1, 2], ['Ab4', 2, 1],
      ['Bb4', 1, 2], ['C5', 1, 3], ['D5', 1, 4], ['Bb4', 1, 2],
      ['C5', 4, 3],
    ],
    left: buildLeftAccomp(
      [['Cm', 4], ['Ab', 4], ['Bb', 4], ['Cm', 4], ['Cm', 4], ['Ab', 4], ['Bb', 4], ['Cm', 4]],
      'rock'
    ),
  }),

  // ══ ŚWIATOWE PRZEBOJE I BALLADY WSZECH CZASÓW (1970–2026) ══

  // 17. John Lennon — Imagine (1971)
  buildSong({
    id: 'lennon-imagine',
    title: 'Imagine',
    artist: 'John Lennon',
    genre: 'Ballady',
    year: 1971,
    difficulty: 1,
    bpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Najsłynniejsza ballada fortepianowa XX wieku — spokojne, ciepłe akordy C–F i ponadczasowa melodia.',
    sections: [
      { label: 'Zwrotka (Imagine there is no heaven)', beat: 0 },
      { label: 'Refren (You may say I am a dreamer)', beat: 16 },
    ],
    right: [
      ['E4', 0.5, 2], ['G4', 0.5, 4], ['G4', 1, 4], ['G4', 0.5, 4], ['B4', 0.5, 5], ['A4', 1, 4],
      ['A4', 2, 4], ['G4', 1, 3], ['E4', 1, 1],
      ['E4', 0.5, 2], ['G4', 0.5, 4], ['G4', 1, 4], ['G4', 0.5, 4], ['B4', 0.5, 5], ['A4', 1, 4],
      ['A4', 2, 4], ['G4', 2, 3],
      // Refren
      ['F4', 1, 2], ['A4', 1, 4], ['G4', 1, 3], ['E4', 1, 1],
      ['D4', 1, 1], ['E4', 1, 2], ['G4', 2, 4],
      ['A4', 1, 4], ['G4', 1, 3], ['E4', 1, 2], ['D4', 1, 1],
      ['C4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['C', 4], ['F', 4], ['C', 4], ['F', 4], ['F', 4], ['G', 4], ['C', 4], ['C', 4]],
      'ballad'
    ),
  }),

  // 18. The Beatles — Let It Be (1970)
  buildSong({
    id: 'beatles-let-it-be',
    title: 'Let It Be',
    artist: 'The Beatles',
    genre: 'Ballady',
    year: 1970,
    difficulty: 1,
    bpm: 74,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Kultowy utwór fortepianowy Paula McCartneya na czterech klasycznych akordach C–G–Am–F — świetny dla początkujących.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Let it be)', beat: 16 },
    ],
    right: [
      ['G4', 0.5, 3], ['G4', 0.5, 3], ['G4', 0.5, 3], ['A4', 0.5, 4], ['E4', 1, 1], ['G4', 1, 3],
      ['G4', 0.5, 3], ['C5', 0.5, 5], ['D5', 1, 5], ['E5', 1, 5], ['E5', 0.5, 5], ['D5', 0.5, 4],
      ['D5', 1, 4], ['C5', 1, 3], ['C5', 1, 3], ['E5', 0.5, 5], ['D5', 0.5, 4],
      ['C5', 1, 3], ['A4', 1, 2], ['G4', 2, 1],
      // Refren
      ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3], ['A4', 1, 1],
      ['G4', 2, 1], ['C5', 1, 3], ['D5', 1, 4],
      ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3], ['E4', 1, 1],
      ['C4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['C', 2], ['G', 2], ['Am', 2], ['F', 2], ['C', 2], ['G', 2], ['F', 2], ['C', 2], ['Am', 2], ['G', 2], ['F', 2], ['C', 2], ['C', 2], ['G', 2], ['F', 2], ['C', 2]],
      'ballad'
    ),
  }),

  // 19. Queen — Bohemian Rhapsody (Ballada, 1975)
  buildSong({
    id: 'queen-bohemian-rhapsody',
    title: 'Bohemian Rhapsody (Ballada)',
    artist: 'Queen',
    genre: 'Ballady',
    year: 1975,
    difficulty: 2,
    bpm: 72,
    timeSignature: [4, 4],
    keySignature: 'B-dur',
    description:
      'Słynna fortepianowa część balladowa („Mama, just killed a man...”) z arcydzieła Freddiego Mercury’ego.',
    sections: [
      { label: 'Wstęp fortepianowy', beat: 0 },
      { label: 'Mama, ooh...', beat: 16 },
    ],
    right: [
      ['D4', 0.5, 1], ['F4', 0.5, 2], ['Bb4', 1, 4], ['D5', 1, 5], ['C5', 1, 4],
      ['Bb4', 1, 3], ['G4', 1, 1], ['D4', 2, 1],
      ['F4', 1, 2], ['G4', 1, 3], ['A4', 1, 4], ['C5', 1, 5],
      ['Bb4', 2, 4], ['F4', 2, 1],
      // Mama, ooh...
      ['G4', 1.5, 2], ['Bb4', 0.5, 4], ['Eb5', 1, 5], ['D5', 1, 4],
      ['C5', 1, 3], ['Bb4', 1, 2], ['G4', 2, 1],
      ['F4', 1, 1], ['Bb4', 1, 3], ['A4', 1, 2], ['C5', 1, 4],
      ['Bb4', 4, 3],
    ],
    left: buildLeftAccomp(
      [['Bb', 4], ['Gm', 4], ['Cm', 4], ['Bb', 4], ['Eb', 4], ['Cm', 4], ['F', 4], ['Bb', 4]],
      'ballad'
    ),
  }),

  // 20. ABBA — Mamma Mia (1975)
  buildSong({
    id: 'abba-mamma-mia',
    title: 'Mamma Mia',
    artist: 'ABBA',
    genre: 'Światowe hity',
    year: 1975,
    difficulty: 2,
    bpm: 136,
    timeSignature: [4, 4],
    keySignature: 'D-dur',
    description:
      'Rozpoznawalny od pierwszej sekundy puls fortepianowy i porywający refren zespołu ABBA.',
    sections: [
      { label: 'Motyw fortepianowy', beat: 0 },
      { label: 'Refren (Mamma Mia)', beat: 16 },
    ],
    right: [
      ['D4', 0.5, 1], ['F#4', 0.5, 2], ['A4', 0.5, 4], ['F#4', 0.5, 2], ['D4', 0.5, 1], ['F#4', 0.5, 2], ['A4', 1, 4],
      ['G4', 0.5, 3], ['B4', 0.5, 5], ['A4', 1, 4], ['F#4', 2, 2],
      ['E4', 0.5, 1], ['G4', 0.5, 2], ['B4', 1, 4], ['A4', 1, 3], ['G4', 1, 2],
      ['F#4', 2, 1], ['A4', 2, 3],
      // Refren
      ['D5', 1, 5], ['A4', 0.5, 2], ['B4', 0.5, 3], ['A4', 1, 2], ['F#4', 1, 1],
      ['G4', 1, 2], ['B4', 1, 4], ['A4', 2, 3],
      ['G4', 1, 2], ['F#4', 1, 1], ['E4', 1, 1], ['A4', 1, 4],
      ['D4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['D', 4], ['G', 4], ['A', 4], ['D', 4], ['D', 4], ['G', 4], ['A', 4], ['D', 4]],
      'pop'
    ),
  }),

  // 21. Michael Jackson — Billie Jean (1982)
  buildSong({
    id: 'jackson-billie-jean',
    title: 'Billie Jean',
    artist: 'Michael Jackson',
    genre: 'Światowe hity',
    year: 1982,
    difficulty: 2,
    bpm: 117,
    timeSignature: [4, 4],
    keySignature: 'fis-moll',
    description:
      'Najsłynniejsza linia basu i groove lat 80. — aranżacja na dwie ręce w fis-moll.',
    sections: [
      { label: 'Groove i zwrotka', beat: 0 },
      { label: 'Refren (Billie Jean)', beat: 16 },
    ],
    right: [
      ['F#4', 0.5, 1], ['A4', 0.5, 3], ['B4', 1, 4], ['A4', 1, 3], ['F#4', 1, 1],
      ['E4', 1, 1], ['F#4', 1, 2], ['A4', 2, 3],
      ['B4', 1, 4], ['C#5', 1, 5], ['B4', 1, 4], ['A4', 1, 3],
      ['F#4', 4, 1],
      ['C#5', 1, 4], ['C#5', 0.5, 4], ['B4', 0.5, 3], ['A4', 1, 2], ['F#4', 1, 1],
      ['B4', 1, 3], ['A4', 1, 2], ['F#4', 2, 1],
      ['A4', 1, 3], ['B4', 1, 4], ['A4', 1, 3], ['E4', 1, 1],
      ['F#4', 4, 2],
    ],
    left: buildLeftAccomp(
      [['F#m', 4], ['Bm', 4], ['F#m', 4], ['C#m', 4], ['F#m', 4], ['Bm', 4], ['C#m', 4], ['F#m', 4]],
      'rock'
    ),
  }),

  // 22. Leonard Cohen — Hallelujah (1984)
  buildSong({
    id: 'cohen-hallelujah',
    title: 'Hallelujah',
    artist: 'Leonard Cohen',
    genre: 'Ballady',
    year: 1984,
    difficulty: 1,
    bpm: 110,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description:
      'Ponadczasowy hymn w kołyszącym metrum 3/4 (6/8) — łatwa i wzruszająca aranżacja w C-dur.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Hallelujah)', beat: 24 },
    ],
    right: [
      ['E4', 1, 2], ['G4', 1, 4], ['G4', 1, 4],
      ['G4', 1, 4], ['G4', 1, 4], ['A4', 1, 5],
      ['A4', 2, 5], ['G4', 1, 4],
      ['E4', 3, 2],
      ['E4', 1, 2], ['G4', 1, 4], ['G4', 1, 4],
      ['G4', 1, 4], ['A4', 1, 5], ['B4', 1, 5],
      ['C5', 2, 5], ['B4', 1, 4],
      ['G4', 3, 2],
      // Refren
      ['E4', 1, 1], ['G4', 1, 3], ['A4', 1, 4],
      ['A4', 3, 4],
      ['A4', 1, 4], ['G4', 1, 3], ['E4', 1, 1],
      ['E4', 3, 1],
      ['F4', 1, 2], ['G4', 1, 3], ['A4', 1, 4],
      ['G4', 2, 3], ['E4', 1, 1],
      ['D4', 2, 1], ['E4', 1, 2],
      ['C4', 3, 1],
    ],
    left: buildLeftAccomp(
      [
        ['C', 3], ['C', 3], ['Am', 3], ['Am', 3], ['F', 3], ['G', 3], ['C', 3], ['G', 3],
        ['F', 3], ['F', 3], ['Am', 3], ['Am', 3], ['F', 3], ['C', 3], ['G', 3], ['C', 3],
      ],
      'waltz'
    ),
  }),

  // 23. a-ha — Take On Me (1985)
  buildSong({
    id: 'aha-take-on-me',
    title: 'Take On Me',
    artist: 'a-ha',
    genre: 'Światowe hity',
    year: 1985,
    difficulty: 2,
    bpm: 160,
    timeSignature: [4, 4],
    keySignature: 'A-dur',
    description:
      'Najsłynniejszy klawiszowy riff synth-popowy lat 80. — szybki, radosny i idealny na 61 klawiszy!',
    sections: [
      { label: 'Kultowy riff synth', beat: 0 },
      { label: 'Refren (Take on me)', beat: 16 },
    ],
    right: [
      // Słynny riff (A-dur)
      ['F#5', 0.5, 4], ['F#5', 0.5, 4], ['D5', 0.5, 2], ['B4', 1, 1], ['B4', 1, 1], ['E5', 0.5, 3],
      ['E5', 1, 3], ['E5', 0.5, 3], ['G#5', 0.5, 5], ['G#5', 0.5, 5], ['A5', 0.5, 5], ['B5', 1, 5],
      ['A5', 0.5, 4], ['A5', 0.5, 4], ['A5', 0.5, 4], ['E5', 1, 2], ['D5', 1, 1], ['F#5', 0.5, 3],
      ['F#5', 1, 3], ['F#5', 0.5, 3], ['E5', 0.5, 2], ['E5', 0.5, 2], ['F#5', 0.5, 3], ['E5', 1, 2],
      // Refren
      ['A4', 2, 1], ['E5', 1, 4], ['D5', 1, 3],
      ['C#5', 2, 2], ['B4', 2, 1],
      ['C#5', 1, 2], ['D5', 1, 3], ['E5', 1, 4], ['C#5', 1, 2],
      ['A4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['Bm', 4], ['E', 4], ['A', 4], ['D', 4], ['A', 4], ['E', 4], ['Bm', 4], ['A', 4]],
      'pop'
    ),
  }),

  // 24. Europe — The Final Countdown (1986)
  buildSong({
    id: 'europe-final-countdown',
    title: 'The Final Countdown',
    artist: 'Europe',
    genre: 'Światowe hity',
    year: 1986,
    difficulty: 2,
    bpm: 118,
    timeSignature: [4, 4],
    keySignature: 'fis-moll',
    description:
      'Monumentalny motyw klawiszowy lat 80. — kultowe szesnastkowe przednutki i heroiczny refren!',
    sections: [
      { label: 'Motyw klawiszowy', beat: 0 },
      { label: 'Finał (Final Countdown)', beat: 16 },
    ],
    right: [
      [null, 1], ['C#5', 0.25, 4], ['B4', 0.25, 3], ['C#5', 1, 4], ['F#4', 1.5, 1],
      [null, 1], ['D5', 0.25, 5], ['C#5', 0.25, 4], ['D5', 0.5, 5], ['C#5', 0.5, 4], ['B4', 1.5, 3],
      [null, 1], ['D5', 0.25, 5], ['C#5', 0.25, 4], ['D5', 1, 5], ['F#4', 1.5, 1],
      [null, 1], ['B4', 0.25, 3], ['A4', 0.25, 2], ['B4', 0.5, 3], ['A4', 0.5, 2], ['G#4', 0.5, 1], ['B4', 0.5, 3], ['A4', 0.5, 2],
      // Druga fraza
      ['C#5', 0.5, 4], ['B4', 0.5, 3], ['C#5', 1, 4], ['F#4', 2, 1],
      ['D5', 0.5, 5], ['C#5', 0.5, 4], ['D5', 1, 5], ['B4', 2, 3],
      ['C#5', 1, 4], ['B4', 1, 3], ['A4', 1, 2], ['G#4', 1, 1],
      ['F#4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['F#m', 4], ['D', 4], ['Bm', 4], ['E', 4], ['F#m', 4], ['D', 4], ['E', 4], ['F#m', 4]],
      'rock'
    ),
  }),

  // 25. Coldplay — Clocks (2002)
  buildSong({
    id: 'coldplay-clocks',
    title: 'Clocks',
    artist: 'Coldplay',
    genre: 'Alternatywa / Indie',
    year: 2002,
    difficulty: 2,
    bpm: 130,
    timeSignature: [4, 4],
    keySignature: 'Es-dur',
    description:
      'Jeden z najsłynniejszych riffów fortepianowych XXI wieku — hipnotyczny podział 3+3+2.',
    sections: [
      { label: 'Riff fortepianowy (3+3+2)', beat: 0 },
      { label: 'Refren (Home, home)', beat: 16 },
    ],
    right: [
      // Klasyczny riff w Es-dur (Eb - Bbm - Fm)
      ['Eb5', 0.5, 5], ['Bb4', 0.5, 3], ['G4', 0.5, 1], ['Eb5', 0.5, 5], ['Bb4', 0.5, 3], ['G4', 0.5, 1], ['Eb5', 0.5, 5], ['Bb4', 0.5, 3],
      ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3],
      ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3],
      ['C5', 0.5, 5], ['Ab4', 0.5, 3], ['F4', 0.5, 1], ['C5', 0.5, 5], ['Ab4', 0.5, 3], ['F4', 0.5, 1], ['C5', 0.5, 5], ['Ab4', 0.5, 3],
      // Melodia refrenu
      ['Eb5', 1.5, 5], ['D5', 0.5, 4], ['Bb4', 2, 2],
      ['Db5', 1.5, 4], ['C5', 0.5, 3], ['Bb4', 2, 2],
      ['C5', 1, 3], ['Bb4', 1, 2], ['Ab4', 1, 1], ['G4', 1, 1],
      ['Eb4', 4, 1],
    ],
    left: buildLeftAccomp(
      [['Eb', 4], ['Bb', 4], ['Bb', 4], ['Fm', 4], ['Eb', 4], ['Bb', 4], ['Fm', 4], ['Eb', 4]],
      'pop'
    ),
  }),

  // 26. Coldplay — The Scientist (2002)
  buildSong({
    id: 'coldplay-the-scientist',
    title: 'The Scientist',
    artist: 'Coldplay',
    genre: 'Ballady',
    year: 2002,
    difficulty: 1,
    bpm: 74,
    timeSignature: [4, 4],
    keySignature: 'F-dur',
    description:
      'Kultowa, prosta i głęboka ballada fortepianowa na akordach Dm–Bb–F–C — idealna do nauki dynamiki.',
    sections: [
      { label: 'Zwrotka (Come up to meet you)', beat: 0 },
      { label: 'Refren (Nobody said it was easy)', beat: 16 },
    ],
    right: [
      ['F4', 1, 2], ['F4', 0.5, 2], ['G4', 0.5, 3], ['A4', 1, 4], ['F4', 1, 2],
      ['D4', 1, 1], ['F4', 1, 2], ['G4', 2, 3],
      ['A4', 1, 4], ['G4', 1, 3], ['F4', 1, 2], ['E4', 1, 1],
      ['F4', 4, 2],
      ['C5', 1, 5], ['C5', 1, 5], ['Bb4', 1, 4], ['A4', 1, 3],
      ['Bb4', 1, 4], ['A4', 1, 3], ['G4', 2, 2],
      ['A4', 1, 4], ['G4', 1, 3], ['F4', 1, 2], ['G4', 1, 3],
      ['F4', 4, 2],
    ],
    left: buildLeftAccomp(
      [['Dm', 4], ['Bb', 4], ['F', 4], ['C', 4], ['Bb', 4], ['F', 4], ['C', 4], ['F', 4]],
      'ballad'
    ),
  }),

  // 27. Adele — Someone Like You (2011)
  buildSong({
    id: 'adele-someone-like-you',
    title: 'Someone Like You',
    artist: 'Adele',
    genre: 'Ballady',
    year: 2011,
    difficulty: 2,
    bpm: 68,
    timeSignature: [4, 4],
    keySignature: 'A-dur',
    description:
      'Jedna z najbardziej ikonicznych ballad fortepianowych dekady z falującym akompaniamentem w A-dur.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Never mind, I will find)', beat: 16 },
    ],
    right: [
      ['C#5', 1, 3], ['B4', 1, 2], ['A4', 1, 1], ['E4', 1, 1],
      ['C#5', 1, 3], ['B4', 1, 2], ['G#4', 2, 1],
      ['A4', 1, 2], ['B4', 1, 3], ['C#5', 1, 4], ['B4', 1, 3],
      ['A4', 4, 2],
      // Refren
      ['E5', 1.5, 5], ['D5', 0.5, 4], ['C#5', 1, 3], ['B4', 1, 2],
      ['C#5', 1, 3], ['B4', 1, 2], ['A4', 2, 1],
      ['B4', 1, 3], ['C#5', 1, 4], ['B4', 1, 3], ['G#4', 1, 1],
      ['A4', 4, 2],
    ],
    left: buildLeftAccomp(
      [['A', 4], ['E', 4], ['F#m', 4], ['D', 4], ['A', 4], ['E', 4], ['F#m', 4], ['A', 4]],
      'arpeggio'
    ),
  }),

  // 28. John Legend — All of Me (2013)
  buildSong({
    id: 'legend-all-of-me',
    title: 'All of Me',
    artist: 'John Legend',
    genre: 'Ballady',
    year: 2013,
    difficulty: 2,
    bpm: 64,
    timeSignature: [4, 4],
    keySignature: 'f-moll',
    description:
      'Słynna romantyczna ballada fortepianowa Johna Legenda — wyrazista harmonia i piękny, śpiewny refren.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Cause all of me)', beat: 16 },
    ],
    right: [
      ['C5', 1, 4], ['Bb4', 1, 3], ['Ab4', 1, 2], ['F4', 1, 1],
      ['G4', 1.5, 2], ['Ab4', 0.5, 3], ['Eb4', 2, 1],
      ['C5', 1, 4], ['Bb4', 1, 3], ['Ab4', 1, 2], ['G4', 1, 1],
      ['F4', 4, 1],
      ['Eb5', 1.5, 5], ['C5', 0.5, 3], ['Bb4', 1, 2], ['Ab4', 1, 1],
      ['Bb4', 1, 3], ['Ab4', 1, 2], ['G4', 2, 1],
      ['Ab4', 1, 2], ['Bb4', 1, 3], ['C5', 1, 4], ['Bb4', 1, 3],
      ['Ab4', 4, 2],
    ],
    left: buildLeftAccomp(
      [['Fm', 4], ['Ab', 4], ['Eb', 4], ['Bb', 4], ['Fm', 4], ['Eb', 4], ['Ab', 4], ['Ab', 4]],
      'ballad'
    ),
  }),

  // 29. Ed Sheeran — Perfect (2017)
  buildSong({
    id: 'sheeran-perfect',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    genre: 'Ballady',
    year: 2017,
    difficulty: 1,
    bpm: 95,
    timeSignature: [3, 4],
    keySignature: 'G-dur',
    description:
      'Ulubiony współczesny walc miłosny w metrum 3/4 (6/8) — łagodna melodia w G-dur dla każdego pianisty.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Baby, I am dancing in the dark)', beat: 24 },
    ],
    right: [
      ['D4', 1, 1], ['G4', 1, 2], ['A4', 1, 3],
      ['B4', 2, 4], ['A4', 1, 3],
      ['G4', 2, 2], ['E4', 1, 1],
      ['E4', 3, 1],
      ['E4', 1, 1], ['G4', 1, 2], ['A4', 1, 3],
      ['B4', 2, 4], ['G4', 1, 2],
      ['A4', 3, 3],
      ['D4', 3, 1],
      // Refren
      ['D5', 2, 5], ['B4', 1, 3],
      ['C5', 2, 4], ['B4', 1, 3],
      ['A4', 2, 2], ['G4', 1, 1],
      ['E4', 3, 1],
      ['G4', 1, 2], ['A4', 1, 3], ['B4', 1, 4],
      ['A4', 2, 3], ['G4', 1, 2],
      ['F#4', 2, 1], ['A4', 1, 3],
      ['G4', 3, 2],
    ],
    left: buildLeftAccomp(
      [
        ['G', 3], ['G', 3], ['Em', 3], ['Em', 3], ['C', 3], ['C', 3], ['D', 3], ['D', 3],
        ['Em', 3], ['C', 3], ['G', 3], ['D', 3], ['C', 3], ['G', 3], ['D', 3], ['G', 3],
      ],
      'waltz'
    ),
  }),

  // 30. Billie Eilish — Birds of a Feather (2024)
  buildSong({
    id: 'eilish-birds-of-a-feather',
    title: 'Birds of a Feather',
    artist: 'Billie Eilish',
    genre: 'Światowe hity',
    year: 2024,
    difficulty: 2,
    bpm: 105,
    timeSignature: [4, 4],
    keySignature: 'D-dur',
    description:
      'Jeden z największych światowych przebojów 2024–2026 roku w lekkiej, pulsującej aranżacji w D-dur.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Birds of a feather)', beat: 16 },
    ],
    right: [
      ['F#4', 0.5, 2], ['A4', 0.5, 4], ['D5', 1, 5], ['C#5', 1, 4], ['A4', 1, 2],
      ['B4', 1, 3], ['A4', 1, 2], ['F#4', 2, 1],
      ['G4', 0.5, 1], ['B4', 0.5, 3], ['D5', 1, 5], ['C#5', 1, 4], ['B4', 1, 3],
      ['A4', 4, 2],
      // Refren
      ['D5', 1.5, 5], ['C#5', 0.5, 4], ['B4', 1, 3], ['A4', 1, 2],
      ['B4', 1, 3], ['A4', 1, 2], ['F#4', 2, 1],
      ['G4', 1, 1], ['A4', 1, 2], ['B4', 1, 3], ['C#5', 1, 4],
      ['D5', 4, 5],
    ],
    left: buildLeftAccomp(
      [['D', 4], ['Bm', 4], ['G', 4], ['A', 4], ['D', 4], ['Bm', 4], ['G', 4], ['D', 4]],
      'pop'
    ),
  }),

  // 31. Metallica — Enter Sandman (1991) — Full 5-tier bespoke rock piano blueprint in arrangements/world/enterSandman.js
  buildSong({
    id: 'metallica-enter-sandman',
    title: 'Enter Sandman',
    artist: 'Metallica',
    genre: 'Światowe hity',
    year: 1991,
    difficulty: 3,
    bpm: 123,
    timeSignature: [4, 4],
    keySignature: 'e-moll',
    description:
      'Kultowy hymn rockowo-metalowy Metalliki (e-moll, 123 BPM) — autentyczny riff E–E’–G’–Bb–A–E’, transponowany Pre-Chorus w fis-moll, refren „Exit light, enter night” (F#5–C5–B5), solo gitarowe i mostek „Now I lay me down to sleep” we wszystkich 5 poziomach trudności.',
    sections: [
      { label: 'Intro (Czysty riff)', beat: 0 },
      { label: 'Riff główny', beat: 16 },
      { label: 'Zwrotka 1', beat: 32 },
      { label: 'Pre-Chorus', beat: 48 },
      { label: 'Refren (Exit light)', beat: 64 },
    ],
    right: [
      // Intro (4 bars = 16 beats): exact E3 -> E4 -> G4 (peak!) -> Bb3 -> A3 -> E4
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      // Main Riff (4 bars = 16 beats: 3 bars iconic riff + bar 4 G5-E-F#5-E-F#5-G5-F#5 turnaround)
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['G4', 1, 3], ['E4', 0.5, 1], ['F#4', 0.5, 2], ['E4', 0.5, 1], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['F#4', 0.5, 2],
      // Verse 1 (4 bars = 16 beats)
      ['E4', 0.5, 1], ['G4', 0.5, 3], ['G4', 0.5, 3], ['A4', 0.5, 4], ['G4', 0.5, 3], ['E4', 1, 1], [null, 0.5],
      [null, 0.5], ['E4', 0.5, 1], ['G4', 0.5, 3], ['A4', 0.5, 4], ['G4', 0.5, 3], ['E4', 1, 1], [null, 0.5],
      ['E4', 0.5, 1], ['G4', 0.5, 3], ['A4', 0.5, 4], ['G4', 0.5, 3], ['G4', 0.5, 3], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['F#4', 0.5, 2],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      // Pre-Chorus (4 bars = 16 beats: "Sleep with one eye open" + transposed F# minor riff!)
      ['A4', 0.5, 4], ['A4', 0.5, 4], ['A4', 0.5, 4], ['A4', 0.5, 4], ['G4', 0.5, 3], ['F#4', 1.5, 2],
      ['F#3', 1, 1], ['F#4', 0.5, 4], ['A4', 0.5, 5], ['C4', 0.5, 2], ['B3', 1, 1], ['F#4', 0.5, 4],
      ['A4', 0.5, 4], ['A4', 0.5, 4], ['A4', 0.5, 4], ['A4', 0.5, 4], ['G4', 0.5, 3], ['F#4', 0.5, 2], ['B4', 1, 5],
      ['B4', 1.5, 5], [null, 0.5], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['F#4', 1, 2],
      // Chorus (8 bars = 32 beats: F#5 -> C5 -> B5 hooks + E-minor riff answers + G5-F#5-E5!)
      ['F#4', 0.5, 2], ['F#4', 0.5, 2], [null, 1], ['G4', 0.5, 3], ['F#4', 1.5, 2],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['F#4', 0.5, 2], ['F#4', 0.5, 2], [null, 1], ['G4', 0.5, 3], ['F#4', 1.5, 2],
      ['E3', 1, 1], ['E4', 0.5, 4], ['G4', 0.5, 5], ['Bb3', 0.5, 2], ['A3', 1, 1], ['E4', 0.5, 4],
      ['A4', 0.5, 4], ['A4', 0.5, 4], [null, 1], ['G4', 0.5, 3], ['F#4', 1.5, 2],
      [null, 2], ['E4', 0.5, 1], ['G4', 0.5, 3], ['G4', 0.5, 3], ['F#4', 0.5, 2],
      ['G4', 1, 3], ['E4', 0.5, 1], ['F#4', 0.5, 2], ['E4', 0.5, 1], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['F#4', 0.5, 2],
      ['E4', 4, 1],
    ],
    left: [
      ['E2', 4, 5], ['E2', 4, 5], ['E2', 4, 5], ['E2', 4, 5],
      [['E2', 'B2'], 1, [5, 1]], ['E2', 1, 5], ['Bb2', 0.5, 2], ['A2', 1, 3], ['E2', 0.5, 5],
      [['E2', 'B2'], 1, [5, 1]], ['E2', 1, 5], ['Bb2', 0.5, 2], ['A2', 1, 3], ['E2', 0.5, 5],
      [['E2', 'B2'], 1, [5, 1]], ['E2', 1, 5], ['Bb2', 0.5, 2], ['A2', 1, 3], ['E2', 0.5, 5],
      [['G2', 'D3'], 1, [3, 1]], ['E2', 0.5, 5], [['F#2', 'C#3'], 0.5, [4, 1]], ['E2', 0.5, 5], [['F#2', 'C#3'], 0.5, [4, 1]], [['G2', 'D3'], 0.5, [3, 1]], [['F#2', 'C#3'], 0.5, [4, 1]],
      [['E2', 'B2'], 2, [5, 1]], ['E2', 1.5, 5], [['F2', 'C3'], 0.5, [4, 1]],
      [['E2', 'B2'], 2, [5, 1]], ['E2', 1.5, 5], [['F2', 'C3'], 0.5, [4, 1]],
      [['E2', 'B2'], 2, [5, 1]], [['G2', 'D3'], 0.5, [3, 1]], [['F#2', 'C#3'], 0.5, [4, 1]], [['G2', 'D3'], 0.5, [3, 1]], [['F#2', 'C#3'], 0.5, [4, 1]],
      [['E2', 'B2'], 1, [5, 1]], ['E2', 1, 5], ['Bb2', 0.5, 2], ['A2', 1, 3], ['E2', 0.5, 5],
      [['F#2', 'C#3'], 1, [4, 1]], ['F#2', 1, 5], ['C3', 0.5, 1], ['B2', 1, 2], ['F#2', 0.5, 5],
      [['F#2', 'C#3'], 1, [4, 1]], ['F#2', 1, 5], ['C3', 0.5, 1], ['B2', 1, 2], ['F#2', 0.5, 5],
      [['F#2', 'C#3'], 2, [4, 1]], ['C3', 0.5, 1], [['B2', 'F#3'], 1.5, [4, 1]],
      [['B2', 'F#3'], 2, [4, 1]], [['F#2', 'C#3'], 0.5, [4, 1]], [['G2', 'D3'], 0.5, [3, 1]], [['F#2', 'C#3'], 1, [4, 1]],
      [['F#2', 'C#3'], 2, [4, 1]], [['C3', 'G3'], 0.5, [3, 1]], [['B2', 'F#3'], 1.5, [4, 1]],
      [['E2', 'B2'], 1, [5, 1]], ['E2', 1, 5], ['Bb2', 0.5, 2], ['A2', 1, 3], ['E2', 0.5, 5],
      [['F#2', 'C#3'], 2, [4, 1]], [['C3', 'G3'], 0.5, [3, 1]], [['B2', 'F#3'], 1.5, [4, 1]],
      [['E2', 'B2'], 1, [5, 1]], ['E2', 1, 5], ['Bb2', 0.5, 2], ['A2', 1, 3], ['E2', 0.5, 5],
      [['F#2', 'C#3'], 2, [4, 1]], [['C3', 'G3'], 0.5, [3, 1]], [['B2', 'F#3'], 1.5, [4, 1]],
      [['E2', 'B2'], 2, [5, 1]], [['E2', 'B2'], 2, [5, 1]],
      [['G2', 'D3'], 1, [3, 1]], ['E2', 0.5, 5], [['F#2', 'C#3'], 0.5, [4, 1]], ['E2', 0.5, 5], [['F#2', 'C#3'], 0.5, [4, 1]], [['G2', 'D3'], 0.5, [3, 1]], [['F#2', 'C#3'], 0.5, [4, 1]],
      [['E2', 'B2', 'E3'], 4, [5, 2, 1]],
    ],
  }),
];
