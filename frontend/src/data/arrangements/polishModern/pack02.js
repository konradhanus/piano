/**
 * Bespoke full-length multi-tier arrangements (Tiers 1–5) — Polish Modern Pack 02.
 * Songs:
 *  - brathanki-czerwone-korale
 *  - budka-suflera-bal-wszystkich-swietych
 *  - krawczyk-bo-jestes-ty
 *  - ich-troje-a-wszystko-to
 */

export default {
  'brathanki-czerwone-korale': {
    defaultTier: 2,
    style: 'tango',
    tierBpms: { 1: 108, 2: 120, 3: 128, 4: 132, 5: 136 },
    tierDescriptions: {
      1: 'Uproszczony motyw zwrotki w d-moll z pojedynczym basem — idealny na start.',
      2: 'Klasyczna zwrotka i refren w tanecznym rytmie folk-tanga.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką, zakończeniem i ciepłymi dwudźwiękami.',
      4: 'Pełny utwór w tempie koncertowym — wszystkie części, mostek i finałowy refren.',
      5: 'Wersja mistrzowska z wirtuozowskim solem skrzypcowym na fortepian i pełnymi oktawami.',
    },
    parts: {
      intro: {
        label: 'Wstęp (motyw ludowy)',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['A4', 0.5, 4], ['Bb4', 0.5, 5], ['A4', 0.5, 4], ['G4', 0.5, 3], ['F4', 1, 2], ['D4', 1, 1],
          // Bar 2 (4 beats)
          ['Bb4', 1.5, 5], ['A4', 0.5, 4], ['G4', 1, 3], ['F4', 1, 2],
          // Bar 3 (4 beats)
          ['G4', 0.5, 2], ['A4', 0.5, 3], ['Bb4', 1, 4], ['A4', 1, 3], ['G4', 1, 2],
          // Bar 4 (4 beats)
          ['E4', 1, 1], ['A4', 1, 4], ['C#5', 1, 5], ['A4', 1, 3],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['C', 4],
          ['Bb', 4],
          ['A7', 4],
          ['Dm', 4],
          ['F', 4],
          ['Gm', 2],
          ['A7', 2],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['D4', 0.5, 1], ['F4', 0.5, 2], ['A4', 1, 4], ['D5', 1, 5], ['A4', 1, 3],
          // Bar 2 (4 beats)
          ['G4', 0.5, 2], ['A4', 0.5, 3], ['G4', 1, 2], ['E4', 1, 1], ['C5', 1, 5],
          // Bar 3 (4 beats)
          ['Bb4', 1, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 1, 1], ['G4', 1, 2],
          // Bar 4 (4 beats)
          ['A4', 1.5, 4], ['G4', 0.5, 3], ['E4', 2, 1],
          // Bar 5 (4 beats)
          ['D4', 0.5, 1], ['E4', 0.5, 2], ['F4', 1, 3], ['A4', 1, 4], ['D5', 1, 5],
          // Bar 6 (4 beats)
          ['C5', 1, 4], ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3],
          // Bar 7 (4 beats)
          ['Bb4', 1, 4], ['G4', 1, 2], ['A4', 1, 3], ['C#5', 1, 5],
          // Bar 8 (4 beats)
          ['D5', 3, 5], [null, 1],
        ],
      },
      bridge: {
        label: 'Mostek (kontrast)',
        style: 'tango',
        chords: [
          ['Bb', 4],
          ['F', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Bb', 4],
          ['C', 4],
          ['Gm', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['Bb4', 1.5, 3], ['C5', 0.5, 4], ['D5', 1, 5], ['Bb4', 1, 3],
          // Bar 2 (4 beats)
          ['A4', 1.5, 2], ['Bb4', 0.5, 3], ['C5', 2, 4],
          // Bar 3 (4 beats)
          ['Bb4', 1, 4], ['A4', 1, 3], ['G4', 1, 2], ['Bb4', 1, 4],
          // Bar 4 (4 beats)
          ['A4', 2, 3], ['E4', 1, 1], ['A4', 1, 3],
          // Bar 5 (4 beats)
          ['D5', 1, 5], ['C5', 1, 4], ['Bb4', 1, 3], ['D5', 1, 5],
          // Bar 6 (4 beats)
          ['C5', 1.5, 4], ['D5', 0.5, 5], ['E5', 2, 5],
          // Bar 7 (4 beats)
          ['D5', 1, 4], ['Bb4', 1, 2], ['G4', 1, 1], ['Bb4', 1, 3],
          // Bar 8 (4 beats)
          ['A4', 2, 2], ['C#5', 1, 4], ['E5', 1, 5],
        ],
      },
      solo: {
        label: 'Solo skrzypcowe (fortepian)',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['C', 4],
          ['Bb', 4],
          ['A7', 4],
          ['Gm', 4],
          ['Dm/F', 4],
          ['E7', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['D5', 0.5, 3], ['E5', 0.5, 4], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 2 (4 beats)
          ['G4', 0.5, 1], ['A4', 0.5, 2], ['C5', 0.5, 4], ['E5', 0.5, 5], ['D5', 1, 4], ['C5', 1, 3],
          // Bar 3 (4 beats)
          ['Bb4', 0.5, 2], ['C5', 0.5, 3], ['D5', 0.5, 4], ['F5', 0.5, 5], ['D5', 1, 4], ['Bb4', 1, 2],
          // Bar 4 (4 beats)
          ['A4', 0.5, 2], ['G#4', 0.5, 1], ['A4', 0.5, 2], ['C#5', 0.5, 4], ['E5', 1, 5], ['A4', 1, 2],
          // Bar 5 (4 beats)
          ['G4', 0.5, 1], ['Bb4', 0.5, 2], ['D5', 0.5, 4], ['G5', 0.5, 5], ['F5', 1, 4], ['D5', 1, 3],
          // Bar 6 (4 beats)
          ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['A4', 0.5, 1], ['D5', 1, 3], ['A4', 1, 1],
          // Bar 7 (4 beats)
          ['B4', 0.5, 2], ['G#4', 0.5, 1], ['E4', 0.5, 1], ['B4', 0.5, 3], ['E5', 1, 5], ['D5', 1, 4],
          // Bar 8 (4 beats)
          ['C#5', 1, 3], ['A4', 0.5, 1], ['C#5', 0.5, 3], ['E5', 1, 4], ['A5', 1, 5],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['C', 4],
          ['Bb', 4],
          ['A7', 4],
          ['Dm', 4],
          ['C', 4],
          ['Gm', 2],
          ['A7', 2],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['A5', 1, 5], ['A5', 1, 5], ['Bb5', 1, 5], ['A5', 1, 4],
          // Bar 2 (4 beats)
          ['G5', 1, 3], ['F5', 1, 2], ['E5', 2, 1],
          // Bar 3 (4 beats)
          ['F5', 1, 3], ['G5', 1, 4], ['A5', 1, 5], ['F5', 1, 3],
          // Bar 4 (4 beats)
          ['E5', 2, 2], ['C#5', 2, 1],
          // Bar 5 (4 beats)
          ['D5', 1, 2], ['F5', 1, 4], ['A5', 1, 5], ['F5', 1, 3],
          // Bar 6 (4 beats)
          ['G5', 1, 4], ['E5', 1, 2], ['C5', 2, 1],
          // Bar 7 (4 beats)
          ['D5', 1, 3], ['Bb4', 1, 1], ['C#5', 1, 2], ['E5', 1, 4],
          // Bar 8 (4 beats)
          ['D5', 4, 3],
        ],
      },
      outro: {
        label: 'Zakończenie',
        style: 'tango',
        chords: [
          ['Gm', 4],
          ['Dm', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['Bb4', 1, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 1, 1], ['G4', 1, 2],
          // Bar 2 (4 beats)
          ['A4', 1.5, 4], ['F4', 0.5, 2], ['D4', 2, 1],
          // Bar 3 (4 beats)
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['A4', 1, 3], ['C#5', 1, 5], ['A4', 1, 3],
          // Bar 4 (4 beats)
          ['D5', 3, 5], [null, 1],
        ],
      },
    },
  },

  'budka-suflera-bal-wszystkich-swietych': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 100, 2: 112, 3: 118, 4: 122, 5: 126 },
    tierDescriptions: {
      1: 'Uproszczony motyw zwrotki w e-moll z oszczędnym basem — świetny start.',
      2: 'Klasyczna zwrotka i refren z pulsującym akompaniamentem pop.',
      3: 'Rozszerzony układ ze wstępem, drugą zwrotką, kodą i harmonijnymi dwudźwiękami.',
      4: 'Pełny utwór w tempie radiowego przeboju — kompletna forma z mostkiem.',
      5: 'Wersja koncertowa z dynamicznym solem klawiszowo-saksofonowym i oktawowym finałem.',
    },
    parts: {
      intro: {
        label: 'Wstęp taneczny',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['Am', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 1, 5], ['B4', 0.5, 2], ['E5', 0.5, 5], ['D5', 1, 4], ['B4', 1, 2],
          // Bar 2 (4 beats)
          ['C5', 1, 3], ['G4', 0.5, 1], ['C5', 0.5, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 3 (4 beats)
          ['A4', 1, 2], ['B4', 0.5, 3], ['C5', 0.5, 4], ['B4', 1, 3], ['A4', 1, 2],
          // Bar 4 (4 beats)
          ['F#4', 1, 1], ['B4', 1, 3], ['D#5', 1, 5], ['B4', 1, 3],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozwinięcie)',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
          ['Am', 4],
          ['D', 2],
          ['B7', 2],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['B4', 0.5, 3], ['B4', 0.5, 3], ['E5', 1, 5], ['D5', 1, 4], ['B4', 1, 2],
          // Bar 2 (4 beats)
          ['A4', 1.5, 2], ['B4', 0.5, 3], ['A4', 1, 2], ['F#4', 1, 1],
          // Bar 3 (4 beats)
          ['G4', 1, 2], ['C5', 1, 5], ['B4', 1, 4], ['G4', 1, 2],
          // Bar 4 (4 beats)
          ['F#4', 1.5, 1], ['G4', 0.5, 2], ['B4', 2, 4],
          // Bar 5 (4 beats)
          ['E5', 1, 5], ['D5', 0.5, 4], ['B4', 0.5, 2], ['G4', 1, 1], ['B4', 1, 3],
          // Bar 6 (4 beats)
          ['C5', 1, 4], ['A4', 1, 2], ['E4', 1, 1], ['A4', 1, 3],
          // Bar 7 (4 beats)
          ['F#4', 1, 1], ['A4', 1, 2], ['B4', 1, 3], ['D#5', 1, 5],
          // Bar 8 (4 beats)
          ['E5', 3, 5], [null, 1],
        ],
      },
      bridge: {
        label: 'Mostek (modulacja)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['Em', 4],
          ['Am', 4],
          ['D', 4],
          ['C', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3], ['G4', 1, 1],
          // Bar 2 (4 beats)
          ['F#4', 1, 1], ['A4', 1, 2], ['D5', 2, 5],
          // Bar 3 (4 beats)
          ['B4', 1.5, 3], ['C5', 0.5, 4], ['D5', 1, 5], ['B4', 1, 3],
          // Bar 4 (4 beats)
          ['G4', 2, 1], ['B4', 1, 3], ['E5', 1, 5],
          // Bar 5 (4 beats)
          ['C5', 1, 4], ['B4', 1, 3], ['A4', 1, 2], ['C5', 1, 4],
          // Bar 6 (4 beats)
          ['D5', 1.5, 5], ['C5', 0.5, 4], ['A4', 2, 2],
          // Bar 7 (4 beats)
          ['G4', 1, 1], ['C5', 1, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 8 (4 beats)
          ['B4', 2, 2], ['D#5', 1, 4], ['F#5', 1, 5],
        ],
      },
      solo: {
        label: 'Solo koncertowe',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['Am', 4],
          ['D', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['F#m7b5', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 0.5, 3], ['G5', 0.5, 5], ['E5', 0.5, 3], ['B4', 0.5, 1], ['E5', 1, 3], ['D5', 1, 2],
          // Bar 2 (4 beats)
          ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 3 (4 beats)
          ['D5', 0.5, 3], ['F#5', 0.5, 5], ['D5', 0.5, 3], ['A4', 0.5, 1], ['D5', 1, 3], ['C5', 1, 2],
          // Bar 4 (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 1, 5], ['F#5', 1, 4], ['D5', 1, 2],
          // Bar 5 (4 beats)
          ['E5', 0.5, 4], ['C5', 0.5, 2], ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['G5', 1, 5],
          // Bar 6 (4 beats)
          ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1], ['C5', 1, 2], ['E5', 1, 4],
          // Bar 7 (4 beats)
          ['F#5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 1, 2], ['F#5', 1, 5],
          // Bar 8 (4 beats)
          ['D#5', 1, 4], ['B4', 0.5, 2], ['D#5', 0.5, 4], ['F#5', 1, 5], ['B5', 1, 5],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['Am', 4],
          ['D', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['C', 2],
          ['B7', 2],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['G5', 1, 4], ['F#5', 1, 3], ['E5', 1, 2], ['B5', 1, 5],
          // Bar 2 (4 beats)
          ['A5', 1, 4], ['E5', 1, 2], ['C5', 2, 1],
          // Bar 3 (4 beats)
          ['F#5', 1, 4], ['E5', 1, 3], ['D5', 1, 2], ['A5', 1, 5],
          // Bar 4 (4 beats)
          ['G5', 2, 4], ['D5', 2, 2],
          // Bar 5 (4 beats)
          ['E5', 1, 3], ['G5', 1, 5], ['C5', 1, 1], ['E5', 1, 3],
          // Bar 6 (4 beats)
          ['A5', 1, 5], ['E5', 1, 3], ['C5', 2, 1],
          // Bar 7 (4 beats)
          ['E5', 1, 3], ['G5', 1, 5], ['F#5', 1, 4], ['D#5', 1, 2],
          // Bar 8 (4 beats)
          ['E5', 4, 3],
        ],
      },
      outro: {
        label: 'Zakończenie',
        style: 'pop',
        chords: [
          ['C', 4],
          ['D', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 1, 4], ['C5', 1, 2], ['G4', 1, 1], ['C5', 1, 3],
          // Bar 2 (4 beats)
          ['D5', 1.5, 4], ['A4', 0.5, 2], ['F#4', 2, 1],
          // Bar 3 (4 beats)
          ['B4', 1, 2], ['D#5', 1, 4], ['F#5', 1, 5], ['D#5', 1, 3],
          // Bar 4 (4 beats)
          ['E5', 3, 4], [null, 1],
        ],
      },
    },
  },

  'krawczyk-bo-jestes-ty': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 72, 2: 78, 3: 82, 4: 84, 5: 86 },
    tierDescriptions: {
      1: 'Spokojny fragment ballady w C-dur z czytelną melodią i pojedynczym basem.',
      2: 'Klasyczna zwrotka i refren z płynnym, balladowym akompaniamentem.',
      3: 'Rozszerzona ballada ze wstępem, drugą zwrotką, kodą i ciepłymi współbrzmieniami.',
      4: 'Pełny utwór — wszystkie sekcje, liryczny mostek z akordem f-moll i wielki refren.',
      5: 'Wersja mistrzowska z ekspresyjnym solem fortepianowym, pasażami i oktawowym finałem.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (fragment)', intensity: 0 },
        { part: 'base2', label: 'Refren (początek)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren (Bo jesteś ty)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp liryczny',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 2],
          ['G', 2],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E4', 1, 1], ['G4', 1, 2], ['C5', 1.5, 4], ['D5', 0.5, 5],
          // Bar 2 (4 beats)
          ['B4', 2, 3], ['G4', 1, 1], ['D5', 1, 5],
          // Bar 3 (4 beats)
          ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 2, 2],
          // Bar 4 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['B4', 2, 3],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozwinięcie)',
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
          // Bar 1 (4 beats)
          ['G4', 1, 2], ['C5', 1, 4], ['E5', 1.5, 5], ['D5', 0.5, 4],
          // Bar 2 (4 beats)
          ['D5', 2, 4], ['B4', 1, 3], ['G4', 1, 1],
          // Bar 3 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['E5', 1.5, 5], ['C5', 0.5, 3],
          // Bar 4 (4 beats)
          ['B4', 3, 2], [null, 1],
          // Bar 5 (4 beats)
          ['A4', 1, 3], ['B4', 0.5, 4], ['C5', 0.5, 5], ['A4', 1, 3], ['F4', 1, 1],
          // Bar 6 (4 beats)
          ['G4', 1.5, 2], ['E4', 0.5, 1], ['C5', 2, 5],
          // Bar 7 (4 beats)
          ['F4', 1, 2], ['A4', 1, 3], ['C5', 1, 5], ['A4', 1, 3],
          // Bar 8 (4 beats)
          ['G4', 2, 2], ['B4', 2, 4],
        ],
      },
      bridge: {
        label: 'Mostek (kulminacja)',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Fm', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['E5', 2, 5],
          // Bar 2 (4 beats)
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['B4', 2, 2],
          // Bar 3 (4 beats)
          ['G4', 1, 1], ['B4', 1, 3], ['D5', 2, 5],
          // Bar 4 (4 beats)
          ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 2, 2],
          // Bar 5 (4 beats)
          ['F4', 1, 1], ['A4', 1, 2], ['C5', 1, 4], ['F5', 1, 5],
          // Bar 6 (4 beats)
          ['E5', 1, 4], ['D5', 1, 3], ['B4', 2, 2],
          // Bar 7 (4 beats)
          ['Ab4', 1.5, 2], ['C5', 0.5, 4], ['F5', 1, 5], ['Eb5', 1, 4],
          // Bar 8 (4 beats)
          ['D5', 2, 3], ['B4', 1, 2], ['G4', 1, 1],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['Em7', 4],
          ['Am', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em7', 2],
          ['Am', 2],
          ['F', 2],
          ['G', 2],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 0.5, 3], ['G5', 0.5, 5], ['E5', 0.5, 3], ['C5', 0.5, 1], ['G4', 1, 1], ['C5', 1, 3],
          // Bar 2 (4 beats)
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 1, 5], ['E5', 1, 4], ['B4', 1, 2],
          // Bar 3 (4 beats)
          ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 1, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2],
          // Bar 4 (4 beats)
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 5 (4 beats)
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['D5', 1, 4], ['C5', 1, 3], ['A4', 1, 2],
          // Bar 6 (4 beats)
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['F5', 1, 5], ['D5', 1, 3], ['B4', 1, 2],
          // Bar 7 (4 beats)
          ['G4', 1, 1], ['E5', 1, 5], ['C5', 1, 3], ['A4', 1, 2],
          // Bar 8 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['D5', 1, 4], ['G5', 1, 5],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 2],
          ['G7', 2],
          ['C', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['G5', 1, 3], ['C6', 1, 5], ['B5', 1, 4], ['A5', 1, 3],
          // Bar 2 (4 beats)
          ['G5', 1.5, 3], ['F5', 0.5, 2], ['D5', 2, 1],
          // Bar 3 (4 beats)
          ['E5', 1, 2], ['A5', 1, 5], ['G5', 1, 4], ['E5', 1, 2],
          // Bar 4 (4 beats)
          ['B4', 2, 1], ['E5', 2, 3],
          // Bar 5 (4 beats)
          ['F5', 1, 4], ['E5', 1, 3], ['D5', 1, 2], ['C5', 1, 1],
          // Bar 6 (4 beats)
          ['E5', 1.5, 3], ['D5', 0.5, 2], ['C5', 2, 1],
          // Bar 7 (4 beats)
          ['F5', 1, 4], ['D5', 1, 2], ['G5', 1, 5], ['B4', 1, 1],
          // Bar 8 (4 beats)
          ['C5', 4, 2],
        ],
      },
      outro: {
        label: 'Zakończenie',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['Fm', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['E5', 2, 5],
          // Bar 2 (4 beats)
          ['Ab4', 1, 2], ['C5', 1, 4], ['F5', 1, 5], ['Eb5', 1, 4],
          // Bar 3 (4 beats)
          ['D5', 1.5, 3], ['C5', 0.5, 2], ['B4', 2, 1],
          // Bar 4 (4 beats)
          ['C5', 3, 2], [null, 1],
        ],
      },
    },
  },

  'ich-troje-a-wszystko-to': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 102, 2: 114, 3: 120, 4: 124, 5: 128 },
    tierDescriptions: {
      1: 'Prosty fragment przeboju na akordach C–G–Am–F z pojedynczym basem.',
      2: 'Klasyczna zwrotka i refren z rytmicznym akompaniamentem pop.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, zakończeniem i dwudźwiękami.',
      4: 'Pełny utwór w koncertowym tempie — wszystkie części, dramatyczny mostek i wielki refren.',
      5: 'Wersja mistrzowska z przebojowym solem fortepianowym i pełną fakturą oktawową.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (fragment)', intensity: 0 },
        { part: 'base2', label: 'Refren (początek)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'solo', label: 'Interludium fortepianowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp koncertowy',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 2],
          ['G', 2],
        ],
        right: [
          // Bar 1 (4 beats)
          ['C5', 1, 4], ['G4', 0.5, 1], ['C5', 0.5, 4], ['E5', 1, 5], ['C5', 1, 4],
          // Bar 2 (4 beats)
          ['B4', 1, 3], ['G4', 0.5, 1], ['B4', 0.5, 3], ['D5', 1, 5], ['B4', 1, 3],
          // Bar 3 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 4 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['B4', 1, 3], ['G4', 1, 1],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G', 4],
          ['Dm7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['G4', 0.5, 2], ['G4', 0.5, 2], ['C5', 1, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 2 (4 beats)
          ['B4', 1, 3], ['G4', 1, 1], ['D5', 1, 4], ['B4', 1, 2],
          // Bar 3 (4 beats)
          ['A4', 0.5, 2], ['B4', 0.5, 3], ['C5', 1, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 4 (4 beats)
          ['A4', 2, 2], ['F4', 1, 1], ['A4', 1, 2],
          // Bar 5 (4 beats)
          ['G4', 1, 2], ['C5', 1, 4], ['E5', 1, 5], ['G5', 1, 5],
          // Bar 6 (4 beats)
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['B4', 2, 2],
          // Bar 7 (4 beats)
          ['A4', 1, 2], ['F4', 1, 1], ['D5', 1, 5], ['C5', 1, 4],
          // Bar 8 (4 beats)
          ['B4', 2, 3], ['G4', 1, 1], ['B4', 1, 3],
        ],
      },
      bridge: {
        label: 'Mostek (kulminacja)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G', 4],
          ['Am', 4],
          ['Dm7', 4],
          ['F', 4],
          ['G7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3], ['A4', 1, 1],
          // Bar 2 (4 beats)
          ['C5', 1, 3], ['A4', 1, 1], ['F5', 2, 5],
          // Bar 3 (4 beats)
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 4 (4 beats)
          ['D5', 2, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 5 (4 beats)
          ['C5', 1, 3], ['D5', 1, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 6 (4 beats)
          ['F5', 1.5, 5], ['E5', 0.5, 4], ['D5', 2, 3],
          // Bar 7 (4 beats)
          ['C5', 1, 3], ['A4', 1, 1], ['F5', 1, 5], ['E5', 1, 4],
          // Bar 8 (4 beats)
          ['D5', 2, 3], ['B4', 1, 2], ['G5', 1, 5],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['C/E', 4],
          ['F', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['E5', 0.5, 3], ['G5', 0.5, 5], ['E5', 0.5, 3], ['C5', 0.5, 1], ['E5', 1, 3], ['G5', 1, 5],
          // Bar 2 (4 beats)
          ['D5', 0.5, 2], ['G5', 0.5, 5], ['D5', 0.5, 2], ['B4', 0.5, 1], ['D5', 1, 2], ['B4', 1, 1],
          // Bar 3 (4 beats)
          ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 4 (4 beats)
          ['F5', 0.5, 4], ['E5', 0.5, 3], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 1, 2], ['F5', 1, 5],
          // Bar 5 (4 beats)
          ['E5', 0.5, 4], ['C5', 0.5, 2], ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['G5', 1, 5],
          // Bar 6 (4 beats)
          ['A5', 0.5, 5], ['F5', 0.5, 3], ['C5', 1, 1], ['F5', 1, 3], ['A5', 1, 5],
          // Bar 7 (4 beats)
          ['F5', 0.5, 4], ['D5', 0.5, 2], ['A4', 0.5, 1], ['D5', 0.5, 2], ['F5', 1, 4], ['D5', 1, 2],
          // Bar 8 (4 beats)
          ['G5', 1, 5], ['D5', 0.5, 2], ['B4', 0.5, 1], ['D5', 1, 2], ['G5', 1, 5],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['C6', 1, 5], ['C6', 1, 5], ['B5', 1, 4], ['A5', 1, 3],
          // Bar 2 (4 beats)
          ['G5', 1.5, 2], ['E5', 0.5, 1], ['D5', 2, 1],
          // Bar 3 (4 beats)
          ['E5', 1, 2], ['A5', 1, 5], ['G5', 1, 4], ['E5', 1, 2],
          // Bar 4 (4 beats)
          ['F5', 2, 3], ['C5', 2, 1],
          // Bar 5 (4 beats)
          ['E5', 1, 3], ['G5', 1, 5], ['C6', 1, 5], ['G5', 1, 3],
          // Bar 6 (4 beats)
          ['A5', 1, 4], ['F5', 1, 2], ['C5', 2, 1],
          // Bar 7 (4 beats)
          ['D5', 1, 2], ['G5', 1, 5], ['B4', 1, 1], ['D5', 1, 2],
          // Bar 8 (4 beats)
          ['C5', 4, 1],
        ],
      },
      outro: {
        label: 'Zakończenie',
        style: 'pop',
        chords: [
          ['F', 4],
          ['G', 4],
          ['C/G', 2],
          ['G7', 2],
          ['C', 4],
        ],
        right: [
          // Bar 1 (4 beats)
          ['A4', 1, 2], ['C5', 1, 4], ['F5', 1, 5], ['C5', 1, 3],
          // Bar 2 (4 beats)
          ['B4', 1, 2], ['D5', 1, 4], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 3 (4 beats)
          ['E5', 1, 4], ['C5', 1, 2], ['D5', 1, 3], ['B4', 1, 1],
          // Bar 4 (4 beats)
          ['C5', 3, 2], [null, 1],
        ],
      },
    },
  },
};
