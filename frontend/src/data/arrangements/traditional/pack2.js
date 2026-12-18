/**
 * Bespoke full-length, multi-tier (T1–T5) piano arrangement blueprints for Traditional Pack 2:
 *  - happy-birthday  (Happy Birthday to You — C-dur, 3/4, waltz)
 *  - hej-sokoly      (Hej, Sokoły! — a-moll, 4/4, pop)
 *  - greensleeves    (Greensleeves / Zielone rękawy — a-moll, 3/4, waltz)
 *  - amazing-grace   (Amazing Grace — G-dur, 3/4, waltz)
 *
 * All notes are strictly inside Casio LK-280 61-key range (C2–C7, MIDI 36–96).
 * Every section supplies explicit `chords` + `style` so `arrangementEngine.js` grades both
 * left-hand accompaniment and right-hand chord-tone voicings smoothly from Tier 1 to Tier 5.
 */

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Happy Birthday to You (C-dur, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'happy-birthday': {
    defaultTier: 1,
    style: 'waltz',
    tierBpms: { 1: 88, 2: 96, 3: 102, 4: 108, 5: 112 },
    tierDescriptions: {
      1: 'Rozpoznawalna melodia „Happy Birthday” w C-dur (3/4) z pojedynczym basem na pierwszą miarę.',
      2: 'Pełny temat urodzinowy oraz radosny refren „Wiwat!” z klasycznym akompaniamentem walcowym 3/4.',
      3: 'Rozszerzony układ ze wstępem, śpiewną wariacją walcową drugiej zwrotki, kodą i dwudźwiękami.',
      4: 'Pełna aranżacja uroczystościowa z kontrastującym mostkiem (V/V -> V) i wysokim finałem.',
      5: 'Wersja koncertowa z szampańskim solem ósemkowym, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Happy Birthday (temat główny)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Happy Birthday', intensity: 1 },
        { part: 'chorus1', label: 'Radosny refren (Wiwat!)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (Toast urodzinowy)', intensity: 0 },
        { part: 'verse1', label: 'Happy Birthday', intensity: 1 },
        { part: 'chorus1', label: 'Radosny refren (Wiwat!)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja walcowa)', intensity: 2 },
        { part: 'outro', label: 'Koda (Sto lat!)', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (Toast urodzinowy)', intensity: 0 },
        { part: 'verse1', label: 'Happy Birthday', intensity: 1 },
        { part: 'chorus1', label: 'Radosny refren (Wiwat!)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja walcowa)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Chwila wzruszenia)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał urodzinowy', intensity: 3 },
        { part: 'outro', label: 'Koda (Sto lat!)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Happy Birthday', intensity: 1 },
        { part: 'chorus1', label: 'Radosny refren (Wiwat!)', intensity: 2 },
        { part: 'solo', label: 'Solo (Szampański walc)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja walcowa)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Chwila wzruszenia)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp (Toast urodzinowy)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['Dm7', 3],
          ['G7', 3],
        ],
        right: [
          ['E5', 1, 3, 76], ['G5', 1, 5, 82], ['C5', 1, 1, 74],
          ['F5', 1.5, 4, 82], ['E5', 0.5, 3, 78], ['C5', 1, 1, 74],
          ['D5', 1, 3, 78], ['C5', 1, 2, 76], ['A4', 1, 1, 74],
          ['B4', 1.5, 2, 78], ['A4', 0.5, 1, 74], ['G4', 1, 1, 72],
        ],
      },

      // 9 bars of 3/4 = 27 beats (1-bar vamp + 8-bar canonical theme)
      verse1: {
        label: 'Happy Birthday',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
          ['F', 3],
          ['C/G', 2], ['G7', 1],
          ['C', 3],
        ],
        right: [
          // Bar 0 (pickup on beat 3): 2 + 0.75 + 0.25 = 3
          [null, 2], ['G4', 0.75, 1, 84], ['G4', 0.25, 1, 82],
          // Bar 1: 1 + 1 + 1 = 3
          ['A4', 1, 2, 88], ['G4', 1, 1, 84], ['C5', 1, 4, 90],
          // Bar 2: 2 + 0.75 + 0.25 = 3
          ['B4', 2, 3, 88], ['G4', 0.75, 1, 84], ['G4', 0.25, 1, 82],
          // Bar 3: 1 + 1 + 1 = 3
          ['A4', 1, 2, 88], ['G4', 1, 1, 84], ['D5', 1, 5, 92],
          // Bar 4: 2 + 0.75 + 0.25 = 3
          ['C5', 2, 4, 90], ['G4', 0.75, 1, 84], ['G4', 0.25, 1, 82],
          // Bar 5: 1 + 1 + 1 = 3
          ['G5', 1, 5, 96], ['E5', 1, 3, 90], ['C5', 1, 2, 86],
          // Bar 6: 1 + 1 + 0.75 + 0.25 = 3
          ['B4', 1, 2, 88], ['A4', 1, 1, 86], ['F5', 0.75, 5, 94], ['F5', 0.25, 5, 92],
          // Bar 7: 1 + 1 + 1 = 3
          ['E5', 1, 4, 92], ['C5', 1, 2, 88], ['D5', 1, 3, 90],
          // Bar 8: 3
          ['C5', 3, 2, 92],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorus1: {
        label: 'Radosny refren (Wiwat!)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['F', 3],
          ['G7', 3],
          ['C', 3],
          ['Am', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 0.75, 1, 86], ['G4', 0.25, 1, 84], ['E5', 1, 4, 92], ['C5', 1, 2, 88],
          ['A4', 0.75, 1, 86], ['A4', 0.25, 1, 84], ['F5', 1, 5, 94], ['C5', 1, 2, 88],
          ['D5', 1.5, 3, 90], ['B4', 0.5, 2, 86], ['G4', 1, 1, 84],
          ['C5', 2, 3, 90], ['E5', 1, 5, 92],
          ['C5', 0.75, 2, 88], ['C5', 0.25, 2, 86], ['A5', 1, 5, 96], ['E5', 1, 3, 90],
          ['F5', 1.5, 4, 94], ['D5', 0.5, 2, 88], ['A4', 1, 1, 84],
          ['B4', 1, 2, 88], ['G5', 1, 5, 94], ['F5', 0.5, 4, 90], ['D5', 0.5, 3, 86],
          ['C5', 3, 2, 92],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja walcowa)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Em', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['C7', 3],
          ['F', 3],
          ['C/G', 2], ['G7', 1],
          ['C', 3],
        ],
        right: [
          ['E5', 1, 3, 88], ['C5', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['G4', 0.5, 1, 82],
          ['B4', 1.5, 3, 88], ['G4', 0.5, 1, 84], ['B4', 0.5, 3, 86], ['E5', 0.5, 5, 90],
          ['D5', 1, 4, 88], ['A4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['C5', 0.5, 3, 88], ['D5', 0.5, 4, 90],
          ['G4', 1.5, 1, 86], ['B4', 0.5, 2, 84], ['D5', 0.5, 4, 88], ['F5', 0.5, 5, 92],
          ['E5', 1, 4, 92], ['G5', 1, 5, 96], ['E5', 0.5, 4, 90], ['Bb4', 0.5, 1, 86],
          ['A4', 1, 1, 88], ['C5', 0.5, 2, 88], ['F5', 1, 5, 96], ['A4', 0.5, 1, 86],
          ['G4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['E5', 1, 4, 92], ['D5', 1, 3, 90],
          ['C5', 3, 2, 92],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Chwila wzruszenia)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['Fmaj7', 3],
          ['G', 3],
          ['Em', 3],
          ['F', 3],
          ['Dm7', 3],
          ['D7', 3],
          ['G7', 3],
        ],
        right: [
          ['C5', 1.5, 2, 88], ['D5', 0.5, 3, 88], ['E5', 1, 4, 92],
          ['A5', 1.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 1, 3, 88],
          ['D5', 1.5, 3, 90], ['C5', 0.5, 2, 86], ['B4', 1, 1, 84],
          ['G4', 1, 1, 84], ['B4', 1, 2, 86], ['E5', 1, 5, 92],
          ['F5', 1.5, 5, 94], ['E5', 0.5, 4, 90], ['C5', 1, 2, 86],
          ['D5', 1, 3, 88], ['F5', 1, 5, 92], ['C5', 1, 2, 88],
          ['A4', 1, 1, 86], ['C5', 1, 2, 90], ['F#5', 1, 5, 96],
          ['G5', 2, 5, 98], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Solo (Szampański walc)',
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
          ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['C6', 0.5, 5, 98], ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84],
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 90], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86],
          ['B4', 0.5, 1, 86], ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 88],
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 98], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 94], ['F5', 0.5, 2, 90], ['C5', 0.5, 1, 86],
          ['G5', 0.5, 5, 96], ['E5', 0.5, 3, 92], ['C5', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['E5', 0.5, 3, 94], ['G5', 0.5, 5, 98],
          ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 90], ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 90], ['D5', 0.5, 3, 92], ['F5', 0.5, 4, 96],
          ['D5', 1, 3, 92], ['G5', 0.5, 5, 96], ['F5', 0.5, 4, 92], ['D5', 0.5, 3, 88], ['B4', 0.5, 2, 86],
        ],
      },

      // 9 bars of 3/4 = 27 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['G7', 3],
          ['C', 3],
          ['C', 3],
          ['F', 3],
          ['C/G', 2], ['G7', 1],
          ['C', 3],
        ],
        right: [
          ['C6', 2, 5, 98], ['G5', 0.75, 2, 94], ['G5', 0.25, 2, 92],
          ['A5', 1, 3, 98], ['G5', 1, 2, 94], ['C6', 1, 4, 100],
          ['B5', 2, 4, 98], ['G5', 0.75, 2, 92], ['G5', 0.25, 2, 90],
          ['A5', 1, 3, 98], ['G5', 1, 2, 94], ['D6', 1, 5, 102],
          ['C6', 2, 4, 100], ['G5', 0.75, 2, 94], ['G5', 0.25, 2, 92],
          ['G6', 1, 5, 106], ['E6', 1, 4, 100], ['C6', 1, 2, 96],
          ['B5', 1, 3, 98], ['A5', 1, 2, 96], ['F6', 0.75, 5, 104], ['F6', 0.25, 5, 102],
          ['E6', 1, 4, 100], ['C6', 1, 2, 96], ['D6', 1, 3, 98],
          ['C6', 3, 3, 104],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda (Sto lat!)',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['C/E', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A5', 1.5, 5, 90], ['F5', 0.5, 3, 84], ['C5', 1, 1, 80],
          ['G5', 1.5, 5, 88], ['E5', 0.5, 3, 82], ['C5', 1, 1, 78],
          ['D5', 1, 3, 82], ['F5', 1, 5, 84], ['B4', 1, 2, 78],
          ['C5', 3, 3, 84],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Hej, Sokoły! (a-moll, 4/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'hej-sokoly': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 100, 2: 112, 3: 120, 4: 124, 5: 128 },
    tierDescriptions: {
      1: 'Żywiołowy motyw zwrotki „Hej, Sokoły!” w a-moll (4/4) z prostym basem na początek każdego taktu.',
      2: 'Pełna zwrotka i kultowy refren „Hej, hej, hej sokoły!” z równym akompaniamentem ludowym.',
      3: 'Rozszerzona aranżacja ze wstępem stepowym, wariacją drugiej zwrotki, kodą i dwudźwiękami.',
      4: 'Pełny utwór biesiadno-folkowy z lirycznym mostkiem (dumką), wysokim finałem i bogatym basem.',
      5: 'Wersja koncertowa z wirtuozowskim solem kozackim, pełnymi akordami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Zwrotka (fragment)', intensity: 0, maxBeats: 24 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Hej, hej!)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp stepowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Hej, hej!)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda folkowa', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp stepowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren 1 (Hej, hej!)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dumka)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda folkowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren 1 (Hej, hej!)', intensity: 2 },
        { part: 'solo', label: 'Solo kozackie (ósemki)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dumka)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp stepowy',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['Dm', 4],
          ['E7', 4],
        ],
        right: [
          ['E4', 0.5, 1, 82], ['A4', 0.5, 2, 86], ['C5', 1, 4, 90], ['B4', 0.5, 3, 86], ['A4', 0.5, 2, 84], ['E4', 1, 1, 80],
          ['F4', 0.5, 1, 84], ['A4', 0.5, 2, 88], ['C5', 1, 4, 92], ['D5', 0.5, 5, 94], ['C5', 0.5, 4, 90], ['A4', 1, 2, 86],
          ['D5', 1, 4, 92], ['C5', 0.5, 3, 88], ['B4', 0.5, 2, 86], ['A4', 1, 1, 84], ['F4', 1, 1, 80],
          ['E4', 0.5, 1, 84], ['G#4', 0.5, 2, 88], ['B4', 0.5, 3, 90], ['D5', 0.5, 4, 92], ['E5', 1, 5, 96], ['E4', 1, 1, 82],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 1)
      verse1: {
        label: 'Zwrotka',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Am', 2], ['E7', 2],
          ['Am', 4],
          ['Am', 4],
          ['Am', 2], ['E7', 2],
          ['Am', 4],
          ['C', 4],
          ['E7', 4],
        ],
        right: [
          ['E4', 1, 1], ['A4', 1, 3], ['A4', 1, 3], ['A4', 1, 3],
          ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['G#4', 1, 2],
          ['A4', 2, 3], ['E4', 2, 1],
          ['E4', 1, 1], ['A4', 1, 3], ['A4', 1, 3], ['A4', 1, 3],
          ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3], ['G#4', 1, 2],
          ['A4', 4, 3],
          ['C5', 1, 4], ['C5', 1, 4], ['D5', 1, 5], ['C5', 1, 4],
          ['B4', 1, 3], ['A4', 1, 2], ['G#4', 1, 1], ['B4', 1, 3],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base section 2)
      chorus1: {
        label: 'Refren (Hej, hej!)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['E7', 2], ['Am', 2],
          ['C', 4],
          ['E7', 4],
          ['E7', 4],
          ['Am', 2], ['E7', 2],
          ['Am', 4],
          ['Am', 4],
        ],
        right: [
          ['E5', 2, 5], ['D5', 1, 4], ['C5', 1, 3],
          ['B4', 2, 2], ['A4', 2, 1],
          ['C5', 1, 3], ['C5', 1, 3], ['D5', 1, 4], ['C5', 1, 3],
          ['B4', 4, 2],
          ['B4', 1, 2], ['C5', 1, 3], ['D5', 1, 4], ['B4', 1, 2],
          ['C5', 1, 3], ['B4', 1, 2], ['A4', 1, 1], ['G#4', 1, 2],
          ['A4', 2, 3], ['E4', 2, 1],
          ['A4', 4, 3],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Am', 2], ['E7', 2],
          ['Am', 4],
          ['F', 4],
          ['Dm', 4],
          ['Am', 4],
          ['C', 4],
          ['E7', 4],
        ],
        right: [
          ['E5', 0.5, 1, 88], ['A5', 1, 4, 94], ['A5', 0.5, 4, 90], ['G5', 0.5, 3, 88], ['A5', 0.5, 4, 92], ['E5', 1, 1, 86],
          ['C5', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 0.5, 2, 86], ['B4', 1, 2, 88], ['G#4', 1, 1, 84],
          ['A4', 1.5, 2, 90], ['C5', 0.5, 3, 88], ['E5', 1, 5, 94], ['E4', 1, 1, 84],
          ['F4', 0.5, 1, 86], ['A4', 0.5, 2, 88], ['C5', 1, 3, 92], ['F5', 1, 5, 96], ['C5', 1, 3, 90],
          ['D5', 0.5, 3, 92], ['E5', 0.5, 4, 94], ['F5', 0.5, 5, 96], ['E5', 0.5, 4, 92], ['D5', 1, 3, 90], ['A4', 1, 1, 86],
          ['C5', 1.5, 3, 92], ['B4', 0.5, 2, 88], ['A4', 2, 1, 88],
          ['E5', 1, 4, 94], ['C5', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['G5', 1, 5, 96], ['E5', 1, 4, 92],
          ['D5', 1, 3, 92], ['C5', 0.5, 2, 88], ['B4', 0.5, 1, 86], ['G#4', 1, 1, 86], ['B4', 1, 2, 90],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek (Dumka)',
        style: 'pop',
        chords: [
          ['Dm', 4],
          ['G', 4],
          ['C', 4],
          ['F', 4],
          ['Dm', 4],
          ['B7', 4],
          ['E7', 4],
          ['E7', 4],
        ],
        right: [
          ['F4', 1, 1, 86], ['A4', 1, 2, 90], ['D5', 1.5, 5, 94], ['C5', 0.5, 4, 90],
          ['B4', 1, 3, 90], ['G4', 1, 1, 86], ['D5', 2, 5, 94],
          ['E5', 1.5, 5, 96], ['D5', 0.5, 4, 92], ['C5', 1, 3, 90], ['G4', 1, 1, 86],
          ['A4', 1, 2, 88], ['C5', 1, 3, 92], ['F5', 2, 5, 98],
          ['E5', 0.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 1, 2, 88], ['A4', 1, 1, 86], ['D5', 1, 4, 92],
          ['B4', 1, 2, 90], ['D#5', 1, 4, 94], ['F#5', 1.5, 5, 98], ['D#5', 0.5, 4, 92],
          ['E5', 2, 5, 98], ['D5', 1, 4, 94], ['B4', 1, 2, 90],
          ['G#4', 1, 1, 88], ['B4', 1, 2, 92], ['E5', 1, 4, 96], ['E5', 1, 4, 98],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Solo kozackie (ósemki)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
          ['C', 4],
          ['Dm', 4],
          ['Am', 4],
          ['F', 2], ['Dm', 2],
          ['E7', 4],
        ],
        right: [
          ['A4', 0.5, 1, 92], ['C5', 0.5, 2, 94], ['E5', 0.5, 3, 98], ['A5', 0.5, 5, 102], ['G#5', 0.5, 4, 98], ['A5', 0.5, 5, 102], ['E5', 0.5, 3, 94], ['C5', 0.5, 2, 90],
          ['B4', 0.5, 2, 92], ['D5', 0.5, 3, 94], ['F5', 0.5, 4, 96], ['E5', 0.5, 3, 94], ['D5', 0.5, 2, 92], ['B4', 0.5, 1, 88], ['G#4', 0.5, 1, 88], ['B4', 0.5, 2, 92],
          ['A4', 0.5, 1, 92], ['B4', 0.5, 2, 94], ['C5', 0.5, 3, 96], ['D5', 0.5, 4, 98], ['E5', 1, 5, 102], ['C5', 0.5, 3, 94], ['A4', 0.5, 1, 90],
          ['G4', 0.5, 1, 90], ['C5', 0.5, 2, 94], ['E5', 0.5, 3, 98], ['G5', 0.5, 5, 102], ['E5', 0.5, 3, 94], ['D5', 0.5, 2, 92], ['C5', 1, 1, 90],
          ['D5', 0.5, 1, 94], ['F5', 0.5, 3, 98], ['A5', 0.5, 5, 102], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 94], ['E5', 0.5, 2, 92], ['D5', 1, 1, 90],
          ['C5', 0.5, 1, 92], ['E5', 0.5, 2, 94], ['A5', 1, 5, 102], ['E5', 0.5, 3, 94], ['C5', 0.5, 2, 90], ['A4', 1, 1, 88],
          ['A4', 0.5, 1, 90], ['C5', 0.5, 2, 94], ['F5', 1, 4, 98], ['D5', 0.5, 2, 92], ['F5', 0.5, 4, 96], ['A5', 1, 5, 102],
          ['G#5', 0.5, 4, 98], ['E5', 0.5, 2, 94], ['D5', 0.5, 1, 92], ['B4', 0.5, 2, 90], ['G#4', 0.5, 1, 88], ['B4', 0.5, 2, 92], ['E5', 1, 5, 100],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['E7', 2], ['Am', 2],
          ['C', 4],
          ['E7', 4],
          ['E7', 4],
          ['Am', 2], ['E7', 2],
          ['Am', 4],
          ['Am', 4],
        ],
        right: [
          ['E6', 2, 5, 104], ['D6', 1, 4, 100], ['C6', 1, 3, 98],
          ['B5', 2, 2, 98], ['A5', 2, 1, 94],
          ['C6', 1, 3, 98], ['C6', 1, 3, 98], ['D6', 1, 4, 100], ['C6', 1, 3, 98],
          ['B5', 3, 2, 98], ['E5', 1, 1, 90],
          ['B5', 1, 2, 96], ['C6', 1, 3, 98], ['D6', 1, 4, 100], ['B5', 1, 2, 96],
          ['C6', 1, 3, 98], ['B5', 1, 2, 96], ['A5', 1, 1, 94], ['G#5', 1, 2, 94],
          ['A5', 2, 3, 98], ['E5', 1, 1, 92], ['C6', 1, 5, 102],
          ['A5', 4, 4, 104],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda folkowa',
        style: 'pop',
        chords: [
          ['Dm', 4],
          ['Am', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          ['F5', 1, 4, 92], ['D5', 1, 2, 88], ['A4', 1, 1, 86], ['D5', 1, 3, 90],
          ['E5', 1, 4, 92], ['C5', 1, 2, 88], ['A4', 2, 1, 86],
          ['B4', 1, 2, 88], ['D5', 1, 4, 92], ['G#4', 1, 1, 86], ['B4', 1, 2, 90],
          ['A4', 2, 1, 92], ['A5', 2, 5, 98],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Greensleeves (Zielone rękawy) (a-moll, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  greensleeves: {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 80, 2: 88, 3: 94, 4: 98, 5: 102 },
    tierDescriptions: {
      1: 'Klasyczna zwrotka renesansowej ballady w a-moll (3/4) z pojedynczym basem na początek taktu.',
      2: 'Pełna zwrotka i słynny refren „Greensleeves” z płynnym akompaniamentem walcowym 3/4.',
      3: 'Rozszerzony układ ze wstępem lutniowym, zdobioną drugą zwrotką, kodą i dwudźwiękami.',
      4: 'Pełna suita renesansowa z dworskim mostkiem w C-dur, wysokim finałem i bogatą harmonią.',
      5: 'Wersja koncertowa z wirtuozowskim solem renesansowym, oktawami i pełnymi trójdźwiękami.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Zwrotka (temat główny)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka', intensity: 1 },
        { part: 'chorus1', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp lutniowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja lutniowa)', intensity: 2 },
        { part: 'outro', label: 'Koda renesansowa', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp lutniowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja lutniowa)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dworska pawana)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda renesansowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren', intensity: 2 },
        { part: 'solo', label: 'Solo renesansowe (ósemki)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja lutniowa)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dworska pawana)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp lutniowy',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['G', 3],
          ['F', 3],
          ['E', 3],
        ],
        right: [
          ['E4', 1, 1, 74], ['A4', 1, 2, 78], ['C5', 1, 4, 82],
          ['D5', 1.5, 5, 84], ['B4', 0.5, 3, 78], ['G4', 1, 1, 74],
          ['A4', 1.5, 3, 80], ['C5', 0.5, 4, 82], ['A4', 1, 2, 76],
          ['G#4', 1.5, 2, 78], ['F#4', 0.5, 1, 74], ['E4', 1, 1, 72],
        ],
      },

      // 16 bars of 3/4 = 48 beats (1-bar vamp + 15-bar canonical verse)
      verse1: {
        label: 'Zwrotka',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['Am', 3],
          ['Am', 3],
          ['G', 3],
          ['G', 3],
          ['F', 3],
          ['F', 3],
          ['E', 3],
          ['E', 3],
          ['Am', 3],
          ['Am', 3],
          ['G', 3],
          ['G', 3],
          ['F', 3],
          ['E', 3],
          ['Am', 3],
        ],
        right: [
          // Bar 0 (pickup on beat 3): 2 + 1 = 3
          [null, 2], ['A4', 1, 1],
          // Bar 1..4
          ['C5', 2, 3], ['D5', 1, 4],
          ['E5', 1.5, 5], ['F5', 0.5, 5], ['E5', 1, 4],
          ['D5', 2, 3], ['B4', 1, 2],
          ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
          // Bar 5..8
          ['C5', 2, 4], ['A4', 1, 2],
          ['A4', 1.5, 2], ['G#4', 0.5, 1], ['A4', 1, 2],
          ['B4', 2, 3], ['G#4', 1, 2],
          ['E4', 2, 1], ['A4', 1, 1],
          // Bar 9..12
          ['C5', 2, 3], ['D5', 1, 4],
          ['E5', 1.5, 5], ['F5', 0.5, 5], ['E5', 1, 4],
          ['D5', 2, 3], ['B4', 1, 2],
          ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
          // Bar 13..15
          ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 1, 2],
          ['G#4', 1.5, 2], ['F#4', 0.5, 1], ['G#4', 1, 2],
          ['A4', 3, 3],
        ],
      },

      // 15 bars of 3/4 = 45 beats (canonical chorus)
      chorus1: {
        label: 'Refren',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['C', 3],
          ['G', 3],
          ['G', 3],
          ['Am', 3],
          ['F', 3],
          ['E', 3],
          ['E', 3],
          ['C', 3],
          ['C', 3],
          ['G', 3],
          ['G', 3],
          ['F', 3],
          ['E', 3],
          ['Am', 3],
        ],
        right: [
          ['G5', 3, 5],
          ['G5', 1.5, 5], ['F#5', 0.5, 4], ['E5', 1, 3],
          ['D5', 2, 2], ['B4', 1, 1],
          ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
          ['C5', 2, 4], ['A4', 1, 2],
          ['A4', 1.5, 2], ['G#4', 0.5, 1], ['A4', 1, 2],
          ['B4', 2, 3], ['G#4', 1, 2],
          ['E4', 3, 1],
          ['G5', 3, 5],
          ['G5', 1.5, 5], ['F#5', 0.5, 4], ['E5', 1, 3],
          ['D5', 2, 2], ['B4', 1, 1],
          ['G4', 1.5, 1], ['A4', 0.5, 2], ['B4', 1, 3],
          ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 1, 2],
          ['G#4', 1.5, 2], ['F#4', 0.5, 1], ['G#4', 1, 2],
          ['A4', 3, 3],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja lutniowa)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['G', 3],
          ['F', 3],
          ['E', 3],
          ['Am', 3],
          ['G', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['C5', 1, 3, 88], ['D5', 0.5, 4, 88], ['E5', 0.5, 5, 92], ['F5', 0.5, 5, 92], ['E5', 0.5, 4, 88],
          ['D5', 1, 3, 88], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['B4', 0.5, 3, 86],
          ['C5', 1, 4, 90], ['A4', 0.5, 2, 84], ['F4', 0.5, 1, 80], ['A4', 0.5, 2, 84], ['C5', 0.5, 4, 88],
          ['B4', 1.5, 3, 88], ['G#4', 0.5, 2, 84], ['E4', 1, 1, 80],
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 1, 4, 92], ['F5', 0.5, 5, 94], ['E5', 0.5, 4, 90],
          ['D5', 1, 3, 90], ['B4', 0.5, 2, 86], ['G4', 0.5, 1, 82], ['B4', 0.5, 2, 86], ['D5', 0.5, 4, 90],
          ['C5', 0.5, 3, 88], ['B4', 0.5, 2, 86], ['G#4', 1, 2, 86], ['F#4', 0.5, 1, 82], ['G#4', 0.5, 2, 86],
          ['A4', 2, 3, 88], ['E4', 1, 1, 82],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Dworska pawana)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['Am', 3],
          ['Em', 3],
          ['Dm7', 3],
          ['C/E', 3],
          ['F', 3],
          ['E7', 3],
        ],
        right: [
          ['E5', 1.5, 3, 90], ['F5', 0.5, 4, 90], ['G5', 1, 5, 94],
          ['D5', 1.5, 2, 88], ['E5', 0.5, 3, 88], ['G5', 1, 5, 94],
          ['E5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 1, 2, 86],
          ['B4', 1, 2, 86], ['E5', 1, 5, 92], ['B4', 1, 2, 86],
          ['A4', 1, 1, 86], ['D5', 1, 3, 90], ['F5', 1, 5, 94],
          ['E5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 1, 2, 86],
          ['A4', 1, 2, 86], ['C5', 1, 4, 90], ['D5', 1, 5, 92],
          ['B4', 1.5, 3, 90], ['G#4', 0.5, 2, 86], ['E4', 1, 1, 84],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Solo renesansowe (ósemki)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G', 3],
          ['Am', 3],
          ['F', 3],
          ['C', 3],
          ['G', 3],
          ['Dm', 3],
          ['E7', 3],
        ],
        right: [
          ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 90],
          ['D5', 0.5, 2, 90], ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88],
          ['E5', 0.5, 3, 92], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 92], ['A5', 0.5, 5, 98],
          ['F5', 0.5, 4, 94], ['C5', 0.5, 2, 88], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['F5', 0.5, 4, 94], ['E5', 0.5, 3, 90],
          ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 96], ['C6', 0.5, 5, 100], ['G5', 0.5, 3, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86],
          ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 86], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['D5', 0.5, 4, 92], ['G5', 0.5, 5, 96],
          ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 90], ['A4', 0.5, 1, 86], ['D5', 0.5, 2, 90], ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 90],
          ['E5', 0.5, 3, 94], ['B4', 0.5, 2, 88], ['G#4', 0.5, 1, 86], ['B4', 0.5, 2, 88], ['E5', 1, 4, 94],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G', 3],
          ['Am', 3],
          ['F', 3],
          ['C', 3],
          ['G', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['G5', 1.5, 4, 98], ['F#5', 0.5, 3, 94], ['E5', 1, 2, 92],
          ['D5', 1.5, 2, 92], ['B4', 0.5, 1, 88], ['G5', 1, 5, 98],
          ['A5', 1.5, 5, 102], ['G#5', 0.5, 4, 96], ['A5', 1, 5, 100],
          ['C6', 1.5, 5, 104], ['A5', 0.5, 3, 98], ['F5', 1, 2, 94],
          ['G5', 1.5, 4, 100], ['F#5', 0.5, 3, 94], ['E5', 1, 2, 92],
          ['D5', 1.5, 2, 94], ['B4', 0.5, 1, 88], ['D5', 1, 2, 92],
          ['C5', 1, 2, 92], ['B4', 0.5, 1, 88], ['G#4', 1, 1, 88], ['B4', 0.5, 2, 90],
          ['A4', 2, 2, 94], ['A5', 1, 5, 98],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda renesansowa',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['Dm', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['C5', 1.5, 4, 84], ['A4', 0.5, 2, 80], ['F4', 1, 1, 76],
          ['D5', 1.5, 5, 84], ['A4', 0.5, 2, 80], ['F4', 1, 1, 76],
          ['G#4', 1.5, 2, 80], ['F#4', 0.5, 1, 76], ['G#4', 1, 2, 78],
          ['A4', 3, 3, 82],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. Amazing Grace (G-dur, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'amazing-grace': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 70, 2: 76, 3: 80, 4: 82, 5: 86 },
    tierDescriptions: {
      1: 'Ciepła melodia hymnu „Amazing Grace” w G-dur (3/4) z pojedynczym basem na pierwszą miarę.',
      2: 'Pełna zwrotka i śpiewny refren gospelowy z łagodnym akompaniamentem walcowym 3/4.',
      3: 'Rozszerzony układ ze wstępem kościelnym, wariacją drugiej zwrotki, kodą Amen i dwudźwiękami.',
      4: 'Pełna ballada gospelowa z modlitewnym mostkiem, wysokim finałem i bogatą harmonią.',
      5: 'Wersja koncertowa z płynnym interludium gospelowym, oktawami i pełnym plagalnym finałem.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Zwrotka (temat główny)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka', intensity: 1 },
        { part: 'chorus1', label: 'Refren gospelowy', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp gospelowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren gospelowy', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda (Amen)', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp gospelowy', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren gospelowy', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Modlitwa)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał (Alleluja)', intensity: 3 },
        { part: 'outro', label: 'Koda (Amen)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Refren gospelowy', intensity: 2 },
        { part: 'solo', label: 'Interludium fortepianowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Modlitwa)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa (Amen)', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp gospelowy',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C', 3],
          ['G/D', 3],
          ['D7', 3],
        ],
        right: [
          ['D4', 1, 1, 74], ['G4', 1, 2, 78], ['B4', 1, 4, 82],
          ['C5', 1.5, 5, 84], ['B4', 0.5, 4, 80], ['G4', 1, 2, 76],
          ['B4', 1.5, 4, 82], ['A4', 0.5, 3, 78], ['G4', 1, 2, 76],
          ['F#4', 1.5, 2, 76], ['E4', 0.5, 1, 74], ['D4', 1, 1, 72],
        ],
      },

      // 16 bars of 3/4 = 48 beats (1-bar vamp + 15-bar canonical hymn)
      verse1: {
        label: 'Zwrotka',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['G', 3],
          ['G', 3],
          ['C', 3],
          ['G', 3],
          ['G', 3],
          ['Em', 3],
          ['D', 3],
          ['D7', 3],
          ['G', 3],
          ['G', 3],
          ['C', 3],
          ['G', 3],
          ['Em', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          // Bar 0 (pickup on beat 3): 2 + 1 = 3
          [null, 2], ['D4', 1, 1],
          // Bar 1..4
          ['G4', 2, 2], ['B4', 0.5, 4], ['G4', 0.5, 2],
          ['B4', 2, 4], ['A4', 1, 3],
          ['G4', 2, 2], ['E4', 1, 1],
          ['D4', 2, 1], ['D4', 1, 1],
          // Bar 5..8
          ['G4', 2, 2], ['B4', 0.5, 4], ['G4', 0.5, 2],
          ['B4', 2, 4], ['A4', 1, 3],
          ['D5', 5, 5], ['B4', 1, 3],
          // Bar 9..12
          ['D5', 1.5, 5], ['B4', 0.5, 3], ['D5', 0.5, 5], ['B4', 0.5, 3],
          ['G4', 2, 1], ['D4', 1, 1],
          ['E4', 1.5, 2], ['G4', 0.5, 4], ['G4', 0.5, 4], ['E4', 0.5, 2],
          ['D4', 2, 1], ['D4', 1, 1],
          // Bar 13..15
          ['G4', 2, 2], ['B4', 0.5, 4], ['G4', 0.5, 2],
          ['B4', 2, 4], ['A4', 1, 3],
          ['G4', 3, 2],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorus1: {
        label: 'Refren gospelowy',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C', 3],
          ['G', 3],
          ['D7', 3],
          ['Em', 3],
          ['C', 3],
          ['G/D', 2], ['D7', 1],
          ['G', 3],
        ],
        right: [
          ['B4', 1.5, 2, 88], ['D5', 0.5, 4, 90], ['G5', 1, 5, 94],
          ['E5', 1.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 1, 2, 86],
          ['B4', 1.5, 2, 88], ['G4', 0.5, 1, 84], ['B4', 1, 3, 88],
          ['A4', 2, 2, 86], ['D4', 1, 1, 80],
          ['G4', 1, 1, 84], ['B4', 1, 3, 88], ['E5', 1, 5, 94],
          ['E5', 1.5, 4, 94], ['C5', 0.5, 2, 88], ['G4', 1, 1, 84],
          ['B4', 1, 3, 88], ['G4', 1, 1, 84], ['A4', 1, 2, 86],
          ['G4', 3, 2, 88],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['G/B', 3],
          ['C', 3],
          ['G', 3],
          ['Em', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['D5', 1, 2, 88], ['G5', 1.5, 5, 94], ['E5', 0.5, 3, 90],
          ['D5', 1, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['G5', 1, 5, 94],
          ['E5', 1.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 1, 2, 86],
          ['B4', 1.5, 2, 88], ['G4', 0.5, 1, 84], ['D5', 1, 4, 90],
          ['B4', 1, 2, 88], ['E5', 1.5, 5, 94], ['D5', 0.5, 4, 90],
          ['C5', 1, 2, 88], ['E5', 1, 4, 92], ['G5', 1, 5, 96],
          ['F#5', 1.5, 4, 94], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['A4', 0.5, 1, 84],
          ['G4', 2, 1, 88], ['B4', 1, 3, 90],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Modlitwa)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['D/F#', 3],
          ['Em', 3],
          ['Bm', 3],
          ['C', 3],
          ['G/B', 3],
          ['Am7', 3],
          ['D7', 3],
        ],
        right: [
          ['E5', 1.5, 4, 90], ['G5', 0.5, 5, 94], ['E5', 1, 4, 90],
          ['D5', 1.5, 3, 90], ['A4', 0.5, 1, 86], ['F#5', 1, 5, 94],
          ['G5', 1.5, 5, 96], ['F#5', 0.5, 4, 92], ['E5', 1, 3, 90],
          ['D5', 1.5, 2, 90], ['B4', 0.5, 1, 86], ['F#5', 1, 5, 94],
          ['E5', 1, 4, 92], ['C5', 1, 2, 88], ['G5', 1, 5, 96],
          ['D5', 1.5, 3, 92], ['B4', 0.5, 1, 88], ['G4', 1, 1, 86],
          ['C5', 1, 2, 90], ['E5', 1, 4, 94], ['G5', 1, 5, 96],
          ['F#5', 1.5, 4, 94], ['D5', 0.5, 2, 90], ['A4', 1, 1, 86],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium fortepianowe',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C/G', 3],
          ['G', 3],
          ['Em', 3],
          ['C', 3],
          ['G/B', 3],
          ['Am7', 3],
          ['D7', 3],
        ],
        right: [
          ['G4', 0.5, 1, 86], ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 92], ['G5', 0.5, 5, 96], ['D5', 0.5, 3, 92], ['B4', 0.5, 2, 88],
          ['C5', 0.5, 2, 90], ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 96], ['E5', 0.5, 3, 92], ['C5', 0.5, 2, 88], ['G4', 0.5, 1, 84],
          ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['G5', 1, 4, 96], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94],
          ['E5', 0.5, 3, 92], ['B4', 0.5, 1, 86], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 96],
          ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 96], ['C6', 0.5, 5, 100], ['G5', 0.5, 3, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86],
          ['D5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 86],
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84],
          ['D5', 0.5, 2, 90], ['F#5', 0.5, 3, 92], ['A5', 1, 5, 96], ['F#5', 0.5, 3, 92], ['D5', 0.5, 2, 88],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C', 3],
          ['G', 3],
          ['Em', 3],
          ['C', 3],
          ['G/D', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['G5', 2, 2, 98], ['B5', 0.5, 4, 100], ['G5', 0.5, 2, 96],
          ['C6', 2, 5, 102], ['A5', 1, 3, 96],
          ['B5', 1.5, 4, 100], ['G5', 0.5, 2, 94], ['D5', 1, 1, 90],
          ['E5', 1, 1, 92], ['G5', 1, 2, 96], ['B5', 1, 4, 100],
          ['C6', 1.5, 5, 104], ['B5', 0.5, 4, 98], ['A5', 1, 3, 96],
          ['G5', 2, 3, 98], ['D5', 1, 1, 92],
          ['F#5', 1.5, 3, 96], ['E5', 0.5, 2, 92], ['D5', 1, 1, 90],
          ['G5', 3, 3, 100],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda (Amen)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Cm', 3],
          ['G/D', 2], ['D7', 1],
          ['G', 3],
        ],
        right: [
          ['E5', 1.5, 4, 86], ['C5', 0.5, 2, 82], ['G4', 1, 1, 78],
          ['Eb5', 1.5, 4, 84], ['C5', 0.5, 2, 80], ['G4', 1, 1, 76],
          ['B4', 1, 3, 82], ['G4', 1, 1, 78], ['A4', 1, 2, 78],
          ['G4', 3, 2, 80],
        ],
      },
    },
  },
};
