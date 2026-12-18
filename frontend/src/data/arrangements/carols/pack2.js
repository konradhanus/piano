/**
 * Bespoke full-length, multi-tier (T1–T5) piano arrangement blueprints for Polish Carols Pack 2:
 *  - dzisiaj-w-betlejem           (Tradycyjna polska kolęda — Dzisiaj w Betlejem, C-dur, 4/4)
 *  - pojdzmy-wszyscy-do-stajenki  (Tradycyjna polska kolęda — Pójdźmy wszyscy do stajenki, G-dur, 4/4)
 *  - bog-sie-rodzi                (Franciszek Karpiński / Tradycyjna — Bóg się rodzi (Polonez), C-dur, 3/4)
 *  - gdy-sie-chrystus-rodzi       (Tradycyjna polska kolęda — Gdy się Chrystus rodzi, F-dur, 4/4)
 *
 * All notes are strictly inside the Casio LK-280 61-key range (C2–C7, MIDI 36–96).
 * Every section supplies explicit `chords` + `style` so `arrangementEngine.js` grades both
 * left-hand accompaniment and right-hand chord-tone voicings smoothly from Tier 1 to Tier 5.
 */

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Tradycyjna polska kolęda — Dzisiaj w Betlejem
  // ═══════════════════════════════════════════════════════════════════════════
  'dzisiaj-w-betlejem': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: { 1: 90, 2: 98, 3: 104, 4: 106, 5: 110 },
    tierDescriptions: {
      1: 'Pogodna melodia zwrotki „Dzisiaj w Betlejem” na białych klawiszach w C-dur (4/4) z prostym basem.',
      2: 'Pełna zwrotka i radosny refren „Chrystus się rodzi” ze sprężystym akompaniamentem kolędowym.',
      3: 'Rozszerzony układ ze wstępem dzwonkowym, wariacją drugiej zwrotki, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełna kolęda z lirycznym mostkiem w a-moll, wysokim refrenem finałowym i bogatą lewą ręką.',
      5: 'Wersja koncertowa z wirtuozowskim solem ósemkowym, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Dzisiaj w Betlejem (zwrotka)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Dzisiaj w Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chrystus się rodzi', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp dzwonkowy', intensity: 0 },
        { part: 'verse1', label: 'Dzisiaj w Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chrystus się rodzi', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda radosna', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp dzwonkowy', intensity: 0 },
        { part: 'verse1', label: 'Dzisiaj w Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chrystus się rodzi', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Anielskie pienia)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Chrystus się rodzi', intensity: 3 },
        { part: 'outro', label: 'Koda radosna', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Dzisiaj w Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chrystus się rodzi', intensity: 2 },
        { part: 'solo', label: 'Interludium dzwonkowe (ósemki)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Anielskie pienia)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp dzwonkowy',
        style: 'pop',
        chords: [
          ['C', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['C5', 1, 1, 78], ['G5', 1, 4, 82], ['E5', 1, 3, 80], ['C5', 1, 1, 78],
          ['A4', 1, 1, 78], ['C5', 1, 2, 80], ['F5', 1.5, 5, 84], ['E5', 0.5, 4, 80],
          ['D5', 1, 3, 80], ['C5', 0.5, 2, 78], ['A4', 0.5, 1, 76], ['F4', 1, 1, 74], ['A4', 1, 2, 78],
          ['G4', 1, 2, 78], ['B4', 1, 3, 80], ['D5', 1, 4, 82], ['G4', 1, 1, 76],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 1)
      verse1: {
        label: 'Dzisiaj w Betlejem',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C', 2], ['G', 2],
          ['F', 2], ['C', 2],
          ['G7', 4],
          ['C', 4],
          ['C', 2], ['G', 2],
          ['F', 2], ['C', 2],
          ['G7', 2], ['C', 2],
        ],
        right: [
          ['C4', 1, 1], ['C4', 1, 1], ['G4', 1, 5], ['G4', 1, 5],
          ['E4', 1, 3], ['E4', 1, 3], ['D4', 1, 2], ['E4', 1, 3],
          ['F4', 1, 4], ['G4', 1, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 0.5, 2],
          ['D4', 4, 1],
          ['C4', 1, 1], ['C4', 1, 1], ['G4', 1, 5], ['G4', 1, 5],
          ['E4', 1, 3], ['E4', 1, 3], ['D4', 1, 2], ['E4', 1, 3],
          ['F4', 1, 4], ['G4', 1, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 0.5, 2],
          ['D4', 2, 2], ['C4', 2, 1],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 2)
      chorus1: {
        label: 'Chrystus się rodzi',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['G7', 2], ['C', 2],
          ['C', 2], ['C/E', 2],
          ['F', 2], ['C', 2],
          ['C', 2], ['Dm7', 2],
          ['G7', 2], ['C', 2],
        ],
        right: [
          ['G4', 1, 4], ['E4', 1, 2], ['G4', 1, 4], ['E4', 1, 2],
          ['F4', 1, 3], ['D4', 1, 1], ['G4', 2, 4],
          ['G4', 1, 4], ['E4', 1, 2], ['G4', 1, 4], ['E4', 1, 2],
          ['F4', 1, 3], ['D4', 1, 1], ['C4', 2, 1],
          ['C4', 1, 1], ['E4', 1, 2], ['G4', 1, 4], ['G4', 1, 4],
          ['A4', 1, 5], ['F4', 1, 3], ['G4', 2, 4],
          ['G4', 1, 4], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 1, 3], ['E4', 1, 2],
          ['D4', 2, 2], ['C4', 2, 1],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['Em', 2], ['G', 2],
          ['F', 2], ['C/E', 2],
          ['Dm7', 2], ['G7', 2],
          ['Am', 4],
          ['Em', 2], ['G7', 2],
          ['Fmaj7', 2], ['C/E', 2],
          ['G7', 2], ['C', 2],
        ],
        right: [
          ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 86], ['G5', 1, 4, 90], ['G5', 1, 4, 90], ['E5', 1, 2, 86],
          ['G5', 0.5, 4, 88], ['E5', 0.5, 2, 86], ['E5', 1, 2, 86], ['D5', 1, 1, 84], ['E5', 1, 2, 86],
          ['F5', 1, 3, 88], ['G5', 1, 4, 90], ['A5', 0.5, 5, 92], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['E5', 0.5, 2, 86],
          ['D5', 1.5, 2, 86], ['F5', 0.5, 4, 88], ['D5', 1, 2, 84], ['B4', 1, 1, 82],
          ['C5', 1, 2, 86], ['E5', 1, 3, 88], ['A5', 1, 5, 92], ['G5', 1, 4, 90],
          ['E5', 1, 2, 86], ['G5', 1, 4, 90], ['F5', 0.5, 3, 86], ['E5', 0.5, 2, 84], ['D5', 1, 1, 84],
          ['F5', 0.5, 3, 88], ['A5', 0.5, 5, 92], ['G5', 1, 4, 90], ['E5', 0.5, 2, 86], ['G5', 0.5, 4, 88], ['C5', 1, 1, 84],
          ['D5', 1, 2, 86], ['B4', 1, 1, 84], ['C5', 2, 2, 88],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek (Anielskie pienia)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em', 4],
          ['Am', 4],
          ['F', 2], ['Dm7', 2],
          ['Gsus4', 2], ['G7', 2],
        ],
        right: [
          ['E5', 1, 3, 86], ['C5', 1, 1, 82], ['A4', 1, 1, 80], ['C5', 1, 2, 84],
          ['F5', 1.5, 5, 92], ['E5', 0.5, 4, 88], ['C5', 1, 2, 84], ['A4', 1, 1, 82],
          ['D5', 1, 3, 86], ['F5', 1, 5, 90], ['E5', 1, 4, 88], ['D5', 1, 3, 86],
          ['B4', 1.5, 2, 84], ['D5', 0.5, 3, 86], ['G5', 2, 5, 92],
          ['E5', 1, 3, 88], ['B4', 1, 1, 82], ['G5', 1.5, 5, 92], ['E5', 0.5, 3, 88],
          ['C5', 1, 2, 86], ['E5', 1, 4, 90], ['A5', 2, 5, 94],
          ['F5', 1, 3, 90], ['A5', 1, 5, 94], ['F5', 1, 3, 90], ['D5', 1, 1, 86],
          ['G5', 1, 4, 92], ['D5', 1, 2, 88], ['B4', 1, 1, 84], ['G4', 1, 1, 82],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Interludium dzwonkowe (ósemki)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['C6', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90],
          ['D5', 0.5, 1, 86], ['G5', 0.5, 3, 90], ['B5', 0.5, 5, 94], ['G5', 0.5, 3, 90], ['D5', 0.5, 1, 86], ['G5', 0.5, 3, 90], ['A5', 0.5, 4, 92], ['B5', 0.5, 5, 94],
          ['C6', 0.5, 5, 96], ['A5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['A5', 0.5, 4, 92], ['C6', 1, 5, 96],
          ['B5', 0.5, 5, 94], ['G5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 3, 90], ['B5', 1, 5, 94],
          ['A5', 0.5, 5, 94], ['F5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['F5', 0.5, 3, 90], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['C5', 0.5, 1, 86],
          ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['C6', 0.5, 5, 96], ['G5', 1, 4, 92],
          ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['A4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 90], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 86], ['B4', 1, 1, 84],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['G7', 2], ['C', 2],
          ['C', 2], ['C/E', 2],
          ['F', 2], ['C', 2],
          ['C', 2], ['Dm7', 2],
          ['G7', 2], ['C', 2],
        ],
        right: [
          ['G5', 1, 4, 96], ['E5', 1, 2, 92], ['G5', 1, 4, 96], ['E5', 1, 2, 92],
          ['F5', 1, 3, 94], ['D5', 1, 1, 90], ['G5', 2, 4, 96],
          ['G5', 1, 4, 96], ['E5', 1, 2, 92], ['G5', 1, 4, 96], ['E5', 1, 2, 92],
          ['F5', 1, 3, 94], ['D5', 1, 1, 90], ['C5', 2, 1, 90],
          ['C5', 1, 1, 92], ['E5', 1, 2, 94], ['G5', 1, 4, 96], ['G5', 1, 4, 96],
          ['A5', 1, 5, 100], ['F5', 1, 3, 96], ['G5', 2, 4, 98],
          ['G5', 1, 4, 98], ['A5', 0.5, 5, 100], ['G5', 0.5, 4, 96], ['F5', 1, 3, 94], ['E5', 1, 2, 92],
          ['D5', 2, 2, 94], ['C5', 2, 1, 96],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda radosna',
        style: 'pop',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['A5', 1, 5, 90], ['F5', 1, 3, 86], ['C5', 2, 1, 82],
          ['G5', 1, 4, 88], ['E5', 1, 2, 84], ['C5', 2, 1, 82],
          ['F5', 1, 4, 84], ['D5', 1, 2, 80], ['B4', 1, 1, 78], ['G4', 1, 1, 76],
          ['E5', 1, 3, 82], ['G5', 1, 5, 84], ['C5', 2, 2, 84],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Tradycyjna polska kolęda — Pójdźmy wszyscy do stajenki
  // ═══════════════════════════════════════════════════════════════════════════
  'pojdzmy-wszyscy-do-stajenki': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: { 1: 92, 2: 100, 3: 106, 4: 108, 5: 112 },
    tierDescriptions: {
      1: 'Żywy motyw pierwszej części „Pójdźmy wszyscy do stajenki” w G-dur (4/4) z prostym basem.',
      2: 'Pełna tradycyjna kolęda z obydwoma powtórzeniami i lekkim akompaniamentem kolędowym.',
      3: 'Rozszerzona aranżacja ze wstępem pasterskim, wariacją oktawę wyżej, kodą i dwudźwiękami.',
      4: 'Pełna kolęda z kontrastującym mostkiem w e-moll, uroczystym finałem i bogatą lewą ręką.',
      5: 'Wersja koncertowa z wirtuozowskim solem ósemkowym, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Pójdźmy wszyscy (zwrotka 1)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Pójdźmy wszyscy do stajenki', intensity: 1 },
        { part: 'chorus1', label: 'Powitajmy Maleńkiego (powtórzenie)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp pasterski', intensity: 0 },
        { part: 'verse1', label: 'Pójdźmy wszyscy do stajenki', intensity: 1 },
        { part: 'chorus1', label: 'Powitajmy Maleńkiego (powtórzenie)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda radosna', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp pasterski', intensity: 0 },
        { part: 'verse1', label: 'Pójdźmy wszyscy do stajenki', intensity: 1 },
        { part: 'chorus1', label: 'Powitajmy Maleńkiego (powtórzenie)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Śpiewajmy Mu)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Powitajmy Maleńkiego', intensity: 3 },
        { part: 'outro', label: 'Koda radosna', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Pójdźmy wszyscy do stajenki', intensity: 1 },
        { part: 'chorus1', label: 'Powitajmy Maleńkiego (powtórzenie)', intensity: 2 },
        { part: 'solo', label: 'Solo pasterskie (ósemki)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Śpiewajmy Mu)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp pasterski',
        style: 'pop',
        chords: [
          ['G', 4],
          ['C', 4],
          ['G/D', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['D4', 0.5, 1, 78], ['E4', 0.5, 2, 80], ['D4', 0.5, 1, 78], ['E4', 0.5, 2, 80], ['D4', 0.5, 1, 78], ['G4', 0.5, 3, 82], ['B4', 1, 5, 86],
          ['C5', 1, 5, 86], ['A4', 1, 3, 82], ['G4', 1, 2, 80], ['E4', 1, 1, 78],
          ['D4', 0.5, 1, 78], ['G4', 0.5, 3, 82], ['B4', 1, 5, 86], ['A4', 1, 4, 84], ['F#4', 1, 2, 80],
          ['G4', 2, 3, 82], ['B4', 1, 4, 84], ['D5', 1, 5, 86],
        ],
      },

      // 6 bars of 4/4 = 24 beats (canonical base section 1 + 2: beats 0..24)
      verse1: {
        label: 'Pójdźmy wszyscy do stajenki',
        style: 'pop',
        chords: [
          ['G', 4],
          ['G', 4],
          ['C', 2], ['D7', 2],
          ['G', 4],
          ['D7', 2], ['G', 2],
          ['D7', 2], ['G', 2],
        ],
        right: [
          ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],
          ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],
          ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['A4', 1, 3],
          ['B4', 1, 4], ['A4', 1, 3], ['G4', 2, 2],
          ['F#4', 0.5, 2], ['F#4', 0.5, 2], ['E4', 0.5, 1], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['A4', 0.5, 4], ['B4', 1, 5],
          ['A4', 1, 4], ['A4', 1, 4], ['G4', 2, 3],
        ],
      },

      // 6 bars of 4/4 = 24 beats (canonical base section 3: beats 24..48)
      chorus1: {
        label: 'Powitajmy Maleńkiego (powtórzenie)',
        style: 'pop',
        chords: [
          ['G', 4],
          ['G', 4],
          ['C', 2], ['D7', 2],
          ['G', 4],
          ['D7', 2], ['G', 2],
          ['D7', 2], ['G', 2],
        ],
        right: [
          ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],
          ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['E4', 0.5, 2], ['D4', 0.5, 1], ['G4', 0.5, 3], ['B4', 0.5, 5], ['G4', 0.5, 3],
          ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['A4', 1, 3],
          ['B4', 1, 4], ['A4', 1, 3], ['G4', 2, 2],
          ['F#4', 0.5, 2], ['F#4', 0.5, 2], ['E4', 0.5, 1], ['F#4', 0.5, 2], ['G4', 0.5, 3], ['A4', 0.5, 4], ['B4', 1, 5],
          ['A4', 1, 4], ['F#4', 1, 2], ['G4', 2, 3],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 2], ['D7', 2],
          ['G', 2], ['Bm', 2],
          ['Am7', 2], ['D7', 2],
          ['G', 2], ['Em', 2],
          ['Am7', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['D5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['D5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['D5', 0.5, 1, 86], ['G5', 0.5, 3, 90], ['B5', 0.5, 5, 94], ['G5', 0.5, 3, 90],
          ['E5', 0.5, 2, 88], ['F#5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['F#5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 1, 5, 94],
          ['C6', 1, 5, 96], ['B5', 1, 4, 94], ['A5', 1, 3, 92], ['F#5', 1, 2, 88],
          ['G5', 1, 3, 90], ['B5', 1, 5, 94], ['F#5', 1, 2, 88], ['D5', 1, 1, 86],
          ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['A5', 1, 5, 94], ['F#5', 0.5, 3, 90], ['G5', 0.5, 4, 92], ['A5', 1, 5, 94],
          ['B5', 1, 5, 94], ['G5', 1, 3, 90], ['E5', 1, 2, 88], ['B4', 1, 1, 84],
          ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['A5', 1, 5, 94], ['F#5', 1, 3, 90], ['D5', 1, 1, 86],
          ['G5', 2, 4, 94], ['D5', 1, 2, 88], ['G4', 1, 1, 84],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek (Śpiewajmy Mu)',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['Am7', 4],
          ['D7', 4],
          ['Bm', 4],
          ['Em', 4],
          ['C', 4],
          ['D7', 4],
        ],
        right: [
          ['B4', 1, 1, 84], ['E5', 1, 3, 88], ['G5', 1.5, 5, 92], ['F#5', 0.5, 4, 88],
          ['E5', 1.5, 3, 88], ['C5', 0.5, 1, 84], ['G5', 2, 5, 92],
          ['A4', 1, 1, 84], ['C5', 1, 2, 86], ['E5', 1, 3, 90], ['G5', 1, 5, 94],
          ['F#5', 1.5, 4, 92], ['E5', 0.5, 3, 88], ['D5', 2, 2, 86],
          ['D5', 1, 2, 86], ['F#5', 1, 4, 90], ['B5', 1.5, 5, 94], ['A5', 0.5, 4, 90],
          ['G5', 1.5, 3, 90], ['F#5', 0.5, 2, 88], ['E5', 2, 1, 86],
          ['E5', 1, 2, 88], ['G5', 1, 4, 92], ['C6', 1, 5, 96], ['A5', 1, 4, 92],
          ['F#5', 1, 3, 90], ['A5', 1, 5, 94], ['D5', 2, 1, 86],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Solo pasterskie (ósemki)',
        style: 'pop',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['D7', 4],
          ['G', 4],
        ],
        right: [
          ['D5', 0.5, 1, 88], ['G5', 0.5, 3, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 3, 92], ['D5', 0.5, 1, 88], ['E5', 0.5, 2, 90], ['G5', 0.5, 3, 92], ['B5', 0.5, 5, 96],
          ['A5', 0.5, 4, 94], ['F#5', 0.5, 2, 90], ['D5', 0.5, 1, 88], ['F#5', 0.5, 2, 90], ['A5', 0.5, 4, 94], ['D6', 0.5, 5, 98], ['A5', 1, 4, 94],
          ['B5', 0.5, 5, 96], ['G5', 0.5, 3, 92], ['E5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 3, 92], ['B5', 1, 5, 96],
          ['C6', 0.5, 5, 98], ['G5', 0.5, 3, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['G5', 0.5, 3, 92], ['C6', 1, 5, 98],
          ['B5', 0.5, 5, 96], ['G5', 0.5, 3, 92], ['D5', 0.5, 1, 88], ['G5', 0.5, 3, 92], ['B5', 0.5, 5, 96], ['A5', 0.5, 4, 92], ['G5', 0.5, 3, 90], ['D5', 0.5, 1, 86],
          ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['C6', 0.5, 5, 96], ['A5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['E5', 1, 2, 88],
          ['F#5', 0.5, 2, 90], ['A5', 0.5, 4, 94], ['C6', 0.5, 5, 96], ['A5', 0.5, 4, 94], ['F#5', 0.5, 2, 90], ['D5', 0.5, 1, 86], ['F#5', 0.5, 2, 90], ['A5', 0.5, 4, 94],
          ['G5', 1, 3, 94], ['B5', 1, 5, 96], ['G5', 2, 3, 92],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'pop',
        chords: [
          ['G', 4],
          ['G', 4],
          ['C', 2], ['D7', 2],
          ['G', 4],
          ['D7', 2], ['G', 2],
          ['D7', 2], ['G', 2],
          ['D7', 2], ['G', 2],
          ['D7', 2], ['G', 2],
        ],
        right: [
          ['D5', 0.5, 1, 94], ['E5', 0.5, 2, 96], ['D5', 0.5, 1, 94], ['E5', 0.5, 2, 96], ['D5', 0.5, 1, 94], ['G5', 0.5, 3, 98], ['B5', 0.5, 5, 102], ['G5', 0.5, 3, 98],
          ['D5', 0.5, 1, 94], ['E5', 0.5, 2, 96], ['D5', 0.5, 1, 94], ['E5', 0.5, 2, 96], ['D5', 0.5, 1, 94], ['G5', 0.5, 3, 98], ['B5', 0.5, 5, 102], ['G5', 0.5, 3, 98],
          ['C6', 1, 5, 104], ['B5', 1, 4, 100], ['A5', 1, 3, 98], ['A5', 1, 3, 98],
          ['B5', 1, 4, 100], ['A5', 1, 3, 98], ['G5', 2, 2, 96],
          ['F#5', 0.5, 2, 94], ['F#5', 0.5, 2, 94], ['E5', 0.5, 1, 92], ['F#5', 0.5, 2, 94], ['G5', 0.5, 3, 96], ['A5', 0.5, 4, 98], ['B5', 1, 5, 102],
          ['A5', 1, 4, 98], ['A5', 1, 4, 98], ['G5', 2, 3, 96],
          ['F#5', 0.5, 2, 94], ['F#5', 0.5, 2, 94], ['E5', 0.5, 1, 92], ['F#5', 0.5, 2, 94], ['G5', 0.5, 3, 96], ['A5', 0.5, 4, 98], ['B5', 1, 5, 102],
          ['A5', 1, 4, 98], ['F#5', 1, 2, 94], ['G5', 2, 3, 98],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda radosna',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G/D', 4],
          ['D7', 4],
          ['G', 4],
        ],
        right: [
          ['C6', 1, 5, 92], ['G5', 1, 3, 88], ['E5', 2, 1, 84],
          ['B5', 1, 5, 90], ['G5', 1, 3, 86], ['D5', 2, 1, 82],
          ['A5', 0.5, 4, 88], ['F#5', 0.5, 2, 84], ['D5', 1, 1, 80], ['C5', 1, 2, 80], ['A4', 1, 1, 78],
          ['B4', 1, 2, 82], ['D5', 1, 4, 84], ['G4', 2, 1, 84],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Franciszek Karpiński / Tradycyjna — Bóg się rodzi (Polonez)
  // ═══════════════════════════════════════════════════════════════════════════
  'bog-sie-rodzi': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 76, 2: 84, 3: 88, 4: 90, 5: 94 },
    tierDescriptions: {
      1: 'Dostojna melodia zwrotki poloneza „Bóg się rodzi” w C-dur (3/4) z pojedynczym basem na raz.',
      2: 'Pełna królewska zwrotka i refren „A Słowo Ciałem się stało” w rytmie uroczystego poloneza.',
      3: 'Rozszerzony polonez z fanfarowym wstępem, wariacją drugiej zwrotki, kodą i dwudźwiękami.',
      4: 'Pełna kolęda z kontrastującym mostkiem w a-moll, podniosłym finałem i bogatym akompaniamentem.',
      5: 'Wersja koncertowa z wirtuozowskim interludium polonezowym, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Bóg się rodzi (zwrotka)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Bóg się rodzi', intensity: 1 },
        { part: 'chorus1', label: 'A Słowo Ciałem się stało', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp polonezowy', intensity: 0 },
        { part: 'verse1', label: 'Bóg się rodzi', intensity: 1 },
        { part: 'chorus1', label: 'A Słowo Ciałem się stało', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda polonezowa', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp polonezowy', intensity: 0 },
        { part: 'verse1', label: 'Bóg się rodzi', intensity: 1 },
        { part: 'chorus1', label: 'A Słowo Ciałem się stało', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Podnieś rękę)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: A Słowo Ciałem się stało', intensity: 3 },
        { part: 'outro', label: 'Koda polonezowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Bóg się rodzi', intensity: 1 },
        { part: 'chorus1', label: 'A Słowo Ciałem się stało', intensity: 2 },
        { part: 'solo', label: 'Interludium polonezowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Podnieś rękę)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp polonezowy',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['C/G', 3],
          ['G7', 3],
        ],
        right: [
          ['C5', 1, 1, 82], ['E5', 0.5, 2, 84], ['G5', 0.5, 4, 88], ['C6', 1, 5, 92],
          ['A5', 1, 5, 90], ['F5', 0.5, 3, 86], ['C5', 0.5, 1, 82], ['A4', 1, 1, 80],
          ['G4', 0.5, 1, 80], ['C5', 0.5, 3, 84], ['E5', 1, 4, 88], ['G5', 1, 5, 90],
          ['F5', 1, 4, 88], ['D5', 1, 2, 84], ['B4', 1, 1, 80],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 1)
      verse1: {
        label: 'Bóg się rodzi',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['F', 3],
          ['C', 3],
          ['G7', 3],
          ['C', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['C4', 0.5, 1], ['C4', 0.5, 1], ['C5', 1, 5], ['C5', 0.5, 5], ['B4', 0.5, 4],
          ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3],
          ['A4', 0.5, 3], ['A4', 0.5, 3], ['A4', 1, 3], ['G4', 0.5, 2], ['F4', 0.5, 1],
          ['E4', 1, 2], ['G4', 1, 4], ['C5', 1, 5],
          ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['D4', 0.5, 1], ['G4', 0.5, 4],
          ['E4', 1, 2], ['D4', 1, 1], ['C4', 1, 1],
          ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['D4', 0.5, 1], ['G4', 0.5, 4],
          ['E4', 1, 2], ['D4', 1, 2], ['C4', 1, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 2)
      chorus1: {
        label: 'A Słowo Ciałem się stało',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['C/G', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 0.5, 3], ['G4', 0.5, 3], ['G4', 1, 3], ['A4', 0.5, 4], ['G4', 0.5, 3],
          ['F4', 1, 2], ['D4', 1, 1], ['G4', 1, 4],
          ['E4', 0.5, 2], ['F4', 0.5, 3], ['G4', 1, 4], ['C5', 0.5, 5], ['A4', 0.5, 3],
          ['G4', 2, 2], ['E4', 1, 1],
          ['G4', 0.5, 3], ['G4', 0.5, 3], ['G4', 1, 3], ['A4', 0.5, 4], ['G4', 0.5, 3],
          ['F4', 1, 2], ['D4', 1, 1], ['G4', 1, 4],
          ['E4', 0.5, 2], ['G4', 0.5, 4], ['C5', 1, 5], ['D4', 0.5, 2], ['B4', 0.5, 4],
          ['C5', 3, 5],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['Dm7', 3],
          ['C/E', 3],
          ['G7', 3],
          ['Am', 3],
          ['Dm7', 3],
          ['C', 3],
        ],
        right: [
          ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['C6', 1, 5, 94], ['C6', 0.5, 5, 94], ['B5', 0.5, 4, 90],
          ['A5', 1, 3, 90], ['F5', 0.5, 1, 86], ['G5', 0.5, 2, 88], ['A5', 1, 3, 90],
          ['A5', 0.5, 4, 92], ['F5', 0.5, 2, 88], ['D5', 1, 1, 84], ['F5', 0.5, 2, 88], ['A5', 0.5, 4, 90],
          ['G5', 1, 3, 90], ['E5', 1, 2, 86], ['C5', 1, 1, 84],
          ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['D5', 1, 2, 86], ['B4', 0.5, 1, 82], ['G5', 0.5, 5, 92],
          ['E5', 1, 3, 88], ['C5', 1, 2, 84], ['A4', 1, 1, 82],
          ['F5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 1, 2, 86], ['B4', 0.5, 1, 82], ['G5', 0.5, 5, 92],
          ['E5', 1, 3, 88], ['G5', 1, 5, 90], ['C5', 1, 1, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Podnieś rękę)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['Dm', 3],
          ['E7', 3],
          ['Am', 3],
          ['F', 3],
          ['Dm7', 3],
          ['C/G', 3],
          ['G7', 3],
        ],
        right: [
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['E5', 1, 4, 90], ['A5', 1, 5, 94],
          ['F5', 1, 3, 90], ['D5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['F5', 1, 3, 90],
          ['E5', 1, 3, 90], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['G#4', 1, 1, 82],
          ['A4', 1, 1, 84], ['C5', 1, 2, 88], ['E5', 1, 4, 92],
          ['F5', 0.5, 3, 90], ['A5', 0.5, 5, 94], ['C6', 1, 5, 96], ['A5', 1, 4, 92],
          ['F5', 1, 3, 90], ['D5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['F5', 1, 3, 90],
          ['E5', 1, 3, 90], ['G5', 1, 5, 94], ['C5', 1, 1, 86],
          ['D5', 1, 2, 88], ['F5', 1, 4, 92], ['B4', 1, 1, 84],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium polonezowe',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['Am', 3],
          ['Em', 3],
          ['F', 3],
          ['C/E', 3],
          ['Dm7', 3],
          ['G7', 3],
        ],
        right: [
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 90], ['G5', 0.5, 3, 94], ['C6', 0.5, 5, 98], ['G5', 0.5, 3, 94], ['E5', 0.5, 2, 90],
          ['D5', 0.5, 1, 88], ['G5', 0.5, 3, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 3, 92], ['D5', 0.5, 1, 88], ['B4', 0.5, 1, 84],
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 90], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86],
          ['B4', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 88],
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 98], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 94], ['F5', 0.5, 2, 90], ['C5', 0.5, 1, 86],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['C6', 0.5, 5, 98],
          ['A5', 0.5, 5, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['F5', 0.5, 3, 92],
          ['G5', 0.5, 5, 96], ['F5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['G5', 0.5, 5, 94],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['C/G', 3],
          ['C', 3],
        ],
        right: [
          ['G5', 0.5, 3, 96], ['G5', 0.5, 3, 96], ['G5', 1, 3, 98], ['A5', 0.5, 4, 100], ['G5', 0.5, 3, 96],
          ['F5', 1, 2, 94], ['D5', 1, 1, 90], ['G5', 1, 3, 96],
          ['E5', 0.5, 1, 92], ['F5', 0.5, 2, 94], ['G5', 1, 3, 96], ['C6', 0.5, 5, 102], ['A5', 0.5, 4, 98],
          ['G5', 2, 3, 96], ['E5', 1, 1, 92],
          ['G5', 0.5, 3, 96], ['G5', 0.5, 3, 96], ['G5', 1, 3, 98], ['A5', 0.5, 4, 100], ['G5', 0.5, 3, 96],
          ['F5', 1, 2, 94], ['D5', 1, 1, 90], ['G5', 1, 3, 96],
          ['E5', 0.5, 1, 92], ['G5', 0.5, 3, 96], ['C6', 1, 5, 104], ['D5', 0.5, 1, 90], ['B5', 0.5, 5, 102],
          ['C6', 3, 5, 106],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda polonezowa',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['C/G', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A5', 1, 5, 88], ['F5', 0.5, 3, 84], ['C5', 0.5, 1, 80], ['A4', 1, 1, 78],
          ['G4', 0.5, 1, 78], ['C5', 0.5, 3, 82], ['E5', 1, 4, 86], ['G5', 1, 5, 88],
          ['F5', 1, 4, 84], ['D5', 1, 2, 80], ['B4', 1, 1, 78],
          ['C5', 3, 3, 84],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. Tradycyjna polska kolęda — Gdy się Chrystus rodzi
  // ═══════════════════════════════════════════════════════════════════════════
  'gdy-sie-chrystus-rodzi': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 88, 2: 96, 3: 102, 4: 104, 5: 108 },
    tierDescriptions: {
      1: 'Spokojna melodia zwrotki „Gdy się Chrystus rodzi” w ciepłej tonacji F-dur (4/4) z prostym basem.',
      2: 'Pełna zwrotka, część „Anieli się radują” i uroczyste „Gloria in excelsis Deo” z równym basem.',
      3: 'Rozszerzona kolęda ze wstępem, wariacją drugiej zwrotki, kodą i harmonijnymi dwudźwiękami.',
      4: 'Pełna wersja z lirycznym mostkiem w d-moll, podniosłym finałem „Gloria” i bogatą lewą ręką.',
      5: 'Wersja koncertowa z anielskim interludium ósemkowym, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Gdy się Chrystus rodzi (zwrotka)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Gdy się Chrystus rodzi', intensity: 1 },
        { part: 'chorus1', label: 'Anieli się radują', intensity: 1 },
        { part: 'gloria', label: 'Gloria in excelsis Deo', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp anielski', intensity: 0 },
        { part: 'verse1', label: 'Gdy się Chrystus rodzi', intensity: 1 },
        { part: 'chorus1', label: 'Anieli się radują', intensity: 1 },
        { part: 'gloria', label: 'Gloria in excelsis Deo', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda uroczysta', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp anielski', intensity: 0 },
        { part: 'verse1', label: 'Gdy się Chrystus rodzi', intensity: 1 },
        { part: 'chorus1', label: 'Anieli się radują', intensity: 2 },
        { part: 'gloria', label: 'Gloria in excelsis Deo', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (W cichą noc)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Anieli i Gloria', intensity: 3 },
        { part: 'outro', label: 'Koda uroczysta', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Gdy się Chrystus rodzi', intensity: 1 },
        { part: 'chorus1', label: 'Anieli się radują', intensity: 2 },
        { part: 'gloria', label: 'Gloria in excelsis Deo', intensity: 2 },
        { part: 'solo', label: 'Interludium anielskie (ósemki)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (W cichą noc)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (Gloria w oktawach)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp anielski',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['Bbmaj7', 4],
          ['F/C', 4],
          ['C7', 4],
        ],
        right: [
          ['C4', 1, 1, 74], ['F4', 1, 2, 78], ['A4', 1, 4, 82], ['C5', 1, 5, 84],
          ['D5', 1.5, 5, 86], ['C5', 0.5, 4, 82], ['Bb4', 1, 3, 80], ['A4', 1, 2, 78],
          ['A4', 1, 3, 80], ['G4', 0.5, 2, 78], ['F4', 0.5, 1, 76], ['C5', 2, 5, 84],
          ['Bb4', 1, 4, 82], ['A4', 1, 3, 80], ['G4', 2, 2, 78],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 1)
      verse1: {
        label: 'Gdy się Chrystus rodzi',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['F', 4],
          ['C7', 4],
          ['C7', 2], ['F', 2],
          ['F', 4],
          ['F', 4],
          ['C7', 4],
          ['C7', 2], ['F', 2],
        ],
        right: [
          ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['F4', 1, 4],
          ['F4', 1, 3], ['G4', 1, 4], ['A4', 2, 5],
          ['G4', 1, 3], ['Bb4', 1, 5], ['A4', 1, 4], ['G4', 1, 3],
          ['G4', 2, 3], ['F4', 2, 2],
          ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['F4', 1, 4],
          ['F4', 1, 3], ['G4', 1, 4], ['A4', 2, 5],
          ['G4', 1, 3], ['Bb4', 1, 5], ['A4', 1, 4], ['G4', 1, 3],
          ['G4', 2, 3], ['F4', 2, 2],
        ],
      },

      // 4 bars of 4/4 = 16 beats (canonical base section 2)
      chorus1: {
        label: 'Anieli się radują',
        style: 'ballad',
        chords: [
          ['F', 2], ['C', 2],
          ['F', 4],
          ['F', 2], ['C', 2],
          ['F', 4],
        ],
        right: [
          ['A4', 1, 4], ['G4', 0.5, 3], ['F4', 0.5, 2], ['G4', 1, 3], ['E4', 1, 1],
          ['F4', 1, 2], ['G4', 1, 3], ['A4', 2, 4],
          ['A4', 1, 4], ['G4', 0.5, 3], ['F4', 0.5, 2], ['G4', 1, 3], ['E4', 1, 1],
          ['F4', 2, 2], ['C4', 2, 1],
        ],
      },

      // 4 bars of 4/4 = 16 beats (canonical base section 3)
      gloria: {
        label: 'Gloria in excelsis Deo',
        style: 'ballad',
        chords: [
          ['F', 2], ['F/A', 2],
          ['Bb', 2], ['C7', 2],
          ['F', 2], ['C7', 2],
          ['C7', 2], ['F', 2],
        ],
        right: [
          ['C5', 1.5, 5], ['Bb4', 0.5, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['A4', 1, 3],
          ['Bb4', 1.5, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['G4', 1, 2],
          ['A4', 1, 3], ['Bb4', 1, 4], ['A4', 1, 3], ['G4', 1, 2],
          ['G4', 2, 2], ['F4', 2, 1],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'ballad',
        chords: [
          ['F', 2], ['C/E', 2],
          ['Dm7', 2], ['Am', 2],
          ['Gm7', 2], ['C7', 2],
          ['F', 4],
          ['F', 2], ['A7', 2],
          ['Dm7', 2], ['Bbmaj7', 2],
          ['Gm7', 2], ['C7', 2],
          ['F', 4],
        ],
        right: [
          ['C4', 1, 1, 82], ['D4', 0.5, 2, 84], ['E4', 0.5, 3, 86], ['F4', 1, 4, 88], ['G4', 1, 5, 90],
          ['F4', 1, 2, 86], ['A4', 1, 4, 90], ['C5', 1.5, 5, 94], ['A4', 0.5, 4, 90],
          ['G4', 1, 2, 88], ['Bb4', 1, 4, 92], ['A4', 0.5, 3, 90], ['G4', 0.5, 2, 86], ['E4', 1, 1, 84],
          ['G4', 1.5, 3, 88], ['F4', 0.5, 2, 86], ['F4', 2, 2, 86],
          ['F4', 1, 1, 84], ['A4', 1, 3, 88], ['C#5', 1, 4, 92], ['E5', 1, 5, 94],
          ['D5', 1, 4, 92], ['A4', 1, 2, 88], ['Bb4', 1, 3, 90], ['D5', 1, 5, 94],
          ['C5', 1, 4, 92], ['Bb4', 0.5, 3, 90], ['A4', 0.5, 2, 88], ['G4', 1, 2, 86], ['E5', 1, 5, 94],
          ['F5', 2, 5, 94], ['C5', 2, 2, 88],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek (W cichą noc)',
        style: 'ballad',
        chords: [
          ['Dm', 4],
          ['Gm7', 4],
          ['C7', 4],
          ['F', 4],
          ['Bb', 4],
          ['F/A', 4],
          ['G7', 4],
          ['C7', 4],
        ],
        right: [
          ['A4', 1, 2, 86], ['D5', 1, 4, 90], ['F5', 1.5, 5, 94], ['E5', 0.5, 4, 90],
          ['D5', 1.5, 4, 92], ['C5', 0.5, 3, 88], ['Bb4', 1, 2, 86], ['G4', 1, 1, 82],
          ['C5', 1, 3, 88], ['Bb4', 0.5, 2, 86], ['A4', 0.5, 1, 84], ['G4', 2, 1, 84],
          ['A4', 1, 2, 86], ['C5', 1, 4, 90], ['F5', 2, 5, 94],
          ['D5', 1, 3, 90], ['F5', 1, 5, 96], ['D5', 1, 3, 90], ['Bb4', 1, 1, 86],
          ['C5', 1, 3, 90], ['A4', 1, 1, 86], ['F5', 1.5, 5, 94], ['C5', 0.5, 2, 88],
          ['D5', 1, 3, 90], ['B4', 1, 2, 88], ['G4', 1, 1, 84], ['F5', 1, 5, 94],
          ['E5', 1.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 2, 2, 88],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Interludium anielskie (ósemki)',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['Am', 4],
          ['Bb', 4],
          ['F/A', 4],
          ['Gm7', 4],
          ['C7', 4],
        ],
        right: [
          ['C5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['F5', 0.5, 3, 92], ['C5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['C6', 0.5, 5, 100],
          ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 96], ['C6', 0.5, 5, 98], ['G5', 1, 4, 94],
          ['A5', 0.5, 5, 98], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88],
          ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['E5', 1, 3, 90],
          ['F5', 0.5, 3, 94], ['D5', 0.5, 2, 90], ['Bb4', 0.5, 1, 86], ['D5', 0.5, 2, 90], ['F5', 0.5, 3, 94], ['Bb5', 0.5, 5, 98], ['A5', 0.5, 4, 94], ['F5', 0.5, 3, 92],
          ['C5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 94], ['F5', 0.5, 2, 90], ['C5', 1, 1, 86],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['Bb5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['Bb4', 1, 1, 84],
          ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 96], ['Bb5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 92], ['C5', 0.5, 1, 86], ['G4', 1, 1, 84],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (Gloria w oktawach)',
        style: 'ballad',
        chords: [
          ['F', 2], ['C', 2],
          ['F', 4],
          ['F', 2], ['C', 2],
          ['F', 4],
          ['F', 2], ['F/A', 2],
          ['Bb', 2], ['C7', 2],
          ['F', 2], ['C7', 2],
          ['C7', 2], ['F', 2],
        ],
        right: [
          ['A5', 1, 4, 98], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['G5', 1, 3, 96], ['E5', 1, 1, 90],
          ['F5', 1, 2, 94], ['G5', 1, 3, 96], ['A5', 2, 4, 100],
          ['A5', 1, 4, 98], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['G5', 1, 3, 96], ['E5', 1, 1, 90],
          ['F5', 2, 2, 96], ['C5', 2, 1, 92],
          ['C6', 1.5, 5, 104], ['Bb5', 0.5, 4, 100], ['A5', 0.5, 3, 96], ['G5', 0.5, 2, 94], ['A5', 1, 3, 98],
          ['Bb5', 1.5, 4, 102], ['A5', 0.5, 3, 98], ['G5', 0.5, 2, 94], ['F5', 0.5, 1, 92], ['G5', 1, 2, 96],
          ['A5', 1, 3, 98], ['Bb5', 1, 4, 100], ['A5', 1, 3, 98], ['G5', 1, 2, 94],
          ['G5', 2, 2, 96], ['F5', 2, 1, 98],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda uroczysta',
        style: 'ballad',
        chords: [
          ['Bb', 4],
          ['F/C', 4],
          ['C7', 4],
          ['F', 4],
        ],
        right: [
          ['D5', 1, 2, 86], ['F5', 1, 4, 90], ['Bb5', 2, 5, 92],
          ['A5', 1.5, 5, 90], ['G5', 0.5, 4, 86], ['F5', 1, 3, 84], ['C5', 1, 1, 80],
          ['Bb4', 1, 3, 82], ['A4', 1, 2, 80], ['G4', 2, 1, 78],
          ['A4', 1, 2, 80], ['C5', 1, 4, 82], ['F4', 2, 1, 82],
        ],
      },
    },
  },
};
