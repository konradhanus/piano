/**
 * 10 Most Popular Polish Christmas Carols (Kolędy polskie) arranged for 61-key Casio LK-280 (C2–C7).
 * Every piece features accurate traditional melodies, comfortable left-hand accompaniment,
 * ergonomic fingerings (1–5), and practice section markers.
 */

import { buildSong } from './songBuilder.js';

export const POLISH_CAROLS = [
  // 1. Lulajże, Jezuniu
  buildSong({
    id: 'lulajze-jezuniu',
    title: 'Lulajże, Jezuniu',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 82,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description:
      'Najsłynniejsza polska kołysanka bożonarodzeniowa (cytowana m.in. w Scherzo h-moll Chopina) — idealna na początek.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Lulajże, Jezuniu)', beat: 24 },
    ],
    right: [
      // Zwrotka (8 taktów = 24 uderzenia)
      ['E4', 1, 3], ['E4', 1, 3], ['E4', 1, 3],
      ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
      ['F4', 1, 3], ['A4', 1, 5], ['G4', 1, 4],

      ['E4', 1, 3], ['E4', 1, 3], ['E4', 1, 3],
      ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['G4', 1, 5],
      ['F4', 1, 4], ['E4', 2, 3],

      // Refren (8 taktów = 24 uderzenia)
      ['G4', 1, 2], ['G4', 1, 2], ['C5', 1, 5],
      ['B4', 1, 4], ['A4', 1, 3], ['G4', 1, 2],
      ['F4', 1, 2], ['F4', 1, 2], ['A4', 1, 4],
      ['G4', 1.5, 3], ['E4', 1.5, 1],

      ['E4', 1, 3], ['E4', 1, 3], ['E4', 1, 3],
      ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['G4', 1, 5],
      ['F4', 0.5, 4], ['E4', 0.5, 3], ['C4', 2, 1],
    ],
    left: [
      ['C3', 1, 5], ['G3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],
      ['G2', 1, 5], ['F3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],

      ['C3', 1, 5], ['G3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],
      ['G2', 1, 5], ['F3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],

      ['C3', 1, 5], ['G3', 2, 1],
      ['F2', 1, 5], ['C3', 2, 2],
      ['D3', 1, 4], ['A3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],

      ['C3', 1, 5], ['G3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],
      ['G2', 1, 5], ['F3', 2, 1],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
    ],
  }),

  // 2. Wśród nocnej ciszy
  buildSong({
    id: 'wsrod-nocnej-ciszy',
    title: 'Wśród nocnej ciszy',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Uroczysta wigilijna kolęda w C-dur na samych białych klawiszach — spokojna zwrotka i żywy refren „Czym prędzej się wybierajcie”.',
    sections: [
      { label: 'Wśród nocnej ciszy', beat: 0 },
      { label: 'Czym prędzej się wybierajcie', beat: 32 },
    ],
    right: [
      // Zwrotka (8 taktów = 32 uderzenia)
      ['G4', 2, 3], ['A4', 1, 4], ['F4', 1, 2],
      ['E4', 2, 1], ['G4', 2, 3],
      ['C5', 1, 4], ['C5', 1, 4], ['D5', 1, 5], ['B4', 1, 3],
      ['C5', 4, 4],

      ['G4', 2, 3], ['A4', 1, 4], ['F4', 1, 2],
      ['E4', 2, 1], ['G4', 2, 3],
      ['C5', 1, 4], ['C5', 1, 4], ['D5', 1, 5], ['B4', 1, 3],
      ['C5', 4, 4],

      // Refren (8 taktów = 32 uderzenia)
      ['C5', 1, 1], ['E5', 1, 3], ['C5', 1, 1], ['E5', 1, 3],
      ['F5', 1, 4], ['D5', 1, 2], ['B4', 1, 1], ['G4', 1, 1],
      ['C5', 1, 2], ['E5', 1, 4], ['C5', 1, 2], ['E5', 1, 4],
      ['F5', 1, 5], ['D5', 1, 3], ['B4', 1, 2], ['G4', 1, 1],

      ['C5', 1, 3], ['C5', 1, 3], ['D5', 1, 4], ['D5', 1, 4],
      ['E5', 4, 5],
      ['C5', 1, 3], ['C5', 1, 3], ['D5', 1, 4], ['B4', 1, 2],
      ['C5', 4, 3],
    ],
    left: [
      ['C3', 2, 5], ['F3', 2, 2],
      ['C3', 2, 5], ['E3', 2, 3],
      ['A2', 2, 5], ['G2', 2, 5],
      ['C3', 2, 4], ['G3', 2, 1],

      ['C3', 2, 5], ['F3', 2, 2],
      ['C3', 2, 5], ['E3', 2, 3],
      ['A2', 2, 5], ['G2', 2, 5],
      ['C3', 4, 4],

      ['C3', 2, 5], ['G3', 2, 1],
      ['G2', 2, 5], ['D3', 2, 2],
      ['C3', 2, 5], ['G3', 2, 1],
      ['G2', 2, 5], ['D3', 2, 2],

      ['C3', 2, 5], ['G2', 2, 5],
      ['C3', 2, 4], ['G3', 2, 1],
      ['F2', 2, 5], ['G2', 2, 4],
      [['C3', 'E3', 'G3'], 4, [5, 3, 1]],
    ],
  }),

  // 3. Przybieżeli do Betlejem
  buildSong({
    id: 'przybiezeli-do-betlejem',
    title: 'Przybieżeli do Betlejem',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Radosna, skoczna kolęda pasterzy z charakterystycznym refrenem „Chwała na wysokości” — świetna do ćwiczenia płynnych ósemek.',
    sections: [
      { label: 'Przybieżeli do Betlejem', beat: 0 },
      { label: 'Chwała na wysokości', beat: 16 },
    ],
    right: [
      // Zwrotka (4 takty = 16 uderzeń)
      ['C4', 0.5, 2], ['B3', 0.5, 1], ['C4', 0.5, 2], ['D4', 0.5, 3],
      ['E4', 0.5, 1], ['D4', 0.5, 2], ['E4', 0.5, 3], ['F4', 0.5, 4],
      ['G4', 1, 4], ['A4', 1, 5], ['G4', 2, 4],

      ['C4', 0.5, 2], ['B3', 0.5, 1], ['C4', 0.5, 2], ['D4', 0.5, 3],
      ['E4', 0.5, 1], ['D4', 0.5, 2], ['E4', 0.5, 3], ['F4', 0.5, 4],
      ['G4', 1, 4], ['A4', 1, 5], ['G4', 2, 4],

      // Refren (8 taktów = 32 uderzenia)
      ['C5', 1, 5], ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 1, 2],
      ['D4', 1, 2], ['G4', 1, 5], ['E4', 2, 3],

      ['C5', 1, 5], ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 1, 2],
      ['D4', 1, 2], ['F4', 0.5, 4], ['E4', 0.5, 3], ['D4', 1, 2], ['C4', 1, 1],

      // Powtórzenie refrenu z pełnym zakończeniem
      ['C5', 1, 5], ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 1, 2],
      ['D4', 1, 2], ['G4', 1, 5], ['E4', 2, 3],

      ['D4', 0.5, 2], ['F4', 0.5, 4], ['F4', 0.5, 4], ['A4', 0.5, 5],
      ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 0.5, 2], ['D4', 0.5, 1],
      ['C4', 4, 1],
    ],
    left: [
      ['C3', 2, 5], ['C3', 2, 5],
      ['G2', 2, 5], ['C3', 2, 3],
      ['C3', 2, 5], ['C3', 2, 5],
      ['G2', 2, 5], ['C3', 2, 3],

      ['C3', 2, 5], ['E3', 2, 3],
      ['G2', 2, 5], ['C3', 2, 3],
      ['C3', 2, 5], ['E3', 2, 3],
      ['G2', 2, 5], ['C3', 2, 3],

      ['C3', 2, 5], ['E3', 2, 3],
      ['G2', 2, 5], ['C3', 2, 3],
      ['F2', 2, 5], ['G2', 2, 4],
      [['C3', 'E3', 'G3'], 4, [5, 3, 1]],
    ],
  }),

  // 4. Dzisiaj w Betlejem
  buildSong({
    id: 'dzisiaj-w-betlejem',
    title: 'Dzisiaj w Betlejem',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 106,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Jedna z najbardziej znanych i lubianych polskich kolęd w C-dur — pogodna melodia bez ani jednego czarnego klawisza.',
    sections: [
      { label: 'Dzisiaj w Betlejem', beat: 0 },
      { label: 'Chrystus się rodzi', beat: 32 },
    ],
    right: [
      // Zwrotka (8 taktów = 32 uderzenia)
      ['C4', 1, 1], ['C4', 1, 1], ['G4', 1, 5], ['G4', 1, 5],
      ['E4', 1, 3], ['E4', 1, 3], ['D4', 1, 2], ['E4', 1, 3],
      ['F4', 1, 4], ['G4', 1, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 0.5, 2],
      ['D4', 4, 1],

      ['C4', 1, 1], ['C4', 1, 1], ['G4', 1, 5], ['G4', 1, 5],
      ['E4', 1, 3], ['E4', 1, 3], ['D4', 1, 2], ['E4', 1, 3],
      ['F4', 1, 4], ['G4', 1, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 0.5, 2],
      ['D4', 2, 2], ['C4', 2, 1],

      // Refren (8 taktów = 32 uderzenia)
      ['G4', 1, 4], ['E4', 1, 2], ['G4', 1, 4], ['E4', 1, 2],
      ['F4', 1, 3], ['D4', 1, 1], ['G4', 2, 4],
      ['G4', 1, 4], ['E4', 1, 2], ['G4', 1, 4], ['E4', 1, 2],
      ['F4', 1, 3], ['D4', 1, 1], ['C4', 2, 1],

      ['C4', 1, 1], ['E4', 1, 2], ['G4', 1, 4], ['G4', 1, 4],
      ['A4', 1, 5], ['F4', 1, 3], ['G4', 2, 4],
      ['G4', 1, 4], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 1, 3], ['E4', 1, 2],
      ['D4', 2, 2], ['C4', 2, 1],
    ],
    left: [
      ['C3', 2, 5], ['E3', 2, 3],
      ['C3', 2, 5], ['G2', 2, 5],
      ['F2', 2, 5], ['C3', 2, 2],
      ['G2', 4, 5],

      ['C3', 2, 5], ['E3', 2, 3],
      ['C3', 2, 5], ['G2', 2, 5],
      ['F2', 2, 5], ['C3', 2, 2],
      ['G2', 2, 5], ['C3', 2, 3],

      ['C3', 2, 5], ['C3', 2, 5],
      ['G2', 2, 5], ['G2', 2, 5],
      ['C3', 2, 5], ['C3', 2, 5],
      ['G2', 2, 5], ['C3', 2, 3],

      ['C3', 2, 5], ['E3', 2, 3],
      ['F2', 2, 5], ['C3', 2, 2],
      ['F2', 2, 5], ['C3', 2, 3],
      ['G2', 2, 5], [['C3', 'E3', 'G3'], 2, [5, 3, 1]],
    ],
  }),

  // 5. Pójdźmy wszyscy do stajenki
  buildSong({
    id: 'pojdzmy-wszyscy-do-stajenki',
    title: 'Pójdźmy wszyscy do stajenki',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 108,
    timeSignature: [4, 4],
    keySignature: 'G-dur',
    description:
      'Żywa, radosna kolęda w G-dur (jeden czarny klawisz Fis) z łatwym, powtarzalnym układem dłoni.',
    sections: [
      { label: 'Pójdźmy wszyscy do stajenki', beat: 0 },
      { label: 'Powitajmy Maleńkiego', beat: 8 },
      { label: 'Powtórzenie', beat: 24 },
    ],
    right: [
      // Część 1 (6 taktów = 24 uderzenia)
      ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2],
      ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],
      ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2],
      ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],

      ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['A4', 1, 3],
      ['B4', 1, 4], ['A4', 1, 3], ['G4', 2, 2],
      ['F#4', 0.5, 2], ['F#4', 0.5, 2], ['E4', 0.5, 1], ['F#4', 0.5, 2],
      ['G4', 0.5, 3], ['A4', 0.5, 4], ['B4', 1, 5],
      ['A4', 1, 4], ['A4', 1, 4], ['G4', 2, 3],

      // Powtórzenie z bogatszym basem (6 taktów = 24 uderzenia)
      ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2],
      ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],
      ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2],
      ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],

      ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['A4', 1, 3],
      ['B4', 1, 4], ['A4', 1, 3], ['G4', 2, 2],
      ['F#4', 0.5, 2], ['F#4', 0.5, 2], ['E4', 0.5, 1], ['F#4', 0.5, 2],
      ['G4', 0.5, 3], ['A4', 0.5, 4], ['B4', 1, 5],
      ['A4', 1, 4], ['F#4', 1, 2], ['G4', 2, 3],
    ],
    left: [
      ['G2', 2, 5], ['D3', 2, 1],
      ['G2', 2, 5], ['D3', 2, 1],
      ['C3', 2, 3], ['D3', 2, 2],
      ['G2', 2, 5], ['B2', 2, 3],
      ['D3', 2, 2], ['G2', 2, 5],
      ['D3', 2, 2], ['G2', 2, 5],

      ['G2', 1, 5], ['D3', 1, 2], ['B2', 1, 3], ['D3', 1, 2],
      ['G2', 1, 5], ['D3', 1, 2], ['B2', 1, 3], ['D3', 1, 2],
      ['C3', 2, 3], ['D3', 2, 2],
      ['G2', 2, 5], ['B2', 2, 3],
      ['D3', 2, 2], ['G2', 2, 5],
      ['D3', 2, 2], [['G2', 'B2', 'D3'], 2, [5, 3, 1]],
    ],
  }),

  // 6. Bóg się rodzi (Polonez)
  buildSong({
    id: 'bog-sie-rodzi',
    title: 'Bóg się rodzi (Polonez)',
    artist: 'Franciszek Karpiński / Tradycyjna',
    category: 'Kolędy polskie',
    difficulty: 2,
    bpm: 90,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description:
      'Królewska polska kolęda w dostojnym rytmie poloneza (3/4) z uroczystym refrenem „A Słowo Ciałem się stało”.',
    sections: [
      { label: 'Bóg się rodzi', beat: 0 },
      { label: 'A Słowo Ciałem się stało', beat: 24 },
    ],
    right: [
      // Zwrotka (8 taktów = 24 uderzenia)
      ['C4', 0.5, 1], ['C4', 0.5, 1], ['C5', 1, 5], ['C5', 0.5, 5], ['B4', 0.5, 4],
      ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3],
      ['A4', 0.5, 3], ['A4', 0.5, 3], ['A4', 1, 3], ['G4', 0.5, 2], ['F4', 0.5, 1],
      ['E4', 1, 2], ['G4', 1, 4], ['C5', 1, 5],

      ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['D4', 0.5, 1], ['G4', 0.5, 4],
      ['E4', 1, 2], ['D4', 1, 1], ['C4', 1, 1],
      ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['D4', 0.5, 1], ['G4', 0.5, 4],
      ['E4', 1, 2], ['D4', 1, 2], ['C4', 1, 1],

      // Refren: A Słowo Ciałem się stało (8 taktów = 24 uderzenia)
      ['G4', 0.5, 3], ['G4', 0.5, 3], ['G4', 1, 3], ['A4', 0.5, 4], ['G4', 0.5, 3],
      ['F4', 1, 2], ['D4', 1, 1], ['G4', 1, 4],
      ['E4', 0.5, 2], ['F4', 0.5, 3], ['G4', 1, 4], ['C5', 0.5, 5], ['A4', 0.5, 3],
      ['G4', 2, 2], ['E4', 1, 1],

      ['G4', 0.5, 3], ['G4', 0.5, 3], ['G4', 1, 3], ['A4', 0.5, 4], ['G4', 0.5, 3],
      ['F4', 1, 2], ['D4', 1, 1], ['G4', 1, 4],
      ['E4', 0.5, 2], ['G4', 0.5, 4], ['C5', 1, 5], ['D4', 0.5, 2], ['B4', 0.5, 4],
      ['C5', 3, 5],
    ],
    left: [
      // Rytm poloneza w lewej ręce
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G3', 1, 1],
      ['F2', 1, 5], [['C3', 'F3'], 1, [2, 1]], ['C3', 1, 2],
      ['F2', 1, 5], [['C3', 'F3'], 1, [2, 1]], ['A2', 1, 4],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['E3', 1, 3],

      ['G2', 1, 5], [['D3', 'F3'], 1, [2, 1]], ['G2', 1, 5],
      ['C3', 1, 5], ['G2', 1, 5], ['C3', 1, 3],
      ['G2', 1, 5], [['D3', 'F3'], 1, [2, 1]], ['G2', 1, 5],
      ['C3', 1, 5], ['G2', 1, 5], ['C3', 1, 3],

      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['E3', 1, 3],
      ['G2', 1, 5], [['D3', 'F3'], 1, [2, 1]], ['B2', 1, 4],
      ['C3', 1, 5], ['E3', 1, 3], ['F3', 1, 2],
      ['C3', 1, 5], ['G3', 2, 1],

      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['E3', 1, 3],
      ['G2', 1, 5], [['D3', 'F3'], 1, [2, 1]], ['B2', 1, 4],
      ['C3', 1, 5], ['E3', 1, 3], ['G2', 1, 5],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
    ],
  }),

  // 7. Gdy się Chrystus rodzi
  buildSong({
    id: 'gdy-sie-chrystus-rodzi',
    title: 'Gdy się Chrystus rodzi',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 2,
    bpm: 104,
    timeSignature: [4, 4],
    keySignature: 'F-dur',
    description:
      'Podniosła kolęda z uroczystym, radosnym refrenem „Gloria, gloria, in excelsis Deo” w ciepłej tonacji F-dur.',
    sections: [
      { label: 'Gdy się Chrystus rodzi', beat: 0 },
      { label: 'Anieli się radują', beat: 32 },
      { label: 'Gloria in excelsis Deo', beat: 48 },
    ],
    right: [
      // Zwrotka (8 taktów = 32 uderzenia)
      ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['F4', 1, 4],
      ['F4', 1, 3], ['G4', 1, 4], ['A4', 2, 5],
      ['G4', 1, 3], ['Bb4', 1, 5], ['A4', 1, 4], ['G4', 1, 3],
      ['G4', 2, 3], ['F4', 2, 2],

      ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['F4', 1, 4],
      ['F4', 1, 3], ['G4', 1, 4], ['A4', 2, 5],
      ['G4', 1, 3], ['Bb4', 1, 5], ['A4', 1, 4], ['G4', 1, 3],
      ['G4', 2, 3], ['F4', 2, 2],

      // Łącznik: Anieli się radują (4 takty = 16 uderzeń)
      ['A4', 1, 4], ['G4', 0.5, 3], ['F4', 0.5, 2], ['G4', 1, 3], ['E4', 1, 1],
      ['F4', 1, 2], ['G4', 1, 3], ['A4', 2, 4],
      ['A4', 1, 4], ['G4', 0.5, 3], ['F4', 0.5, 2], ['G4', 1, 3], ['E4', 1, 1],
      ['F4', 2, 2], ['C4', 2, 1],

      // Refren: Gloria, gloria, in excelsis Deo (4 takty = 16 uderzeń)
      ['C5', 1.5, 5], ['Bb4', 0.5, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['A4', 1, 3],
      ['Bb4', 1.5, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['G4', 1, 2],
      ['A4', 1, 3], ['Bb4', 1, 4], ['A4', 1, 3], ['G4', 1, 2],
      ['G4', 2, 2], ['F4', 2, 1],
    ],
    left: [
      ['F2', 2, 5], ['C3', 2, 2],
      ['F2', 2, 5], ['F3', 2, 1],
      ['C3', 2, 3], ['C3', 2, 3],
      ['C3', 2, 3], ['F2', 2, 5],

      ['F2', 2, 5], ['C3', 2, 2],
      ['F2', 2, 5], ['F3', 2, 1],
      ['C3', 2, 3], ['C3', 2, 3],
      ['C3', 2, 3], ['F2', 2, 5],

      ['F2', 2, 5], ['C3', 2, 2],
      ['F2', 2, 5], ['C3', 2, 2],
      ['F2', 2, 5], ['C3', 2, 2],
      ['F2', 2, 5], ['C3', 2, 2],

      ['F2', 2, 5], ['A2', 2, 3],
      ['Bb2', 2, 3], ['C3', 2, 2],
      ['F2', 2, 5], ['C3', 2, 2],
      ['C3', 2, 2], [['F2', 'A2', 'C3'], 2, [5, 3, 1]],
    ],
  }),

  // 8. Jezus malusieńki
  buildSong({
    id: 'jezus-malusienki',
    title: 'Jezus malusieńki',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 84,
    timeSignature: [3, 4],
    keySignature: 'a-moll',
    description:
      'Wzruszająca, delikatna polska pastorałka w tonacji a-moll na 3/4 z łagodnym akompaniamentem walcowym.',
    sections: [
      { label: 'Jezus malusieńki', beat: 0 },
      { label: 'Płacze z zimna', beat: 18 },
    ],
    right: [
      // Część A (6 taktów = 18 uderzeń)
      ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3],
      ['G#4', 1, 2], ['A4', 1, 3], ['B4', 1, 4],
      ['E4', 3, 1],

      ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3],
      ['G#4', 1, 2], ['A4', 1, 3], ['B4', 1, 4],
      ['E4', 3, 1],

      // Część B (8 taktów = 24 uderzenia)
      ['D4', 1, 1], ['E4', 1, 2], ['F4', 1, 3],
      ['F4', 2, 3], ['E4', 1, 2],
      ['E4', 1, 2], ['F4', 1, 3], ['G4', 1, 4],
      ['G4', 2, 4], ['F4', 1, 3],

      ['A4', 1, 5], ['G4', 1, 4], ['F4', 1, 3],
      ['E4', 2, 2], ['D4', 1, 1],
      ['E4', 1, 2], ['F4', 1, 3], ['G#4', 1, 4],
      ['A4', 3, 5],
    ],
    left: [
      ['A2', 1, 5], ['E3', 2, 2],
      ['E2', 1, 5], ['B2', 2, 2],
      ['E2', 1, 5], ['B2', 2, 2],

      ['A2', 1, 5], ['E3', 2, 2],
      ['E2', 1, 5], ['B2', 2, 2],
      ['E2', 1, 5], ['B2', 2, 2],

      ['D3', 1, 4], ['A3', 2, 1],
      ['D3', 1, 4], ['A3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1],

      ['F2', 1, 5], ['C3', 2, 2],
      ['D3', 1, 4], ['A3', 2, 1],
      ['E2', 1, 5], ['B2', 2, 2],
      [['A2', 'C3', 'E3'], 3, [5, 3, 1]],
    ],
  }),

  // 9. W żłobie leży
  buildSong({
    id: 'w-zlobie-lezy',
    title: 'W żłobie leży',
    artist: 'Piotr Skarga / Tradycyjna',
    category: 'Kolędy polskie',
    difficulty: 2,
    bpm: 108,
    timeSignature: [3, 4],
    keySignature: 'G-dur',
    description:
      'Energiczna, pełna radości kolęda w rytmie poloneza (G-dur) — świetnie brzmi na keyboardzie w pełnym tempie.',
    sections: [
      { label: 'W żłobie leży', beat: 0 },
      { label: 'Jezusowi Chrystusowi', beat: 18 },
    ],
    right: [
      // Część A (6 taktów = 18 uderzeń)
      ['D4', 0.5, 1], ['D4', 0.5, 1], ['G4', 1, 2], ['A4', 1, 3],
      ['B4', 1, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['A4', 1, 3],
      ['B4', 2, 4], ['G4', 1, 2],

      ['C5', 1, 4], ['A4', 1, 2], ['C5', 1, 4],
      ['D5', 1, 5], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 1, 2],
      ['G4', 3, 1],

      // Część B (8 taktów = 24 uderzenia)
      ['D5', 1, 4], ['B4', 1, 2], ['C5', 1, 3],
      ['B4', 1, 2], ['E5', 1, 5], ['D5', 1, 4],
      ['C5', 1, 3], ['B4', 1, 2], ['C5', 1, 3],
      ['A4', 3, 1],

      ['D4', 0.5, 1], ['D4', 0.5, 1], ['G4', 1, 2], ['A4', 1, 3],
      ['B4', 1, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['A4', 1, 3],
      ['B4', 1, 4], ['A4', 1, 3], ['F#4', 1, 2],
      ['G4', 3, 3],
    ],
    left: [
      ['G2', 1, 5], ['D3', 2, 2],
      ['G2', 1, 5], ['D3', 2, 2],
      ['G2', 1, 5], ['B2', 2, 3],

      ['C3', 1, 4], ['G3', 2, 1],
      ['D3', 1, 3], ['F#3', 2, 1],
      ['G2', 1, 5], ['D3', 2, 2],

      ['G2', 1, 5], ['D3', 2, 2],
      ['E2', 1, 5], ['B2', 2, 2],
      ['C3', 1, 4], ['G3', 2, 1],
      ['D3', 1, 3], ['A3', 2, 1],

      ['G2', 1, 5], ['D3', 2, 2],
      ['G2', 1, 5], ['D3', 2, 2],
      ['D3', 1, 3], ['F#3', 2, 1],
      [['G2', 'B2', 'D3'], 3, [5, 3, 1]],
    ],
  }),

  // 10. Gdy śliczna Panna
  buildSong({
    id: 'gdy-sliczna-panna',
    title: 'Gdy śliczna Panna',
    artist: 'Tradycyjna polska kolęda',
    category: 'Kolędy polskie',
    difficulty: 1,
    bpm: 86,
    timeSignature: [3, 4],
    keySignature: 'G-dur',
    description:
      'Słodka, kołysankowa kolęda „Li li li li laj” w metrum 3/4 — łagodna linia melodyczna do ćwiczenia gry legato.',
    sections: [
      { label: 'Gdy śliczna Panna', beat: 0 },
      { label: 'Li li li li laj', beat: 24 },
    ],
    right: [
      // Zwrotka (8 taktów = 24 uderzenia)
      ['D4', 1, 1], ['E4', 1, 2], ['F#4', 1, 3],
      ['G4', 2, 1], ['G4', 1, 1],
      ['A4', 1, 2], ['C5', 1, 4], ['B4', 1, 3],
      ['A4', 2, 2], ['G4', 1, 1],

      ['D4', 1, 1], ['E4', 1, 2], ['F#4', 1, 3],
      ['G4', 2, 1], ['G4', 1, 1],
      ['A4', 1, 2], ['C5', 1, 4], ['B4', 1, 3],
      ['A4', 2, 2], ['G4', 1, 1],

      // Refren: Li li li li laj (8 taktów = 24 uderzenia)
      ['B4', 1, 4], ['A4', 1, 3], ['B4', 1, 4],
      ['G4', 2, 2], ['A4', 1, 3],
      ['F#4', 1, 2], ['A4', 1, 4], ['G4', 1, 3],
      ['F#4', 1, 2], ['E4', 1, 1], ['D4', 1, 1],

      ['B4', 1, 4], ['A4', 1, 3], ['B4', 1, 4],
      ['C5', 2, 5], ['A4', 1, 3],
      ['G4', 1, 2], ['F#4', 1, 1], ['A4', 1, 3],
      ['G4', 3, 2],
    ],
    left: [
      ['D3', 1, 3], ['A3', 2, 1],
      ['G2', 1, 5], ['D3', 2, 2],
      ['C3', 1, 4], ['G3', 2, 1],
      ['D3', 1, 3], ['G2', 2, 5],

      ['D3', 1, 3], ['A3', 2, 1],
      ['G2', 1, 5], ['D3', 2, 2],
      ['C3', 1, 4], ['G3', 2, 1],
      ['D3', 1, 3], ['G2', 2, 5],

      ['G2', 1, 5], ['D3', 2, 2],
      ['G2', 1, 5], ['B2', 2, 3],
      ['D3', 1, 3], ['A3', 2, 1],
      ['D3', 1, 3], ['F#3', 2, 1],

      ['G2', 1, 5], ['D3', 2, 2],
      ['C3', 1, 4], ['G3', 2, 1],
      ['D3', 1, 3], ['F#3', 2, 1],
      [['G2', 'B2', 'D3'], 3, [5, 3, 1]],
    ],
  }),
];
