/**
 * Bespoke full-length, multi-tier (T1–T5) piano arrangement blueprints for Polish Carols Pack 1:
 *  - cicha-noc                (Franz Xaver Gruber — Cicha Noc / Silent Night, C-dur, 3/4)
 *  - lulajze-jezuniu          (Tradycyjna polska kolęda — Lulajże, Jezuniu, C-dur, 3/4)
 *  - wsrod-nocnej-ciszy       (Tradycyjna polska kolęda — Wśród nocnej ciszy, C-dur, 4/4)
 *  - przybiezeli-do-betlejem  (Tradycyjna polska kolęda — Przybieżeli do Betlejem, C-dur, 4/4)
 *
 * All notes are strictly inside the Casio LK-280 61-key range (C2–C7, MIDI 36–96).
 * Every section supplies explicit `chords` + `style` so `arrangementEngine.js` grades both
 * left-hand accompaniment and right-hand chord-tone voicings smoothly from Tier 1 to Tier 5.
 */

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Franz Xaver Gruber — Cicha Noc (Silent Night)
  // ═══════════════════════════════════════════════════════════════════════════
  'cicha-noc': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 66, 2: 74, 3: 78, 4: 80, 5: 84 },
    tierDescriptions: {
      1: 'Spokojny fragment pierwszej zwrotki „Cicha noc” w C-dur (3/4) z pojedynczym basem na raz.',
      2: 'Pełna tradycyjna melodia „Cicha noc, święta noc” z klasycznym akompaniamentem walcowym 3/4.',
      3: 'Rozszerzona aranżacja ze wstępem pastorałkowym, wariacją drugiej zwrotki, kodą i dwudźwiękami.',
      4: 'Pełna wigilijna kolęda z lirycznym mostkiem, podniosłym finałem i bogatą fakturą akordową.',
      5: 'Wersja koncertowa z nastrojowym interludium dzwonkowym, oktawowym finałem i pełnym akompaniamentem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Cicha noc (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Cicha noc', intensity: 1 },
        { part: 'chorus1', label: 'Wszystko śpi', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp pastorałkowy', intensity: 0 },
        { part: 'verse1', label: 'Cicha noc', intensity: 1 },
        { part: 'chorus1', label: 'Wszystko śpi', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Wyciszająca koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp pastorałkowy', intensity: 0 },
        { part: 'verse1', label: 'Cicha noc', intensity: 1 },
        { part: 'chorus1', label: 'Wszystko śpi', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek wigilijny', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał kolędy', intensity: 3 },
        { part: 'outro', label: 'Koda (w blasku świec)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Cicha noc', intensity: 1 },
        { part: 'chorus1', label: 'Wszystko śpi', intensity: 2 },
        { part: 'solo', label: 'Interludium dzwonkowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek wigilijny', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp pastorałkowy',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Fmaj7', 3],
          ['C/G', 3],
          ['G7', 3],
        ],
        right: [
          ['G4', 1, 1, 70], ['C5', 1, 3, 74], ['E5', 1, 5, 78],
          ['D5', 1.5, 4, 76], ['C5', 0.5, 3, 72], ['A4', 1, 2, 70],
          ['G4', 1.5, 1, 72], ['E5', 0.5, 5, 78], ['C5', 1, 3, 74],
          ['D5', 2, 4, 76], ['B4', 1, 2, 70],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 1)
      verse1: {
        label: 'Cicha noc',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['C', 3],
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 1.5, 3], ['A4', 0.5, 4], ['G4', 1, 3],
          ['E4', 3, 1],
          ['G4', 1.5, 3], ['A4', 0.5, 4], ['G4', 1, 3],
          ['E4', 3, 1],
          ['D5', 2, 5], ['D5', 1, 5],
          ['B4', 3, 3],
          ['C5', 2, 4], ['C5', 1, 4],
          ['G4', 3, 1],
        ],
      },

      // 15 bars of 3/4 = 45 beats (canonical base section 2)
      chorus1: {
        label: 'Wszystko śpi',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['F', 3],
          ['C', 3],
          ['C', 3],
          ['F', 3],
          ['F', 3],
          ['C', 3],
          ['C', 3],
          ['G', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
          ['C/G', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A4', 2, 3], ['A4', 1, 3],
          ['C5', 1.5, 5], ['B4', 0.5, 4], ['A4', 1, 3],
          ['G4', 1.5, 2], ['A4', 0.5, 3], ['G4', 1, 2],
          ['E4', 3, 1],
          ['A4', 2, 3], ['A4', 1, 3],
          ['C5', 1.5, 5], ['B4', 0.5, 4], ['A4', 1, 3],
          ['G4', 1.5, 2], ['A4', 0.5, 3], ['G4', 1, 2],
          ['E4', 3, 1],
          ['D5', 2, 4], ['D5', 1, 4],
          ['F5', 1.5, 5], ['D5', 0.5, 4], ['B4', 1, 2],
          ['C5', 3, 3],
          ['E5', 3, 5],
          ['C5', 1.5, 4], ['G4', 0.5, 2], ['E4', 1, 1],
          ['G4', 1.5, 3], ['F4', 0.5, 2], ['D4', 1, 1],
          ['C4', 3, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Cmaj7', 3],
          ['Am', 3],
          ['Em', 3],
          ['G7', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 1, 2, 82], ['A4', 0.5, 3, 84], ['G4', 0.5, 2, 82], ['E4', 1, 1, 80],
          ['E4', 1, 1, 80], ['G4', 1, 2, 84], ['B4', 1, 4, 86],
          ['C5', 1.5, 4, 88], ['B4', 0.5, 3, 84], ['A4', 1, 2, 82],
          ['G4', 1.5, 2, 82], ['E4', 0.5, 1, 78], ['G4', 1, 2, 84],
          ['D5', 1.5, 4, 90], ['E5', 0.5, 5, 92], ['D5', 1, 4, 88],
          ['B4', 1.5, 3, 86], ['A4', 0.5, 2, 82], ['G4', 1, 1, 80],
          ['C5', 1, 3, 88], ['D5', 0.5, 4, 88], ['C5', 0.5, 3, 86], ['G4', 1, 1, 82],
          ['E5', 2, 5, 90], ['C5', 1, 3, 84],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek wigilijny',
        style: 'waltz',
        chords: [
          ['Fmaj7', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['C', 3],
          ['Am', 3],
          ['Dm7', 3],
          ['F', 3],
          ['G7', 3],
        ],
        right: [
          ['A4', 1, 2, 84], ['C5', 1, 3, 88], ['E5', 1, 5, 92],
          ['D5', 1.5, 4, 90], ['C5', 0.5, 3, 86], ['A4', 1, 2, 84],
          ['B4', 1.5, 3, 88], ['A4', 0.5, 2, 84], ['G4', 1, 1, 82],
          ['C5', 1, 3, 88], ['E5', 1, 5, 92], ['G4', 1, 1, 84],
          ['C5', 1.5, 3, 88], ['B4', 0.5, 2, 84], ['A4', 1, 1, 82],
          ['D5', 1, 4, 90], ['F5', 1, 5, 94], ['D5', 1, 4, 88],
          ['C5', 1.5, 3, 88], ['A4', 0.5, 2, 84], ['F4', 1, 1, 80],
          ['G4', 1, 2, 84], ['B4', 1, 3, 88], ['D5', 1, 5, 92],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium dzwonkowe',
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
          ['E5', 0.5, 3, 86], ['G5', 0.5, 5, 90], ['E5', 0.5, 3, 86], ['C5', 0.5, 2, 82], ['G4', 0.5, 1, 78], ['C5', 0.5, 2, 82],
          ['D5', 0.5, 2, 84], ['G5', 0.5, 5, 90], ['D5', 0.5, 2, 84], ['B4', 0.5, 1, 80], ['D5', 0.5, 2, 84], ['G5', 0.5, 5, 90],
          ['E5', 1, 3, 88], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 3, 86], ['C5', 0.5, 1, 82],
          ['B4', 0.5, 1, 82], ['E5', 0.5, 3, 86], ['G5', 0.5, 5, 90], ['E5', 0.5, 3, 86], ['B4', 1, 1, 82],
          ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 86], ['F5', 0.5, 4, 92], ['A5', 0.5, 5, 96], ['F5', 0.5, 4, 90], ['C5', 0.5, 2, 84],
          ['G5', 1, 5, 94], ['E5', 0.5, 3, 88], ['C5', 0.5, 1, 84], ['G5', 1, 5, 92],
          ['F5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84], ['D5', 0.5, 2, 86], ['F5', 0.5, 4, 90],
          ['D5', 1, 3, 88], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 80], ['B4', 0.5, 2, 84], ['D5', 0.5, 3, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['F', 3],
          ['C', 3],
          ['C', 3],
          ['G', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
        ],
        right: [
          ['A5', 2, 5, 96], ['A5', 1, 5, 94],
          ['C6', 1.5, 5, 100], ['B5', 0.5, 4, 96], ['A5', 1, 3, 94],
          ['G5', 1.5, 2, 94], ['A5', 0.5, 3, 96], ['G5', 1, 2, 92],
          ['E5', 2, 1, 90], ['G5', 1, 3, 92],
          ['D5', 2, 2, 92], ['D5', 1, 2, 90],
          ['F5', 1.5, 4, 96], ['D5', 0.5, 2, 92], ['B4', 1, 1, 88],
          ['C5', 2, 2, 94], ['E5', 1, 4, 96],
          ['G5', 1.5, 5, 96], ['E5', 0.5, 3, 90], ['C5', 1, 2, 88],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda (w blasku świec)',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['C/G', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A4', 1.5, 3, 80], ['C5', 0.5, 4, 82], ['A4', 1, 3, 78],
          ['G4', 1.5, 2, 78], ['E4', 0.5, 1, 74], ['G4', 1, 2, 76],
          ['F4', 1.5, 2, 74], ['D4', 0.5, 1, 72], ['B4', 1, 4, 76],
          ['C5', 3, 5, 76],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Tradycyjna polska kolęda — Lulajże, Jezuniu
  // ═══════════════════════════════════════════════════════════════════════════
  'lulajze-jezuniu': {
    defaultTier: 1,
    style: 'waltz',
    tierBpms: { 1: 72, 2: 78, 3: 82, 4: 84, 5: 88 },
    tierDescriptions: {
      1: 'Łagodna melodia zwrotki kołysanki w C-dur (3/4) z pojedynczym basem na pierwszą miarę.',
      2: 'Klasyczna zwrotka i refren „Lulajże, Jezuniu” z delikatnym akompaniamentem walcowym.',
      3: 'Rozszerzona kolęda ze wstępem, drugą zwrotką, zakończeniem i śpiewnymi tercjami.',
      4: 'Pełna kołysanka z chopinowskim mostkiem w a-moll, wysokim refrenem i spokojną kodą.',
      5: 'Koncertowa wersja z lirycznym interludium nokturnowym, oktawami i pełnymi akordami.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Zwrotka (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Lulajże, Jezuniu)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp kołysankowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Lulajże, Jezuniu)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda kołysankowa', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp kołysankowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Lulajże, Jezuniu)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (refleksja w a-moll)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda kołysankowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Lulajże, Jezuniu)', intensity: 2 },
        { part: 'solo', label: 'Interludium nokturnowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (refleksja w a-moll)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp kołysankowy',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Am', 3],
          ['Fmaj7', 3],
          ['G7', 3],
        ],
        right: [
          ['E4', 1, 1, 72], ['G4', 1, 2, 76], ['C5', 1, 4, 80],
          ['B4', 1.5, 4, 78], ['A4', 0.5, 3, 74], ['E4', 1, 1, 70],
          ['F4', 1, 2, 74], ['A4', 1, 4, 78], ['G4', 1, 3, 74],
          ['F4', 1.5, 2, 74], ['E4', 0.5, 1, 70], ['D4', 1, 1, 68],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 1)
      verse1: {
        label: 'Zwrotka',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['E4', 1, 3], ['E4', 1, 3], ['E4', 1, 3],
          ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
          ['F4', 1, 3], ['A4', 1, 5], ['G4', 1, 4],
          ['E4', 1, 3], ['E4', 1, 3], ['E4', 1, 3],
          ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['G4', 1, 5],
          ['F4', 1, 4], ['E4', 2, 3],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 2)
      chorus1: {
        label: 'Refren (Lulajże, Jezuniu)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['Dm', 3],
          ['C', 3],
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 1, 2], ['G4', 1, 2], ['C5', 1, 5],
          ['B4', 1, 4], ['A4', 1, 3], ['G4', 1, 2],
          ['F4', 1, 2], ['F4', 1, 2], ['A4', 1, 4],
          ['G4', 1.5, 3], ['E4', 1.5, 1],
          ['E4', 1, 3], ['E4', 1, 3], ['E4', 1, 3],
          ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['G4', 1, 5],
          ['F4', 0.5, 4], ['E4', 0.5, 3], ['C4', 2, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Em', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['Am', 3],
          ['F', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['E4', 1, 1, 80], ['G4', 0.5, 2, 82], ['A4', 0.5, 3, 84], ['G4', 1, 2, 82],
          ['B4', 1, 4, 86], ['G4', 1, 2, 82], ['E4', 1, 1, 80],
          ['F4', 1, 2, 82], ['D4', 0.5, 1, 78], ['E4', 0.5, 2, 80], ['F4', 1, 3, 84],
          ['A4', 1, 4, 86], ['G4', 1, 3, 84], ['F4', 1, 2, 80],
          ['E4', 1, 1, 82], ['A4', 1, 3, 86], ['C5', 1, 5, 90],
          ['A4', 1.5, 3, 88], ['G4', 0.5, 2, 84], ['F4', 1, 1, 82],
          ['G4', 1, 3, 86], ['F4', 0.5, 2, 82], ['E4', 0.5, 1, 80], ['D4', 1, 1, 78],
          ['E4', 2, 2, 84], ['G4', 1, 4, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (refleksja w a-moll)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['F', 3],
          ['Dm', 3],
          ['E7', 3],
          ['Am', 3],
          ['Dm7', 3],
          ['C/G', 3],
          ['G7', 3],
        ],
        right: [
          ['C5', 1, 3, 84], ['B4', 1, 2, 82], ['A4', 1, 1, 80],
          ['A4', 1.5, 3, 86], ['G4', 0.5, 2, 82], ['F4', 1, 1, 80],
          ['F4', 1, 2, 82], ['A4', 1, 4, 86], ['D5', 1, 5, 90],
          ['B4', 1.5, 3, 88], ['G#4', 0.5, 2, 84], ['E4', 1, 1, 80],
          ['A4', 1, 1, 84], ['C5', 1, 3, 88], ['E5', 1, 5, 92],
          ['D5', 1.5, 4, 90], ['C5', 0.5, 3, 86], ['A4', 1, 2, 84],
          ['G4', 1.5, 2, 84], ['A4', 0.5, 3, 84], ['C5', 1, 4, 88],
          ['B4', 2, 3, 88], ['G4', 1, 1, 82],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium nokturnowe',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['Am', 3],
          ['F', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['C', 3],
          ['G7', 3],
        ],
        right: [
          ['E5', 0.5, 3, 86], ['G5', 0.5, 5, 90], ['F5', 0.5, 4, 88], ['E5', 0.5, 3, 86], ['D5', 0.5, 2, 84], ['C5', 0.5, 1, 82],
          ['D5', 1, 2, 86], ['G5', 0.5, 5, 92], ['F5', 0.5, 4, 88], ['D5', 0.5, 2, 84], ['B4', 0.5, 1, 82],
          ['C5', 0.5, 2, 84], ['E5', 0.5, 3, 88], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 3, 86], ['C5', 0.5, 1, 82],
          ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 86], ['F5', 1, 4, 92], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 84],
          ['D5', 0.5, 2, 86], ['F5', 0.5, 4, 90], ['A5', 0.5, 5, 94], ['F5', 0.5, 4, 90], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 82],
          ['B4', 0.5, 1, 82], ['D5', 0.5, 2, 86], ['G5', 1, 5, 92], ['F5', 0.5, 4, 88], ['D5', 0.5, 2, 84],
          ['E5', 0.5, 3, 88], ['G5', 0.5, 5, 92], ['C6', 0.5, 5, 96], ['G5', 0.5, 3, 90], ['E5', 0.5, 2, 86], ['C5', 0.5, 1, 84],
          ['D5', 1.5, 3, 88], ['C5', 0.5, 2, 84], ['B4', 1, 1, 82],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['Dm7', 3],
          ['C', 3],
          ['C', 3],
          ['F', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['G5', 1, 2, 92], ['G5', 1, 2, 92], ['C6', 1, 5, 98],
          ['B5', 1, 4, 96], ['A5', 1, 3, 94], ['G5', 1, 2, 90],
          ['F5', 1, 2, 90], ['F5', 1, 2, 90], ['A5', 1, 4, 94],
          ['G5', 1.5, 3, 92], ['E5', 1.5, 1, 88],
          ['E5', 1, 2, 88], ['E5', 1, 2, 88], ['E5', 1, 2, 88],
          ['G5', 1, 4, 92], ['F5', 1, 3, 90], ['E5', 1, 2, 88],
          ['F5', 1, 3, 90], ['D5', 1, 1, 86], ['G5', 1, 4, 92],
          ['F5', 0.5, 3, 88], ['E5', 0.5, 2, 86], ['C5', 2, 1, 86],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda kołysankowa',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['C/G', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A4', 1, 3, 78], ['F4', 1, 1, 74], ['A4', 1, 3, 76],
          ['G4', 1, 2, 76], ['E4', 1, 1, 72], ['G4', 1, 2, 74],
          ['F4', 1.5, 3, 74], ['E4', 0.5, 2, 70], ['D4', 1, 1, 68],
          ['C4', 3, 1, 72],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Tradycyjna polska kolęda — Wśród nocnej ciszy
  // ═══════════════════════════════════════════════════════════════════════════
  'wsrod-nocnej-ciszy': {
    defaultTier: 1,
    style: 'ballad',
    tierBpms: { 1: 82, 2: 90, 3: 96, 4: 98, 5: 102 },
    tierDescriptions: {
      1: 'Spokojny fragment zwrotki „Wśród nocnej ciszy” w C-dur na białych klawiszach z prostym basem.',
      2: 'Pełna zwrotka i żywy refren „Czym prędzej się wybierajcie” z równym balladowym basem.',
      3: 'Rozszerzony układ ze wstępem dzwonkowym, drugą zwrotką, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełna kolęda wigilijna z uroczystym mostkiem, wysokim refrenem finałowym i bogatą lewą ręką.',
      5: 'Wersja koncertowa z ósemkowym interludium dzwonkowym, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Wśród nocnej ciszy (fragment)', intensity: 0, maxBeats: 24 },
      ],
      2: [
        { part: 'verse1', label: 'Wśród nocnej ciszy', intensity: 1 },
        { part: 'chorus1', label: 'Czym prędzej się wybierajcie', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (Północ)', intensity: 0 },
        { part: 'verse1', label: 'Wśród nocnej ciszy', intensity: 1 },
        { part: 'chorus1', label: 'Czym prędzej się wybierajcie', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda uroczysta', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (Północ)', intensity: 0 },
        { part: 'verse1', label: 'Wśród nocnej ciszy', intensity: 1 },
        { part: 'chorus1', label: 'Czym prędzej się wybierajcie', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek chorałowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda uroczysta', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Wśród nocnej ciszy', intensity: 1 },
        { part: 'chorus1', label: 'Czym prędzej się wybierajcie', intensity: 2 },
        { part: 'solo', label: 'Interludium dzwonkowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek chorałowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp (Północ)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['Gsus4', 2], ['G7', 2],
        ],
        right: [
          ['G4', 1, 1, 74], ['C5', 1, 3, 78], ['E5', 2, 5, 82],
          ['F5', 1, 5, 82], ['E5', 1, 4, 80], ['C5', 1, 2, 76], ['A4', 1, 1, 74],
          ['D5', 1.5, 4, 80], ['C5', 0.5, 3, 76], ['A4', 1, 2, 74], ['F4', 1, 1, 72],
          ['G4', 2, 2, 76], ['B4', 1, 3, 78], ['D5', 1, 5, 80],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 1)
      verse1: {
        label: 'Wśród nocnej ciszy',
        style: 'ballad',
        chords: [
          ['C', 2], ['F', 2],
          ['C', 2], ['C/E', 2],
          ['Am', 2], ['G', 2],
          ['C', 2], ['G', 2],
          ['C', 2], ['F', 2],
          ['C', 2], ['C/E', 2],
          ['Am', 2], ['G', 2],
          ['C', 4],
        ],
        right: [
          ['G4', 2, 3], ['A4', 1, 4], ['F4', 1, 2],
          ['E4', 2, 1], ['G4', 2, 3],
          ['C5', 1, 4], ['C5', 1, 4], ['D5', 1, 5], ['B4', 1, 3],
          ['C5', 4, 4],
          ['G4', 2, 3], ['A4', 1, 4], ['F4', 1, 2],
          ['E4', 2, 1], ['G4', 2, 3],
          ['C5', 1, 4], ['C5', 1, 4], ['D5', 1, 5], ['B4', 1, 3],
          ['C5', 4, 4],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 2)
      chorus1: {
        label: 'Czym prędzej się wybierajcie',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 2], ['G', 2],
          ['C', 4],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 1, 1], ['E5', 1, 3], ['C5', 1, 1], ['E5', 1, 3],
          ['F5', 1, 4], ['D5', 1, 2], ['B4', 1, 1], ['G4', 1, 1],
          ['C5', 1, 2], ['E5', 1, 4], ['C5', 1, 2], ['E5', 1, 4],
          ['F5', 1, 5], ['D5', 1, 3], ['B4', 1, 2], ['G4', 1, 1],
          ['C5', 1, 3], ['C5', 1, 3], ['D5', 1, 4], ['D5', 1, 4],
          ['E5', 4, 5],
          ['C5', 1, 3], ['C5', 1, 3], ['D5', 1, 4], ['B4', 1, 2],
          ['C5', 4, 3],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'ballad',
        chords: [
          ['C', 2], ['F', 2],
          ['Em', 2], ['Am', 2],
          ['Dm7', 2], ['G7', 2],
          ['C', 4],
          ['Am', 2], ['F', 2],
          ['C/E', 2], ['Am', 2],
          ['Dm7', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['G4', 1.5, 2, 84], ['A4', 0.5, 3, 86], ['A4', 1, 3, 86], ['F4', 1, 2, 82],
          ['E4', 1.5, 1, 82], ['G4', 0.5, 2, 84], ['C5', 1, 4, 88], ['A4', 1, 3, 84],
          ['D5', 1, 4, 88], ['C5', 0.5, 3, 86], ['B4', 0.5, 2, 84], ['D5', 1, 4, 88], ['B4', 1, 2, 84],
          ['C5', 2, 3, 88], ['E5', 1, 5, 90], ['C5', 1, 3, 86],
          ['G4', 1, 1, 84], ['C5', 1, 3, 88], ['A4', 1, 2, 86], ['F4', 1, 1, 82],
          ['E4', 1, 1, 82], ['G4', 1, 2, 86], ['C5', 1, 4, 90], ['E5', 1, 5, 92],
          ['F5', 1, 5, 92], ['E5', 0.5, 4, 88], ['D5', 0.5, 3, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 82],
          ['C5', 3, 3, 90], ['G4', 1, 1, 82],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek chorałowy',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em', 4],
          ['Am', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['A4', 1, 2, 84], ['C5', 1, 3, 88], ['F5', 1.5, 5, 94], ['E5', 0.5, 4, 90],
          ['E5', 2, 4, 92], ['C5', 1, 2, 86], ['G4', 1, 1, 82],
          ['F4', 1, 1, 84], ['A4', 1, 2, 86], ['D5', 1.5, 4, 92], ['C5', 0.5, 3, 88],
          ['B4', 2, 3, 90], ['D5', 1, 4, 92], ['G4', 1, 1, 84],
          ['G4', 1, 1, 84], ['B4', 1, 3, 88], ['E5', 1.5, 5, 94], ['D5', 0.5, 4, 90],
          ['C5', 2, 3, 90], ['E5', 1, 5, 94], ['A4', 1, 1, 86],
          ['D5', 1, 3, 90], ['E5', 1, 4, 92], ['F5', 1, 5, 96], ['D5', 1, 3, 90],
          ['B4', 1, 2, 90], ['D5', 1, 3, 94], ['G5', 2, 5, 98],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Interludium dzwonkowe',
        style: 'ballad',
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
          ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['C6', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 88],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['D5', 1, 2, 90], ['B4', 1, 1, 86],
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['A4', 1, 1, 84],
          ['B4', 0.5, 1, 86], ['E5', 0.5, 3, 90], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 1, 4, 94], ['E5', 1, 2, 88],
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 92], ['C5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['A5', 1, 5, 98],
          ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['G5', 1, 4, 96], ['C6', 1, 5, 100],
          ['A5', 0.5, 5, 98], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 92], ['A5', 1, 5, 96], ['F5', 1, 3, 90],
          ['G5', 0.5, 5, 96], ['F5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['G4', 1, 1, 84], ['B4', 0.5, 2, 88], ['D5', 0.5, 4, 92],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 2], ['G', 2],
          ['C', 4],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 1, 1, 92], ['E5', 1, 2, 94], ['G5', 1, 4, 98], ['E5', 1, 2, 94],
          ['F5', 1, 3, 96], ['D5', 1, 2, 92], ['G5', 1, 5, 98], ['B4', 1, 1, 88],
          ['C5', 1, 1, 92], ['E5', 1, 2, 94], ['G5', 1, 4, 98], ['C6', 1, 5, 102],
          ['B5', 1, 4, 100], ['G5', 1, 2, 94], ['F5', 1, 2, 92], ['D5', 1, 1, 88],
          ['E5', 1, 2, 94], ['G5', 1, 3, 96], ['A5', 1, 4, 98], ['B5', 1, 5, 102],
          ['C6', 3, 5, 106], ['G5', 1, 2, 94],
          ['A5', 1, 4, 100], ['F5', 1, 2, 94], ['G5', 1, 3, 96], ['D5', 1, 1, 90],
          ['E5', 2, 3, 96], ['C5', 2, 1, 94],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda uroczysta',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['A4', 1, 2, 82], ['C5', 1, 4, 86], ['F5', 2, 5, 88],
          ['E5', 1.5, 4, 86], ['D5', 0.5, 3, 82], ['C5', 2, 2, 82],
          ['D5', 1, 3, 80], ['B4', 1, 2, 78], ['G4', 2, 1, 76],
          ['C5', 4, 3, 80],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. Tradycyjna polska kolęda — Przybieżeli do Betlejem
  // ═══════════════════════════════════════════════════════════════════════════
  'przybiezeli-do-betlejem': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: { 1: 96, 2: 104, 3: 110, 4: 114, 5: 118 },
    tierDescriptions: {
      1: 'Radosny motyw zwrotki „Przybieżeli do Betlejem” w C-dur (4/4) z prostym basem na początek taktu.',
      2: 'Cała zwrotka i refren „Chwała na wysokości” ze sprężystym akompaniamentem pasterskim.',
      3: 'Rozszerzona aranżacja ze wstępem fanfarowym, drugą zwrotką oktawę wyżej i dzwonkową kodą.',
      4: 'Pełna kolęda z kontrastującym mostkiem, wysokim refrenem finałowym i synkopowanym basem.',
      5: 'Wersja koncertowa z wirtuozowskim solem ósemkowym, pełnymi akordami i triumfalnym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Przybieżeli do Betlejem', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Przybieżeli do Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chwała na wysokości', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp pasterski', intensity: 0 },
        { part: 'verse1', label: 'Przybieżeli do Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chwała na wysokości', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda radosna', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp pasterski', intensity: 0 },
        { part: 'verse1', label: 'Przybieżeli do Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chwała na wysokości', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Anielskie głosy)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Chwała na wysokości', intensity: 3 },
        { part: 'outro', label: 'Koda radosna', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Przybieżeli do Betlejem', intensity: 1 },
        { part: 'chorus1', label: 'Chwała na wysokości', intensity: 2 },
        { part: 'solo', label: 'Solo pasterskie (ósemki)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Anielskie głosy)', intensity: 2 },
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
          ['C', 4],
          ['F', 4],
          ['C/G', 4],
          ['G7', 4],
        ],
        right: [
          ['G4', 0.5, 2, 82], ['C5', 0.5, 4, 86], ['E5', 1, 5, 90], ['C5', 1, 4, 86], ['G4', 1, 2, 82],
          ['A4', 0.5, 3, 84], ['C5', 0.5, 4, 88], ['F5', 1, 5, 92], ['C5', 1, 4, 88], ['A4', 1, 3, 84],
          ['G4', 0.5, 2, 82], ['E5', 0.5, 5, 90], ['D5', 0.5, 4, 88], ['C5', 0.5, 3, 86], ['G4', 1, 1, 82], ['E4', 1, 1, 80],
          ['D4', 0.5, 1, 80], ['F4', 0.5, 2, 82], ['G4', 0.5, 3, 86], ['B4', 0.5, 4, 88], ['D5', 1, 5, 92], ['G4', 1, 2, 84],
        ],
      },

      // 4 bars of 4/4 = 16 beats (canonical base section 1)
      verse1: {
        label: 'Przybieżeli do Betlejem',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 2], ['C', 2],
          ['C', 4],
          ['G', 2], ['C', 2],
        ],
        right: [
          ['C4', 0.5, 2], ['B3', 0.5, 1], ['C4', 0.5, 2], ['D4', 0.5, 3],
          ['E4', 0.5, 1], ['D4', 0.5, 2], ['E4', 0.5, 3], ['F4', 0.5, 4],
          ['G4', 1, 4], ['A4', 1, 5], ['G4', 2, 4],
          ['C4', 0.5, 2], ['B3', 0.5, 1], ['C4', 0.5, 2], ['D4', 0.5, 3],
          ['E4', 0.5, 1], ['D4', 0.5, 2], ['E4', 0.5, 3], ['F4', 0.5, 4],
          ['G4', 1, 4], ['A4', 1, 5], ['G4', 2, 4],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 2)
      chorus1: {
        label: 'Chwała na wysokości',
        style: 'pop',
        chords: [
          ['C', 2], ['C/E', 2],
          ['G', 2], ['C', 2],
          ['C', 2], ['C/E', 2],
          ['G7', 2], ['C', 2],
          ['C', 2], ['C/E', 2],
          ['G', 2], ['C', 2],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 1, 5], ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 1, 2],
          ['D4', 1, 2], ['G4', 1, 5], ['E4', 2, 3],
          ['C5', 1, 5], ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 1, 2],
          ['D4', 1, 2], ['F4', 0.5, 4], ['E4', 0.5, 3], ['D4', 1, 2], ['C4', 1, 1],
          ['C5', 1, 5], ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 1, 2],
          ['D4', 1, 2], ['G4', 1, 5], ['E4', 2, 3],
          ['D4', 0.5, 2], ['F4', 0.5, 4], ['F4', 0.5, 4], ['A4', 0.5, 5],
          ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 0.5, 2], ['D4', 0.5, 1],
          ['C4', 4, 1],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 2], ['C', 2],
          ['Am', 4],
          ['Dm7', 2], ['G7', 2],
          ['C', 4],
          ['F', 2], ['G', 2],
          ['C', 2], ['Am', 2],
          ['Dm7', 2], ['G7', 2],
        ],
        right: [
          ['C5', 0.5, 2, 88], ['B4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['E5', 0.5, 1, 90], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['F5', 0.5, 4, 92],
          ['G5', 1, 5, 94], ['A5', 1, 5, 96], ['G5', 2, 4, 92],
          ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['A4', 1, 1, 84],
          ['D5', 1, 4, 90], ['F5', 0.5, 5, 92], ['E5', 0.5, 4, 90], ['D5', 2, 3, 88],
          ['C5', 0.5, 2, 88], ['B4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['E5', 0.5, 1, 90], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['F5', 0.5, 4, 92],
          ['A5', 1, 5, 96], ['F5', 1, 3, 92], ['G5', 1, 4, 94], ['D5', 1, 1, 88],
          ['E5', 1, 2, 90], ['G5', 1, 4, 94], ['E5', 1, 2, 90], ['C5', 1, 1, 86],
          ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['D5', 1, 2, 88], ['G5', 1, 5, 94], ['G4', 1, 1, 84],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek (Anielskie głosy)',
        style: 'pop',
        chords: [
          ['F', 4],
          ['G', 4],
          ['Em', 4],
          ['Am', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['C', 4],
          ['G7', 4],
        ],
        right: [
          ['A4', 1, 2, 88], ['C5', 1, 3, 92], ['F5', 1.5, 5, 96], ['E5', 0.5, 4, 92],
          ['D5', 1, 3, 92], ['B4', 1, 2, 88], ['G5', 2, 5, 96],
          ['E5', 1, 3, 92], ['B4', 1, 1, 88], ['G5', 1.5, 5, 96], ['E5', 0.5, 3, 92],
          ['C5', 1, 2, 90], ['E5', 1, 4, 94], ['A5', 2, 5, 98],
          ['F5', 1, 4, 94], ['D5', 0.5, 2, 90], ['E5', 0.5, 3, 92], ['F5', 1, 4, 94], ['A5', 1, 5, 98],
          ['G5', 1, 4, 96], ['F5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['D5', 2, 1, 88],
          ['E5', 1, 3, 92], ['G5', 1, 5, 96], ['C6', 1, 5, 100], ['G5', 1, 3, 94],
          ['F5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['D5', 1, 1, 88], ['G5', 2, 5, 96],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Solo pasterskie (ósemki)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['C6', 0.5, 5, 100],
          ['B5', 0.5, 4, 98], ['G5', 0.5, 2, 94], ['D5', 0.5, 1, 90], ['G5', 0.5, 2, 94], ['B5', 0.5, 4, 98], ['G5', 0.5, 2, 94], ['D5', 1, 1, 90],
          ['A5', 0.5, 5, 98], ['E5', 0.5, 3, 94], ['C5', 0.5, 1, 90], ['E5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88],
          ['F5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['C6', 0.5, 5, 100], ['A5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['F5', 1, 3, 94],
          ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 96], ['C6', 1, 5, 102],
          ['A5', 0.5, 5, 98], ['F5', 0.5, 3, 94], ['D5', 0.5, 2, 90], ['F5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 90],
          ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['F5', 0.5, 3, 94], ['G5', 0.5, 4, 96], ['B5', 0.5, 5, 100], ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 90],
          ['E5', 1, 3, 94], ['G5', 1, 5, 98], ['C5', 2, 1, 94],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'pop',
        chords: [
          ['C', 2], ['C/E', 2],
          ['G', 2], ['C', 2],
          ['C', 2], ['C/E', 2],
          ['G7', 2], ['C', 2],
          ['C', 2], ['C/E', 2],
          ['G', 2], ['C', 2],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C6', 1, 5, 102], ['G5', 0.5, 2, 94], ['A5', 0.5, 3, 96], ['G5', 0.5, 2, 94], ['F5', 0.5, 1, 92], ['E5', 1, 2, 94],
          ['D5', 1, 2, 92], ['G5', 1, 5, 98], ['E5', 2, 3, 96],
          ['C6', 1, 5, 102], ['G5', 0.5, 2, 94], ['A5', 0.5, 3, 96], ['G5', 0.5, 2, 94], ['F5', 0.5, 1, 92], ['E5', 1, 2, 94],
          ['D5', 1, 2, 92], ['F5', 0.5, 4, 96], ['E5', 0.5, 3, 94], ['D5', 1, 2, 92], ['C5', 1, 1, 90],
          ['C6', 1, 5, 104], ['G5', 0.5, 2, 96], ['A5', 0.5, 3, 98], ['G5', 0.5, 2, 96], ['F5', 0.5, 1, 94], ['E5', 1, 2, 96],
          ['D5', 1, 2, 94], ['G5', 1, 5, 100], ['C6', 2, 5, 106],
          ['A5', 0.5, 4, 100], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 100], ['C6', 0.5, 5, 104], ['B5', 0.5, 4, 100], ['A5', 0.5, 3, 96], ['G5', 0.5, 2, 94], ['F5', 0.5, 1, 92],
          ['E5', 1, 3, 96], ['G5', 1, 5, 100], ['C5', 2, 1, 96],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda radosna',
        style: 'pop',
        chords: [
          ['F', 4],
          ['G7', 4],
          ['C', 4],
          ['C', 4],
        ],
        right: [
          ['A5', 0.5, 5, 94], ['F5', 0.5, 3, 90], ['C5', 1, 1, 86], ['A4', 1, 2, 84], ['F4', 1, 1, 82],
          ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['F5', 0.5, 4, 92], ['G5', 1, 5, 94], ['D5', 1, 3, 88],
          ['E5', 1, 4, 92], ['G5', 1, 5, 96], ['C5', 1, 2, 88], ['G4', 1, 1, 84],
          ['C5', 4, 3, 90],
        ],
      },
    },
  },
};
