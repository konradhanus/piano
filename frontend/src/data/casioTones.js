/**
 * Casio LK-280 Verified Tone Bank Catalog & Musical Recommendation Engine.
 *
 * All tone numbers (`001`–`369`), official English panel names, Bank Select MSB (CC0),
 * Bank Select LSB (CC32), and MIDI Program Change (0–127) values are verified against
 * the official Casio LK-280 600-Tone Appendix (`Web_07M2APPEND-WL-1A.pdf`),
 * User's Guide (`Web_LK280-E-1A.pdf`), and CTK-4200/LK-280 MIDI Implementation.
 */

export const CASIO_LK280_TONES = [
  // === Fortepiany ===
  {
    id: 'stereo-grand-piano',
    casioNumber: '001',
    name: 'Fortepian koncertowy',
    casioName: 'STEREO GRAND PIANO',
    category: 'Fortepiany',
    program: 0,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'concert_grand',
    shortTag: 'Klasyka / Solowy',
  },
  {
    id: 'stereo-bright-piano',
    casioNumber: '002',
    name: 'Jasny fortepian',
    casioName: 'STEREO BRIGHT PIANO',
    category: 'Fortepiany',
    program: 1,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'bright_piano',
    shortTag: 'Pop / Rock',
  },
  {
    id: 'stereo-mellow-piano',
    casioNumber: '006',
    name: 'Ciepły fortepian',
    casioName: 'STEREO MELLOW PIANO',
    category: 'Fortepiany',
    program: 0,
    bankMsb: 3,
    bankLsb: 0,
    synthProfile: 'warm_piano',
    shortTag: 'Ballady / Nokturny',
  },
  {
    id: 'honky-tonk',
    casioNumber: '020',
    name: 'Pianino Honky-Tonk',
    casioName: 'HONKY-TONK 1',
    category: 'Fortepiany',
    program: 3,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'honky_tonk',
    shortTag: 'Ragtime / Swing',
  },

  // === Pianina elektr. i klawiszowe ===
  {
    id: 'harpsichord',
    casioNumber: '027',
    name: 'Klawesyn',
    casioName: 'HARPSICHORD 1',
    category: 'Pianina elektr. i klawiszowe',
    program: 6,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'harpsichord',
    shortTag: 'Barok / Bach',
  },
  {
    id: 'electric-piano-rhodes',
    casioNumber: '032',
    name: 'Pianino elektryczne (Rhodes)',
    casioName: 'ELEC.PIANO 1',
    category: 'Pianina elektr. i klawiszowe',
    program: 4,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'rhodes',
    shortTag: 'Soul / Pop / Rap',
  },
  {
    id: 'fm-epiano',
    casioNumber: '034',
    name: 'Pianino FM (Lata 80.)',
    casioName: 'FM E.PIANO 1',
    category: 'Pianina elektr. i klawiszowe',
    program: 5,
    bankMsb: 1,
    bankLsb: 0,
    synthProfile: 'fm_epiano',
    shortTag: 'Lata 80. / Ballady',
  },
  {
    id: 'vibraphone',
    casioNumber: '064',
    name: 'Wibrafon',
    casioName: 'VIBRAPHONE 1',
    category: 'Pianina elektr. i klawiszowe',
    program: 11,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'vibraphone',
    shortTag: 'Jazz / Lounge',
  },
  {
    id: 'celesta',
    casioNumber: '070',
    name: 'Czelesta',
    casioName: 'CELESTA',
    category: 'Pianina elektr. i klawiszowe',
    program: 8,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'celesta',
    shortTag: 'Magia / Film / Kolędy',
  },
  {
    id: 'music-box',
    casioNumber: '074',
    name: 'Pozytywka',
    casioName: 'MUSIC BOX 1',
    category: 'Pianina elektr. i klawiszowe',
    program: 10,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'music_box',
    shortTag: 'Kołysanki / Baśń',
  },

  // === Organy i akordeon ===
  {
    id: 'drawbar-organ',
    casioNumber: '079',
    name: 'Organy Hammonda',
    casioName: 'DRAWBAR ORGAN 1',
    category: 'Organy i akordeon',
    program: 16,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'hammond_organ',
    shortTag: 'Blues / Soul / Rock',
  },
  {
    id: 'rock-organ',
    casioNumber: '093',
    name: 'Organy rockowe',
    casioName: 'ROCK ORGAN 1',
    category: 'Organy i akordeon',
    program: 18,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'rock_organ',
    shortTag: 'Rock / Hard Rock',
  },
  {
    id: 'church-organ',
    casioNumber: '107',
    name: 'Organy kościelne',
    casioName: 'CHURCH ORGAN 1',
    category: 'Organy i akordeon',
    program: 19,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'pipe_organ',
    shortTag: 'Kolędy / Chorał',
  },
  {
    id: 'pipe-organ',
    casioNumber: '113',
    name: 'Organy piszczałkowe',
    casioName: 'PIPE ORGAN 1',
    category: 'Organy i akordeon',
    program: 19,
    bankMsb: 1,
    bankLsb: 0,
    synthProfile: 'pipe_organ',
    shortTag: 'Epika / Interstellar',
  },
  {
    id: 'accordion',
    casioNumber: '119',
    name: 'Akordeon',
    casioName: 'ACCORDION 1',
    category: 'Organy i akordeon',
    program: 21,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'accordion',
    shortTag: 'Folk / Biesiada / Walc',
  },

  // === Gitary ===
  {
    id: 'nylon-guitar',
    casioNumber: '131',
    name: 'Gitara klasyczna',
    casioName: 'NYLON STR.GUITAR 1',
    category: 'Gitary',
    program: 24,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'nylon_guitar',
    shortTag: 'Poezja / Ballady',
  },
  {
    id: 'steel-guitar',
    casioNumber: '133',
    name: 'Gitara akustyczna',
    casioName: 'STEEL STR.GUITAR 1',
    category: 'Gitary',
    program: 25,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'steel_guitar',
    shortTag: 'Akustyczny / Folk',
  },
  {
    id: 'jazz-guitar',
    casioNumber: '139',
    name: 'Gitara jazzowa',
    casioName: 'JAZZ GUITAR 1',
    category: 'Gitary',
    program: 26,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'jazz_guitar',
    shortTag: 'Jazz / Swing',
  },
  {
    id: 'clean-guitar',
    casioNumber: '142',
    name: 'Gitara elektryczna (Clean)',
    casioName: 'CLEAN GUITAR 1',
    category: 'Gitary',
    program: 27,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'clean_guitar',
    shortTag: 'Czysty Rock / Indie',
  },
  {
    id: 'crunch-guitar',
    casioNumber: '147',
    name: 'Gitara Crunch (Rock)',
    casioName: 'CRUNCH E.GUITAR',
    category: 'Gitary',
    program: 27,
    bankMsb: 6,
    bankLsb: 0,
    synthProfile: 'overdrive_guitar',
    shortTag: 'Polski Rock / Riff',
  },
  {
    id: 'overdrive-guitar',
    casioNumber: '148',
    name: 'Gitara Overdrive',
    casioName: 'OVERDRIVE GT 1',
    category: 'Gitary',
    program: 29,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'overdrive_guitar',
    shortTag: 'Rock / Solo',
  },
  {
    id: 'distortion-guitar',
    casioNumber: '150',
    name: 'Gitara przesterowana',
    casioName: 'DISTORTION GT 1',
    category: 'Gitary',
    program: 30,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'distortion_guitar',
    shortTag: 'Metal / Ciężki Rock',
  },
  {
    id: 'power-distortion-guitar',
    casioNumber: '152',
    name: 'Gitara Power Distortion',
    casioName: 'POWER DIST.GT',
    category: 'Gitary',
    program: 30,
    bankMsb: 5,
    bankLsb: 0,
    synthProfile: 'distortion_guitar',
    shortTag: 'Power Chords / Metal',
  },

  // === Bas ===
  {
    id: 'acoustic-bass',
    casioNumber: '161',
    name: 'Kontrabas akustyczny',
    casioName: 'ACOUSTIC BASS 1',
    category: 'Bas',
    program: 32,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'acoustic_bass',
    shortTag: 'Jazz / Akustyczny',
  },
  {
    id: 'fingered-bass',
    casioNumber: '164',
    name: 'Gitara basowa',
    casioName: 'FINGERED BASS 1',
    category: 'Bas',
    program: 33,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'electric_bass',
    shortTag: 'Funk / Pop / Rock',
  },
  {
    id: 'synth-bass',
    casioNumber: '176',
    name: 'Bas syntezatorowy',
    casioName: 'SYNTH-BASS 1',
    category: 'Bas',
    program: 38,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'synth_bass',
    shortTag: 'Hip-Hop / Disco / 80s',
  },

  // === Smyczki i chór ===
  {
    id: 'violin',
    casioNumber: '191',
    name: 'Skrzypce solo',
    casioName: 'VIOLIN',
    category: 'Smyczki i chór',
    program: 40,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'violin',
    shortTag: 'Film / Folk / Klasyka',
  },
  {
    id: 'cello',
    casioNumber: '194',
    name: 'Wiolonczela',
    casioName: 'CELLO',
    category: 'Smyczki i chór',
    program: 42,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'cello',
    shortTag: 'Dramat / Gra o Tron',
  },
  {
    id: 'harp',
    casioNumber: '202',
    name: 'Harfa koncertowa',
    casioName: 'HARP 1',
    category: 'Smyczki i chór',
    program: 46,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'harp',
    shortTag: 'Arpeggia / Kolędy',
  },
  {
    id: 'strings',
    casioNumber: '205',
    name: 'Smyczki orkiestrowe',
    casioName: 'STRINGS',
    category: 'Smyczki i chór',
    program: 48,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'strings',
    shortTag: 'Orkiestra / Film',
  },
  {
    id: 'slow-strings',
    casioNumber: '208',
    name: 'Powolne smyczki',
    casioName: 'SLOW STRINGS 1',
    category: 'Smyczki i chór',
    program: 49,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'strings',
    shortTag: 'Epickie tło / Ballady',
  },
  {
    id: 'choir-aahs',
    casioNumber: '228',
    name: 'Chór orkiestrowy',
    casioName: 'CHOIR AAHS',
    category: 'Smyczki i chór',
    program: 52,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'choir',
    shortTag: 'Chór / Podniosły',
  },

  // === Dęte i drewniane ===
  {
    id: 'trumpet',
    casioNumber: '245',
    name: 'Trąbka',
    casioName: 'TRUMPET 1',
    category: 'Dęte i drewniane',
    program: 56,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'trumpet',
    shortTag: 'Fanfary / Jazz / Pop',
  },
  {
    id: 'brass',
    casioNumber: '262',
    name: 'Sekcja dęta (Brass)',
    casioName: 'BRASS',
    category: 'Dęte i drewniane',
    program: 61,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'brass',
    shortTag: 'Marsz / Film / Funk',
  },
  {
    id: 'alto-sax',
    casioNumber: '279',
    name: 'Saksofon altowy',
    casioName: 'ALTO SAX 1',
    category: 'Dęte i drewniane',
    program: 65,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'sax',
    shortTag: 'Smooth Jazz / Pop',
  },
  {
    id: 'tenor-sax',
    casioNumber: '283',
    name: 'Saksofon tenorowy',
    casioName: 'TENOR SAX 1',
    category: 'Dęte i drewniane',
    program: 66,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'sax',
    shortTag: 'Jazz / Noir / Solo',
  },
  {
    id: 'flute',
    casioNumber: '303',
    name: 'Flet poprzeczny',
    casioName: 'FLUTE 1',
    category: 'Dęte i drewniane',
    program: 73,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'flute',
    shortTag: 'Celtycki / Film',
  },

  // === Syntezatory ===
  {
    id: 'synth-brass',
    casioNumber: '270',
    name: 'Synth-Brass (Lata 80.)',
    casioName: 'SYNTH-BRASS 1',
    category: 'Syntezatory',
    program: 62,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'synth_brass',
    shortTag: 'Lata 80. / Synth-Rock',
  },
  {
    id: 'square-lead',
    casioNumber: '318',
    name: 'Synth Retro (8-bit)',
    casioName: 'SQUARE LEAD 1',
    category: 'Syntezatory',
    program: 80,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'chiptune',
    shortTag: 'Gry / 8-bit / Retro',
  },
  {
    id: 'saw-lead',
    casioNumber: '322',
    name: 'Synth Lead',
    casioName: 'SAW LEAD 1',
    category: 'Syntezatory',
    program: 81,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'synth_lead',
    shortTag: 'Synth-Pop / Disco',
  },
  {
    id: 'warm-pad',
    casioNumber: '369',
    name: 'Ciepły Pad',
    casioName: 'WARM PAD',
    category: 'Syntezatory',
    program: 89,
    bankMsb: 2,
    bankLsb: 0,
    synthProfile: 'warm_pad',
    shortTag: 'Ambient / Rap / Indie',
  },
];

export const CASIO_TONE_CATEGORIES = Array.from(new Set(CASIO_LK280_TONES.map((t) => t.category)));

const TONE_BY_ID = new Map(CASIO_LK280_TONES.map((t) => [t.id, t]));
const TONE_BY_NUMBER = new Map(CASIO_LK280_TONES.map((t) => [t.casioNumber, t]));

export const DEFAULT_CASIO_TONE = TONE_BY_ID.get('stereo-grand-piano');

/**
 * Resolve a Casio LK-280 tone object by its slug ID (or 3-digit Casio panel number).
 * Returns null if not found.
 */
export function getCasioToneById(toneId) {
  if (!toneId) return null;
  const key = String(toneId).trim();
  return TONE_BY_ID.get(key) || TONE_BY_NUMBER.get(key) || null;
}

/**
 * Bespoke, musically curated 5-tone recommendations (#1 best match -> #5)
 * for flagship curated songs across every genre.
 */
const BESPOKE_SONG_TONE_IDS = {
  // === World Rock / Metal / Pop Flagships ===
  'metallica-enter-sandman': [
    'distortion-guitar',
    'overdrive-guitar',
    'clean-guitar',
    'rock-organ',
    'stereo-grand-piano',
  ],
  'survivor-eye-of-the-tiger': [
    'overdrive-guitar',
    'distortion-guitar',
    'rock-organ',
    'synth-brass',
    'stereo-bright-piano',
  ],
  'queen-bohemian-rhapsody': [
    'stereo-grand-piano',
    'overdrive-guitar',
    'choir-aahs',
    'distortion-guitar',
    'strings',
  ],
  'europe-final-countdown': [
    'synth-brass',
    'saw-lead',
    'distortion-guitar',
    'rock-organ',
    'stereo-bright-piano',
  ],
  'aha-take-on-me': [
    'saw-lead',
    'synth-brass',
    'fm-epiano',
    'synth-bass',
    'stereo-bright-piano',
  ],
  'jackson-billie-jean': [
    'fingered-bass',
    'synth-bass',
    'electric-piano-rhodes',
    'strings',
    'stereo-bright-piano',
  ],
  'abba-mamma-mia': [
    'stereo-bright-piano',
    'fm-epiano',
    'synth-brass',
    'strings',
    'clean-guitar',
  ],
  'lennon-imagine': [
    'stereo-grand-piano',
    'stereo-mellow-piano',
    'slow-strings',
    'electric-piano-rhodes',
    'warm-pad',
  ],
  'beatles-let-it-be': [
    'stereo-grand-piano',
    'drawbar-organ',
    'electric-piano-rhodes',
    'strings',
    'steel-guitar',
  ],
  'cohen-hallelujah': [
    'stereo-mellow-piano',
    'nylon-guitar',
    'church-organ',
    'choir-aahs',
    'slow-strings',
  ],
  'coldplay-clocks': [
    'stereo-bright-piano',
    'stereo-grand-piano',
    'warm-pad',
    'clean-guitar',
    'slow-strings',
  ],
  'coldplay-the-scientist': [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'slow-strings',
    'electric-piano-rhodes',
    'steel-guitar',
  ],
  'adele-someone-like-you': [
    'stereo-grand-piano',
    'stereo-mellow-piano',
    'slow-strings',
    'cello',
    'electric-piano-rhodes',
  ],
  'legend-all-of-me': [
    'stereo-grand-piano',
    'stereo-mellow-piano',
    'electric-piano-rhodes',
    'slow-strings',
    'warm-pad',
  ],
  'sheeran-perfect': [
    'steel-guitar',
    'stereo-mellow-piano',
    'nylon-guitar',
    'strings',
    'electric-piano-rhodes',
  ],
  'eilish-birds-of-a-feather': [
    'electric-piano-rhodes',
    'warm-pad',
    'clean-guitar',
    'stereo-mellow-piano',
    'synth-bass',
  ],

  // === Film & Game Soundtracks ===
  'mancini-rozowa-pantera': [
    'tenor-sax',
    'jazz-guitar',
    'vibraphone',
    'acoustic-bass',
    'stereo-grand-piano',
  ],
  'zimmer-interstellar': [
    'pipe-organ',
    'stereo-grand-piano',
    'slow-strings',
    'warm-pad',
    'choir-aahs',
  ],
  'williams-harry-potter': [
    'celesta',
    'music-box',
    'harp',
    'strings',
    'stereo-mellow-piano',
  ],
  'williams-marsz-imperialny': [
    'brass',
    'trumpet',
    'strings',
    'pipe-organ',
    'stereo-grand-piano',
  ],
  'hes-a-pirate-easy': [
    'strings',
    'brass',
    'harpsichord',
    'cello',
    'stereo-bright-piano',
  ],
  'djawadi-game-of-thrones': [
    'cello',
    'strings',
    'harp',
    'brass',
    'stereo-grand-piano',
  ],
  'tiersen-comptine-amelia': [
    'stereo-mellow-piano',
    'accordion',
    'music-box',
    'celesta',
    'nylon-guitar',
  ],
  'shore-concerning-hobbits': [
    'flute',
    'violin',
    'harp',
    'steel-guitar',
    'stereo-mellow-piano',
  ],
  'horner-titanic': [
    'flute',
    'stereo-mellow-piano',
    'strings',
    'harp',
    'electric-piano-rhodes',
  ],
  'rota-ojciec-chrzestny': [
    'nylon-guitar',
    'accordion',
    'violin',
    'trumpet',
    'stereo-mellow-piano',
  ],
  'hisaishi-howls-moving-castle': [
    'stereo-grand-piano',
    'violin',
    'accordion',
    'strings',
    'celesta',
  ],
  'schifrin-mission-impossible': [
    'brass',
    'alto-sax',
    'fingered-bass',
    'electric-piano-rhodes',
    'stereo-bright-piano',
  ],
  'kondo-super-mario': [
    'square-lead',
    'saw-lead',
    'honky-tonk',
    'stereo-bright-piano',
    'brass',
  ],
  'korobeiniki-tetris': [
    'square-lead',
    'accordion',
    'harpsichord',
    'saw-lead',
    'stereo-bright-piano',
  ],
  'einaudi-nuvole-bianche': [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'slow-strings',
    'harp',
    'warm-pad',
  ],
  'einaudi-una-mattina': [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'electric-piano-rhodes',
    'strings',
    'harp',
  ],
  'yiruma-river-flows-in-you': [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'harp',
    'celesta',
    'slow-strings',
  ],
  'gorniak-dumka-na-dwa-serca': [
    'strings',
    'stereo-mellow-piano',
    'violin',
    'flute',
    'harp',
  ],
  'elektryczne-gitary-kiler': [
    'crunch-guitar',
    'brass',
    'clean-guitar',
    'rock-organ',
    'stereo-bright-piano',
  ],

  // === Classical ===
  'bach-prelude-c': [
    'stereo-grand-piano',
    'harpsichord',
    'pipe-organ',
    'harp',
    'nylon-guitar',
  ],
  'menuet-g-bach': [
    'harpsichord',
    'stereo-grand-piano',
    'flute',
    'strings',
    'nylon-guitar',
  ],
  'kanon-pachelbela': [
    'strings',
    'harpsichord',
    'stereo-grand-piano',
    'harp',
    'cello',
  ],
  'fur-elise': [
    'stereo-grand-piano',
    'stereo-mellow-piano',
    'music-box',
    'harp',
    'celesta',
  ],
  'moonlight-sonata': [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'slow-strings',
    'cello',
    'harp',
  ],
  'chopin-waltz-am': [
    'stereo-grand-piano',
    'stereo-mellow-piano',
    'violin',
    'harp',
    'slow-strings',
  ],
  'marsz-turecki': [
    'stereo-bright-piano',
    'harpsichord',
    'stereo-grand-piano',
    'strings',
    'brass',
  ],
  'the-entertainer': [
    'honky-tonk',
    'stereo-bright-piano',
    'stereo-grand-piano',
    'accordion',
    'brass',
  ],
  'oda-do-radosci': [
    'stereo-grand-piano',
    'strings',
    'brass',
    'choir-aahs',
    'pipe-organ',
  ],
  'gymnopedie-1': [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'electric-piano-rhodes',
    'harp',
    'celesta',
  ],
  'jezioro-labedzie': [
    'strings',
    'violin',
    'harp',
    'flute',
    'stereo-grand-piano',
  ],
  'brahms-lullaby': [
    'music-box',
    'celesta',
    'stereo-mellow-piano',
    'harp',
    'flute',
  ],
  'twinkle-mozart': [
    'stereo-grand-piano',
    'celesta',
    'music-box',
    'harpsichord',
    'flute',
  ],

  // === Traditional & Carols ===
  'house-rising-sun': [
    'rock-organ',
    'clean-guitar',
    'drawbar-organ',
    'steel-guitar',
    'overdrive-guitar',
  ],
  'bella-ciao': [
    'accordion',
    'nylon-guitar',
    'violin',
    'brass',
    'stereo-bright-piano',
  ],
  'greensleeves': [
    'harp',
    'flute',
    'nylon-guitar',
    'harpsichord',
    'stereo-mellow-piano',
  ],
  'scarborough-fair': [
    'nylon-guitar',
    'flute',
    'harp',
    'steel-guitar',
    'stereo-mellow-piano',
  ],
  'amazing-grace': [
    'church-organ',
    'pipe-organ',
    'choir-aahs',
    'stereo-mellow-piano',
    'strings',
  ],
  'jingle-bells': [
    'celesta',
    'stereo-bright-piano',
    'brass',
    'music-box',
    'accordion',
  ],
  'hej-sokoly': [
    'accordion',
    'violin',
    'steel-guitar',
    'brass',
    'stereo-bright-piano',
  ],
  'lulajze-jezuniu': [
    'celesta',
    'church-organ',
    'harp',
    'stereo-mellow-piano',
    'music-box',
  ],
  'cicha-noc': [
    'church-organ',
    'celesta',
    'harp',
    'choir-aahs',
    'stereo-mellow-piano',
  ],
  'bog-sie-rodzi': [
    'church-organ',
    'brass',
    'strings',
    'choir-aahs',
    'stereo-grand-piano',
  ],
  'wsrod-nocnej-ciszy': [
    'church-organ',
    'stereo-mellow-piano',
    'choir-aahs',
    'strings',
    'harp',
  ],
  'przybiezeli-do-betlejem': [
    'accordion',
    'church-organ',
    'flute',
    'stereo-bright-piano',
    'strings',
  ],
  'dzisiaj-w-betlejem': [
    'church-organ',
    'brass',
    'stereo-bright-piano',
    'choir-aahs',
    'celesta',
  ],
  'jezus-malusienki': [
    'harp',
    'celesta',
    'stereo-mellow-piano',
    'nylon-guitar',
    'flute',
  ],

  // === Polish Rock, Classics, Poezja, Pop, Hip-Hop, Disco ===
  'niemen-dziwny-jest-ten-swiat': [
    'drawbar-organ',
    'rock-organ',
    'stereo-grand-piano',
    'brass',
    'strings',
  ],
  'niemen-sen-o-warszawie': [
    'drawbar-organ',
    'stereo-mellow-piano',
    'brass',
    'electric-piano-rhodes',
    'strings',
  ],
  'wodecki-zacznij-od-bacha': [
    'trumpet',
    'violin',
    'stereo-bright-piano',
    'brass',
    'strings',
  ],
  'wodecki-lubie-wracac': [
    'stereo-mellow-piano',
    'violin',
    'strings',
    'trumpet',
    'electric-piano-rhodes',
  ],
  'perfect-autobiografia': [
    'crunch-guitar',
    'overdrive-guitar',
    'rock-organ',
    'stereo-grand-piano',
    'steel-guitar',
  ],
  'perfect-nie-placz-ewka': [
    'steel-guitar',
    'crunch-guitar',
    'clean-guitar',
    'stereo-mellow-piano',
    'drawbar-organ',
  ],
  'lady-pank-mniej-niz-zero': [
    'clean-guitar',
    'crunch-guitar',
    'overdrive-guitar',
    'rock-organ',
    'stereo-bright-piano',
  ],
  'lady-pank-zawsze-tam-gdzie-ty': [
    'clean-guitar',
    'stereo-mellow-piano',
    'steel-guitar',
    'slow-strings',
    'electric-piano-rhodes',
  ],
  'dzem-whisky': [
    'crunch-guitar',
    'drawbar-organ',
    'steel-guitar',
    'overdrive-guitar',
    'honky-tonk',
  ],
  'dzem-wehikul-czasu': [
    'crunch-guitar',
    'drawbar-organ',
    'overdrive-guitar',
    'steel-guitar',
    'stereo-bright-piano',
  ],
  'dzem-list-do-m': [
    'stereo-mellow-piano',
    'drawbar-organ',
    'clean-guitar',
    'overdrive-guitar',
    'slow-strings',
  ],
  'maanam-cykady-na-cykladach': [
    'clean-guitar',
    'crunch-guitar',
    'overdrive-guitar',
    'fingered-bass',
    'stereo-bright-piano',
  ],
  'republika-biala-flaga': [
    'stereo-bright-piano',
    'rock-organ',
    'crunch-guitar',
    'synth-bass',
    'clean-guitar',
  ],
  'kult-arahja': [
    'rock-organ',
    'pipe-organ',
    'crunch-guitar',
    'stereo-grand-piano',
    'distortion-guitar',
  ],
  'kult-baranek': [
    'accordion',
    'brass',
    'clean-guitar',
    'steel-guitar',
    'stereo-bright-piano',
  ],
  'budka-suflera-jolka': [
    'electric-piano-rhodes',
    'stereo-grand-piano',
    'overdrive-guitar',
    'rock-organ',
    'slow-strings',
  ],
  'kombi-slodkiego-milego-zycia': [
    'synth-brass',
    'saw-lead',
    'fm-epiano',
    'synth-bass',
    'stereo-bright-piano',
  ],
  'grechuta-dni-ktorych-nie-znamy': [
    'stereo-grand-piano',
    'violin',
    'strings',
    'nylon-guitar',
    'flute',
  ],
  'kaczmarski-mury': [
    'nylon-guitar',
    'steel-guitar',
    'cello',
    'stereo-grand-piano',
    'choir-aahs',
  ],
  'wozniak-zegarmistrz-swiatla': [
    'nylon-guitar',
    'cello',
    'strings',
    'stereo-mellow-piano',
    'church-organ',
  ],
  'kayah-prawy-do-lewego': [
    'accordion',
    'brass',
    'trumpet',
    'violin',
    'stereo-bright-piano',
  ],
  'golec-sciernisko': [
    'brass',
    'trumpet',
    'accordion',
    'violin',
    'stereo-bright-piano',
  ],
  'zakopower-boso': [
    'violin',
    'accordion',
    'steel-guitar',
    'brass',
    'stereo-bright-piano',
  ],
  'myslovitz-dlugosc-dzwieku-samotnosci': [
    'clean-guitar',
    'stereo-mellow-piano',
    'warm-pad',
    'electric-piano-rhodes',
    'slow-strings',
  ],
  'jeden-osiem-l-jak-zapomniec': [
    'stereo-mellow-piano',
    'electric-piano-rhodes',
    'warm-pad',
    'synth-bass',
    'slow-strings',
  ],
  'paktofonika-jestem-bogiem': [
    'electric-piano-rhodes',
    'synth-bass',
    'warm-pad',
    'stereo-mellow-piano',
    'saw-lead',
  ],
  'boys-jestes-szalona': [
    'synth-brass',
    'saw-lead',
    'accordion',
    'synth-bass',
    'stereo-bright-piano',
  ],
  'slawomir-milosc-w-zakopanem': [
    'accordion',
    'crunch-guitar',
    'synth-brass',
    'brass',
    'stereo-bright-piano',
  ],
  'sanah-szampan': [
    'stereo-bright-piano',
    'violin',
    'strings',
    'electric-piano-rhodes',
    'warm-pad',
  ],
  'kwiat-jabloni-dzis-pozno-pojde-spac': [
    'stereo-mellow-piano',
    'steel-guitar',
    'violin',
    'harp',
    'electric-piano-rhodes',
  ],
  'kortez-zostan': [
    'stereo-mellow-piano',
    'nylon-guitar',
    'cello',
    'slow-strings',
    'electric-piano-rhodes',
  ],
  'podsiadlo-malomiasteczkowy': [
    'electric-piano-rhodes',
    'saw-lead',
    'synth-bass',
    'clean-guitar',
    'stereo-bright-piano',
  ],
};

/**
 * Genre-level curated 5-tone fallbacks covering all 12 curated genres + custom imports.
 */
const GENRE_TONE_IDS = {
  'Polski Rock': [
    'crunch-guitar',
    'overdrive-guitar',
    'clean-guitar',
    'rock-organ',
    'stereo-bright-piano',
  ],
  Filmowa: [
    'strings',
    'stereo-grand-piano',
    'brass',
    'cello',
    'celesta',
  ],
  Klasyka: [
    'stereo-grand-piano',
    'stereo-mellow-piano',
    'strings',
    'harpsichord',
    'harp',
  ],
  'Kolędy polskie': [
    'church-organ',
    'celesta',
    'harp',
    'choir-aahs',
    'stereo-mellow-piano',
  ],
  'Hip-Hop / Rap': [
    'electric-piano-rhodes',
    'warm-pad',
    'synth-bass',
    'stereo-mellow-piano',
    'saw-lead',
  ],
  'Disco i biesiadne': [
    'synth-brass',
    'accordion',
    'saw-lead',
    'synth-bass',
    'stereo-bright-piano',
  ],
  'Poezja śpiewana': [
    'nylon-guitar',
    'stereo-mellow-piano',
    'violin',
    'cello',
    'flute',
  ],
  'Alternatywa / Indie': [
    'electric-piano-rhodes',
    'clean-guitar',
    'warm-pad',
    'stereo-mellow-piano',
    'steel-guitar',
  ],
  Ballady: [
    'stereo-mellow-piano',
    'stereo-grand-piano',
    'electric-piano-rhodes',
    'slow-strings',
    'nylon-guitar',
  ],
  'Polski Pop': [
    'stereo-bright-piano',
    'electric-piano-rhodes',
    'clean-guitar',
    'strings',
    'synth-brass',
  ],
  'Światowe hity': [
    'stereo-bright-piano',
    'electric-piano-rhodes',
    'overdrive-guitar',
    'synth-brass',
    'strings',
  ],
  Tradycyjne: [
    'stereo-grand-piano',
    'accordion',
    'nylon-guitar',
    'flute',
    'celesta',
  ],
};

const DEFAULT_FALLBACK_IDS = [
  'stereo-grand-piano',
  'electric-piano-rhodes',
  'strings',
  'clean-guitar',
  'stereo-mellow-piano',
];

function resolveUniqueFive(toneIds) {
  const result = [];
  const seen = new Set();
  const pushId = (id) => {
    if (result.length >= 5 || !id || seen.has(id)) return;
    const tone = TONE_BY_ID.get(id);
    if (tone) {
      seen.add(id);
      result.push(tone);
    }
  };
  for (const id of toneIds) pushId(id);
  for (const id of DEFAULT_FALLBACK_IDS) pushId(id);
  for (const t of CASIO_LK280_TONES) {
    if (result.length >= 5) break;
    pushId(t.id);
  }
  return result;
}

/**
 * Derive smart musical 5-tone recommendations for ANY song (all 203+ curated songs
 * as well as imported custom MIDI / YouTube songs).
 * ALWAYS returns an array of EXACTLY 5 distinct valid Casio LK-280 tone objects
 * ordered #1 best match -> #5.
 */
export function getRecommendedTonesForSong(song) {
  if (!song || typeof song !== 'object') {
    return resolveUniqueFive(DEFAULT_FALLBACK_IDS);
  }

  const baseId = String(song.baseSongId || song.id || '').replace(/::t\d+$/, '');
  if (BESPOKE_SONG_TONE_IDS[baseId]) {
    return resolveUniqueFive(BESPOKE_SONG_TONE_IDS[baseId]);
  }

  const genre = String(song.genre || song.category || '').trim();
  const text = [song.title, song.artist, song.description, song.decade, genre]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const year = Number(song.year) || 0;

  // Keyword / style / artist intelligence (works for both curated and user-imported MIDI/YouTube tracks!)
  if (/(metallica|iron maiden|slayer|megadeth|ac\/?dc|rammstein|nirvana|black sabbath|heavy metal|thrash|metal|hard rock|punk|slipknot|system of a down)/i.test(text)) {
    return resolveUniqueFive([
      'distortion-guitar',
      'power-distortion-guitar',
      'overdrive-guitar',
      'rock-organ',
      'stereo-bright-piano',
    ]);
  }
  if (/(o\.n\.a|hey|t\.love|lombard|bajm|kobranocka|oddział zamknięty|sztywny pal azji|chłopcy z placu broni|mr\.?\s*zoob|wilki|happysad|strachy na lachy|łzy|budka suflera|męskie granie|rock|gitarow)/i.test(text)) {
    if (genre === 'Ballady') {
      return resolveUniqueFive([
        'clean-guitar',
        'stereo-mellow-piano',
        'overdrive-guitar',
        'slow-strings',
        'drawbar-organ',
      ]);
    }
    return resolveUniqueFive([
      'crunch-guitar',
      'overdrive-guitar',
      'clean-guitar',
      'rock-organ',
      'stereo-bright-piano',
    ]);
  }
  if (/(jazz|swing|blues|noir|saksofon|sax|mancini|sinatra|bossa)/i.test(text)) {
    return resolveUniqueFive([
      'tenor-sax',
      'jazz-guitar',
      'vibraphone',
      'acoustic-bass',
      'stereo-grand-piano',
    ]);
  }
  if (/(8-?bit|chiptune|nintendo|arcade|pixel|mario|zelda|tetris|pokemon|minecraft)/i.test(text)) {
    return resolveUniqueFive([
      'square-lead',
      'saw-lead',
      'celesta',
      'stereo-bright-piano',
      'synth-bass',
    ]);
  }
  if (/(barok|bach|vivaldi|handel|pachelbel|scarlatti|klawesyn)/i.test(text)) {
    return resolveUniqueFive([
      'harpsichord',
      'stereo-grand-piano',
      'pipe-organ',
      'strings',
      'flute',
    ]);
  }
  if (/(ragtime|joplin|honky|saloon|boogie)/i.test(text)) {
    return resolveUniqueFive([
      'honky-tonk',
      'stereo-bright-piano',
      'stereo-grand-piano',
      'accordion',
      'brass',
    ]);
  }
  if (/(kołysank|lullaby|magi|baśń|czar|wigil|pasterk|stajenk)/i.test(text)) {
    return resolveUniqueFive([
      'celesta',
      'music-box',
      'harp',
      'stereo-mellow-piano',
      'church-organ',
    ]);
  }
  if (/(góralsk|bałkan|bregović|brathanki|enej|poparzeni|biesiad|tango|akordeon|folk|ludow|my słowianie)/i.test(text)) {
    return resolveUniqueFive([
      'accordion',
      'violin',
      'brass',
      'steel-guitar',
      'stereo-bright-piano',
    ]);
  }
  if (/(kwiat jabłoni|kaśka sochacka|ralph kaminski|vito bambino|daria zawiałow|dawid podsiadło|sanah|monika brodka)/i.test(text)) {
    if (genre === 'Ballady') {
      return resolveUniqueFive([
        'stereo-mellow-piano',
        'electric-piano-rhodes',
        'slow-strings',
        'steel-guitar',
        'warm-pad',
      ]);
    }
    return resolveUniqueFive([
      'electric-piano-rhodes',
      'stereo-bright-piano',
      'clean-guitar',
      'warm-pad',
      'strings',
    ]);
  }
  if (/(kombi|bolter|sośnicka|synth|lata 80|80s|disco|italo|retro|new wave)/i.test(text) || (year >= 1980 && year <= 1989 && genre === 'Polski Pop')) {
    return resolveUniqueFive([
      'synth-brass',
      'fm-epiano',
      'saw-lead',
      'synth-bass',
      'stereo-bright-piano',
    ]);
  }
  if (/(czerwone gitary|skaldowie|anna jantar|maryla rodowicz|krzysztof krawczyk|mrozu|bednarek)/i.test(text)) {
    return resolveUniqueFive([
      'stereo-bright-piano',
      'drawbar-organ',
      'brass',
      'electric-piano-rhodes',
      'clean-guitar',
    ]);
  }
  if (/(hip-?hop|rap|trap|taco|mata|sobel|pro8l3m|peja|gibbs|young leosia|bambi|quebonafide)/i.test(text)) {
    return resolveUniqueFive([
      'electric-piano-rhodes',
      'warm-pad',
      'synth-bass',
      'stereo-mellow-piano',
      'saw-lead',
    ]);
  }

  if (GENRE_TONE_IDS[genre]) {
    return resolveUniqueFive(GENRE_TONE_IDS[genre]);
  }

  return resolveUniqueFive(DEFAULT_FALLBACK_IDS);
}

/**
 * Return the #1 best-fit recommended Casio LK-280 tone object for a song.
 */
export function getDefaultToneForSong(song) {
  return getRecommendedTonesForSong(song)[0] || DEFAULT_CASIO_TONE;
}

/**
 * Return a short, musical preview chord/riff note sequence tailored to a Casio tone
 * (or synthProfile string) so clicking a tone gives immediate, authentic audio feedback
 * on BOTH Casio LK-280 (USB MIDI Ch 1) and browser Web Audio synth.
 */
export function getTonePreviewNotes(toneOrProfile) {
  const p = typeof toneOrProfile === 'string' ? toneOrProfile : toneOrProfile?.synthProfile || 'concert_grand';

  if (p === 'distortion_guitar' || p === 'overdrive_guitar' || p === 'overdriven_guitar') {
    // E5 rock power chord + octave bite (20ms initial offset lets LK-280 DSP settle after Program Change)
    return [
      { pitch: 40, delayMs: 20, velocity: 108, durationMs: 680 },
      { pitch: 47, delayMs: 34, velocity: 104, durationMs: 680 },
      { pitch: 52, delayMs: 48, velocity: 100, durationMs: 680 },
    ];
  }
  if (p === 'acoustic_bass' || p === 'electric_bass' || p === 'synth_bass') {
    return [
      { pitch: 40, delayMs: 20, velocity: 102, durationMs: 320 },
      { pitch: 43, delayMs: 140, velocity: 96, durationMs: 320 },
      { pitch: 47, delayMs: 260, velocity: 98, durationMs: 480 },
    ];
  }
  if (p === 'sax' || p === 'saxophone' || p === 'jazz_guitar' || p === 'vibraphone') {
    return [
      { pitch: 64, delayMs: 20, velocity: 90, durationMs: 340 },
      { pitch: 67, delayMs: 110, velocity: 88, durationMs: 340 },
      { pitch: 71, delayMs: 200, velocity: 92, durationMs: 500 },
    ];
  }
  if (p === 'celesta' || p === 'music_box' || p === 'harp') {
    return [
      { pitch: 71, delayMs: 20, velocity: 88, durationMs: 520 },
      { pitch: 76, delayMs: 100, velocity: 90, durationMs: 520 },
      { pitch: 79, delayMs: 180, velocity: 92, durationMs: 620 },
    ];
  }
  if (p === 'pipe_organ' || p === 'rock_organ' || p === 'hammond_organ') {
    return [
      { pitch: 48, delayMs: 20, velocity: 92, durationMs: 680 },
      { pitch: 55, delayMs: 38, velocity: 88, durationMs: 660 },
      { pitch: 60, delayMs: 56, velocity: 90, durationMs: 660 },
      { pitch: 64, delayMs: 74, velocity: 86, durationMs: 640 },
    ];
  }
  if (p === 'brass' || p === 'trumpet' || p === 'synth_brass') {
    return [
      { pitch: 60, delayMs: 20, velocity: 96, durationMs: 400 },
      { pitch: 67, delayMs: 85, velocity: 98, durationMs: 480 },
      { pitch: 72, delayMs: 150, velocity: 100, durationMs: 560 },
    ];
  }
  if (p === 'chiptune' || p === 'synth_lead') {
    return [
      { pitch: 64, delayMs: 20, velocity: 94, durationMs: 220 },
      { pitch: 67, delayMs: 110, velocity: 94, durationMs: 220 },
      { pitch: 72, delayMs: 200, velocity: 98, durationMs: 420 },
    ];
  }
  return [
    { pitch: 60, delayMs: 20, velocity: 88, durationMs: 540 },
    { pitch: 64, delayMs: 70, velocity: 84, durationMs: 520 },
    { pitch: 67, delayMs: 120, velocity: 86, durationMs: 560 },
  ];
}
