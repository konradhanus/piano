/**
 * Curated Library of 215 Iconic Piano Songs (Web Edition) and 46 airtight
 * 100% Public Domain & Original Masterworks (Store Edition when `VITE_STORE_BUILD=true`),
 * all arranged specifically for 61-key MIDI keyboards (C2–C7, MIDI 36–96).
 */

import { buildSong, decadeFromYear } from './songBuilder.js';
import { POLISH_CAROLS } from './polishCarols.js';
import { POLISH_HITS_CLASSIC } from './polishHitsClassic.js';
import { POLISH_HITS_MODERN } from './polishHitsModern.js';
import { WORLD_HITS } from './worldHits.js';
import { PUBLIC_DOMAIN_EXPANDED } from './publicDomainExpanded.js';
import { IS_STORE_BUILD as STORE_EDITION_FLAG, isSongStoreSafe } from './storeEdition.js';
import { registerAllArrangementPacks } from './arrangements/index.js';
import { getDefaultTierForSong } from './arrangementEngine.js';

const IS_STORE_BUILD =
  (import.meta.env ? import.meta.env.VITE_STORE_BUILD === 'true' : false) || STORE_EDITION_FLAG;

registerAllArrangementPacks();

export const SONG_GENRES = [
  'Wszystkie',
  'Filmowa',
  'Światowe hity',
  'Poezja śpiewana',
  'Polski Rock',
  'Polski Pop',
  'Hip-Hop / Rap',
  'Ballady',
  'Alternatywa / Indie',
  'Disco i biesiadne',
  'Kolędy polskie',
  'Klasyka',
  'Tradycyjne',
];

export const SONG_DECADES = [
  'Wszystkie lata',
  '2020–2026',
  '2010–2019',
  '2000–2009',
  'Lata 90.',
  'Lata 80.',
  'Lata 60.–70.',
  'Klasyka i tradycja',
];

export const DECADE_HEADINGS = {
  '2020–2026': 'Lata 2020–2026',
  '2010–2019': 'Lata 2010–2019',
  '2000–2009': 'Lata 2000–2009',
  'Lata 90.': 'Lata 90. (1990–1999)',
  'Lata 80.': 'Lata 80. (1980–1989)',
  'Lata 60.–70.': 'Lata 60. i 70. (1966–1979)',
  'Klasyka i tradycja': 'Klasyka, kolędy i tradycja',
};

export const SONG_CATEGORIES = [...SONG_GENRES, 'Własne'];

const LEGACY_METADATA = IS_STORE_BUILD
  ? {
      'the-entertainer': { genre: 'Klasyka', year: 1902 },
      'twinkle-mozart': { genre: 'Klasyka', year: null },
    }
  : {
      'hes-a-pirate-easy': { genre: 'Filmowa', year: 2003 },
      'korobeiniki-tetris': { genre: 'Filmowa', year: 1989 },
      'the-entertainer': { genre: 'Klasyka', year: 1902 },
      'twinkle-mozart': { genre: 'Klasyka', year: null },
    };

function normalizeLegacySong(song) {
  const override = LEGACY_METADATA[song.id];
  let genre = override?.genre || song.genre || song.category;
  if (genre === 'Polskie i Folk' || genre === 'Początkujący' || genre === 'Popularne i Filmowe') {
    genre = 'Tradycyjne';
  }
  const year = override && 'year' in override ? override.year : song.year ?? null;
  const decade = decadeFromYear(year, genre);
  return {
    ...song,
    category: genre,
    genre,
    year,
    decade,
  };
}

const LEGACY_BASE_SONGS = [
  // 1. Wlazł kotek na płotek
  buildSong({
    id: 'wlazl-kotek',
    title: 'Wlazł kotek na płotek',
    artist: 'Tradycyjna polska',
    category: 'Polskie i Folk',
    difficulty: 1,
    bpm: 108,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description: 'Najlepsza pierwsza melodia po polsku w pozycji pięciu palców C4–G4 z prostym akompaniamentem.',
    sections: [
      { label: 'Zwrotka 1', beat: 0 },
      { label: 'Powtórzenie', beat: 24 },
    ],
    right: [
      ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
      ['C4', 0.5, 1], ['E4', 0.5, 3], ['G4', 2, 5],
      ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
      ['C4', 0.5, 1], ['E4', 0.5, 3], ['C4', 2, 1],
      // Wariacja z powtórzeniem
      ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
      ['C4', 0.5, 1], ['E4', 0.5, 3], ['G4', 1, 5], ['G4', 1, 5],
      ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
      ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
      ['C4', 0.5, 1], ['E4', 0.5, 3], ['C4', 2, 1],
    ],
    left: [
      ['C3', 3, 5], ['G3', 3, 1], ['C3', 3, 5],
      ['C3', 3, 5], ['G3', 3, 1], ['C3', 3, 5],
      [['C3', 'G3'], 3, [5, 1]], [['B2', 'G3'], 3, [5, 1]], [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
      [['C3', 'G3'], 3, [5, 1]], [['B2', 'G3'], 3, [5, 1]], [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
    ],
  }),

  // 2. Panie Janie
  buildSong({
    id: 'panie-janie',
    title: 'Panie Janie (Frère Jacques)',
    artist: 'Tradycyjna',
    category: 'Początkujący',
    difficulty: 1,
    bpm: 104,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Klasyczna melodia do ćwiczenia ćwierćnut, ósemek oraz równych uderzeń lewej ręki.',
    sections: [
      { label: 'Temat', beat: 0 },
      { label: 'Kanon z lewą', beat: 32 },
    ],
    right: [
      ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['C4', 1, 1],
      ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['C4', 1, 1],
      ['E4', 1, 3], ['F4', 1, 4], ['G4', 2, 5],
      ['E4', 1, 3], ['F4', 1, 4], ['G4', 2, 5],
      ['G4', 0.5, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['C4', 1, 1],
      ['G4', 0.5, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['C4', 1, 1],
      ['C4', 1, 2], ['G3', 1, 1], ['C4', 2, 2],
      ['C4', 1, 2], ['G3', 1, 1], ['C4', 2, 2],
    ],
    left: [
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['G2', 1, 5], ['C3', 1, 2], ['C3', 2, 5], ['G2', 1, 5], ['C3', 1, 2],
    ],
  }),

  // 3. Sto Lat
  buildSong({
    id: 'sto-lat',
    title: 'Sto Lat',
    artist: 'Tradycyjna polska',
    category: 'Polskie i Folk',
    difficulty: 1,
    bpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Obowiązkowy utwór w repertuarze każdego pianisty — pełna, bogata wersja z akordami.',
    sections: [
      { label: 'Sto lat', beat: 0 },
      { label: 'Jeszcze raz', beat: 16 },
    ],
    right: [
      ['G4', 2, 5], ['E4', 2, 3], ['G4', 2, 5], ['E4', 2, 3],
      ['G4', 1, 5], ['A4', 1, 5], ['G4', 1, 4], ['F4', 1, 3], ['E4', 1, 2], ['F4', 3, 3],
      ['F4', 2, 4], ['D4', 2, 2], ['F4', 2, 4], ['D4', 2, 2],
      ['F4', 1, 4], ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3], ['D4', 1, 2], ['E4', 3, 3],
      ['G4', 1, 3], ['G4', 1, 3], ['E4', 2, 1], ['G4', 1, 3], ['G4', 1, 3], ['E4', 2, 1],
      ['G4', 1, 2], ['C5', 2, 5], ['B4', 1, 4], ['A4', 4, 3],
      ['B4', 2, 4], ['B4', 1, 4], ['B4', 1, 4], ['C5', 4, 5],
    ],
    left: [
      [['C3', 'G3'], 4, [5, 1]], [['C3', 'G3'], 4, [5, 1]],
      [['C3', 'E3'], 4, [5, 3]], [['G2', 'D3', 'G3'], 4, [5, 2, 1]],
      [['G2', 'D3'], 4, [5, 1]], [['G2', 'D3'], 4, [5, 1]],
      [['G2', 'F3'], 4, [5, 1]], [['C3', 'E3', 'G3'], 4, [5, 3, 1]],
      [['C3', 'G3'], 4, [5, 1]], [['C3', 'G3'], 4, [5, 1]],
      [['C3', 'E3'], 4, [5, 3]], [['F2', 'C3', 'F3'], 4, [5, 2, 1]],
      [['G2', 'D3', 'G3'], 4, [5, 2, 1]], [['C3', 'E3', 'G3'], 4, [5, 3, 1]],
    ],
  }),

  // 4. Oda do radości (Łatwa - Beethoven)
  buildSong({
    id: 'oda-do-radosci',
    title: 'Oda do radości (IX Symfonia)',
    artist: 'Ludwig van Beethoven',
    category: 'Klasyka',
    difficulty: 1,
    bpm: 108,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Pełny słynny temat IX Symfonii Beethovena — idealny pierwszy utwór na dwie ręce.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Temat B', beat: 32 },
      { label: 'Finał', beat: 48 },
    ],
    right: [
      // Temat A1
      ['E4', 1, 3], ['E4', 1, 3], ['F4', 1, 4], ['G4', 1, 5],
      ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3], ['D4', 1, 2],
      ['C4', 1, 1], ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3],
      ['E4', 1.5, 3], ['D4', 0.5, 2], ['D4', 2, 2],
      // Temat A2
      ['E4', 1, 3], ['E4', 1, 3], ['F4', 1, 4], ['G4', 1, 5],
      ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3], ['D4', 1, 2],
      ['C4', 1, 1], ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3],
      ['D4', 1.5, 2], ['C4', 0.5, 1], ['C4', 2, 1],
      // Sekcja B
      ['D4', 1, 2], ['D4', 1, 2], ['E4', 1, 3], ['C4', 1, 1],
      ['D4', 1, 2], ['E4', 0.5, 3], ['F4', 0.5, 4], ['E4', 1, 3], ['C4', 1, 1],
      ['D4', 1, 2], ['E4', 0.5, 3], ['F4', 0.5, 4], ['E4', 1, 3], ['D4', 1, 2],
      ['C4', 1, 1], ['D4', 1, 2], ['G3', 2, 1],
      // Powrót A2
      ['E4', 1, 3], ['E4', 1, 3], ['F4', 1, 4], ['G4', 1, 5],
      ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3], ['D4', 1, 2],
      ['C4', 1, 1], ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3],
      ['D4', 1.5, 2], ['C4', 0.5, 1], ['C4', 2, 1],
    ],
    left: [
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['G3', 2, 1], ['G2', 2, 5], ['G2', 2, 5],
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['F3', 2, 2], ['G2', 2, 5], ['C3', 2, 2],
      ['G2', 2, 5], ['C3', 2, 2], ['G2', 2, 5], ['C3', 2, 2],
      ['G2', 2, 5], ['E3', 1, 2], ['D3', 1, 3], ['C3', 2, 4], ['G2', 2, 5],
      [['C3', 'G3'], 4, [5, 1]], [['G2', 'D3'], 4, [5, 1]],
      [['C3', 'E3'], 2, [5, 3]], [['F2', 'C3'], 2, [5, 1]], [['G2', 'D3'], 2, [5, 1]], [['C3', 'E3', 'G3'], 2, [5, 3, 1]],
    ],
  }),

  // 5. Gwiazdko, gwiazdko (Mozart)
  buildSong({
    id: 'twinkle-mozart',
    title: 'Gwiazdko, gwiazdko (Ah! vous dirai-je)',
    artist: 'Wolfgang Amadeus Mozart',
    category: 'Początkujący',
    difficulty: 1,
    bpm: 100,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Słynny temat wariacji Mozarta — uczy płynnego rozciągania prawej dłoni do dźwięku A4.',
    sections: [
      { label: 'Część A', beat: 0 },
      { label: 'Część B', beat: 16 },
      { label: 'Powrót A', beat: 32 },
    ],
    right: [
      ['C4', 1, 1], ['C4', 1, 1], ['G4', 1, 4], ['G4', 1, 4],
      ['A4', 1, 5], ['A4', 1, 5], ['G4', 2, 4],
      ['F4', 1, 3], ['F4', 1, 3], ['E4', 1, 2], ['E4', 1, 2],
      ['D4', 1, 2], ['D4', 1, 2], ['C4', 2, 1],
      ['G4', 1, 5], ['G4', 1, 5], ['F4', 1, 4], ['F4', 1, 4],
      ['E4', 1, 3], ['E4', 1, 3], ['D4', 2, 2],
      ['G4', 1, 5], ['G4', 1, 5], ['F4', 1, 4], ['F4', 1, 4],
      ['E4', 1, 3], ['E4', 1, 3], ['D4', 2, 2],
      ['C4', 1, 1], ['C4', 1, 1], ['G4', 1, 4], ['G4', 1, 4],
      ['A4', 1, 5], ['A4', 1, 5], ['G4', 2, 4],
      ['F4', 1, 3], ['F4', 1, 3], ['E4', 1, 2], ['E4', 1, 2],
      ['D4', 1, 2], ['D4', 1, 2], ['C4', 2, 1],
    ],
    left: [
      ['C3', 2, 5], ['E3', 2, 3], ['F3', 2, 2], ['E3', 2, 3],
      ['D3', 2, 4], ['C3', 2, 5], ['G2', 2, 5], ['C3', 2, 2],
      ['E3', 2, 3], ['D3', 2, 4], ['C3', 2, 5], ['G2', 2, 5],
      ['E3', 2, 3], ['D3', 2, 4], ['C3', 2, 5], ['G2', 2, 5],
      ['C3', 2, 5], ['E3', 2, 3], ['F3', 2, 2], ['E3', 2, 3],
      ['D3', 2, 4], ['C3', 2, 5], ['G2', 2, 5], [['C3', 'E3', 'G3'], 2, [5, 3, 1]],
    ],
  }),

  // 6. Jingle Bells
  buildSong({
    id: 'jingle-bells',
    title: 'Jingle Bells (Dzwonią dzwonki)',
    artist: 'James Lord Pierpont',
    category: 'Popularne i Filmowe',
    difficulty: 1,
    bpm: 120,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Radosny, skoczny refren w pozycji C4–G4 ze sprężystym akompaniamentem basowym.',
    sections: [
      { label: 'Refren 1', beat: 0 },
      { label: 'Refren 2', beat: 32 },
    ],
    right: [
      ['E4', 1, 3], ['E4', 1, 3], ['E4', 2, 3],
      ['E4', 1, 3], ['E4', 1, 3], ['E4', 2, 3],
      ['E4', 1, 3], ['G4', 1, 5], ['C4', 1.5, 1], ['D4', 0.5, 2], ['E4', 4, 3],
      ['F4', 1, 4], ['F4', 1, 4], ['F4', 1.5, 4], ['F4', 0.5, 4],
      ['F4', 1, 4], ['E4', 1, 3], ['E4', 1, 3], ['E4', 0.5, 3], ['E4', 0.5, 3],
      ['E4', 1, 3], ['D4', 1, 2], ['D4', 1, 2], ['E4', 1, 3], ['D4', 2, 2], ['G4', 2, 5],
      // Drugi przejazd ze zmianą zakończenia
      ['E4', 1, 3], ['E4', 1, 3], ['E4', 2, 3],
      ['E4', 1, 3], ['E4', 1, 3], ['E4', 2, 3],
      ['E4', 1, 3], ['G4', 1, 5], ['C4', 1.5, 1], ['D4', 0.5, 2], ['E4', 4, 3],
      ['F4', 1, 4], ['F4', 1, 4], ['F4', 1.5, 4], ['F4', 0.5, 4],
      ['F4', 1, 4], ['E4', 1, 3], ['E4', 1, 3], ['E4', 0.5, 3], ['E4', 0.5, 3],
      ['G4', 1, 5], ['G4', 1, 5], ['F4', 1, 4], ['D4', 1, 2], ['C4', 4, 1],
    ],
    left: [
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['E3', 2, 3],
      ['F2', 2, 5], ['C3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['D3', 2, 4], ['A3', 2, 1], ['G2', 2, 5], ['G2', 2, 5],
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['C3', 2, 5], ['G3', 2, 1], ['C3', 2, 5], ['E3', 2, 3],
      ['F2', 2, 5], ['C3', 2, 1], ['C3', 2, 5], ['G3', 2, 1],
      ['G2', 2, 5], ['D3', 2, 2], [['C3', 'E3', 'G3'], 4, [5, 3, 1]],
    ],
  }),

  // 7. Happy Birthday
  buildSong({
    id: 'happy-birthday',
    title: 'Happy Birthday to You',
    artist: 'Tradycyjna',
    category: 'Początkujący',
    difficulty: 1,
    bpm: 102,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description: 'Krótka, rozpoznawalna melodia w metrum 3/4 ze skokiem oktawowym.',
    sections: [{ label: 'Melodia', beat: 0 }],
    right: [
      ['G4', 0.75, 1], ['G4', 0.25, 1],
      ['A4', 1, 2], ['G4', 1, 1], ['C5', 1, 4], ['B4', 2, 3],
      ['G4', 0.75, 1], ['G4', 0.25, 1],
      ['A4', 1, 2], ['G4', 1, 1], ['D5', 1, 5], ['C5', 2, 4],
      ['G4', 0.75, 1], ['G4', 0.25, 1],
      ['G5', 1, 5], ['E5', 1, 3], ['C5', 1, 2], ['B4', 1, 2], ['A4', 2, 1],
      ['F5', 0.75, 5], ['F5', 0.25, 5],
      ['E5', 1, 4], ['C5', 1, 2], ['D5', 1, 3], ['C5', 3, 2],
    ],
    left: [
      [null, 1],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]], [['G2', 'D3', 'G3'], 3, [5, 2, 1]],
      [['G2', 'D3', 'F3'], 3, [5, 2, 1]], [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]], [['F2', 'C3', 'F3'], 3, [5, 2, 1]],
      [['C3', 'G3'], 2, [5, 1]], [['G2', 'D3'], 1, [5, 1]], [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
    ],
  }),

  // 8. Kołysanka Brahmsa
  buildSong({
    id: 'brahms-lullaby',
    title: 'Kołysanka (Wiegenlied Op. 49 Nr 4)',
    artist: 'Johannes Brahms',
    category: 'Klasyka',
    difficulty: 2,
    bpm: 84,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description: 'Delikatna kołysanka w metrum 3/4 ucząca płynnego frazowania i miękkiego walcowego basu.',
    sections: [
      { label: 'Fraza 1', beat: 0 },
      { label: 'Fraza 2', beat: 24 },
    ],
    right: [
      [null, 2], ['E4', 0.5, 2], ['E4', 0.5, 2],
      ['G4', 2, 4], ['E4', 0.5, 2], ['E4', 0.5, 2],
      ['G4', 2, 4], ['E4', 0.5, 2], ['G4', 0.5, 3],
      ['C5', 1, 5], ['B4', 1.5, 4], ['A4', 0.5, 3],
      ['A4', 1, 3], ['G4', 1, 2], ['D4', 0.5, 1], ['E4', 0.5, 2],
      ['F4', 1, 3], ['D4', 1, 1], ['D4', 0.5, 1], ['E4', 0.5, 2],
      ['F4', 2, 3], ['D4', 0.5, 1], ['F4', 0.5, 2],
      ['B4', 0.5, 5], ['A4', 0.5, 4], ['G4', 1, 3], ['B4', 1, 5],
      ['C5', 2, 5], ['C4', 0.5, 1], ['C4', 0.5, 1],
      ['C5', 2, 5], ['A4', 0.5, 3], ['F4', 0.5, 2],
      ['G4', 2, 3], ['E4', 0.5, 2], ['C4', 0.5, 1],
      ['F4', 1, 4], ['G4', 1, 5], ['A4', 1, 5],
      ['G4', 2, 4], ['C4', 0.5, 1], ['C4', 0.5, 1],
      ['C5', 2, 5], ['A4', 0.5, 3], ['F4', 0.5, 2],
      ['G4', 2, 3], ['E4', 0.5, 2], ['C4', 0.5, 1],
      ['F4', 1, 4], ['E4', 1, 3], ['D4', 1, 2],
      ['C4', 3, 1],
    ],
    left: [
      [null, 3],
      ['C3', 1, 5], ['G3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1], ['F3', 1, 3], ['G3', 2, 1],
      ['G2', 1, 5], ['F3', 2, 1], ['G2', 1, 5], ['F3', 2, 1],
      ['G2', 1, 5], ['F3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      ['F2', 1, 5], ['C3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      ['F2', 1, 5], ['C3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      ['F2', 1, 5], ['C3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      ['G2', 1, 5], ['F3', 2, 1], [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
    ],
  }),

  // 9. Cicha Noc
  buildSong({
    id: 'cicha-noc',
    title: 'Cicha Noc (Silent Night)',
    artist: 'Franz Xaver Gruber',
    category: 'Kolędy polskie',
    difficulty: 2,
    bpm: 78,
    timeSignature: [3, 4],
    keySignature: 'C-dur',
    description: 'Nastrojowa aranżacja z rozłożonymi akordami (arpeggio) w lewej ręce.',
    sections: [
      { label: 'Cicha noc', beat: 0 },
      { label: 'Wszystko śpi', beat: 24 },
    ],
    right: [
      ['G4', 1.5, 3], ['A4', 0.5, 4], ['G4', 1, 3], ['E4', 3, 1],
      ['G4', 1.5, 3], ['A4', 0.5, 4], ['G4', 1, 3], ['E4', 3, 1],
      ['D5', 2, 5], ['D5', 1, 5], ['B4', 3, 3],
      ['C5', 2, 4], ['C5', 1, 4], ['G4', 3, 1],
      ['A4', 2, 3], ['A4', 1, 3], ['C5', 1.5, 5], ['B4', 0.5, 4], ['A4', 1, 3],
      ['G4', 1.5, 2], ['A4', 0.5, 3], ['G4', 1, 2], ['E4', 3, 1],
      ['A4', 2, 3], ['A4', 1, 3], ['C5', 1.5, 5], ['B4', 0.5, 4], ['A4', 1, 3],
      ['G4', 1.5, 2], ['A4', 0.5, 3], ['G4', 1, 2], ['E4', 3, 1],
      ['D5', 2, 4], ['D5', 1, 4], ['F5', 1.5, 5], ['D5', 0.5, 4], ['B4', 1, 2],
      ['C5', 3, 3], ['E5', 3, 5],
      ['C5', 1.5, 4], ['G4', 0.5, 2], ['E4', 1, 1], ['G4', 1.5, 3], ['F4', 0.5, 2], ['D4', 1, 1],
      ['C4', 3, 1],
    ],
    left: [
      ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3], ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3],
      ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3], ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3],
      ['G2', 1, 5], ['D3', 1, 2], ['F3', 1, 1], ['G2', 1, 5], ['D3', 1, 2], ['F3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3], ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3],
      ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1], ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3], ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3],
      ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1], ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3], ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3],
      ['G2', 1, 5], ['D3', 1, 2], ['G3', 1, 1], ['G2', 1, 5], ['D3', 1, 2], ['F3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3], ['C3', 1, 5], ['G3', 1, 2], ['E3', 1, 3],
      ['C3', 1, 5], ['G3', 2, 1], ['G2', 1, 5], ['F3', 2, 1],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]],
    ],
  }),

  // 10. Hej Sokoły
  buildSong({
    id: 'hej-sokoly',
    title: 'Hej, Sokoły!',
    artist: 'Tradycyjna polsko-ukraińska',
    category: 'Polskie i Folk',
    difficulty: 2,
    bpm: 122,
    timeSignature: [4, 4],
    keySignature: 'a-moll',
    description: 'Żywiołowy polski klasyk w tonacji a-moll z pełną zwrotką i kultowym refrenem.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren (Hej, hej!)', beat: 32 },
    ],
    right: [
      // Zwrotka
      ['E4', 1, 1], ['A4', 1, 3], ['A4', 1, 3], ['A4', 1, 3],
      ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['G#4', 1, 2],
      ['A4', 2, 3], ['E4', 2, 1],
      ['E4', 1, 1], ['A4', 1, 3], ['A4', 1, 3], ['A4', 1, 3],
      ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['G#4', 1, 2],
      ['A4', 4, 3],
      ['C5', 1, 4], ['C5', 1, 4], ['D5', 1, 5], ['C5', 1, 4],
      ['B4', 1, 3], ['A4', 1, 2], ['G#4', 1, 1], ['B4', 1, 3],
      // Refren: Hej, hej, hej sokoły!
      ['E5', 2, 5], ['D5', 1, 4], ['C5', 1, 3],
      ['B4', 2, 2], ['A4', 2, 1],
      ['C5', 1, 3], ['C5', 1, 3], ['D5', 1, 4], ['C5', 1, 3],
      ['B4', 4, 2],
      ['B4', 1, 2], ['C5', 1, 3], ['D5', 1, 4], ['B4', 1, 2],
      ['C5', 1, 3], ['B4', 1, 2], ['A4', 1, 1], ['G#4', 1, 2],
      ['A4', 2, 3], ['E4', 2, 1],
      ['A4', 4, 3],
    ],
    left: [
      ['A2', 2, 5], [['E3', 'A3'], 2, [2, 1]],
      ['E2', 2, 5], [['E3', 'G#3'], 2, [2, 1]],
      ['A2', 2, 5], [['E3', 'A3'], 2, [2, 1]],
      ['A2', 2, 5], [['E3', 'A3'], 2, [2, 1]],
      ['E2', 2, 5], [['E3', 'G#3'], 2, [2, 1]],
      ['A2', 2, 5], [['E3', 'A3'], 2, [2, 1]],
      ['C3', 2, 5], [['E3', 'G3'], 2, [3, 1]],
      ['E2', 2, 5], [['E3', 'G#3'], 2, [2, 1]],
      // Refren LH
      ['A2', 2, 5], [['E3', 'A3'], 2, [2, 1]],
      ['E2', 2, 5], ['A2', 2, 3],
      ['C3', 2, 5], [['G3', 'C4'], 2, [2, 1]],
      ['E2', 2, 5], [['E3', 'G#3'], 2, [2, 1]],
      ['E2', 2, 5], [['E3', 'G#3'], 2, [2, 1]],
      ['A2', 2, 5], ['E2', 2, 5],
      ['A2', 2, 5], [['E3', 'A3'], 2, [2, 1]],
      [['A2', 'E3', 'A3'], 4, [5, 2, 1]],
    ],
  }),

  // 11. Greensleeves
  buildSong({
    id: 'greensleeves',
    title: 'Greensleeves (Zielone rękawy)',
    artist: 'Tradycyjna angielska',
    category: 'Polskie i Folk',
    difficulty: 2,
    bpm: 96,
    timeSignature: [3, 4],
    keySignature: 'a-moll',
    description: 'Słynna renesansowa ballada z piękną linią melodyczną i przejściem na czarne klawisze (Fis, Gis).',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Refren', beat: 24 },
    ],
    right: [
      [null, 2], ['A4', 1, 1],
      ['C5', 2, 3], ['D5', 1, 4], ['E5', 1.5, 5], ['F5', 0.5, 5], ['E5', 1, 4],
      ['D5', 2, 3], ['B4', 1, 2], ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
      ['C5', 2, 4], ['A4', 1, 2], ['A4', 1.5, 2], ['G#4', 0.5, 1], ['A4', 1, 2],
      ['B4', 2, 3], ['G#4', 1, 2], ['E4', 2, 1], ['A4', 1, 1],
      ['C5', 2, 3], ['D5', 1, 4], ['E5', 1.5, 5], ['F5', 0.5, 5], ['E5', 1, 4],
      ['D5', 2, 3], ['B4', 1, 2], ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
      ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 1, 2], ['G#4', 1.5, 2], ['F#4', 0.5, 1], ['G#4', 1, 2],
      ['A4', 3, 3],
      // Refren
      ['G5', 3, 5], ['G5', 1.5, 5], ['F#5', 0.5, 4], ['E5', 1, 3],
      ['D5', 2, 2], ['B4', 1, 1], ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
      ['C5', 2, 4], ['A4', 1, 2], ['A4', 1.5, 2], ['G#4', 0.5, 1], ['A4', 1, 2],
      ['B4', 2, 3], ['G#4', 1, 2], ['E4', 3, 1],
      ['G5', 3, 5], ['G5', 1.5, 5], ['F#5', 0.5, 4], ['E5', 1, 3],
      ['D5', 2, 2], ['B4', 1, 1], ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
      ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 1, 2], ['G#4', 1.5, 2], ['F#4', 0.5, 1], ['G#4', 1, 2],
      ['A4', 3, 3],
    ],
    left: [
      [null, 3],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1], ['A2', 1, 5], ['E3', 1, 2], ['C4', 1, 1],
      ['G2', 1, 5], ['D3', 1, 2], ['G3', 1, 1], ['G2', 1, 5], ['D3', 1, 2], ['B3', 1, 1],
      ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1], ['F2', 1, 5], ['C3', 1, 2], ['F3', 1, 1],
      ['E2', 1, 5], ['B2', 1, 2], ['G#3', 1, 1], ['E2', 1, 5], ['B2', 1, 2], ['E3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1], ['A2', 1, 5], ['E3', 1, 2], ['C4', 1, 1],
      ['G2', 1, 5], ['D3', 1, 2], ['G3', 1, 1], ['G2', 1, 5], ['D3', 1, 2], ['B3', 1, 1],
      ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1], ['E2', 1, 5], ['B2', 1, 2], ['G#3', 1, 1],
      [['A2', 'E3', 'A3'], 3, [5, 2, 1]],
      // Refren LH
      ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1], ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1],
      ['G2', 1, 5], ['D3', 1, 2], ['G3', 1, 1], ['G2', 1, 5], ['D3', 1, 2], ['B3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1], ['F2', 1, 5], ['C3', 1, 2], ['F3', 1, 1],
      ['E2', 1, 5], ['B2', 1, 2], ['G#3', 1, 1], ['E2', 1, 5], ['B2', 1, 2], ['E3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1], ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1],
      ['G2', 1, 5], ['D3', 1, 2], ['G3', 1, 1], ['G2', 1, 5], ['D3', 1, 2], ['B3', 1, 1],
      ['F2', 1, 5], ['C3', 1, 2], ['A3', 1, 1], ['E2', 1, 5], ['B2', 1, 2], ['G#3', 1, 1],
      [['A2', 'E3', 'A3'], 3, [5, 2, 1]],
    ],
  }),

  // 12. Amazing Grace
  buildSong({
    id: 'amazing-grace',
    title: 'Amazing Grace',
    artist: 'Tradycyjna',
    category: 'Popularne i Filmowe',
    difficulty: 2,
    bpm: 82,
    timeSignature: [3, 4],
    keySignature: 'G-dur',
    description: 'Ciepły hymn gospel oparty na gamie pentatonicznej z pełnymi akordami w lewej ręce.',
    sections: [{ label: 'Zwrotka', beat: 0 }],
    right: [
      [null, 2], ['D4', 1, 1],
      ['G4', 2, 2], ['B4', 0.5, 4], ['G4', 0.5, 2], ['B4', 2, 4], ['A4', 1, 3],
      ['G4', 2, 2], ['E4', 1, 1], ['D4', 2, 1], ['D4', 1, 1],
      ['G4', 2, 2], ['B4', 0.5, 4], ['G4', 0.5, 2], ['B4', 2, 4], ['A4', 1, 3],
      ['D5', 5, 5], ['B4', 1, 3],
      ['D5', 1.5, 5], ['B4', 0.5, 3], ['D5', 0.5, 5], ['B4', 0.5, 3], ['G4', 2, 1], ['D4', 1, 1],
      ['E4', 1.5, 2], ['G4', 0.5, 4], ['G4', 0.5, 4], ['E4', 0.5, 2], ['D4', 2, 1], ['D4', 1, 1],
      ['G4', 2, 2], ['B4', 0.5, 4], ['G4', 0.5, 2], ['B4', 2, 4], ['A4', 1, 3],
      ['G4', 5, 2],
    ],
    left: [
      [null, 3],
      [['G2', 'D3', 'G3'], 3, [5, 2, 1]], [['G2', 'D3', 'B3'], 3, [5, 2, 1]],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]], [['G2', 'D3', 'G3'], 3, [5, 2, 1]],
      [['G2', 'D3', 'G3'], 3, [5, 2, 1]], [['E2', 'B2', 'G3'], 3, [5, 3, 1]],
      [['D2', 'A2', 'F#3'], 3, [5, 3, 1]], [['D2', 'A2', 'D3'], 3, [5, 2, 1]],
      [['G2', 'D3', 'B3'], 3, [5, 2, 1]], [['G2', 'D3', 'G3'], 3, [5, 2, 1]],
      [['C3', 'E3', 'G3'], 3, [5, 3, 1]], [['G2', 'D3', 'G3'], 3, [5, 2, 1]],
      [['E2', 'B2', 'G3'], 3, [5, 3, 1]], [['D2', 'A2', 'F#3'], 3, [5, 3, 1]],
      [['G2', 'D3', 'G3'], 5, [5, 2, 1]],
    ],
  }),

  // 13. Bella Ciao
  buildSong({
    id: 'bella-ciao',
    title: 'Bella Ciao',
    artist: 'Tradycyjna włoska',
    category: 'Popularne i Filmowe',
    difficulty: 2,
    bpm: 126,
    timeSignature: [4, 4],
    keySignature: 'a-moll',
    description: 'Energetyczny motyw spopularyzowany przez kino i seriale — świetny do treningu rytmu i synkop.',
    sections: [
      { label: 'Zwrotka', beat: 0 },
      { label: 'Kulminacja (O bella ciao!)', beat: 24 },
    ],
    right: [
      [null, 2.5], ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3],
      ['C5', 0.5, 4], ['A4', 2, 2], ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3],
      ['C5', 0.5, 4], ['A4', 2, 2], ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3],
      ['C5', 1, 4], ['B4', 0.5, 3], ['A4', 0.5, 2], ['C5', 1, 4], ['B4', 0.5, 3], ['A4', 0.5, 2],
      ['E5', 1, 5], ['E5', 1, 5], ['E5', 0.5, 5], ['D5', 0.5, 4], ['E5', 0.5, 5], ['F5', 0.5, 5],
      ['F5', 2.5, 5], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3],
      ['F5', 0.5, 5], ['E5', 2, 4], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 0.5, 2],
      ['B4', 1, 2], ['E5', 1, 5], ['B4', 1, 2], ['C5', 1, 3],
      ['A4', 4, 1],
    ],
    left: [
      [null, 4],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['E2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['E2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['A2', 2, 5],
      ['D3', 1, 5], [['F3', 'A3'], 1, [3, 1]], ['A2', 1, 5], [['F3', 'A3'], 1, [3, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['E2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['E2', 1, 5], [['E3', 'G#3'], 1, [2, 1]], ['E2', 1, 5], [['E3', 'G#3'], 1, [2, 1]],
      [['A2', 'E3', 'A3'], 4, [5, 2, 1]],
    ],
  }),

  // 14. House of the Rising Sun (excluded from Store Edition v1)
  ...(IS_STORE_BUILD
    ? []
    : [
        buildSong({
          id: 'house-rising-sun',
    title: 'Dom Wschodzącego Słońca',
    artist: 'Tradycyjna (House of the Rising Sun)',
    category: 'Popularne i Filmowe',
    difficulty: 2,
    bpm: 116,
    timeSignature: [6, 8],
    keySignature: 'a-moll',
    description: 'Kultowe kołyszące arpeggia w 6/8 — genialny trening akordów Am, C, D, F i E.',
    sections: [
      { label: 'Wstęp arpeggio', beat: 0 },
      { label: 'Melodia główna', beat: 24 },
    ],
    right: [
      // Intro arpeggia (Am - C - D - F - Am - E)
      ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2],
      ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['G5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2],
      ['A4', 0.5, 1], ['D5', 0.5, 2], ['F#5', 0.5, 4], ['A5', 0.5, 5], ['F#5', 0.5, 4], ['D5', 0.5, 2],
      ['A4', 0.5, 1], ['C5', 0.5, 2], ['F5', 0.5, 4], ['A5', 0.5, 5], ['F5', 0.5, 4], ['C5', 0.5, 2],
      ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2],
      ['G#4', 0.5, 1], ['B4', 0.5, 2], ['E5', 0.5, 4], ['G#5', 0.5, 5], ['E5', 0.5, 4], ['B4', 0.5, 2],
      ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2],
      ['E5', 2.5, 4], ['E4', 0.5, 1],
      // Melodia zwrotki
      ['A4', 1.5, 2], ['A4', 1, 2], ['B4', 0.5, 3],
      ['C5', 1.5, 4], ['E5', 1, 5], ['D5', 0.5, 4],
      ['D5', 1.5, 4], ['A4', 1.5, 1],
      ['A5', 2, 5], ['A5', 0.5, 5], ['A5', 0.5, 5],
      ['A5', 1.5, 5], ['G5', 1, 4], ['E5', 0.5, 2],
      ['E5', 2, 2], ['E5', 0.5, 2], ['E5', 0.5, 2],
      ['E5', 2.5, 2], ['E5', 0.5, 2],
      ['E5', 2, 2], ['E5', 0.5, 2], ['G5', 0.5, 4],
      ['A5', 1.5, 5], ['A5', 1, 5], ['G5', 0.5, 4],
      ['E5', 1.5, 2], ['C5', 1, 1], ['E5', 0.5, 3],
      ['D5', 1.5, 2], ['D5', 1, 2], ['C5', 0.5, 1],
      ['A4', 2, 1], ['A4', 0.5, 1], ['A4', 0.5, 1],
      ['C5', 1.5, 3], ['C5', 1, 3], ['A4', 0.5, 1],
      ['B4', 1.5, 2], ['G#4', 1, 1], ['E4', 0.5, 1],
      ['A4', 3, 2], ['A4', 3, 2],
    ],
    left: [
      ['A2', 3, 5], ['C3', 3, 4], ['D3', 3, 3], ['F2', 3, 5],
      ['A2', 3, 5], ['E2', 3, 5], ['A2', 3, 5], ['E2', 3, 5],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1],
      ['D3', 1, 5], ['A3', 1, 2], ['D4', 1, 1],
      ['F2', 1, 5], ['C3', 1, 2], ['F3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1],
      ['E2', 1, 5], ['B2', 1, 2], ['E3', 1, 1],
      ['E2', 1, 5], ['B2', 1, 2], ['G#3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 2], ['C4', 1, 1],
      ['D3', 1, 5], ['A3', 1, 2], ['D4', 1, 1],
      ['F2', 1, 5], ['C3', 1, 2], ['F3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A3', 1, 1],
      ['E2', 1, 5], ['B2', 1, 2], ['G#3', 1, 1],
      [['A2', 'E3', 'A3'], 3, [5, 2, 1]], [['A2', 'E3', 'A3'], 3, [5, 2, 1]],
    ],
        }),
      ]),

  // 15. Scarborough Fair
  buildSong({
    id: 'scarborough-fair',
    title: 'Scarborough Fair',
    artist: 'Tradycyjna angielska',
    category: 'Polskie i Folk',
    difficulty: 2,
    bpm: 92,
    timeSignature: [3, 4],
    keySignature: 'd-moll (dorycka)',
    description: 'Tajemnicza melodia w skali doryckiej — idealna do nauki spokojnego legata.',
    sections: [{ label: 'Temat', beat: 0 }],
    right: [
      ['D4', 2, 1], ['D4', 1, 1], ['A4', 2, 4], ['A4', 1, 4],
      ['E4', 1.5, 2], ['F4', 0.5, 3], ['E4', 1, 2], ['D4', 3, 1],
      [null, 1], ['A4', 1, 2], ['C5', 1, 3], ['D5', 2, 4], ['C5', 1, 3],
      ['A4', 1, 2], ['B4', 1, 3], ['G4', 1, 1], ['A4', 3, 2],
      [null, 2], ['D5', 1, 5], ['D5', 2, 5], ['D5', 1, 5],
      ['C5', 2, 4], ['A4', 1, 2], ['A4', 1, 2], ['G4', 1, 1], ['F4', 1, 2],
      ['E4', 2, 1], ['C4', 1, 1], ['D4', 2, 2], ['A4', 1, 5],
      ['G4', 2, 4], ['F4', 1, 3], ['E4', 1, 2], ['D4', 1, 1], ['C4', 1, 1],
      ['D4', 6, 2],
    ],
    left: [
      ['D3', 1, 5], ['A3', 2, 1], ['D3', 1, 5], ['A3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1], ['D3', 1, 5], ['A3', 2, 1],
      ['F2', 1, 5], ['C3', 2, 1], ['D3', 1, 5], ['A3', 2, 1],
      ['G2', 1, 5], ['D3', 2, 1], ['A2', 1, 5], ['E3', 2, 1],
      ['D3', 1, 5], ['A3', 2, 1], ['D3', 1, 5], ['A3', 2, 1],
      ['F2', 1, 5], ['C3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1], ['D3', 1, 5], ['A3', 2, 1],
      ['C3', 1, 5], ['G3', 2, 1], ['C3', 1, 5], ['G3', 2, 1],
      [['D3', 'A3', 'D4'], 6, [5, 2, 1]],
    ],
  }),

  // 16. Menuet G-dur (Petzold / Bach)
  buildSong({
    id: 'menuet-g-bach',
    title: 'Menuet G-dur (BWV Anh. 114)',
    artist: 'Christian Petzold / J.S. Bach',
    category: 'Klasyka',
    difficulty: 3,
    bpm: 112,
    timeSignature: [3, 4],
    keySignature: 'G-dur',
    description: 'Najsłynniejszy barokowy menuet z Notatnika Anny Magdaleny Bach — mistrzowski trening niezależności rąk.',
    sections: [
      { label: 'Część A (Takty 1–8)', beat: 0 },
      { label: 'Część A2 (Takty 9–16)', beat: 24 },
    ],
    right: [
      // Takty 1-8
      ['D5', 1, 5], ['G4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3], ['C5', 0.5, 4],
      ['D5', 1, 5], ['G4', 1, 1], ['G4', 1, 1],
      ['E5', 1, 5], ['C5', 0.5, 3], ['D5', 0.5, 4], ['E5', 0.5, 5], ['F#5', 0.5, 5],
      ['G5', 1, 5], ['G4', 1, 1], ['G4', 1, 1],
      ['C5', 1, 4], ['D5', 0.5, 5], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 0.5, 2],
      ['B4', 1, 3], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 0.5, 2], ['G4', 0.5, 1],
      ['F#4', 1, 2], ['G4', 0.5, 3], ['A4', 0.5, 4], ['B4', 0.5, 5], ['G4', 0.5, 2],
      ['A4', 3, 3],
      // Takty 9-16
      ['D5', 1, 5], ['G4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3], ['C5', 0.5, 4],
      ['D5', 1, 5], ['G4', 1, 1], ['G4', 1, 1],
      ['E5', 1, 5], ['C5', 0.5, 3], ['D5', 0.5, 4], ['E5', 0.5, 5], ['F#5', 0.5, 5],
      ['G5', 1, 5], ['G4', 1, 1], ['G4', 1, 1],
      ['C5', 1, 4], ['D5', 0.5, 5], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 0.5, 2],
      ['B4', 1, 3], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 0.5, 2], ['G4', 0.5, 1],
      ['A4', 1, 3], ['B4', 0.5, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F#4', 0.5, 1],
      ['G4', 3, 2],
    ],
    left: [
      [['G3', 'B3'], 2, [3, 1]], ['A3', 1, 2],
      ['B3', 3, 1],
      ['C4', 3, 1],
      ['B3', 3, 1],
      ['A3', 3, 2],
      ['G3', 3, 3],
      ['D3', 1, 5], ['B3', 1, 1], ['G3', 1, 3],
      ['D3', 1, 5], ['C3', 0.5, 4], ['B2', 0.5, 5], ['A2', 1, 5],
      [['G3', 'B3'], 2, [3, 1]], ['A3', 1, 2],
      ['B3', 3, 1],
      ['C4', 3, 1],
      ['B3', 3, 1],
      ['A3', 3, 2],
      ['G3', 3, 3],
      ['D3', 2, 4], ['D2', 1, 5],
      ['G2', 3, 5],
    ],
  }),

  // 17. Kanon w D (Pachelbel - aranżacja C-dur dla przyjaznego grania + oryginalny klimat!)
  buildSong({
    id: 'kanon-pachelbela',
    title: 'Kanon w D (Aranżacja fortepianowa)',
    artist: 'Johann Pachelbel',
    category: 'Klasyka',
    difficulty: 3,
    bpm: 76,
    timeSignature: [4, 4],
    keySignature: 'D-dur',
    description: 'Nieśmiertelna progresja D – A – hm – f#m – G – D – G – A w trzech stopniowo bogatszych wariacjach.',
    sections: [
      { label: 'Temat główny', beat: 0 },
      { label: 'Wariacja ósemkowa', beat: 16 },
      { label: 'Finał', beat: 32 },
    ],
    right: [
      // Wariacja 1 (ćwierćnuty / półnuty)
      ['F#5', 2, 5], ['E5', 2, 4],
      ['D5', 2, 3], ['C#5', 2, 2],
      ['B4', 2, 1], ['A4', 2, 1],
      ['B4', 2, 2], ['C#5', 2, 3],
      // Wariacja 2 (melodyjne ósemki)
      ['F#5', 1, 5], ['D5', 0.5, 3], ['F#5', 0.5, 5], ['E5', 1, 4], ['C#5', 0.5, 2], ['E5', 0.5, 4],
      ['D5', 1, 3], ['B4', 0.5, 1], ['D5', 0.5, 3], ['C#5', 1, 3], ['A4', 0.5, 1], ['C#5', 0.5, 3],
      ['B4', 1, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['A4', 1, 2], ['F#4', 0.5, 1], ['A4', 0.5, 2],
      ['B4', 1, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['C#5', 1, 3], ['E5', 1, 5],
      // Wariacja 3 (płynne zejście)
      ['D5', 0.5, 3], ['F#5', 0.5, 5], ['A5', 0.5, 5], ['G5', 0.5, 4], ['F#5', 0.5, 3], ['D5', 0.5, 1], ['E5', 0.5, 2], ['C#5', 0.5, 1],
      ['D5', 0.5, 3], ['B4', 0.5, 1], ['D5', 0.5, 3], ['F#5', 0.5, 5], ['E5', 0.5, 4], ['C#5', 0.5, 2], ['A4', 0.5, 1], ['C#5', 0.5, 2],
      ['B4', 0.5, 2], ['D5', 0.5, 4], ['G5', 0.5, 5], ['F#5', 0.5, 4], ['E5', 0.5, 3], ['D5', 0.5, 2], ['A4', 0.5, 1], ['D5', 0.5, 3],
      ['B4', 0.5, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 4], ['C#5', 1, 3], ['E5', 1, 5],
      [['D5', 'F#5'], 4, [2, 4]],
    ],
    left: [
      // Przejazd 1
      ['D3', 1, 5], ['A3', 1, 1], ['A2', 1, 5], ['E3', 1, 2],
      ['B2', 1, 5], ['F#3', 1, 1], ['F#2', 1, 5], ['C#3', 1, 2],
      ['G2', 1, 5], ['D3', 1, 1], ['D2', 1, 5], ['A2', 1, 1],
      ['G2', 1, 5], ['D3', 1, 1], ['A2', 1, 5], ['E3', 1, 1],
      // Przejazd 2
      ['D3', 0.5, 5], ['A3', 0.5, 2], ['D4', 1, 1], ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 1, 1],
      ['B2', 0.5, 5], ['F#3', 0.5, 2], ['B3', 1, 1], ['F#2', 0.5, 5], ['C#3', 0.5, 2], ['F#3', 1, 1],
      ['G2', 0.5, 5], ['D3', 0.5, 2], ['G3', 1, 1], ['D2', 0.5, 5], ['A2', 0.5, 2], ['D3', 1, 1],
      ['G2', 0.5, 5], ['D3', 0.5, 2], ['G3', 1, 1], ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 1, 1],
      // Przejazd 3
      ['D3', 0.5, 5], ['A3', 0.5, 2], ['D4', 1, 1], ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 1, 1],
      ['B2', 0.5, 5], ['F#3', 0.5, 2], ['B3', 1, 1], ['F#2', 0.5, 5], ['C#3', 0.5, 2], ['F#3', 1, 1],
      ['G2', 0.5, 5], ['D3', 0.5, 2], ['G3', 1, 1], ['D2', 0.5, 5], ['A2', 0.5, 2], ['D3', 1, 1],
      ['G2', 0.5, 5], ['D3', 0.5, 2], ['G3', 1, 1], ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 1, 1],
      [['D2', 'A2', 'D3'], 4, [5, 2, 1]],
    ],
  }),

  // 18. Korobeiniki (Tetris Theme — excluded from Store Edition v1)
  ...(IS_STORE_BUILD
    ? []
    : [
        buildSong({
          id: 'korobeiniki-tetris',
    title: 'Korobeiniki (Motyw z Tetrisa)',
    artist: 'Tradycyjna',
    category: 'Popularne i Filmowe',
    difficulty: 3,
    bpm: 138,
    timeSignature: [4, 4],
    keySignature: 'e-moll / a-moll',
    description: 'Najbardziej kultowa melodia z gier wideo w historii — świetna do szybkiej koordynacji obu rąk!',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Temat B', beat: 16 },
      { label: 'Finał', beat: 32 },
    ],
    right: [
      // Część A
      ['E5', 1, 5], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['C5', 0.5, 3], ['B4', 0.5, 2],
      ['A4', 1, 1], ['A4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3],
      ['B4', 1.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['E5', 1, 5],
      ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
      // Część B
      [null, 0.5], ['D5', 1, 3], ['F5', 0.5, 5], ['A5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3],
      ['E5', 1.5, 3], ['C5', 0.5, 1], ['E5', 1, 3], ['D5', 0.5, 2], ['C5', 0.5, 1],
      ['B4', 1, 2], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['E5', 1, 5],
      ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
      // Powrót A
      ['E5', 1, 5], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['C5', 0.5, 3], ['B4', 0.5, 2],
      ['A4', 1, 1], ['A4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3],
      ['B4', 1.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['E5', 1, 5],
      ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
    ],
    left: [
      ['E2', 1, 5], ['E3', 1, 1], ['E2', 1, 5], ['E3', 1, 1],
      ['A2', 1, 5], ['A3', 1, 1], ['A2', 1, 5], ['A3', 1, 1],
      ['G#2', 1, 5], ['E3', 1, 1], ['E2', 1, 5], ['E3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A2', 2, 5],
      ['D3', 1, 5], ['A3', 1, 1], ['D3', 1, 5], ['A3', 1, 1],
      ['C3', 1, 5], ['G3', 1, 1], ['C3', 1, 5], ['G3', 1, 1],
      ['E2', 1, 5], ['E3', 1, 1], ['E2', 1, 5], ['G#3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], ['A2', 2, 5],
      ['E2', 1, 5], ['E3', 1, 1], ['E2', 1, 5], ['E3', 1, 1],
      ['A2', 1, 5], ['A3', 1, 1], ['A2', 1, 5], ['A3', 1, 1],
      ['G#2', 1, 5], ['E3', 1, 1], ['E2', 1, 5], ['E3', 1, 1],
      ['A2', 1, 5], ['E3', 1, 2], [['A2', 'E3', 'A3'], 2, [5, 2, 1]],
    ],
        }),
      ]),

  // 19. Gymnopédie No. 1 (Erik Satie)
  buildSong({
    id: 'gymnopedie-1',
    title: 'Gymnopédie Nr 1',
    artist: 'Erik Satie',
    category: 'Klasyka',
    difficulty: 3,
    bpm: 74,
    timeSignature: [3, 4],
    keySignature: 'D-dur',
    description: 'Hipnotyzujący, spokojny walc z miękkimi akordami maj7 — jeden z najpiękniejszych utworów świata.',
    sections: [
      { label: 'Wstęp', beat: 0 },
      { label: 'Melodia główna', beat: 12 },
    ],
    right: [
      [null, 12],
      [null, 1], ['F#5', 1, 3], ['A5', 1, 5],
      ['G5', 1, 4], ['F#5', 1, 3], ['C#5', 1, 1],
      ['B4', 1, 1], ['C#5', 1, 2], ['D5', 1, 3],
      ['A4', 3, 1],
      ['F#4', 6, 1],
      ['F#4', 6, 1],
      [null, 1], ['F#5', 1, 3], ['A5', 1, 5],
      ['G5', 1, 4], ['F#5', 1, 3], ['C#5', 1, 1],
      ['B4', 1, 1], ['C#5', 1, 2], ['D5', 1, 3],
      ['A4', 3, 1],
      ['C#5', 3, 2],
      ['F#5', 3, 5],
      ['E4', 3, 1],
    ],
    left: [
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['G2', 1, 5], [['B3', 'D4', 'F#4'], 2, [3, 2, 1]],
      ['D2', 1, 5], [['A3', 'C#4', 'F#4'], 2, [3, 2, 1]],
      ['F#2', 1, 5], [['C#3', 'A3'], 2, [3, 1]],
      ['B2', 1, 5], [['D3', 'F#3', 'B3'], 2, [4, 2, 1]],
      ['E2', 1, 5], [['G3', 'B3'], 2, [2, 1]],
    ],
  }),

  // 20. Preludium C-dur BWV 846 (J.S. Bach)
  buildSong({
    id: 'bach-prelude-c',
    title: 'Preludium C-dur (BWV 846)',
    artist: 'Johann Sebastian Bach',
    category: 'Klasyka',
    difficulty: 3,
    bpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Krystalicznie czyste arpeggia z „Das Wohltemperierte Klavier” — uczy harmonii i równomiernej pracy obu rąk.',
    sections: [
      { label: 'Takty 1–4', beat: 0 },
      { label: 'Takty 5–8', beat: 16 },
      { label: 'Kadencja', beat: 32 },
    ],
    right: (() => {
      // Exact Bach BWV 846 pattern per bar: 2x (rest 0.5, n1 0.25, n2 0.25, n3 0.25, n1 0.25, n2 0.25, n3 0.25)
      const bars = [
        ['G4', 'C5', 'E5'], // 1: C
        ['A4', 'D5', 'F5'], // 2: Dm7/C
        ['G4', 'D5', 'F5'], // 3: G7/B
        ['G4', 'C5', 'E5'], // 4: C
        ['A4', 'E5', 'A5'], // 5: Am/C
        ['F#4', 'A4', 'D5'], // 6: D7/C
        ['G4', 'D5', 'G5'], // 7: G/B
        ['E4', 'G4', 'C5'], // 8: Cmaj7/B
        ['E4', 'G4', 'C5'], // 9: Am7
        ['D4', 'F#4', 'C5'], // 10: D7
        ['D4', 'G4', 'B4'], // 11: G
      ];
      const evs = [];
      for (const [a, b, c] of bars) {
        for (let rep = 0; rep < 2; rep++) {
          evs.push([null, 0.5], [a, 0.25, 1], [b, 0.25, 3], [c, 0.25, 5], [a, 0.25, 1], [b, 0.25, 3], [c, 0.25, 5]);
        }
      }
      // Final resolving bar (C major)
      evs.push([null, 0.5], ['G4', 0.25, 1], ['C5', 0.25, 3], ['E5', 0.25, 5], ['G4', 0.25, 1], ['C5', 0.25, 3], ['E5', 0.25, 5]);
      evs.push([['E4', 'G4', 'C5'], 4, [1, 2, 5]]);
      return evs;
    })(),
    left: (() => {
      const bars = [
        ['C4', 'E4'], // 1 (shifted comfortably into C3-E4)
        ['C4', 'D4'], // 2
        ['B3', 'D4'], // 3
        ['C4', 'E4'], // 4
        ['C4', 'E4'], // 5
        ['C4', 'D4'], // 6
        ['B3', 'D4'], // 7
        ['B3', 'C4'], // 8
        ['A3', 'C4'], // 9
        ['D3', 'A3'], // 10
        ['G3', 'B3'], // 11
      ];
      const evs = [];
      for (const [lo, hi] of bars) {
        for (let rep = 0; rep < 2; rep++) {
          evs.push([lo, 0.25, 5, 74, 3.6], [hi, 1.75, 2, 70, 0.96]);
        }
      }
      evs.push(['C3', 0.25, 5, 78, 3.6], ['G3', 1.75, 2, 72, 0.96]);
      evs.push([['C3', 'G3', 'C4'], 4, [5, 2, 1]]);
      return evs;
    })(),
  }),

  // 21. Dla Elizy (Für Elise - Beethoven)
  buildSong({
    id: 'fur-elise',
    title: 'Dla Elizy (Für Elise)',
    artist: 'Ludwig van Beethoven',
    category: 'Klasyka',
    difficulty: 3,
    bpm: 118,
    timeSignature: [3, 8],
    keySignature: 'a-moll',
    description: 'Absolutny klasyk fortepianowy Beethovena (WoO 59) — 5 poziomów od prostego tematu A po pełne rondo koncertowe A–B–A–C–A.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Sekcja B (C-dur)', beat: 27 },
      { label: 'Powrót A', beat: 42 },
    ],
    right: [
      // Pickup + Temat A (1 beat = 1 eighth note in 3/8 for crystal clarity)
      ['E5', 0.5, 5], ['D#5', 0.5, 4],
      ['E5', 0.5, 5], ['D#5', 0.5, 4], ['E5', 0.5, 5], ['B4', 0.5, 2], ['D5', 0.5, 4], ['C5', 0.5, 3],
      ['A4', 1, 1], [null, 0.5], ['C4', 0.5, 1], ['E4', 0.5, 2], ['A4', 0.5, 4],
      ['B4', 1, 5], [null, 0.5], ['E4', 0.5, 1], ['G#4', 0.5, 2], ['B4', 0.5, 4],
      ['C5', 1, 5], [null, 0.5], ['E4', 0.5, 1], ['E5', 0.5, 5], ['D#5', 0.5, 4],
      ['E5', 0.5, 5], ['D#5', 0.5, 4], ['E5', 0.5, 5], ['B4', 0.5, 2], ['D5', 0.5, 4], ['C5', 0.5, 3],
      ['A4', 1, 1], [null, 0.5], ['C4', 0.5, 1], ['E4', 0.5, 2], ['A4', 0.5, 4],
      ['B4', 1, 5], [null, 0.5], ['E4', 0.5, 1], ['C5', 0.5, 4], ['B4', 0.5, 3],
      ['A4', 1.5, 2],
      // Sekcja B (C-dur / G-dur / Am / E)
      ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 0.5, 4],
      ['E5', 1.5, 5], ['G4', 0.5, 1], ['F5', 0.5, 5], ['E5', 0.5, 4],
      ['D5', 1.5, 4], ['F4', 0.5, 1], ['E5', 0.5, 5], ['D5', 0.5, 4],
      ['C5', 1.5, 4], ['E4', 0.5, 1], ['D5', 0.5, 5], ['C5', 0.5, 4],
      ['B4', 1, 3], [null, 1], ['E5', 0.5, 5], ['D#5', 0.5, 4],
      // Powrót A
      ['E5', 0.5, 5], ['D#5', 0.5, 4], ['E5', 0.5, 5], ['B4', 0.5, 2], ['D5', 0.5, 4], ['C5', 0.5, 3],
      ['A4', 1, 1], [null, 0.5], ['C4', 0.5, 1], ['E4', 0.5, 2], ['A4', 0.5, 4],
      ['B4', 1, 5], [null, 0.5], ['E4', 0.5, 1], ['C5', 0.5, 4], ['B4', 0.5, 3],
      ['A4', 3, 2],
    ],
    left: [
      [null, 1],
      [null, 3],
      ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 0.5, 1], [null, 1.5],
      ['E2', 0.5, 5], ['E3', 0.5, 2], ['G#3', 0.5, 1], [null, 1.5],
      ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 0.5, 1], [null, 1.5],
      [null, 3],
      ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 0.5, 1], [null, 1.5],
      ['E2', 0.5, 5], ['E3', 0.5, 2], ['G#3', 0.5, 1], [null, 1.5],
      ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 0.5, 1],
      [null, 1.5],
      ['C3', 0.5, 5], ['G3', 0.5, 2], ['C4', 0.5, 1], [null, 1.5],
      ['G2', 0.5, 5], ['G3', 0.5, 2], ['B3', 0.5, 1], [null, 1.5],
      ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 0.5, 1], [null, 1.5],
      ['E2', 0.5, 5], ['E3', 0.5, 2], ['E3', 0.5, 1], [null, 1.5],
      [null, 3],
      ['A2', 0.5, 5], ['E3', 0.5, 2], ['A3', 0.5, 1], [null, 1.5],
      ['E2', 0.5, 5], ['E3', 0.5, 2], ['G#3', 0.5, 1], [null, 1.5],
      [['A2', 'E3', 'A3'], 3, [5, 2, 1]],
    ],
  }),

  // 22. Jezioro Łabędzie (Czajkowski)
  buildSong({
    id: 'jezioro-labedzie',
    title: 'Jezioro Łabędzie (Temat główny)',
    artist: 'Piotr Czajkowski',
    category: 'Klasyka',
    difficulty: 3,
    bpm: 84,
    timeSignature: [4, 4],
    keySignature: 'a-moll',
    description: 'Dramatyczny, śpiewny temat baletu Czajkowskiego z gęstym akompaniamentem akordowym.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Kulminacja', beat: 16 },
    ],
    right: [
      ['E5', 2, 5], ['A4', 0.5, 1], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 0.5, 4],
      ['E5', 1.5, 5], ['C5', 0.5, 3], ['E5', 1.5, 5], ['C5', 0.5, 3],
      ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 0.5, 1], ['C5', 0.5, 3], ['A4', 0.5, 1], ['F4', 0.5, 1],
      ['C5', 1, 4], ['A4', 3, 2],
      // Powtórzenie z kulminacją
      ['E5', 2, 5], ['A4', 0.5, 1], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 0.5, 4],
      ['E5', 1.5, 5], ['C5', 0.5, 3], ['E5', 1.5, 5], ['C5', 0.5, 3],
      ['E5', 1, 4], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 1, 3], ['C5', 1, 2],
      ['B4', 2, 2], ['E5', 2, 5],
      ['A4', 4, 1],
    ],
    left: [
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['F2', 1, 5], [['C3', 'A3'], 1, [3, 1]], ['D2', 1, 5], [['A2', 'F3'], 1, [3, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['A2', 2, 5],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]],
      ['A2', 1, 5], [['E3', 'A3'], 1, [2, 1]], ['G2', 1, 5], [['D3', 'G3'], 1, [2, 1]],
      ['F2', 1, 5], [['C3', 'A3'], 1, [3, 1]], ['D3', 1, 5], [['F3', 'A3'], 1, [3, 1]],
      ['E2', 2, 5], [['E3', 'G#3', 'B3'], 2, [4, 2, 1]],
      [['A2', 'E3', 'A3'], 4, [5, 2, 1]],
    ],
  }),

  // 23. Walc a-moll B. 150 (Fryderyk Chopin)
  buildSong({
    id: 'chopin-waltz-am',
    title: 'Walc a-moll (Op. posth. B. 150)',
    artist: 'Fryderyk Chopin',
    category: 'Klasyka',
    difficulty: 4,
    bpm: 114,
    timeSignature: [3, 4],
    keySignature: 'a-moll',
    description: 'Najbardziej przystępny utwór Fryderyka Chopina — melancholijny, lekki i niezwykle satysfakcjonujący do grania.',
    sections: [
      { label: 'Temat A', beat: 0 },
      { label: 'Wariacja', beat: 24 },
    ],
    right: [
      [null, 2], ['E4', 1, 1],
      ['A4', 1, 2], ['B4', 1, 3], ['C5', 1, 4],
      ['E5', 2, 5], ['D5', 1, 4],
      ['C5', 1, 3], ['B4', 1, 2], ['A4', 1, 1],
      ['B4', 2, 2], ['E4', 1, 1],
      ['F4', 1, 2], ['G4', 1, 3], ['A4', 1, 4],
      ['C5', 2, 5], ['B4', 1, 4],
      ['A4', 1, 3], ['G#4', 1, 2], ['A4', 1, 3],
      ['B4', 2, 4], ['E4', 1, 1],
      // Druga fraza
      ['A4', 1, 2], ['B4', 1, 3], ['C5', 1, 4],
      ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3],
      ['B4', 1, 2], ['C5', 1, 3], ['D5', 1, 4],
      ['F5', 2, 5], ['E5', 1, 4],
      ['D5', 1, 4], ['C5', 1, 3], ['B4', 1, 2],
      ['C5', 1, 3], ['B4', 1, 2], ['G#4', 1, 2],
      ['A4', 3, 3],
    ],
    left: [
      [null, 3],
      ['A2', 1, 5], [['E3', 'A3', 'C4'], 1, [4, 2, 1]], [['E3', 'A3', 'C4'], 1, [4, 2, 1]],
      ['D3', 1, 5], [['F3', 'A3', 'D4'], 1, [4, 2, 1]], [['F3', 'A3', 'D4'], 1, [4, 2, 1]],
      ['G2', 1, 5], [['D3', 'G3', 'B3'], 1, [4, 2, 1]], [['D3', 'G3', 'B3'], 1, [4, 2, 1]],
      ['C3', 1, 5], [['E3', 'G3', 'C4'], 1, [4, 2, 1]], [['E3', 'G3', 'C4'], 1, [4, 2, 1]],
      ['F2', 1, 5], [['C3', 'F3', 'A3'], 1, [4, 2, 1]], [['C3', 'F3', 'A3'], 1, [4, 2, 1]],
      ['D3', 1, 5], [['F3', 'A3', 'B3'], 1, [4, 2, 1]], [['F3', 'A3', 'B3'], 1, [4, 2, 1]],
      ['E2', 1, 5], [['E3', 'G#3', 'B3'], 1, [4, 2, 1]], [['E3', 'G#3', 'B3'], 1, [4, 2, 1]],
      ['E2', 1, 5], [['E3', 'G#3', 'B3'], 2, [4, 2, 1]],
      ['A2', 1, 5], [['E3', 'A3', 'C4'], 1, [4, 2, 1]], [['E3', 'A3', 'C4'], 1, [4, 2, 1]],
      ['A2', 1, 5], [['E3', 'A3', 'C4'], 1, [4, 2, 1]], [['E3', 'A3', 'C4'], 1, [4, 2, 1]],
      ['D3', 1, 5], [['F3', 'A3', 'D4'], 1, [4, 2, 1]], [['F3', 'A3', 'D4'], 1, [4, 2, 1]],
      ['F2', 1, 5], [['C3', 'F3', 'A3'], 1, [4, 2, 1]], [['C3', 'F3', 'A3'], 1, [4, 2, 1]],
      ['D3', 1, 5], [['F3', 'A3', 'B3'], 1, [4, 2, 1]], [['F3', 'A3', 'B3'], 1, [4, 2, 1]],
      ['E2', 1, 5], [['E3', 'G#3', 'B3'], 1, [4, 2, 1]], [['E3', 'G#3', 'B3'], 1, [4, 2, 1]],
      [['A2', 'E3', 'A3'], 3, [5, 2, 1]],
    ],
  }),

  // 24. Sonata Księżycowa cz. I (Beethoven)
  buildSong({
    id: 'moonlight-sonata',
    title: 'Sonata Księżycowa cz. I (Op. 27 Nr 2)',
    artist: 'Ludwig van Beethoven',
    category: 'Klasyka',
    difficulty: 4,
    bpm: 56,
    timeSignature: [4, 4],
    keySignature: 'cis-moll',
    description: 'Ikoniczne triole i głęboki bas w cis-moll — kwintesencja nastrojowej gry na pianinie.',
    sections: [
      { label: 'Wstęp (Triole)', beat: 0 },
      { label: 'Wejście melodii', beat: 16 },
    ],
    right: (() => {
      const t = 1 / 3;
      const trip = (a, b, c, f1 = 1, f2 = 2, f3 = 4) => [
        [a, t, f1, 72],
        [b, t, f2, 70],
        [c, t, f3, 74],
      ];
      return [
        // Bar 1: C#m
        ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'),
        // Bar 2: C#m/B
        ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'),
        // Bar 3: A -> D
        ...trip('A3', 'C#4', 'E4'), ...trip('A3', 'C#4', 'E4'), ...trip('A3', 'D4', 'F#4'), ...trip('A3', 'D4', 'F#4'),
        // Bar 4: G#7 -> C#m -> F#m -> G#7
        ...trip('G#3', 'B#3', 'F#4'), ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'D#4'), ...trip('F#3', 'B#3', 'D#4'),
        // Bar 5: Melodia (G#4 punktowane na wierzchu!)
        ...trip('E3', 'G#3', 'C#4'), ...trip('G#3', 'C#4', 'E4'), ...trip('G#3', 'C#4', 'E4'),
        [['G#3', 'G#4'], t, [1, 5], 88], ['C#4', t, 2, 70], [['E4', 'G#4'], t, [3, 5], 86],
        // Bar 6
        [['G#3', 'G#4'], t, [1, 5], 90], ['D#4', t, 2, 70], ['F#4', t, 3, 72],
        ...trip('G#3', 'D#4', 'F#4'), ...trip('G#3', 'D#4', 'F#4'),
        [['G#3', 'G#4'], t, [1, 5], 88], ['D#4', t, 2, 70], [['F#4', 'G#4'], t, [3, 5], 86],
        // Bar 7
        [['G#3', 'G#4'], t, [1, 5], 90], ['C#4', t, 2, 70], ['E4', t, 3, 72],
        ...trip('G#3', 'C#4', 'E4'),
        [['A3', 'A4'], t, [1, 5], 92], ['C#4', t, 2, 70], ['F#4', t, 3, 74],
        ...trip('A3', 'C#4', 'F#4'),
        // Bar 8 resolving
        [['G#3', 'G#4'], t, [1, 5], 88], ['B3', t, 2, 70], ['E4', t, 3, 72],
        ...trip('G#3', 'B3', 'E4'),
        [['F#3', 'F#4'], t, [1, 5], 86], ['B3', t, 2, 70], ['D#4', t, 3, 72],
        ...trip('F#3', 'B3', 'D#4'),
        [['G#3', 'B3', 'E4'], 4, [1, 2, 5], 82],
      ];
    })(),
    left: [
      [['C#2', 'C#3'], 4, [5, 1]],
      [['B2', 'B3'], 4, [5, 1]],
      [['A2', 'A3'], 2, [5, 1]], [['F#2', 'F#3'], 2, [5, 1]],
      [['G#2', 'G#3'], 2, [5, 1]], [['G#2', 'G#3'], 2, [5, 1]],
      [['C#2', 'C#3'], 4, [5, 1]],
      [['B#2', 'G#3'], 4, [5, 1]],
      [['C#2', 'C#3'], 2, [5, 1]], [['F#2', 'F#3'], 2, [5, 1]],
      [['B2', 'B3'], 2, [5, 1]], [['B2', 'B3'], 2, [5, 1]],
      [['E2', 'B2', 'E3'], 4, [5, 2, 1]],
    ],
  }),

  // 25. Marsz Turecki (Mozart)
  buildSong({
    id: 'marsz-turecki',
    title: 'Marsz Turecki (Rondo Alla Turca)',
    artist: 'Wolfgang Amadeus Mozart',
    category: 'Klasyka',
    difficulty: 4,
    bpm: 122,
    timeSignature: [2, 4],
    keySignature: 'a-moll',
    description: 'Błyskotliwy, żywiołowy temat z Sonaty A-dur KV 331 — znakomity na biegłość palców prawej ręki.',
    sections: [
      { label: 'Temat A (a-moll)', beat: 0 },
      { label: 'Sekcja C-dur', beat: 16 },
    ],
    right: [
      // Pickup + Temat A
      ['B4', 0.25, 3], ['A4', 0.25, 2], ['G#4', 0.25, 1], ['A4', 0.25, 2],
      ['C5', 1, 4], [null, 0.25], ['D5', 0.25, 4], ['C5', 0.25, 3], ['B4', 0.25, 2], ['C5', 0.25, 3],
      ['E5', 1, 5], [null, 0.25], ['F5', 0.25, 4], ['E5', 0.25, 3], ['D#5', 0.25, 2], ['E5', 0.25, 3],
      ['B5', 0.25, 5], ['A5', 0.25, 4], ['G#5', 0.25, 3], ['A5', 0.25, 4], ['B5', 0.25, 5], ['A5', 0.25, 4], ['G#5', 0.25, 3], ['A5', 0.25, 4],
      ['C6', 1, 5], ['A5', 0.5, 3], ['C6', 0.5, 5],
      ['B5', 0.5, 4], ['A5', 0.5, 3], ['G5', 0.5, 2], ['A5', 0.5, 3],
      ['B5', 0.5, 4], ['A5', 0.5, 3], ['G5', 0.5, 2], ['A5', 0.5, 3],
      ['B5', 0.5, 4], ['A5', 0.5, 3], ['G5', 0.5, 2], ['F#5', 0.5, 1],
      ['E5', 1.5, 2],
      // Sekcja C-dur
      ['E5', 0.25, 3], ['F5', 0.25, 4],
      ['G5', 0.5, 5], ['G5', 0.5, 5], ['A5', 0.25, 5], ['G5', 0.25, 4], ['F5', 0.25, 3], ['E5', 0.25, 2],
      ['D5', 1, 1], ['E5', 0.5, 3], ['F5', 0.5, 4],
      ['G5', 0.5, 5], ['G5', 0.5, 5], ['A5', 0.25, 5], ['G5', 0.25, 4], ['F5', 0.25, 3], ['E5', 0.25, 2],
      ['D5', 1, 1], ['C5', 0.5, 2], ['D5', 0.5, 3],
      ['E5', 0.5, 4], ['E5', 0.5, 4], ['F5', 0.25, 5], ['E5', 0.25, 4], ['D5', 0.25, 3], ['C5', 0.25, 2],
      ['B4', 1, 1], ['C5', 0.5, 2], ['D5', 0.5, 3],
      ['C5', 0.5, 3], ['B4', 0.5, 2], ['A4', 0.5, 1], ['G#4', 0.5, 2],
      ['A4', 2, 1],
    ],
    left: [
      [null, 1],
      ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]], [['E3', 'A3'], 0.5, [2, 1]], [['E3', 'A3'], 0.5, [2, 1]],
      ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]], [['E3', 'A3'], 0.5, [2, 1]], [['E3', 'A3'], 0.5, [2, 1]],
      ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]], ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]],
      ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]], ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]],
      ['E2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]], ['E2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]],
      ['E2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]], ['E2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]],
      ['B2', 0.5, 5], [['F#3', 'A3'], 0.5, [2, 1]], ['B2', 0.5, 5], [['F#3', 'A3'], 0.5, [2, 1]],
      ['E2', 1.5, 5], [null, 0.5],
      // C-dur LH
      ['C3', 0.5, 5], [['G3', 'C4'], 0.5, [2, 1]], ['C3', 0.5, 5], [['G3', 'C4'], 0.5, [2, 1]],
      ['G2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]], ['G2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]],
      ['C3', 0.5, 5], [['G3', 'C4'], 0.5, [2, 1]], ['C3', 0.5, 5], [['G3', 'C4'], 0.5, [2, 1]],
      ['G2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]], ['G2', 0.5, 5], [['G3', 'B3'], 0.5, [2, 1]],
      ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]], ['A2', 0.5, 5], [['E3', 'A3'], 0.5, [2, 1]],
      ['E2', 0.5, 5], [['E3', 'G#3'], 0.5, [2, 1]], ['E2', 0.5, 5], [['E3', 'G#3'], 0.5, [2, 1]],
      ['E2', 0.5, 5], [['E3', 'G#3'], 0.5, [2, 1]], ['E2', 0.5, 5], [['E3', 'G#3'], 0.5, [2, 1]],
      [['A2', 'E3', 'A3'], 2, [5, 2, 1]],
    ],
  }),

  // 26. The Entertainer (Scott Joplin)
  buildSong({
    id: 'the-entertainer',
    title: 'The Entertainer (Ragtime)',
    artist: 'Scott Joplin',
    category: 'Popularne i Filmowe',
    difficulty: 4,
    bpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description: 'Słynny filmowy ragtime z synkopowanym motywem i sprężystym basem „stride”.',
    sections: [
      { label: 'Intro', beat: 0 },
      { label: 'Temat Ragtime', beat: 8 },
    ],
    right: [
      // Słynne Intro
      ['D5', 0.5, 2], ['E5', 0.5, 3], ['C5', 0.5, 1], ['A4', 1, 2], ['B4', 0.5, 3], ['G4', 1, 1],
      ['D4', 0.5, 2], ['E4', 0.5, 3], ['C4', 0.5, 1], ['A3', 1, 2], ['B3', 0.5, 3], ['G3', 1, 1],
      // Temat A
      ['D4', 0.5, 1], ['D#4', 0.5, 2], ['E4', 0.5, 1], ['C5', 1, 5], ['E4', 0.5, 1], ['C5', 1, 5],
      ['E4', 0.5, 1], ['C5', 2.5, 5], ['C5', 0.5, 4], ['D5', 0.5, 5],
      ['D#5', 0.5, 4], ['E5', 0.5, 5], ['C5', 0.5, 3], ['D5', 0.5, 4], ['E5', 1, 5], ['B4', 0.5, 2], ['D5', 0.5, 4],
      ['C5', 2, 3], [null, 1], ['D4', 0.5, 1], ['D#4', 0.5, 2],
      ['E4', 0.5, 1], ['C5', 1, 5], ['E4', 0.5, 1], ['C5', 1, 5],
      ['E4', 0.5, 1], ['C5', 2.5, 5], ['A4', 0.5, 2], ['G4', 0.5, 1],
      ['F#4', 0.5, 2], ['A4', 0.5, 3], ['C5', 0.5, 4], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['A4', 0.5, 2],
      ['D5', 3, 4], ['D4', 0.5, 1], ['D#4', 0.5, 2],
      ['E4', 0.5, 1], ['C5', 1, 5], ['E4', 0.5, 1], ['C5', 1, 5],
      ['E4', 0.5, 1], ['C5', 2.5, 5], ['C5', 0.5, 4], ['D5', 0.5, 5],
      ['D#5', 0.5, 4], ['E5', 0.5, 5], ['C5', 0.5, 3], ['D5', 0.5, 4], ['E5', 1, 5], ['B4', 0.5, 2], ['D5', 0.5, 4],
      ['C5', 4, 3],
    ],
    left: [
      [null, 8],
      [null, 1], ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5],
      [['E3', 'G3'], 1, [3, 1]], ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5], [['D3', 'G3'], 1, [3, 1]],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 2, 5],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5], [['E3', 'G3'], 1, [3, 1]],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['A2', 1, 5], ['E3', 1, 2],
      ['D3', 1, 5], [['F#3', 'A3'], 1, [3, 1]], ['D3', 1, 5], [['F#3', 'A3'], 1, [3, 1]],
      ['G2', 1, 5], [['D3', 'G3'], 1, [3, 1]], ['G2', 2, 5],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5], [['E3', 'G3'], 1, [3, 1]],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5], [['E3', 'G3'], 1, [3, 1]],
      ['C3', 1, 5], [['E3', 'G3'], 1, [3, 1]], ['G2', 1, 5], [['D3', 'G3'], 1, [3, 1]],
      [['C3', 'E3', 'G3'], 4, [5, 3, 1]],
    ],
  }),

  // 27. He's a Pirate (Easy — Piraci z Karaibów — excluded from Store Edition)
  ...(IS_STORE_BUILD
    ? []
    : [
        buildSong({
          id: 'hes-a-pirate-easy',
    title: "He's a Pirate (Easy — Piraci z Karaibów)",
    artist: 'Klaus Badelt & Hans Zimmer',
    category: 'Popularne i Filmowe',
    difficulty: 2,
    bpm: 138,
    timeSignature: [3, 4],
    keySignature: 'd-moll',
    description:
      'Łatwa, rytmiczna aranżacja kultowego motywu z filmu Piraci z Karaibów w tonacji d-moll — prosta lewa ręka i wygodne palcowanie 1–5 pod 61 klawiszy.',
    sections: [
      { label: 'Temat główny', beat: 2 },
      { label: 'Wzniesienie (B-dur)', beat: 26 },
      { label: 'Heroiczny finał (oktawa wyżej)', beat: 50 },
    ],
    right: [
      // Przedtakt (3 uderzenia)
      [null, 2], ['A3', 0.5, 1], ['C4', 0.5, 2],
      // Sekcja 1: Temat główny (oktawa 4 — prosta pozycja d-moll)
      ['D4', 1, 3], ['D4', 1, 3], ['D4', 0.5, 3], ['E4', 0.5, 4],
      ['F4', 1, 5], ['F4', 1, 5], ['F4', 0.5, 4], ['G4', 0.5, 5],
      ['E4', 1, 3], ['E4', 1, 3], ['D4', 0.5, 2], ['C4', 0.5, 1],
      ['C4', 0.5, 1], ['D4', 1.5, 2], ['A3', 0.5, 1], ['C4', 0.5, 2],

      ['D4', 1, 3], ['D4', 1, 3], ['D4', 0.5, 3], ['E4', 0.5, 4],
      ['F4', 1, 5], ['F4', 1, 5], ['F4', 0.5, 4], ['G4', 0.5, 5],
      ['E4', 1, 3], ['E4', 1, 3], ['D4', 0.5, 2], ['C4', 0.5, 1],
      ['D4', 2, 2], ['A3', 0.5, 1], ['C4', 0.5, 2],

      // Wzniesienie z dźwiękiem Bb4
      ['D4', 1, 1], ['D4', 1, 1], ['D4', 0.5, 1], ['F4', 0.5, 2],
      ['G4', 1, 3], ['G4', 1, 3], ['G4', 0.5, 3], ['A4', 0.5, 4],
      ['Bb4', 1, 5], ['Bb4', 1, 5], ['A4', 0.5, 4], ['G4', 0.5, 3],
      ['A4', 0.5, 4], ['D4', 1.5, 1], ['D4', 0.5, 1], ['E4', 0.5, 2],

      ['F4', 1, 3], ['F4', 1, 3], ['G4', 1, 4],
      ['A4', 0.5, 5], ['D4', 1.5, 1], ['D4', 0.5, 1], ['F4', 0.5, 3],
      ['E4', 1, 2], ['E4', 1, 2], ['F4', 0.5, 3], ['D4', 0.5, 1],
      ['E4', 2, 2], ['A4', 0.5, 1], ['C5', 0.5, 2],

      // Sekcja 2: Heroiczny finał (oktawa wyżej + żywszy bas)
      ['D5', 1, 3], ['D5', 1, 3], ['D5', 0.5, 3], ['E5', 0.5, 4],
      ['F5', 1, 5], ['F5', 1, 5], ['F5', 0.5, 4], ['G5', 0.5, 5],
      ['E5', 1, 3], ['E5', 1, 3], ['D5', 0.5, 2], ['C5', 0.5, 1],
      ['C5', 0.5, 1], ['D5', 1.5, 2], ['A4', 0.5, 1], ['C5', 0.5, 2],

      ['D5', 1, 3], ['D5', 1, 3], ['D5', 0.5, 3], ['E5', 0.5, 4],
      ['F5', 1, 5], ['F5', 1, 5], ['F5', 0.5, 4], ['G5', 0.5, 5],
      ['E5', 1, 3], ['E5', 1, 3], ['D5', 0.5, 2], ['C5', 0.5, 1],
      ['D5', 2, 2], ['A4', 0.5, 1], ['C5', 0.5, 2],

      ['D5', 1, 1], ['D5', 1, 1], ['D5', 0.5, 1], ['F5', 0.5, 2],
      ['G5', 1, 3], ['G5', 1, 3], ['G5', 0.5, 3], ['A5', 0.5, 4],
      ['Bb5', 1, 5], ['Bb5', 1, 5], ['A5', 0.5, 4], ['G5', 0.5, 3],
      ['A5', 0.5, 4], ['D5', 1.5, 1], ['D5', 0.5, 1], ['E5', 0.5, 2],

      ['F5', 1, 3], ['F5', 1, 3], ['G5', 1, 4],
      ['A5', 0.5, 5], ['D5', 1.5, 1], ['D5', 0.5, 1], ['F5', 0.5, 3],
      ['E5', 1, 2], ['E5', 1, 2], ['D5', 0.5, 1], ['C#5', 0.5, 2],
      ['D5', 3, 3],
    ],
    left: [
      // Przedtakt
      [null, 3],
      // Sekcja 1: Proste pojedyncze dźwięki basowe (1 nuta na takt)
      ['D3', 3, 2], ['Bb2', 3, 4], ['C3', 3, 3], ['D3', 3, 2],
      ['D3', 3, 2], ['Bb2', 3, 4], ['C3', 3, 3], ['D3', 3, 2],
      ['D3', 3, 2], ['G2', 3, 5], ['Bb2', 3, 4], ['D3', 3, 2],
      ['Bb2', 3, 4], ['D3', 3, 2], ['A2', 3, 5], ['A2', 3, 5],
      // Sekcja 2: Rytmiczny piracki puls (2 nuty na takt — wciąż łatwy!)
      ['D3', 1.5, 1], ['A2', 1.5, 5],
      ['Bb2', 1.5, 4], ['F3', 1.5, 1],
      ['C3', 1.5, 3], ['G3', 1.5, 1],
      ['D3', 1.5, 2], ['A2', 1.5, 5],

      ['D3', 1.5, 1], ['A2', 1.5, 5],
      ['Bb2', 1.5, 4], ['F3', 1.5, 1],
      ['C3', 1.5, 3], ['G3', 1.5, 1],
      ['D3', 1.5, 2], ['A2', 1.5, 5],

      ['D3', 1.5, 2], ['A2', 1.5, 5],
      ['G2', 1.5, 5], ['D3', 1.5, 1],
      ['Bb2', 1.5, 4], ['F3', 1.5, 1],
      ['D3', 1.5, 2], ['A2', 1.5, 5],

      ['Bb2', 1.5, 4], ['F3', 1.5, 1],
      ['D3', 1.5, 2], ['A2', 1.5, 5],
      ['A2', 1.5, 5], ['E3', 1.5, 1],
      [['D2', 'A2', 'D3'], 3, [5, 2, 1]],
    ],
        }),
      ]),

  // 28–37. Najpopularniejsze polskie kolędy
  ...POLISH_CAROLS,
];

const CLEAN_TITLE_OVERRIDES = IS_STORE_BUILD
  ? {
      'kanon-pachelbela': 'Kanon w D',
      'jezioro-labedzie': 'Jezioro Łabędzie',
    }
  : {
      'hes-a-pirate-easy': "He's a Pirate (Piraci z Karaibów)",
      'queen-bohemian-rhapsody': 'Bohemian Rhapsody',
      'kanon-pachelbela': 'Kanon w D',
      'jezioro-labedzie': 'Jezioro Łabędzie',
    };

function attachCanonicalSongMeta(song) {
  const defaultTier = getDefaultTierForSong(song);
  return {
    ...song,
    title: CLEAN_TITLE_OVERRIDES[song.id] || song.title,
    baseSongId: song.id,
    baseDifficulty: song.difficulty || 2,
    defaultTier,
    tier: defaultTier,
    tierCount: 5,
    arrangementId: `${song.id}::t${defaultTier}`,
    scope: defaultTier <= 2 ? 'fragment' : defaultTier === 3 ? 'extended' : 'full',
  };
}

const RAW_CURATED_SONGS = IS_STORE_BUILD
  ? [...LEGACY_BASE_SONGS.map(normalizeLegacySong), ...PUBLIC_DOMAIN_EXPANDED].filter((song) =>
      isSongStoreSafe(song.id)
    )
  : [
      ...WORLD_HITS,
      ...POLISH_HITS_CLASSIC,
      ...POLISH_HITS_MODERN,
      ...LEGACY_BASE_SONGS.map(normalizeLegacySong),
      ...PUBLIC_DOMAIN_EXPANDED,
    ];

export const CURATED_SONGS = RAW_CURATED_SONGS.map(attachCanonicalSongMeta);
