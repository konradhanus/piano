/**
 * Bespoke full-length, multi-tier (T1–T5) piano arrangement blueprints for Traditional Pack 3:
 *  - bella-ciao          (Tradycyjna włoska — Bella Ciao, a-moll, 4/4)
 *  - house-rising-sun    (Tradycyjna — Dom Wschodzącego Słońca, a-moll, 6/8)
 *  - scarborough-fair    (Tradycyjna angielska — Scarborough Fair, d-moll dorycka, 3/4)
 *  - korobeiniki-tetris  (Tradycyjna — Korobeiniki / Motyw z Tetrisa, a-moll, 4/4)
 *
 * All notes stay comfortably inside Casio LK-280 61-key range (C2–C7, MIDI 36–96).
 * Every section supplies explicit `chords` + `style` so `arrangementEngine.js` grades
 * both left-hand accompaniment and right-hand harmonic voicings smoothly from Tier 1 to Tier 5.
 */

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Tradycyjna włoska — Bella Ciao (a-moll, 4/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'bella-ciao': {
    defaultTier: 2,
    style: 'tango',
    tierBpms: { 1: 104, 2: 116, 3: 122, 4: 126, 5: 132 },
    tierDescriptions: {
      1: 'Rozpoznawalny temat główny „Bella Ciao” w a-moll (4/4) z pojedynczym basem na początek taktu.',
      2: 'Pełna zwrotka i porywający refren z pulsującym, marszowo-tanecznym akompaniamentem.',
      3: 'Rozszerzona aranżacja ze wstępem, wariacją drugiej zwrotki, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełna wersja koncertowa z kontrastującym mostkiem w C-dur, finałem i bogatą fakturą akordową.',
      5: 'Wirtuozowska wersja mistrzowska z ognistym solem, oktawami i pełnym włoskim temperamentem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Motyw główny (Bella Ciao)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka główna', intensity: 1 },
        { part: 'chorus1', label: 'Refren (O bella ciao!)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp włoski', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren (O bella ciao!)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp włoski', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'chorus1', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (w C-dur)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał (oktawa wyżej)', intensity: 3 },
        { part: 'outro', label: 'Koda finałowa', intensity: 1 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren 1', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe (tarantella)', intensity: 3 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'chorus1', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek liryczny', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 2 },
      ],
    },
    parts: {
      // 4 bars = 16 beats
      intro: {
        label: 'Wstęp włoski',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E4', 0.5, 1, 74], ['A4', 0.5, 2, 76], ['B4', 0.5, 3, 78], ['C5', 1.5, 4, 82], ['B4', 0.5, 3, 76], ['A4', 0.5, 2, 74],
          // Bar 2 (4)
          ['F4', 0.5, 1, 74], ['A4', 0.5, 2, 76], ['D5', 1.5, 4, 84], ['E5', 0.5, 5, 86], ['D5', 0.5, 4, 80], ['C5', 0.5, 3, 78],
          // Bar 3 (4)
          ['B4', 1, 3, 82], ['G#4', 0.5, 2, 76], ['B4', 0.5, 3, 78], ['E5', 1, 5, 86], ['D5', 0.5, 4, 82], ['B4', 0.5, 2, 78],
          // Bar 4 (4)
          ['C5', 1, 3, 82], ['B4', 1, 2, 78], ['A4', 2, 1, 76],
        ],
      },

      // 9 bars = 36 beats (canonical base melody)
      verse1: {
        label: 'Zwrotka główna',
        style: 'tango',
        chords: [
          ['Am', 4],
          ['Am', 4],
          ['Am', 4],
          ['Am', 4],
          ['Am', 4],
          ['Dm', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          [null, 2.5], ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3],
          // Bar 2 (4)
          ['C5', 0.5, 4], ['A4', 2, 2], ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3],
          // Bar 3 (4)
          ['C5', 0.5, 4], ['A4', 2, 2], ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3],
          // Bar 4 (4)
          ['C5', 1, 4], ['B4', 0.5, 3], ['A4', 0.5, 2], ['C5', 1, 4], ['B4', 0.5, 3], ['A4', 0.5, 2],
          // Bar 5 (4)
          ['E5', 1, 5], ['E5', 1, 5], ['E5', 0.5, 5], ['D5', 0.5, 4], ['E5', 0.5, 5], ['F5', 0.5, 5],
          // Bar 6 (4)
          ['F5', 2.5, 5], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3],
          // Bar 7 (4)
          ['F5', 0.5, 5], ['E5', 2, 4], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 0.5, 2],
          // Bar 8 (4)
          ['B4', 1, 2], ['E5', 1, 5], ['B4', 1, 2], ['C5', 1, 3],
          // Bar 9 (4)
          ['A4', 4, 1],
        ],
      },

      // 8 bars = 32 beats
      chorus1: {
        label: 'Refren (O bella ciao!)',
        style: 'stride',
        chords: [
          ['Dm', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['Dm', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['F5', 1.5, 4, 90], ['E5', 0.5, 3, 86], ['D5', 1, 2, 84], ['A4', 0.5, 1, 82], ['D5', 0.5, 2, 86],
          // Bar 2 (4)
          ['E5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 1, 2, 86], ['E5', 0.5, 4, 88], ['C5', 0.5, 2, 84],
          // Bar 3 (4)
          ['B4', 1, 1, 86], ['E5', 1, 4, 92], ['G#4', 0.5, 1, 82], ['B4', 0.5, 2, 86], ['E5', 1, 5, 94],
          // Bar 4 (4)
          ['C5', 1.5, 3, 90], ['B4', 0.5, 2, 86], ['A4', 1, 1, 84], ['C5', 0.5, 3, 86], ['E5', 0.5, 5, 90],
          // Bar 5 (4)
          ['F5', 1, 3, 94], ['A5', 1, 5, 98], ['F5', 0.5, 3, 92], ['E5', 0.5, 2, 88], ['D5', 1, 1, 86],
          // Bar 6 (4)
          ['E5', 1, 3, 94], ['A5', 1, 5, 98], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['C5', 1, 1, 86],
          // Bar 7 (4)
          ['B4', 1, 2, 88], ['E5', 1, 4, 94], ['B4', 0.5, 2, 88], ['C5', 0.5, 3, 90], ['D5', 1, 4, 92],
          // Bar 8 (4)
          ['C5', 1, 3, 90], ['B4', 1, 2, 86], ['A4', 2, 1, 88],
        ],
      },

      // 8 bars = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'tango',
        chords: [
          ['Am', 4],
          ['Am/G', 4],
          ['Fmaj7', 4],
          ['E7', 4],
          ['Dm', 4],
          ['Am/E', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E4', 0.5, 1, 84], ['A4', 0.5, 2, 86], ['B4', 0.5, 3, 88], ['C5', 0.5, 4, 92], ['A4', 1, 2, 88], ['E5', 0.5, 5, 92], ['C5', 0.5, 3, 88],
          // Bar 2 (4)
          ['A4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['C5', 0.5, 3, 90], ['E5', 0.5, 5, 94], ['C5', 1, 3, 88], ['B4', 0.5, 2, 84], ['A4', 0.5, 1, 82],
          // Bar 3 (4)
          ['C5', 0.75, 3, 90], ['B4', 0.25, 2, 86], ['A4', 1, 1, 84], ['C5', 0.75, 3, 90], ['D5', 0.25, 4, 88], ['E5', 1, 5, 94],
          // Bar 4 (4)
          ['E5', 0.5, 4, 92], ['F5', 0.5, 5, 94], ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 88], ['B4', 1, 2, 86], ['G#4', 0.5, 1, 82], ['B4', 0.5, 2, 86],
          // Bar 5 (4)
          ['F5', 1.5, 5, 96], ['E5', 0.5, 4, 92], ['D5', 1, 3, 90], ['A4', 0.5, 1, 84], ['D5', 0.5, 3, 88],
          // Bar 6 (4)
          ['E5', 1.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 1, 2, 88], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88],
          // Bar 7 (4)
          ['B4', 0.5, 1, 86], ['E5', 0.5, 4, 92], ['D5', 0.5, 3, 90], ['B4', 0.5, 1, 86], ['G#4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['E5', 1, 5, 94],
          // Bar 8 (4)
          ['C5', 1, 3, 92], ['B4', 0.5, 2, 88], ['G#4', 0.5, 1, 84], ['A4', 2, 2, 90],
        ],
      },

      // 8 bars = 32 beats
      bridge: {
        label: 'Mostek (w C-dur)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['Dm', 4],
          ['B7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (4)
          ['G4', 1, 1, 84], ['C5', 1, 3, 88], ['E5', 1.5, 5, 92], ['D5', 0.5, 4, 88],
          // Bar 2 (4)
          ['D5', 1.5, 4, 90], ['C5', 0.5, 3, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 82],
          // Bar 3 (4)
          ['A4', 1, 1, 84], ['C5', 1, 3, 88], ['E5', 1.5, 5, 94], ['C5', 0.5, 3, 88],
          // Bar 4 (4)
          ['B4', 1.5, 2, 88], ['G4', 0.5, 1, 82], ['B4', 1, 2, 86], ['E5', 1, 5, 92],
          // Bar 5 (4)
          ['F5', 1.5, 5, 96], ['E5', 0.5, 4, 92], ['C5', 1, 2, 88], ['A4', 1, 1, 84],
          // Bar 6 (4)
          ['D5', 1, 3, 90], ['F5', 1, 5, 96], ['E5', 1, 4, 92], ['D5', 1, 3, 88],
          // Bar 7 (4)
          ['D#5', 1.5, 3, 94], ['B4', 0.5, 1, 88], ['F#5', 1, 5, 96], ['D#5', 1, 3, 92],
          // Bar 8 (4)
          ['E5', 1, 4, 96], ['D5', 0.5, 3, 92], ['B4', 0.5, 2, 88], ['G#4', 1, 1, 86], ['E5', 1, 5, 96],
        ],
      },

      // 8 bars = 32 beats
      solo: {
        label: 'Solo koncertowe (tarantella)',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['A4', 0.5, 1, 88], ['C5', 0.5, 2, 90], ['E5', 0.5, 4, 94], ['A5', 0.5, 5, 98], ['G#5', 0.25, 4, 92], ['A5', 0.25, 5, 96], ['E5', 0.5, 3, 90], ['C5', 0.5, 2, 86], ['E5', 0.5, 3, 90],
          // Bar 2 (4)
          ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['A4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['F5', 0.5, 4, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 90],
          // Bar 3 (4)
          ['D5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88],
          // Bar 4 (4)
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['C6', 0.5, 5, 100], ['B5', 0.25, 4, 96], ['A5', 0.25, 3, 92], ['G5', 0.5, 2, 90], ['E5', 0.5, 1, 86], ['G5', 0.5, 3, 92],
          // Bar 5 (4)
          ['A5', 0.5, 4, 98], ['F5', 0.5, 2, 92], ['C5', 0.5, 1, 86], ['F5', 0.5, 2, 92], ['A5', 0.5, 4, 98], ['C6', 0.5, 5, 102], ['A5', 0.5, 4, 96], ['F5', 0.5, 2, 92],
          // Bar 6 (4)
          ['D5', 0.5, 1, 90], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 98], ['D6', 0.5, 5, 102], ['C6', 0.5, 4, 96], ['B5', 0.5, 3, 94], ['A5', 0.5, 2, 92], ['F5', 0.5, 1, 88],
          // Bar 7 (4)
          ['E5', 0.5, 2, 94], ['G#5', 0.5, 3, 98], ['B5', 0.5, 4, 100], ['E6', 0.5, 5, 104], ['D6', 0.25, 4, 98], ['C6', 0.25, 3, 94], ['B5', 0.25, 2, 92], ['A5', 0.25, 1, 90], ['G#5', 0.5, 2, 94], ['E5', 0.5, 1, 90],
          // Bar 8 (4)
          ['A5', 1, 4, 100], ['E5', 0.5, 2, 94], ['C5', 0.5, 1, 88], ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 90], ['E5', 0.5, 3, 94], ['A5', 0.5, 5, 98],
        ],
      },

      // 8 bars = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'stride',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E5', 0.5, 1, 94], ['A5', 0.5, 2, 96], ['B5', 0.5, 3, 98], ['C6', 1, 4, 102], ['A5', 1, 2, 98], ['E5', 0.5, 1, 94],
          // Bar 2 (4)
          ['F5', 0.5, 2, 96], ['A5', 0.5, 3, 98], ['D6', 1, 5, 104], ['C6', 0.5, 4, 98], ['B5', 0.5, 3, 96], ['A5', 1, 2, 94],
          // Bar 3 (4)
          ['E6', 1, 5, 106], ['E6', 1, 5, 104], ['E6', 0.5, 5, 102], ['D6', 0.5, 4, 98], ['C6', 0.5, 3, 96], ['A5', 0.5, 2, 94],
          // Bar 4 (4)
          ['B5', 1, 3, 98], ['G#5', 0.5, 2, 94], ['B5', 0.5, 3, 96], ['E6', 1, 5, 104], ['D6', 0.5, 4, 98], ['B5', 0.5, 2, 94],
          // Bar 5 (4)
          ['C6', 0.5, 3, 100], ['B5', 0.5, 2, 96], ['A5', 0.5, 1, 94], ['C6', 0.5, 3, 100], ['E6', 1, 5, 106], ['C6', 1, 3, 100],
          // Bar 6 (4)
          ['F6', 2, 5, 108], ['E6', 0.5, 4, 102], ['D6', 0.5, 3, 98], ['C6', 0.5, 2, 96], ['A5', 0.5, 1, 92],
          // Bar 7 (4)
          ['B5', 1, 2, 98], ['E6', 1, 5, 106], ['B5', 1, 2, 98], ['C6', 0.5, 3, 100], ['D6', 0.5, 4, 102],
          // Bar 8 (4)
          ['C6', 1, 3, 102], ['B5', 1, 2, 98], ['A5', 2, 1, 104],
        ],
      },

      // 4 bars = 16 beats
      outro: {
        label: 'Koda koncertowa',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['Am/E', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['F5', 1.5, 5, 96], ['E5', 0.5, 4, 92], ['D5', 1, 3, 90], ['A4', 1, 1, 86],
          // Bar 2 (4)
          ['C5', 1.5, 3, 94], ['B4', 0.5, 2, 90], ['A4', 1, 1, 88], ['E5', 1, 5, 96],
          // Bar 3 (4)
          ['B4', 1, 2, 92], ['E5', 1, 5, 98], ['G#4', 1, 1, 90], ['B4', 1, 2, 94],
          // Bar 4 (4)
          ['A4', 1, 1, 96], ['C5', 0.5, 2, 94], ['E5', 0.5, 3, 98], ['A5', 2, 5, 106],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Tradycyjna — Dom Wschodzącego Słońca (House of the Rising Sun, a-moll, 6/8)
  // ═══════════════════════════════════════════════════════════════════════════
  'house-rising-sun': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 96, 2: 104, 3: 110, 4: 116, 5: 122 },
    tierDescriptions: {
      1: 'Kultowa melodia główna w kołyszącym metrum 6/8 z pojedynczym basem na początek taktu.',
      2: 'Rozpoznawalny wstęp arpeggio oraz pełna melodia główna z równym akompaniamentem Am–C–D–F–E.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, echem w kodzie i ciepłymi dwudźwiękami.',
      4: 'Pełna ballada folk-rockowa z dramatycznym mostkiem, rozwiniętą wariacją i wysokim finałem.',
      5: 'Wersja koncertowa z wirtuozowskim solem organowym, oktawami i pełnymi akordami w 6/8.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Melodia główna (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'intro', label: 'Wstęp arpeggio', intensity: 0 },
        { part: 'verse1', label: 'Melodia główna', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp arpeggio', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Zwrotka 2 (refren)', intensity: 2 },
        { part: 'outro', label: 'Koda arpeggio', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp arpeggio', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Zwrotka 2 (refren)', intensity: 2 },
        { part: 'verse2', label: 'Wariacja figuracyjna', intensity: 2 },
        { part: 'bridge', label: 'Mostek dramatyczny', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał kulminacyjny', intensity: 3 },
        { part: 'outro', label: 'Koda arpeggio', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Zwrotka 2 (refren)', intensity: 2 },
        { part: 'solo', label: 'Solo organowe (6/8)', intensity: 3 },
        { part: 'verse2', label: 'Wariacja figuracyjna', intensity: 2 },
        { part: 'bridge', label: 'Mostek dramatyczny', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 8 bars of 6/8 (3 beats each) = 24 beats
      intro: {
        label: 'Wstęp arpeggio',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['E', 3],
          ['Am', 3],
          ['E7', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A4', 0.5, 1, 74], ['C5', 0.5, 2, 76], ['E5', 0.5, 4, 80], ['A5', 0.5, 5, 84], ['E5', 0.5, 4, 78], ['C5', 0.5, 2, 74],
          // Bar 2 (3)
          ['G4', 0.5, 1, 74], ['C5', 0.5, 2, 76], ['E5', 0.5, 4, 80], ['G5', 0.5, 5, 84], ['E5', 0.5, 4, 78], ['C5', 0.5, 2, 74],
          // Bar 3 (3)
          ['A4', 0.5, 1, 74], ['D5', 0.5, 2, 76], ['F#5', 0.5, 4, 80], ['A5', 0.5, 5, 84], ['F#5', 0.5, 4, 78], ['D5', 0.5, 2, 74],
          // Bar 4 (3)
          ['A4', 0.5, 1, 74], ['C5', 0.5, 2, 76], ['F5', 0.5, 4, 80], ['A5', 0.5, 5, 84], ['F5', 0.5, 4, 78], ['C5', 0.5, 2, 74],
          // Bar 5 (3)
          ['A4', 0.5, 1, 74], ['C5', 0.5, 2, 76], ['E5', 0.5, 4, 80], ['A5', 0.5, 5, 84], ['E5', 0.5, 4, 78], ['C5', 0.5, 2, 74],
          // Bar 6 (3)
          ['G#4', 0.5, 1, 74], ['B4', 0.5, 2, 76], ['E5', 0.5, 4, 80], ['G#5', 0.5, 5, 84], ['E5', 0.5, 4, 78], ['B4', 0.5, 2, 74],
          // Bar 7 (3)
          ['A4', 0.5, 1, 74], ['C5', 0.5, 2, 76], ['E5', 0.5, 4, 80], ['A5', 0.5, 5, 84], ['E5', 0.5, 4, 78], ['C5', 0.5, 2, 74],
          // Bar 8 (3)
          ['E5', 2.5, 4, 82], ['E4', 0.5, 1, 74],
        ],
      },

      // 16 bars of 6/8 (3 beats each) = 48 beats (canonical base main melody)
      verse1: {
        label: 'Melodia główna',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['C', 3],
          ['E', 3],
          ['E7', 3],
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['E', 3],
          ['Am', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A4', 1.5, 2], ['A4', 1, 2], ['B4', 0.5, 3],
          // Bar 2 (3)
          ['C5', 1.5, 4], ['E5', 1, 5], ['D5', 0.5, 4],
          // Bar 3 (3)
          ['D5', 1.5, 4], ['A4', 1.5, 1],
          // Bar 4 (3)
          ['A5', 2, 5], ['A5', 0.5, 5], ['A5', 0.5, 5],
          // Bar 5 (3)
          ['A5', 1.5, 5], ['G5', 1, 4], ['E5', 0.5, 2],
          // Bar 6 (3)
          ['E5', 2, 2], ['E5', 0.5, 2], ['E5', 0.5, 2],
          // Bar 7 (3)
          ['E5', 2.5, 2], ['E5', 0.5, 2],
          // Bar 8 (3)
          ['E5', 2, 2], ['E5', 0.5, 2], ['G5', 0.5, 4],
          // Bar 9 (3)
          ['A5', 1.5, 5], ['A5', 1, 5], ['G5', 0.5, 4],
          // Bar 10 (3)
          ['E5', 1.5, 2], ['C5', 1, 1], ['E5', 0.5, 3],
          // Bar 11 (3)
          ['D5', 1.5, 2], ['D5', 1, 2], ['C5', 0.5, 1],
          // Bar 12 (3)
          ['A4', 2, 1], ['A4', 0.5, 1], ['A4', 0.5, 1],
          // Bar 13 (3)
          ['C5', 1.5, 3], ['C5', 1, 3], ['A4', 0.5, 1],
          // Bar 14 (3)
          ['B4', 1.5, 2], ['G#4', 1, 1], ['E4', 0.5, 1],
          // Bar 15 (3)
          ['A4', 3, 2],
          // Bar 16 (3)
          ['A4', 3, 2],
        ],
      },

      // 16 bars of 6/8 = 48 beats
      chorus1: {
        label: 'Zwrotka 2 (refren)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['C', 3],
          ['E', 3],
          ['E7', 3],
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['E7', 3],
          ['Am', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A4', 1, 1, 86], ['C5', 1, 2, 88], ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 86],
          // Bar 2 (3)
          ['C5', 1.5, 2, 90], ['E5', 1, 4, 94], ['G5', 0.5, 5, 96],
          // Bar 3 (3)
          ['F#5', 1.5, 4, 94], ['D5', 1, 2, 88], ['A4', 0.5, 1, 84],
          // Bar 4 (3)
          ['A5', 1.5, 5, 98], ['F5', 1, 3, 92], ['C5', 0.5, 1, 86],
          // Bar 5 (3)
          ['A5', 1, 5, 98], ['G5', 0.5, 4, 92], ['E5', 1, 2, 90], ['C5', 0.5, 1, 86],
          // Bar 6 (3)
          ['E5', 1.5, 3, 92], ['G5', 1, 5, 96], ['E5', 0.5, 3, 90],
          // Bar 7 (3)
          ['E5', 2, 3, 94], ['B4', 0.5, 1, 86], ['E5', 0.5, 3, 90],
          // Bar 8 (3)
          ['G#5', 1.5, 5, 98], ['E5', 1, 3, 92], ['G5', 0.5, 4, 94],
          // Bar 9 (3)
          ['A5', 1.5, 5, 100], ['E5', 1, 2, 92], ['G5', 0.5, 4, 94],
          // Bar 10 (3)
          ['E5', 1.5, 3, 92], ['C5', 1, 1, 86], ['E5', 0.5, 3, 90],
          // Bar 11 (3)
          ['F#5', 1, 4, 94], ['D5', 1, 2, 90], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84],
          // Bar 12 (3)
          ['A4', 1.5, 1, 88], ['C5', 1, 2, 90], ['F5', 0.5, 5, 94],
          // Bar 13 (3)
          ['E5', 1.5, 4, 94], ['C5', 1, 2, 88], ['A4', 0.5, 1, 84],
          // Bar 14 (3)
          ['B4', 1, 2, 88], ['G#4', 1, 1, 84], ['B4', 0.5, 2, 86], ['E5', 0.5, 5, 92],
          // Bar 15 (3)
          ['A4', 1.5, 1, 88], ['C5', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['A5', 0.5, 5, 96],
          // Bar 16 (3)
          ['E5', 1.5, 3, 90], ['C5', 1, 2, 86], ['A4', 0.5, 1, 82],
        ],
      },

      // 8 bars of 6/8 = 24 beats
      verse2: {
        label: 'Wariacja figuracyjna',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['E', 3],
          ['Am', 3],
          ['E7', 3],
        ],
        right: [
          // Bar 1 (3)
          ['E5', 1, 4, 90], ['C5', 0.5, 2, 84], ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 0.5, 4, 90],
          // Bar 2 (3)
          ['G5', 1, 5, 94], ['E5', 0.5, 3, 88], ['C5', 0.5, 1, 84], ['E5', 0.5, 3, 88], ['G5', 0.5, 5, 92],
          // Bar 3 (3)
          ['F#5', 1, 4, 94], ['D5', 0.5, 2, 88], ['A4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['F#5', 0.5, 4, 92],
          // Bar 4 (3)
          ['A5', 1.5, 5, 96], ['F5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['F5', 0.5, 3, 90],
          // Bar 5 (3)
          ['E5', 1, 3, 92], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86],
          // Bar 6 (3)
          ['B4', 1, 2, 88], ['E5', 0.5, 4, 92], ['G#5', 0.5, 5, 96], ['E5', 0.5, 4, 90], ['B4', 0.5, 2, 86],
          // Bar 7 (3)
          ['C5', 1, 2, 90], ['E5', 0.5, 3, 92], ['A5', 1, 5, 98], ['E5', 0.5, 3, 90],
          // Bar 8 (3)
          ['G#5', 1.5, 5, 96], ['E5', 1, 3, 90], ['B4', 0.5, 1, 86],
        ],
      },

      // 8 bars of 6/8 = 24 beats
      bridge: {
        label: 'Mostek dramatyczny',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['C', 3],
          ['G', 3],
          ['Am', 3],
          ['Dm', 3],
          ['Am/E', 3],
          ['B7', 3],
          ['E7', 3],
        ],
        right: [
          // Bar 1 (3)
          ['F5', 1.5, 4, 94], ['E5', 0.5, 3, 90], ['C5', 1, 1, 86],
          // Bar 2 (3)
          ['E5', 1.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 1, 2, 86],
          // Bar 3 (3)
          ['D5', 1, 3, 92], ['G5', 1, 5, 96], ['B4', 1, 1, 86],
          // Bar 4 (3)
          ['C5', 1.5, 2, 90], ['E5', 0.5, 4, 94], ['A5', 1, 5, 98],
          // Bar 5 (3)
          ['A5', 1, 5, 98], ['F5', 1, 3, 92], ['D5', 1, 1, 88],
          // Bar 6 (3)
          ['E5', 1.5, 4, 94], ['C5', 0.5, 2, 88], ['A4', 1, 1, 86],
          // Bar 7 (3)
          ['B4', 1, 1, 90], ['D#5', 1, 3, 94], ['F#5', 1, 5, 98],
          // Bar 8 (3)
          ['G#5', 1.5, 5, 100], ['E5', 1, 3, 94], ['D5', 0.5, 2, 90],
        ],
      },

      // 8 bars of 6/8 = 24 beats
      solo: {
        label: 'Solo organowe (6/8)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['E7', 3],
          ['Am', 3],
          ['E7', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A4', 0.5, 1, 92], ['C5', 0.5, 2, 94], ['E5', 0.5, 3, 96], ['A5', 0.5, 5, 102], ['G5', 0.5, 4, 98], ['E5', 0.5, 3, 94],
          // Bar 2 (3)
          ['G5', 0.5, 4, 98], ['E5', 0.5, 2, 94], ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['C6', 0.5, 5, 104],
          // Bar 3 (3)
          ['A5', 0.5, 4, 100], ['F#5', 0.5, 3, 96], ['D5', 0.5, 1, 90], ['F#5', 0.5, 3, 96], ['A5', 0.5, 4, 100], ['D6', 0.5, 5, 106],
          // Bar 4 (3)
          ['C6', 0.5, 5, 104], ['A5', 0.5, 4, 100], ['F5', 0.5, 2, 94], ['C5', 0.5, 1, 90], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 100],
          // Bar 5 (3)
          ['E5', 0.5, 2, 94], ['D#5', 0.5, 1, 92], ['E5', 0.5, 2, 96], ['A5', 0.5, 5, 104], ['G5', 0.5, 4, 98], ['E5', 0.5, 2, 94],
          // Bar 6 (3)
          ['G#5', 0.5, 4, 100], ['E5', 0.5, 2, 94], ['B4', 0.5, 1, 90], ['D5', 0.5, 2, 94], ['E5', 0.5, 3, 98], ['G#5', 0.5, 5, 104],
          // Bar 7 (3)
          ['A5', 0.5, 5, 104], ['E5', 0.5, 3, 96], ['C5', 0.5, 1, 92], ['E5', 0.5, 2, 96], ['A5', 0.5, 4, 102], ['C6', 0.5, 5, 106],
          // Bar 8 (3)
          ['B5', 1, 5, 104], ['G#5', 0.5, 4, 98], ['E5', 0.5, 2, 94], ['B4', 0.5, 1, 90], ['E5', 0.5, 3, 94],
        ],
      },

      // 8 bars of 6/8 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['C', 3],
          ['D', 3],
          ['F', 3],
          ['Am', 3],
          ['E7', 3],
          ['Am', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A5', 1.5, 2, 100], ['A5', 1, 2, 98], ['B5', 0.5, 3, 100],
          // Bar 2 (3)
          ['C6', 1.5, 4, 104], ['E6', 1, 5, 108], ['D6', 0.5, 4, 102],
          // Bar 3 (3)
          ['D6', 1.5, 4, 104], ['A5', 1, 1, 98], ['F#5', 0.5, 2, 96],
          // Bar 4 (3)
          ['A5', 2, 3, 102], ['C6', 0.5, 4, 102], ['A5', 0.5, 3, 98],
          // Bar 5 (3)
          ['E6', 1.5, 5, 108], ['C6', 1, 3, 102], ['A5', 0.5, 1, 96],
          // Bar 6 (3)
          ['B5', 1.5, 3, 102], ['G#5', 1, 2, 98], ['E5', 0.5, 1, 94],
          // Bar 7 (3)
          ['A5', 2, 2, 104], ['E5', 0.5, 1, 94], ['C5', 0.5, 1, 90],
          // Bar 8 (3)
          ['A5', 3, 5, 106],
        ],
      },

      // 8 bars of 6/8 = 24 beats
      outro: {
        label: 'Koda koncertowa',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['F', 3],
          ['Am', 3],
          ['F', 3],
          ['Am', 3],
          ['E7', 3],
          ['Am', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 0.5, 4, 88], ['A5', 0.5, 5, 92], ['E5', 0.5, 4, 86], ['C5', 0.5, 2, 80],
          // Bar 2 (3)
          ['A4', 0.5, 1, 80], ['C5', 0.5, 2, 82], ['F5', 0.5, 4, 86], ['A5', 0.5, 5, 90], ['F5', 0.5, 4, 84], ['C5', 0.5, 2, 78],
          // Bar 3 (3)
          ['A4', 0.5, 1, 78], ['C5', 0.5, 2, 80], ['E5', 0.5, 4, 84], ['A5', 0.5, 5, 88], ['E5', 0.5, 4, 82], ['C5', 0.5, 2, 76],
          // Bar 4 (3)
          ['A4', 0.5, 1, 76], ['C5', 0.5, 2, 78], ['F5', 0.5, 4, 82], ['A5', 0.5, 5, 86], ['F5', 0.5, 4, 80], ['C5', 0.5, 2, 74],
          // Bar 5 (3)
          ['A4', 0.5, 1, 76], ['C5', 0.5, 2, 78], ['E5', 1, 4, 82], ['C5', 1, 2, 76],
          // Bar 6 (3)
          ['G#4', 1, 1, 76], ['B4', 1, 2, 78], ['E5', 1, 5, 82],
          // Bar 7 (3)
          ['E5', 1, 4, 80], ['C5', 1, 2, 76], ['A4', 1, 1, 74],
          // Bar 8 (3)
          ['A4', 3, 1, 76],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Tradycyjna angielska — Scarborough Fair (d-moll dorycka, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'scarborough-fair': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 76, 2: 84, 3: 88, 4: 92, 5: 96 },
    tierDescriptions: {
      1: 'Spokojny fragment pierwszej frazy „Scarborough Fair” w skali doryckiej (3/4) z pojedynczym basem.',
      2: 'Pełny tradycyjny temat angielskiej ballady z klasycznym akompaniamentem walcowym Dm–C–G–Am.',
      3: 'Rozszerzona wersja ze wstępem lutniowym, drugą zwrotką, kodą i śpiewnymi dwudźwiękami.',
      4: 'Pełna ballada dorycka z kontrapunktowym mostkiem i podniosłym finałem w wyższym rejestrze.',
      5: 'Wersja koncertowa z harfowym interludium, oktawowym finałem i pełnym akompaniamentem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Scarborough Fair (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Temat — część A', intensity: 1 },
        { part: 'chorus1', label: 'Temat — część B', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp lutniowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1 (część A)', intensity: 1 },
        { part: 'chorus1', label: 'Zwrotka 1 (część B)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda dorycka', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp lutniowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1 (część A)', intensity: 1 },
        { part: 'chorus1', label: 'Zwrotka 1 (część B)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Wariacja dorycka)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał ballady', intensity: 3 },
        { part: 'outro', label: 'Koda dorycka', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1 (część A)', intensity: 1 },
        { part: 'chorus1', label: 'Zwrotka 1 (część B)', intensity: 2 },
        { part: 'solo', label: 'Interludium harfowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Wariacja dorycka)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 8 bars of 3/4 = 24 beats
      intro: {
        label: 'Wstęp lutniowy',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['C', 3],
          ['G', 3],
          ['Dm', 3],
          ['F', 3],
          ['C', 3],
          ['Am', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          ['D4', 0.5, 1, 70], ['A4', 0.5, 3, 74], ['F5', 0.5, 5, 78], ['E5', 0.5, 4, 76], ['D5', 0.5, 3, 74], ['A4', 0.5, 2, 72],
          // Bar 2 (3)
          ['C4', 0.5, 1, 70], ['G4', 0.5, 2, 74], ['E5', 0.5, 5, 78], ['D5', 0.5, 4, 76], ['C5', 0.5, 3, 74], ['G4', 0.5, 2, 72],
          // Bar 3 (3)
          ['G4', 0.5, 1, 72], ['B4', 0.5, 2, 76], ['D5', 1, 4, 80], ['B4', 0.5, 2, 74], ['G4', 0.5, 1, 72],
          // Bar 4 (3)
          ['A4', 1.5, 3, 78], ['F4', 0.5, 2, 74], ['D4', 1, 1, 70],
          // Bar 5 (3)
          ['F4', 0.5, 1, 72], ['A4', 0.5, 2, 74], ['C5', 1, 4, 78], ['A4', 0.5, 2, 74], ['F4', 0.5, 1, 72],
          // Bar 6 (3)
          ['E4', 0.5, 1, 72], ['G4', 0.5, 2, 74], ['C5', 1, 5, 78], ['G4', 0.5, 2, 74], ['E4', 0.5, 1, 72],
          // Bar 7 (3)
          ['A4', 1, 3, 76], ['E4', 1, 1, 72], ['G4', 1, 2, 74],
          // Bar 8 (3)
          ['F4', 1, 2, 74], ['E4', 1, 1, 72], ['D4', 1, 1, 70],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base bars 1–8)
      verse1: {
        label: 'Temat — część A',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['Dm', 3],
          ['C', 3],
          ['Dm', 3],
          ['F', 3],
          ['Dm', 3],
          ['G', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 1 (3)
          ['D4', 2, 1], ['D4', 1, 1],
          // Bar 2 (3)
          ['A4', 2, 4], ['A4', 1, 4],
          // Bar 3 (3)
          ['E4', 1.5, 2], ['F4', 0.5, 3], ['E4', 1, 2],
          // Bar 4 (3)
          ['D4', 3, 1],
          // Bar 5 (3)
          [null, 1], ['A4', 1, 2], ['C5', 1, 3],
          // Bar 6 (3)
          ['D5', 2, 4], ['C5', 1, 3],
          // Bar 7 (3)
          ['A4', 1, 2], ['B4', 1, 3], ['G4', 1, 1],
          // Bar 8 (3)
          ['A4', 3, 2],
        ],
      },

      // 10 bars of 3/4 = 30 beats (canonical base bars 9–18)
      chorus1: {
        label: 'Temat — część B',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['Dm', 3],
          ['F', 3],
          ['C', 3],
          ['C', 3],
          ['Dm', 3],
          ['C', 3],
          ['C', 3],
          ['Dm', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          [null, 2], ['D5', 1, 5],
          // Bar 2 (3)
          ['D5', 2, 5], ['D5', 1, 5],
          // Bar 3 (3)
          ['C5', 2, 4], ['A4', 1, 2],
          // Bar 4 (3)
          ['A4', 1, 2], ['G4', 1, 1], ['F4', 1, 2],
          // Bar 5 (3)
          ['E4', 2, 1], ['C4', 1, 1],
          // Bar 6 (3)
          ['D4', 2, 2], ['A4', 1, 5],
          // Bar 7 (3)
          ['G4', 2, 4], ['F4', 1, 3],
          // Bar 8 (3)
          ['E4', 1, 2], ['D4', 1, 1], ['C4', 1, 1],
          // Bars 9–10 (6)
          ['D4', 6, 2],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['Am', 3],
          ['C', 3],
          ['Dm', 3],
          ['F', 3],
          ['G/B', 3],
          ['C', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          ['D4', 1.5, 1, 80], ['F4', 0.5, 2, 82], ['A4', 1, 4, 86],
          // Bar 2 (3)
          ['A4', 1, 3, 86], ['E5', 1, 5, 90], ['C5', 0.5, 4, 86], ['A4', 0.5, 2, 82],
          // Bar 3 (3)
          ['G4', 1.5, 2, 84], ['F4', 0.5, 1, 80], ['E4', 0.5, 1, 78], ['G4', 0.5, 2, 82],
          // Bar 4 (3)
          ['F4', 1.5, 2, 84], ['E4', 0.5, 1, 80], ['D4', 1, 1, 78],
          // Bar 5 (3)
          ['A4', 1, 2, 84], ['C5', 1, 3, 88], ['F5', 1, 5, 92],
          // Bar 6 (3)
          ['D5', 1.5, 4, 90], ['B4', 0.5, 2, 86], ['G4', 1, 1, 82],
          // Bar 7 (3)
          ['C5', 1, 3, 88], ['G4', 1, 1, 82], ['E4', 1, 1, 80],
          // Bar 8 (3)
          ['D4', 2, 1, 82], ['A4', 1, 4, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Wariacja dorycka)',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['G', 3],
          ['C', 3],
          ['Am', 3],
          ['Dm', 3],
          ['G', 3],
          ['Am', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          ['A4', 1, 1, 84], ['C5', 1, 2, 88], ['F5', 1, 5, 94],
          // Bar 2 (3)
          ['D5', 1.5, 4, 92], ['B4', 0.5, 2, 86], ['G4', 1, 1, 82],
          // Bar 3 (3)
          ['E5', 1.5, 5, 94], ['D5', 0.5, 4, 90], ['C5', 1, 3, 86],
          // Bar 4 (3)
          ['C5', 1, 3, 88], ['B4', 1, 2, 84], ['A4', 1, 1, 82],
          // Bar 5 (3)
          ['D5', 1.5, 4, 92], ['C5', 0.5, 3, 88], ['A4', 1, 2, 84],
          // Bar 6 (3)
          ['B4', 1, 2, 86], ['D5', 1, 4, 92], ['G5', 1, 5, 96],
          // Bar 7 (3)
          ['E5', 1.5, 4, 94], ['C5', 0.5, 2, 88], ['A4', 1, 1, 84],
          // Bar 8 (3)
          ['F4', 1, 2, 82], ['E4', 1, 1, 80], ['D4', 1, 1, 78],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium harfowe',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['C/E', 3],
          ['F', 3],
          ['G', 3],
          ['Dm', 3],
          ['C', 3],
          ['Am7', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          ['D5', 0.5, 1, 86], ['F5', 0.5, 2, 88], ['A5', 0.5, 4, 92], ['D6', 0.5, 5, 96], ['A5', 0.5, 4, 90], ['F5', 0.5, 2, 86],
          // Bar 2 (3)
          ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['C6', 0.5, 5, 96], ['G5', 0.5, 4, 90], ['E5', 0.5, 2, 86], ['C5', 0.5, 1, 82],
          // Bar 3 (3)
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['F5', 0.5, 4, 92], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 88],
          // Bar 4 (3)
          ['G5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96],
          // Bar 5 (3)
          ['A5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96],
          // Bar 6 (3)
          ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94],
          // Bar 7 (3)
          ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 86], ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94],
          // Bar 8 (3)
          ['F5', 1, 4, 92], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 84], ['A4', 1, 1, 82],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['C', 3],
          ['F', 3],
          ['G', 3],
          ['Dm', 3],
          ['C', 3],
          ['Dm', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          ['D5', 2, 1, 92], ['D5', 1, 1, 90],
          // Bar 2 (3)
          ['A5', 2, 5, 98], ['A5', 1, 5, 96],
          // Bar 3 (3)
          ['E5', 1.5, 2, 92], ['F5', 0.5, 3, 94], ['E5', 1, 2, 90],
          // Bar 4 (3)
          ['D5', 1, 1, 90], ['G5', 1, 3, 94], ['B5', 1, 5, 98],
          // Bar 5 (3)
          ['A5', 1.5, 4, 98], ['F5', 0.5, 2, 92], ['D5', 1, 1, 88],
          // Bar 6 (3)
          ['G5', 1.5, 4, 94], ['F5', 0.5, 3, 90], ['E5', 1, 2, 88],
          // Bar 7 (3)
          ['D5', 1.5, 2, 90], ['C5', 0.5, 1, 86], ['A4', 1, 1, 84],
          // Bar 8 (3)
          ['D5', 3, 3, 94],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda dorycka',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C', 3],
          ['Am', 3],
          ['Dm', 3],
        ],
        right: [
          // Bar 1 (3)
          ['B4', 1.5, 3, 80], ['A4', 0.5, 2, 76], ['G4', 1, 1, 74],
          // Bar 2 (3)
          ['E4', 1.5, 2, 76], ['G4', 0.5, 3, 78], ['C5', 1, 5, 80],
          // Bar 3 (3)
          ['A4', 1.5, 4, 76], ['E4', 0.5, 2, 72], ['C4', 1, 1, 70],
          // Bar 4 (3)
          ['D4', 3, 2, 72],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. Tradycyjna — Korobeiniki / Motyw z Tetrisa (a-moll, 4/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'korobeiniki-tetris': {
    defaultTier: 3,
    style: 'stride',
    tierBpms: { 1: 112, 2: 124, 3: 132, 4: 138, 5: 146 },
    tierDescriptions: {
      1: 'Kultowy motyw główny A z Tetrisa z prostym basem na raz — idealny trening koordynacji.',
      2: 'Pełny klasyczny cykl A–B–A z tanecznym basem akordowym w żywym tempie.',
      3: 'Rozszerzona wersja ze wstępem bałałajkowym, wariacją przyspieszającą i kodą.',
      4: 'Pełny utwór z ikoniczną częścią C (mostkiem półnutowym) oraz finałem w oryginalnym tempie 138 BPM.',
      5: 'Wersja koncertowa z wirtuozowskim solem, oktawami i pełną dynamiką rosyjskiego tańca.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Temat A (motyw główny)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Temat A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B i finał', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp bałałajkowy', intensity: 0 },
        { part: 'verse1', label: 'Temat A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B i finał', intensity: 2 },
        { part: 'verse2', label: 'Wariacja (przyspieszenie)', intensity: 2 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp bałałajkowy', intensity: 0 },
        { part: 'verse1', label: 'Temat A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B i powrót A', intensity: 2 },
        { part: 'verse2', label: 'Wariacja (przyspieszenie)', intensity: 2 },
        { part: 'bridge', label: 'Część C (mostek liryczny)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał (oktawa wyżej)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 1 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Temat A', intensity: 1 },
        { part: 'chorus1', label: 'Temat B i powrót A', intensity: 2 },
        { part: 'bridge', label: 'Część C (mostek liryczny)', intensity: 2 },
        { part: 'solo', label: 'Solo bałałajkowe', intensity: 3 },
        { part: 'verse2', label: 'Wariacja (przyspieszenie)', intensity: 2 },
        { part: 'chorus1', label: 'Powrót tematu B', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 2 },
      ],
    },
    parts: {
      // 4 bars = 16 beats
      intro: {
        label: 'Wstęp bałałajkowy',
        style: 'stride',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['A4', 0.5, 1, 82], ['E5', 0.5, 5, 86], ['C5', 0.5, 2, 82], ['E5', 0.5, 5, 86], ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 1, 5, 88],
          // Bar 2 (4)
          ['D5', 0.5, 2, 84], ['F5', 0.5, 4, 88], ['A5', 0.5, 5, 92], ['F5', 0.5, 4, 88], ['D5', 1, 2, 84], ['A4', 1, 1, 82],
          // Bar 3 (4)
          ['E5', 0.5, 4, 88], ['D5', 0.5, 3, 86], ['B4', 0.5, 2, 84], ['G#4', 0.5, 1, 82], ['B4', 1, 2, 86], ['E5', 1, 5, 90],
          // Bar 4 (4)
          ['C5', 1, 3, 88], ['B4', 0.5, 2, 84], ['A4', 0.5, 1, 82], ['A4', 2, 1, 86],
        ],
      },

      // 4 bars = 16 beats (canonical Temat A)
      verse1: {
        label: 'Temat A',
        style: 'stride',
        chords: [
          ['E7', 4],
          ['Am', 4],
          ['E/G#', 2], ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E5', 1, 5], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['C5', 0.5, 3], ['B4', 0.5, 2],
          // Bar 2 (4)
          ['A4', 1, 1], ['A4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3],
          // Bar 3 (4)
          ['B4', 1.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['E5', 1, 5],
          // Bar 4 (4)
          ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
        ],
      },

      // 8 bars = 32 beats (canonical Temat B + Finał)
      chorus1: {
        label: 'Temat B i powrót A',
        style: 'stride',
        chords: [
          ['Dm', 4],
          ['C', 4],
          ['E7', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['E/G#', 2], ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          [null, 0.5], ['D5', 1, 3], ['F5', 0.5, 5], ['A5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3],
          // Bar 2 (4)
          ['E5', 1.5, 3], ['C5', 0.5, 1], ['E5', 1, 3], ['D5', 0.5, 2], ['C5', 0.5, 1],
          // Bar 3 (4)
          ['B4', 1, 2], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['E5', 1, 5],
          // Bar 4 (4)
          ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
          // Bar 5 (4)
          ['E5', 1, 5], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['C5', 0.5, 3], ['B4', 0.5, 2],
          // Bar 6 (4)
          ['A4', 1, 1], ['A4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3],
          // Bar 7 (4)
          ['B4', 1.5, 2], ['C5', 0.5, 3], ['D5', 1, 4], ['E5', 1, 5],
          // Bar 8 (4)
          ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
        ],
      },

      // 8 bars = 32 beats
      verse2: {
        label: 'Wariacja (przyspieszenie)',
        style: 'rock',
        chords: [
          ['E7', 4],
          ['Am', 4],
          ['E/G#', 2], ['E7', 2],
          ['Am', 4],
          ['Dm', 4],
          ['C', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E5', 0.5, 4, 92], ['G#5', 0.5, 5, 94], ['B4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['D5', 0.5, 3, 92], ['E5', 0.5, 4, 94], ['C5', 0.5, 2, 88], ['B4', 0.5, 1, 86],
          // Bar 2 (4)
          ['A4', 0.5, 1, 88], ['E5', 0.5, 4, 92], ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 90], ['E5', 0.5, 4, 94], ['A5', 0.5, 5, 96], ['D5', 0.5, 3, 90], ['C5', 0.5, 2, 88],
          // Bar 3 (4)
          ['B4', 0.5, 1, 88], ['E5', 0.5, 4, 92], ['B4', 0.5, 1, 88], ['C5', 0.5, 2, 90], ['D5', 1, 3, 94], ['E5', 0.5, 4, 96], ['G#5', 0.5, 5, 98],
          // Bar 4 (4)
          ['C5', 0.5, 2, 90], ['E5', 0.5, 4, 94], ['A4', 1, 1, 88], ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 90], ['E5', 1, 4, 94],
          // Bar 5 (4)
          ['D5', 0.5, 1, 90], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 98], ['D6', 0.5, 5, 102], ['A5', 0.5, 4, 96], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['D5', 0.5, 1, 88],
          // Bar 6 (4)
          ['E5', 0.5, 3, 94], ['G5', 0.5, 5, 98], ['C5', 0.5, 1, 88], ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 96], ['E5', 0.5, 3, 92], ['D5', 0.5, 2, 90], ['C5', 0.5, 1, 88],
          // Bar 7 (4)
          ['B4', 0.5, 1, 90], ['D5', 0.5, 2, 92], ['F5', 0.5, 4, 94], ['E5', 0.5, 3, 92], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 86], ['E5', 1, 4, 96],
          // Bar 8 (4)
          ['C5', 0.5, 2, 92], ['E5', 0.5, 4, 94], ['A4', 1, 1, 90], ['A5', 1, 5, 98], ['E5', 1, 3, 92],
        ],
      },

      // 8 bars = 32 beats (iconic Tetris Part C)
      bridge: {
        label: 'Część C (mostek liryczny)',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E5', 2, 5, 90], ['C5', 2, 3, 86],
          // Bar 2 (4)
          ['D5', 2, 4, 88], ['B4', 2, 2, 84],
          // Bar 3 (4)
          ['C5', 2, 3, 88], ['A4', 2, 1, 84],
          // Bar 4 (4)
          ['G#4', 2, 1, 84], ['B4', 2, 2, 88],
          // Bar 5 (4)
          ['E5', 2, 5, 92], ['C5', 2, 3, 88],
          // Bar 6 (4)
          ['D5', 2, 4, 90], ['B4', 2, 2, 86],
          // Bar 7 (4)
          ['C5', 1, 2, 90], ['E5', 1, 3, 94], ['A5', 2, 5, 98],
          // Bar 8 (4)
          ['G#5', 3, 5, 98], ['E5', 1, 3, 92],
        ],
      },

      // 8 bars = 32 beats
      solo: {
        label: 'Solo bałałajkowe',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['E5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['E5', 0.5, 3, 94], ['C5', 0.5, 2, 90], ['A4', 0.5, 1, 88], ['C5', 0.5, 2, 92], ['E5', 0.5, 3, 96], ['A5', 0.5, 5, 100],
          // Bar 2 (4)
          ['F5', 0.5, 3, 96], ['D5', 0.5, 2, 92], ['A4', 0.5, 1, 88], ['D5', 0.5, 2, 92], ['F5', 0.5, 3, 96], ['A5', 0.5, 5, 100], ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 92],
          // Bar 3 (4)
          ['G5', 0.5, 4, 96], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 92], ['F5', 0.5, 3, 94], ['G5', 0.5, 4, 98], ['B5', 0.5, 5, 102], ['G5', 0.5, 4, 96],
          // Bar 4 (4)
          ['C6', 0.5, 5, 102], ['G5', 0.5, 3, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 98], ['C6', 1, 5, 104],
          // Bar 5 (4)
          ['A5', 0.5, 4, 100], ['F5', 0.5, 2, 94], ['C5', 0.5, 1, 90], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 100], ['C6', 0.5, 5, 104], ['B5', 0.5, 4, 98], ['A5', 0.5, 3, 96],
          // Bar 6 (4)
          ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 100], ['D6', 0.5, 5, 104], ['A5', 0.5, 4, 98], ['F5', 0.5, 2, 94], ['D5', 0.5, 1, 90], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 100],
          // Bar 7 (4)
          ['G#5', 0.5, 3, 98], ['B5', 0.5, 4, 102], ['E6', 0.5, 5, 106], ['D6', 0.5, 4, 100], ['C6', 0.5, 3, 98], ['B5', 0.5, 2, 94], ['A5', 0.5, 1, 92], ['G#5', 0.5, 2, 96],
          // Bar 8 (4)
          ['A5', 0.5, 4, 102], ['E5', 0.5, 2, 96], ['C5', 0.5, 1, 92], ['E5', 0.5, 2, 96], ['A5', 1, 4, 102], ['E5', 1, 2, 96],
        ],
      },

      // 8 bars = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'rock',
        chords: [
          ['Dm', 4],
          ['C', 4],
          ['E7', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['E/G#', 2], ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['D5', 0.5, 1, 96], ['F5', 0.5, 2, 98], ['A5', 1, 4, 102], ['F5', 0.5, 2, 96], ['A5', 0.5, 3, 98], ['D6', 1, 5, 104],
          // Bar 2 (4)
          ['C6', 1.5, 4, 102], ['G5', 0.5, 1, 94], ['C6', 1, 4, 102], ['B5', 0.5, 3, 98], ['A5', 0.5, 2, 96],
          // Bar 3 (4)
          ['G#5', 1, 2, 98], ['B5', 0.5, 3, 100], ['D6', 0.5, 4, 102], ['E6', 1, 5, 106], ['B5', 1, 2, 98],
          // Bar 4 (4)
          ['C6', 1, 3, 102], ['A5', 1, 1, 98], ['E6', 1, 5, 106], ['C6', 1, 3, 100],
          // Bar 5 (4)
          ['E6', 1, 5, 106], ['B5', 0.5, 2, 98], ['C6', 0.5, 3, 100], ['D6', 1, 4, 104], ['C6', 0.5, 3, 100], ['B5', 0.5, 2, 98],
          // Bar 6 (4)
          ['A5', 1, 1, 98], ['A5', 0.5, 1, 96], ['C6', 0.5, 3, 100], ['E6', 1, 5, 106], ['D6', 0.5, 4, 102], ['C6', 0.5, 3, 98],
          // Bar 7 (4)
          ['B5', 1.5, 2, 100], ['C6', 0.5, 3, 102], ['D6', 1, 4, 104], ['E6', 1, 5, 108],
          // Bar 8 (4)
          ['C6', 1, 3, 104], ['A5', 1, 1, 100], ['A5', 2, 1, 106],
        ],
      },

      // 4 bars = 16 beats
      outro: {
        label: 'Koda koncertowa',
        style: 'rock',
        chords: [
          ['Dm', 4],
          ['Am/E', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (4)
          ['D5', 0.5, 1, 94], ['F5', 0.5, 2, 96], ['A5', 1, 4, 100], ['F5', 1, 2, 96], ['D5', 1, 1, 92],
          // Bar 2 (4)
          ['E5', 1, 3, 96], ['C5', 1, 1, 92], ['A5', 1, 5, 102], ['E5', 1, 3, 96],
          // Bar 3 (4)
          ['D5', 0.5, 2, 94], ['B4', 0.5, 1, 90], ['G#4', 0.5, 1, 90], ['B4', 0.5, 2, 94], ['E5', 1, 4, 98], ['G#5', 1, 5, 102],
          // Bar 4 (4)
          ['A5', 1, 5, 104], ['E5', 0.5, 2, 98], ['C5', 0.5, 1, 94], ['A5', 2, 5, 108],
        ],
      },
    },
  },
};
