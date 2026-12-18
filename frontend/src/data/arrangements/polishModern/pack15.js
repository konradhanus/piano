/**
 * Bespoke multi-tier piano arrangements (Tiers 1–5) for Polish Modern pack 15:
 *  - Polska Scena 2026 — "Nowy świt (Współczesny Pop 2026)" (a-moll, 4/4, 120 BPM)
 *  - Polska Alternatywa 2026 — "Nocny pociąg nad morze" (C-dur, 4/4, 104 BPM)
 *  - Krzysztof Krawczyk & Goran Bregović — "Mój przyjacielu" (d-moll, 4/4, 116 BPM)
 *  - Łzy — "Agnieszka już dawno..." (a-moll, 4/4, 130 BPM)
 */

export default {
  'meskie-granie-nowy-swit-2026': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 96, 2: 108, 3: 115, 4: 120, 5: 124 },
    tierDescriptions: {
      1: 'Rozpoznawalny motyw zwrotki w a-moll — przystępny fragment z pojedynczą melodią i prostym basem.',
      2: 'Klasyczna pętla zwrotki i refrenu z pulsującym akompaniamentem popowym.',
      3: 'Rozszerzona aranżacja ze wstępem syntezatorowo-fortepianowym, drugą zwrotką i zakończeniem.',
      4: 'Pełny utwór (wstęp, 2 zwrotki, refreny, mostek z napięciem Esus4–E7, refren finałowy i outro).',
      5: 'Wersja koncertowa — wirtuozerskie solo fortepianowe, wysokie oktawy, pełne akordy i dynamika sceniczna.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięcie)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięcie)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dm7–Esus4–E7)', intensity: 2 },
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
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am): pulsing synth-pop motif (4 beats)
          ['E5', 0.5, 5, 78], ['C5', 0.5, 3, 74], ['A4', 1, 1, 76], ['B4', 0.5, 2, 74], ['C5', 0.5, 3, 78], ['E5', 1, 5, 82],
          // Bar 2 (Fmaj7): warm lyric response (4 beats)
          ['E5', 1, 5, 80], ['C5', 0.5, 3, 76], ['A4', 0.5, 1, 74], ['C5', 1, 3, 78], ['A4', 1, 1, 74],
          // Bar 3 (C): rising luminous shimmer (4 beats)
          ['G4', 0.5, 1, 76], ['C5', 0.5, 2, 78], ['E5', 1, 4, 82], ['G5', 1, 5, 84], ['E5', 1, 4, 80],
          // Bar 4 (G): poised dominant breath into Verse 1 (4 beats)
          ['D5', 1.5, 4, 82], ['B4', 0.5, 2, 76], ['G4', 1, 1, 74], ['B4', 1, 2, 78],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozwinięcie)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['G', 4],
          ['Dm7', 4],
          ['Fmaj7', 4],
          ['G', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am): syncopated pop contour (4 beats)
          ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 1, 4, 88], ['D5', 0.5, 3, 84], ['C5', 0.5, 2, 82], ['E5', 1, 4, 88],
          // Bar 2 (G): buoyant step-down (4 beats)
          ['D5', 1, 4, 86], ['B4', 0.5, 2, 82], ['G4', 0.5, 1, 80], ['B4', 1, 2, 84], ['D5', 1, 4, 86],
          // Bar 3 (F): uplifting leap (4 beats)
          ['C5', 0.5, 2, 84], ['A4', 0.5, 1, 80], ['F4', 0.5, 1, 78], ['A4', 0.5, 2, 82], ['C5', 1, 4, 86], ['F5', 1, 5, 90],
          // Bar 4 (G): bright rhythmic turnaround (4 beats)
          ['D5', 1.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 1, 1, 80], ['B4', 1, 2, 84],
          // Bar 5 (Dm7): deeper color shift (4 beats)
          ['F5', 1, 5, 90], ['E5', 0.5, 4, 86], ['D5', 0.5, 3, 84], ['C5', 1, 2, 82], ['A4', 1, 1, 80],
          // Bar 6 (Fmaj7): glowing harmonic suspension (4 beats)
          ['E5', 1.5, 5, 88], ['C5', 0.5, 3, 84], ['A4', 1, 1, 82], ['C5', 1, 3, 84],
          // Bar 7 (G): driving pre-chorus push (4 beats)
          ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 86], ['G5', 1, 5, 92], ['F5', 0.5, 4, 88], ['D5', 0.5, 3, 84], ['B4', 1, 2, 82],
          // Bar 8 (G): open rhythmic launch into Chorus/Outro (4 beats)
          ['D5', 1, 3, 86], ['G5', 1, 5, 92], ['D5', 2, 3, 86],
        ],
      },
      bridge: {
        label: 'Mostek (Dm7–Esus4–E7)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['G', 4],
          ['Dm7', 4],
          ['F', 4],
          ['Esus4', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm7): reflective half-time shift (4 beats)
          ['A5', 1.5, 5, 88], ['F5', 0.5, 3, 84], ['D5', 1, 2, 82], ['C5', 1, 1, 80],
          // Bar 2 (Fmaj7): warm singing line (4 beats)
          ['E5', 1.5, 4, 88], ['C5', 0.5, 2, 84], ['A4', 2, 1, 82],
          // Bar 3 (C): open dawn horizon (4 beats)
          ['G4', 1, 1, 82], ['C5', 1, 2, 86], ['E5', 1, 4, 90], ['G5', 1, 5, 92],
          // Bar 4 (G): lingering suspension (4 beats)
          ['F#5', 0.5, 4, 88], ['G5', 0.5, 5, 90], ['D5', 2, 3, 86], ['B4', 1, 2, 82],
          // Bar 5 (Dm7): gathering intensity (4 beats)
          ['D5', 0.5, 2, 86], ['F5', 0.5, 4, 88], ['A5', 1, 5, 94], ['G5', 1, 4, 90], ['F5', 1, 3, 88],
          // Bar 6 (F): broad anthem lift (4 beats)
          ['C5', 1, 1, 86], ['F5', 1, 3, 90], ['A5', 2, 5, 96],
          // Bar 7 (Esus4): dramatic dominant suspension (4 beats)
          ['E5', 1, 3, 92], ['A5', 1, 5, 96], ['E5', 1, 3, 90], ['D5', 1, 2, 88],
          // Bar 8 (E7): sharp leading-tone drive to final chorus (4 beats)
          ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['E5', 1, 3, 92], ['G#5', 2, 5, 98],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G', 4],
          ['Dm7', 4],
          ['F', 4],
          ['G', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): crisp 16th-note synth-piano run (4 beats)
          ['A4', 0.5, 1, 90], ['C5', 0.5, 2, 92], ['E5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['G5', 0.25, 4, 94], ['E5', 0.25, 3, 92], ['C5', 0.5, 2, 90], ['E5', 1, 4, 94],
          // Bar 2 (F): cascading arpeggio motif (4 beats)
          ['F5', 0.5, 5, 96], ['C5', 0.5, 3, 92], ['A4', 0.5, 1, 88], ['C5', 0.5, 2, 90], ['F5', 0.5, 4, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 92],
          // Bar 3 (C): radiant syncopated sequence (4 beats)
          ['E5', 0.5, 3, 94], ['G5', 0.5, 5, 98], ['C6', 1, 5, 102], ['B5', 0.5, 4, 96], ['G5', 0.5, 3, 92], ['E5', 1, 2, 90],
          // Bar 4 (G): energetic double-beat turn (4 beats)
          ['D5', 0.25, 2, 90], ['E5', 0.25, 3, 92], ['G5', 0.5, 5, 96], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 92], ['G5', 0.5, 5, 96], ['F5', 0.5, 4, 92], ['D5', 0.5, 2, 88],
          // Bar 5 (Dm7): expressive minor sequence (4 beats)
          ['F5', 0.5, 4, 94], ['A5', 0.5, 5, 98], ['D5', 0.5, 2, 90], ['F5', 0.5, 3, 92], ['C5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['D5', 0.5, 1, 88],
          // Bar 6 (F): soaring peak run (4 beats)
          ['C5', 0.5, 1, 90], ['F5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 94], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 90], ['A4', 0.5, 1, 88],
          // Bar 7 (G): driving rhythmic build (4 beats)
          ['B4', 0.5, 1, 92], ['D5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['B5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['F5', 0.5, 2, 94], ['D5', 0.5, 1, 90],
          // Bar 8 (E7): fiery dominant flourish into Final Chorus (4 beats)
          ['E5', 0.5, 2, 94], ['G#5', 0.5, 4, 98], ['B5', 0.5, 5, 102], ['G#5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['D5', 0.5, 1, 90], ['B4', 1, 1, 88],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): soaring high-register chorus hook (4 beats)
          ['A5', 1, 5, 100], ['G5', 1, 4, 96], ['E5', 1, 2, 94], ['C5', 1, 1, 90],
          // Bar 2 (F): uplifting crest (4 beats)
          ['F5', 1, 3, 94], ['G5', 1, 4, 96], ['A5', 2, 5, 102],
          // Bar 3 (C): radiant peak (4 beats)
          ['G5', 1, 4, 98], ['E5', 1, 2, 94], ['C5', 1, 1, 90], ['E5', 1, 3, 94],
          // Bar 4 (G): triumphant suspension (4 beats)
          ['D5', 1.5, 2, 94], ['E5', 0.5, 3, 94], ['D5', 1, 2, 90], ['B4', 1, 1, 88],
          // Bar 5 (Am): full-voiced climax (4 beats)
          ['E5', 1, 2, 96], ['A5', 1, 5, 102], ['G5', 1, 4, 98], ['E5', 1, 2, 94],
          // Bar 6 (F): radiant descent (4 beats)
          ['F5', 1, 3, 96], ['E5', 1, 2, 94], ['C5', 1, 1, 90], ['A4', 1, 1, 88],
          // Bar 7 (G): final dominant surge (4 beats)
          ['B4', 1, 1, 90], ['D5', 1, 2, 94], ['G5', 1, 5, 100], ['E5', 1, 3, 94],
          // Bar 8 (Am): resonant tonic arrival (4 beats)
          ['A5', 4, 5, 102],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): gentle decrescendo echo (4 beats)
          ['E5', 1, 5, 82], ['C5', 1, 3, 78], ['A4', 2, 1, 74],
          // Bar 2 (G): warm coastal dawn breeze (4 beats)
          ['D5', 1.5, 4, 78], ['B4', 0.5, 2, 74], ['G4', 2, 1, 70],
          // Bar 3 (Em7): soft lingering reflection (4 beats)
          ['B4', 1, 3, 74], ['G4', 1, 1, 70], ['D5', 1, 5, 76], ['B4', 1, 3, 72],
          // Bar 4 (Am): clean tonic resolution (4 beats)
          ['A4', 4, 2, 72],
        ],
      },
    },
  },

  'alternatywa-nocny-pociag-2026': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: { 1: 86, 2: 96, 3: 100, 4: 104, 5: 108 },
    tierDescriptions: {
      1: 'Kameralny temat A w C-dur — spokojny puls pociągu z pojedynczą linią melodyczną.',
      2: 'Klasyczna forma A + Refren z płynnym akompaniamentem arpeggiowym.',
      3: 'Rozszerzona podróż nocna ze wstępem fortepianowym, drugą zwrotką i wyciszonym outrem.',
      4: 'Pełny utwór (wstęp, 2 tematy, refreny, liryczny mostek Am7–Gsus4–G7, finał i koda).',
      5: 'Wersja koncertowa — kaskadowe solo arpeggiowe, pełne akordy septymowe i oktawy.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Temat A (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (Odjazd)', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Temat B (Nocny brzeg)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (Odjazd)', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Temat B (Nocny brzeg)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Am7–Fmaj7–G7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Temat B (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i napięcie', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał nad morzem', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp (Odjazd)',
        style: 'arpeggio',
        chords: [
          ['Cmaj7', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Cmaj7): delicate steady train-rhythm arpeggio (4 beats)
          ['G4', 0.5, 1, 70], ['C5', 0.5, 2, 72], ['E5', 0.5, 4, 76], ['B4', 0.5, 3, 74], ['E5', 1, 4, 78], ['C5', 1, 2, 74],
          // Bar 2 (Am7): soft nostalgic reply (4 beats)
          ['A4', 0.5, 1, 72], ['C5', 0.5, 2, 74], ['E5', 1, 4, 78], ['G5', 1, 5, 80], ['E5', 1, 4, 76],
          // Bar 3 (Fmaj7): wide coastal horizon (4 beats)
          ['F4', 0.5, 1, 72], ['A4', 0.5, 2, 74], ['C5', 1, 3, 78], ['E5', 1, 5, 80], ['C5', 1, 3, 76],
          // Bar 4 (G): gentle breath before Theme A (4 beats)
          ['D5', 1.5, 4, 78], ['B4', 0.5, 2, 74], ['G4', 2, 1, 70],
        ],
      },
      verse2: {
        label: 'Temat B (Nocny brzeg)',
        style: 'arpeggio',
        chords: [
          ['Cmaj7', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Cmaj7): lyrical upper-register melody (4 beats)
          ['E5', 1, 3, 82], ['G5', 1, 5, 86], ['B4', 1, 1, 80], ['C5', 1, 2, 82],
          // Bar 2 (Am7): flowing step-wise response (4 beats)
          ['E5', 1.5, 4, 84], ['D5', 0.5, 3, 80], ['C5', 1, 2, 80], ['A4', 1, 1, 78],
          // Bar 3 (Fmaj7): intimate indie phrasing (4 beats)
          ['A4', 0.5, 1, 80], ['C5', 0.5, 2, 82], ['E5', 1, 4, 86], ['F5', 1, 5, 88], ['E5', 1, 4, 84],
          // Bar 4 (G): open cadence (4 beats)
          ['D5', 1.5, 3, 84], ['C5', 0.5, 2, 80], ['B4', 2, 1, 78],
          // Bar 5 (Em7): soft minor shadow (4 beats)
          ['G4', 0.5, 1, 78], ['B4', 0.5, 2, 80], ['D5', 1, 3, 84], ['G5', 1, 5, 88], ['F#5', 1, 4, 84],
          // Bar 6 (Am7): warm resolution inside minor (4 beats)
          ['E5', 1, 3, 84], ['C5', 1, 2, 80], ['G5', 1, 5, 88], ['E5', 1, 3, 84],
          // Bar 7 (Dm7): tender rising arc (4 beats)
          ['D5', 0.5, 2, 82], ['F5', 0.5, 4, 84], ['A5', 1, 5, 90], ['F5', 1, 4, 86], ['D5', 1, 2, 82],
          // Bar 8 (G): suspended dominant float (4 beats)
          ['E5', 1, 3, 84], ['D5', 1, 2, 82], ['B4', 1, 1, 78], ['G4', 1, 1, 76],
        ],
      },
      bridge: {
        label: 'Mostek (Am7–Fmaj7–G7)',
        style: 'ballad',
        chords: [
          ['Am7', 4],
          ['Em7', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['F', 4],
          ['Gsus4', 4],
          ['G7', 4],
        ],
        right: [
          // Bar 1 (Am7): nocturnal introspection (4 beats)
          ['C5', 1, 2, 82], ['E5', 1, 4, 86], ['G5', 1.5, 5, 90], ['E5', 0.5, 4, 84],
          // Bar 2 (Em7): sighing descent (4 beats)
          ['D5', 1.5, 3, 86], ['B4', 0.5, 2, 82], ['G4', 2, 1, 78],
          // Bar 3 (Fmaj7): warm glow over the sea (4 beats)
          ['A4', 1, 1, 82], ['C5', 1, 2, 84], ['E5', 1, 4, 88], ['A5', 1, 5, 92],
          // Bar 4 (C/E): calm floating chord tone (4 beats)
          ['G5', 2, 5, 90], ['E5', 1, 3, 86], ['C5', 1, 1, 82],
          // Bar 5 (Dm7): rising anticipation (4 beats)
          ['F5', 1, 4, 88], ['E5', 0.5, 3, 84], ['D5', 0.5, 2, 82], ['C5', 1, 1, 80], ['D5', 1, 2, 84],
          // Bar 6 (F): emotional swell (4 beats)
          ['A4', 1, 1, 84], ['C5', 1, 2, 88], ['F5', 1, 4, 92], ['A5', 1, 5, 96],
          // Bar 7 (Gsus4): suspended crest (4 beats)
          ['G5', 1.5, 5, 94], ['F5', 0.5, 4, 90], ['D5', 1, 2, 86], ['C5', 1, 1, 84],
          // Bar 8 (G7): poignant dominant resolve (4 beats)
          ['B4', 1, 1, 86], ['D5', 1, 2, 88], ['F5', 1, 4, 92], ['G5', 1, 5, 94],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'arpeggio',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['G/B', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): cascading 8th & 16th indie-piano pattern (4 beats)
          ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 86], ['E5', 0.5, 3, 88],
          // Bar 2 (G): shimmering upper filigree (4 beats)
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96], ['A5', 0.25, 4, 92], ['G5', 0.25, 3, 90], ['D5', 0.5, 1, 86], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 88], ['D5', 0.5, 2, 86],
          // Bar 3 (Em7): luminous falling sequence (4 beats)
          ['E5', 0.5, 3, 90], ['B4', 0.5, 1, 86], ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 86],
          // Bar 4 (Am7): expressive counter-line (4 beats)
          ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['C5', 0.5, 2, 86], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88],
          // Bar 5 (Dm7): flowing wave-like ascent (4 beats)
          ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 90], ['A5', 0.5, 5, 96], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 90],
          // Bar 6 (G): broad radiant peak (4 beats)
          ['G5', 0.5, 4, 94], ['D5', 0.5, 2, 90], ['B5', 0.5, 5, 98], ['A5', 0.5, 4, 96], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 90], ['D5', 0.5, 1, 88], ['B4', 0.5, 1, 86],
          // Bar 7 (Cmaj7): luminous major-7th arpeggio sweep (4 beats)
          ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['B5', 0.5, 5, 98], ['C6', 1, 5, 102], ['B5', 0.5, 4, 96], ['G5', 0.5, 3, 92],
          // Bar 8 (G/B): poised lead-in to Final Chorus (4 beats)
          ['D5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['D5', 1, 2, 90], ['B4', 1, 1, 86],
        ],
      },
      chorusFinal: {
        label: 'Wielki finał nad morzem',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): expansive upper-octave arrival (4 beats)
          ['C6', 1, 5, 98], ['B5', 1, 4, 94], ['G5', 1, 3, 92], ['E5', 1, 1, 88],
          // Bar 2 (G/B): sweeping lyrical arch (4 beats)
          ['G5', 1, 4, 94], ['A5', 1, 5, 98], ['B5', 2, 5, 100],
          // Bar 3 (Am7): tender high-voice glow (4 beats)
          ['A5', 1, 5, 96], ['G5', 1, 4, 94], ['E5', 1, 2, 90], ['C5', 1, 1, 88],
          // Bar 4 (Fmaj7): glowing suspension (4 beats)
          ['E5', 1.5, 4, 94], ['D5', 0.5, 3, 90], ['C5', 1, 2, 88], ['A4', 1, 1, 84],
          // Bar 5 (C): returning coastal theme (4 beats)
          ['E5', 1, 2, 92], ['G5', 1, 4, 96], ['C6', 1, 5, 100], ['G5', 1, 3, 94],
          // Bar 6 (F): soaring release (4 beats)
          ['A5', 1, 5, 98], ['F5', 1, 3, 94], ['C5', 1, 1, 88], ['A4', 1, 1, 84],
          // Bar 7 (G): gentle dominant swell (4 beats)
          ['B4', 1, 1, 86], ['D5', 1, 2, 90], ['G5', 1, 4, 96], ['D5', 1, 2, 90],
          // Bar 8 (C): serene final shore resolution (4 beats)
          ['C5', 4, 1, 92],
        ],
      },
      outro: {
        label: 'Koda',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): quiet receding tide (4 beats)
          ['E5', 1, 5, 78], ['C5', 1, 3, 74], ['A4', 2, 1, 70],
          // Bar 2 (G): warm nocturnal sigh (4 beats)
          ['D5', 1.5, 4, 74], ['B4', 0.5, 2, 70], ['G4', 2, 1, 68],
          // Bar 3 (Cmaj7): shimmering maj7 echo (4 beats)
          ['E4', 1, 1, 68], ['G4', 1, 2, 70], ['B4', 1, 4, 72], ['G4', 1, 2, 68],
          // Bar 4 (C): peaceful tonic close (4 beats)
          ['C5', 4, 5, 68],
        ],
      },
    },
  },

  'krawczyk-moj-przyjacielu': {
    defaultTier: 2,
    style: 'tango',
    tierBpms: { 1: 94, 2: 106, 3: 112, 4: 116, 5: 120 },
    tierDescriptions: {
      1: 'Chwytliwa zwrotka w d-moll — przystępna melodia i prosty bas w bałkańskim pulsie.',
      2: 'Klasyczna zwrotka i refren („Mój przyjacielu”) z akompaniamentem tanga bałkańskiego.',
      3: 'Rozszerzona aranżacja ze wstępem akordeonowo-fortepianowym, drugą zwrotką i mocną kodą.',
      4: 'Pełny utwór (wstęp, 2 zwrotki, refreny, mostek F–C–Bb–A7, refren finałowy i outro).',
      5: 'Wersja koncertowa — wirtuozerskie bałkańskie solo fortepianowe, oktawy i ognista dynamika.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren (Mój przyjacielu)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp bałkański', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (opowieść)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp bałkański', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (opowieść)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (F–C–Bb–A7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i napięcie', intensity: 2 },
        { part: 'solo', label: 'Solo bałkańskie', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp bałkański',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): Balkan brass/accordion fanfare motif (4 beats)
          ['A4', 1, 3, 86], ['F4', 0.5, 2, 82], ['D4', 0.5, 1, 80], ['A4', 1, 3, 86], ['D5', 1, 5, 90],
          // Bar 2 (Gm): expressive minor turn (4 beats)
          ['Bb4', 1.5, 4, 88], ['A4', 0.5, 3, 84], ['G4', 1, 2, 82], ['Bb4', 1, 4, 86],
          // Bar 3 (A7): harmonic-minor C# leading-tone bite (4 beats)
          ['A4', 1, 3, 86], ['G4', 0.5, 2, 82], ['F4', 0.5, 1, 80], ['E4', 1, 1, 82], ['C#4', 1, 1, 84],
          // Bar 4 (Dm): decisive cadence before Verse 1 (4 beats)
          ['D4', 1, 1, 84], ['F4', 1, 2, 86], ['A4', 2, 4, 88],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (opowieść)',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Dm): syncopated storytelling melody (4 beats)
          ['D5', 1, 4, 88], ['A4', 0.5, 2, 84], ['F4', 0.5, 1, 82], ['A4', 1, 2, 86], ['D5', 1, 4, 90],
          // Bar 2 (Gm): Balkan sighing ornament (4 beats)
          ['E5', 0.5, 5, 90], ['D5', 0.5, 4, 88], ['Bb4', 1, 2, 84], ['G4', 1, 1, 82], ['Bb4', 1, 3, 86],
          // Bar 3 (A7): sharp harmonic minor tension (4 beats)
          ['A4', 1, 3, 86], ['G4', 0.5, 2, 82], ['E4', 0.5, 1, 80], ['C#5', 1, 4, 90], ['A4', 1, 2, 86],
          // Bar 4 (Dm): confident arrival (4 beats)
          ['D5', 1.5, 5, 90], ['A4', 0.5, 3, 84], ['F4', 1, 2, 82], ['D4', 1, 1, 80],
          // Bar 5 (Dm): driving rhythmic pickup (4 beats)
          ['F4', 0.5, 1, 84], ['A4', 0.5, 2, 86], ['D5', 1, 4, 90], ['F5', 1, 5, 94], ['D5', 1, 4, 90],
          // Bar 6 (Bb): warm major submediant color (4 beats)
          ['D5', 1, 4, 90], ['C5', 0.5, 3, 86], ['Bb4', 0.5, 2, 84], ['F4', 1, 1, 82], ['Bb4', 1, 2, 86],
          // Bar 7 (Gm): swelling pre-chorus emotion (4 beats)
          ['G4', 0.5, 1, 84], ['Bb4', 0.5, 2, 86], ['D5', 1, 4, 90], ['E5', 1, 5, 92], ['D5', 1, 4, 88],
          // Bar 8 (A7): dramatic pause & dominant call (4 beats)
          ['C#5', 1, 3, 90], ['A4', 1, 2, 86], ['E5', 2, 5, 94],
        ],
      },
      bridge: {
        label: 'Mostek (F–C–Bb–A7)',
        style: 'tango',
        chords: [
          ['F', 4],
          ['C', 4],
          ['Bb', 4],
          ['A7', 4],
          ['Gm', 4],
          ['Dm', 4],
          ['E7', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (F): bright relative-major lift (4 beats)
          ['A4', 1, 2, 88], ['C5', 1, 3, 90], ['F5', 1.5, 5, 96], ['E5', 0.5, 4, 92],
          // Bar 2 (C): wide brass-style harmony (4 beats)
          ['E5', 1, 4, 92], ['D5', 1, 3, 88], ['C5', 1, 2, 86], ['G4', 1, 1, 82],
          // Bar 3 (Bb): warm lyrical contrast (4 beats)
          ['D5', 1, 4, 90], ['C5', 0.5, 3, 86], ['Bb4', 0.5, 2, 84], ['F4', 1, 1, 82], ['Bb4', 1, 2, 86],
          // Bar 4 (A7): stinging harmonic minor turnaround (4 beats)
          ['A4', 1, 2, 88], ['G4', 1, 1, 84], ['E4', 1, 1, 82], ['C#5', 1, 4, 90],
          // Bar 5 (Gm): rising tension (4 beats)
          ['D5', 1, 3, 90], ['Bb4', 1, 2, 86], ['G4', 1, 1, 84], ['D5', 1, 3, 90],
          // Bar 6 (Dm): bold declamation (4 beats)
          ['F5', 1.5, 5, 96], ['E5', 0.5, 4, 92], ['D5', 1, 3, 90], ['A4', 1, 1, 86],
          // Bar 7 (E7): secondary dominant drive V/V (4 beats)
          ['B4', 1, 2, 90], ['D5', 1, 3, 92], ['E5', 1, 4, 94], ['G#5', 1, 5, 98],
          // Bar 8 (A7): explosive dominant climax (4 beats)
          ['A5', 1, 5, 100], ['G5', 1, 4, 96], ['E5', 1, 2, 92], ['C#5', 1, 1, 90],
        ],
      },
      solo: {
        label: 'Solo bałkańskie',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): Balkan accordion-style 16th-note mordent & run (4 beats)
          ['D5', 0.5, 2, 94], ['E5', 0.25, 3, 96], ['F5', 0.25, 4, 98], ['E5', 0.5, 3, 94], ['D5', 0.5, 2, 92], ['A4', 0.5, 1, 90], ['D5', 0.5, 2, 94], ['F5', 0.5, 4, 96], ['A5', 0.5, 5, 100],
          // Bar 2 (Gm): fiery gypsy-minor turn (4 beats)
          ['G5', 0.5, 4, 96], ['Bb5', 0.5, 5, 100], ['A5', 0.5, 4, 96], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['E5', 0.5, 1, 90], ['D5', 0.5, 2, 92], ['Bb4', 0.5, 1, 88],
          // Bar 3 (A7): harmonic-minor scalar flash (4 beats)
          ['A4', 0.5, 1, 90], ['C#5', 0.5, 2, 94], ['E5', 0.5, 3, 96], ['G5', 0.5, 5, 98], ['F5', 0.5, 4, 94], ['E5', 0.5, 3, 92], ['C#5', 0.5, 2, 90], ['A4', 0.5, 1, 88],
          // Bar 4 (Dm): rhythmic syncopated cadence (4 beats)
          ['D5', 0.5, 2, 94], ['F5', 0.5, 4, 96], ['A5', 1, 5, 100], ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 92], ['A4', 1, 1, 90],
          // Bar 5 (Bb): triumphant brass fanfare run (4 beats)
          ['Bb4', 0.5, 1, 92], ['D5', 0.5, 2, 94], ['F5', 0.5, 4, 96], ['Bb5', 0.5, 5, 100], ['A5', 0.5, 4, 96], ['F5', 0.5, 3, 94], ['D5', 0.5, 2, 90], ['Bb4', 0.5, 1, 88],
          // Bar 6 (Gm): cascading minor triplet-feel eighths (4 beats)
          ['G4', 0.5, 1, 90], ['Bb4', 0.5, 2, 92], ['D5', 0.5, 3, 94], ['G5', 0.5, 5, 98], ['F5', 0.5, 4, 94], ['D5', 0.5, 3, 92], ['Bb4', 0.5, 2, 90], ['G4', 0.5, 1, 88],
          // Bar 7 (A7): blistering C#5–A5 climb (4 beats)
          ['A4', 0.5, 1, 92], ['C#5', 0.25, 2, 94], ['D5', 0.25, 3, 96], ['E5', 0.5, 4, 98], ['G5', 0.5, 5, 100], ['F5', 0.5, 4, 96], ['E5', 0.5, 3, 94], ['C#5', 1, 2, 92],
          // Bar 8 (Dm): commanding tonic stamp (4 beats)
          ['D5', 0.5, 2, 96], ['F5', 0.5, 4, 98], ['A5', 1, 5, 102], ['D5', 2, 2, 96],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['Gm', 4],
          ['C', 4],
          ['F', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): high-octave toast "Mój przyjacielu!" (4 beats)
          ['D5', 1.5, 2, 98], ['E5', 0.5, 3, 96], ['F5', 1, 4, 98], ['A5', 1, 5, 102],
          // Bar 2 (Gm): rich singing line (4 beats)
          ['G5', 1, 4, 98], ['F5', 1, 3, 96], ['D5', 1, 2, 92], ['Bb4', 1, 1, 88],
          // Bar 3 (C): sweeping major crest (4 beats)
          ['C5', 1, 1, 92], ['E5', 1, 3, 96], ['G5', 1, 5, 100], ['E5', 1, 3, 94],
          // Bar 4 (F): radiant high release (4 beats)
          ['F5', 1.5, 4, 98], ['E5', 0.5, 3, 94], ['C5', 1, 2, 90], ['A4', 1, 1, 88],
          // Bar 5 (Bb): full-hearted climax (4 beats)
          ['Bb4', 1, 1, 92], ['D5', 1, 3, 96], ['F5', 1, 4, 98], ['Bb5', 1, 5, 102],
          // Bar 6 (Gm): dramatic descent (4 beats)
          ['A5', 1, 5, 100], ['G5', 1, 4, 96], ['E5', 1, 2, 92], ['D5', 1, 1, 90],
          // Bar 7 (A7): intense Balkan cadence (4 beats)
          ['C#5', 1, 3, 96], ['E5', 1, 4, 98], ['A5', 1, 5, 102], ['G5', 1, 4, 96],
          // Bar 8 (Dm): proud tonic arrival (4 beats)
          ['D5', 4, 2, 100],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'tango',
        chords: [
          ['Gm', 4],
          ['Dm', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Gm): dramatic coda echo (4 beats)
          ['Bb4', 1, 4, 88], ['G4', 1, 2, 84], ['D5', 2, 5, 90],
          // Bar 2 (Dm): wistful minor step-down (4 beats)
          ['A4', 1, 3, 86], ['F4', 1, 2, 82], ['D4', 2, 1, 80],
          // Bar 3 (A7): crisp Balkan tango flourish (4 beats)
          ['E4', 0.5, 1, 82], ['G4', 0.5, 2, 84], ['A4', 1, 3, 88], ['C#5', 1, 4, 90], ['A4', 1, 3, 86],
          // Bar 4 (Dm): decisive final stamp on D (4 beats)
          ['D4', 4, 1, 92],
        ],
      },
    },
  },

  'lzy-agnieszka': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 106, 2: 118, 3: 126, 4: 130, 5: 134 },
    tierDescriptions: {
      1: 'Kultowa zwrotka w a-moll — przystępna melodia i równy rockowy bas.',
      2: 'Klasyczna zwrotka i refren („Agnieszka już dawno”) z równym pulsem pop-rockowym.',
      3: 'Rozszerzona wersja ze wstępem gitarowo-fortepianowym, drugą zwrotką i zakończeniem.',
      4: 'Pełny utwór (wstęp, 2 zwrotki, refreny, mostek Dm–Esus4–E7, refren finałowy i outro) w tempie 130 BPM.',
      5: 'Wersja koncertowa — gitarowo-fortepianowe solo rockowe, oktawy w refrenie i pełna moc.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren (Agnieszka już dawno)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp rockowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięcie)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp rockowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięcie)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dm–Esus4–E7)', intensity: 2 },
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
        { part: 'solo', label: 'Solo rockowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp rockowy',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1 (Am): clean rock arpeggio hook (4 beats)
          ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 1, 4, 88], ['C5', 1, 2, 84], ['E5', 1, 4, 88],
          // Bar 2 (G): descending Andalusian step (4 beats)
          ['G4', 0.5, 1, 80], ['B4', 0.5, 2, 82], ['D5', 1, 4, 86], ['B4', 1, 2, 82], ['D5', 1, 4, 86],
          // Bar 3 (F): warm rock chord outline (4 beats)
          ['F4', 0.5, 1, 80], ['A4', 0.5, 2, 82], ['C5', 1, 4, 86], ['A4', 1, 2, 82], ['C5', 1, 4, 86],
          // Bar 4 (E): poignant G# leading tone into Verse 1 (4 beats)
          ['E4', 0.5, 1, 82], ['G#4', 0.5, 2, 84], ['B4', 1, 3, 88], ['E5', 2, 5, 90],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozwinięcie)',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E', 4],
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): energetic driving 8th-note verse (4 beats)
          ['E4', 0.5, 1, 84], ['A4', 0.5, 2, 86], ['C5', 1, 4, 90], ['B4', 0.5, 3, 86], ['A4', 0.5, 2, 84], ['C5', 1, 4, 88],
          // Bar 2 (G): steady pop-rock bounce (4 beats)
          ['B4', 1, 3, 88], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['D5', 1, 5, 90], ['B4', 1, 3, 86],
          // Bar 3 (F): longing step-wise contour (4 beats)
          ['A4', 1, 2, 86], ['F4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['C5', 1, 4, 88], ['A4', 1, 2, 84],
          // Bar 4 (E): dramatic dominant cadence (4 beats)
          ['G#4', 1, 2, 86], ['B4', 1, 3, 88], ['E5', 2, 5, 92],
          // Bar 5 (Am): climbing intensity on second half (4 beats)
          ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['E5', 1, 4, 92], ['A5', 1, 5, 96], ['E5', 1, 4, 92],
          // Bar 6 (G): soaring step down (4 beats)
          ['D5', 1, 3, 90], ['B4', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['G5', 1, 5, 94], ['D5', 1, 3, 90],
          // Bar 7 (F): heartfelt release (4 beats)
          ['C5', 1, 2, 88], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['F5', 1, 5, 94], ['C5', 1, 3, 88],
          // Bar 8 (E7): punchy V7 launch into Chorus (4 beats)
          ['B4', 1, 2, 88], ['G#4', 1, 1, 86], ['D5', 1, 4, 92], ['E5', 1, 5, 94],
        ],
      },
      bridge: {
        label: 'Mostek (Dm–Esus4–E7)',
        style: 'rock',
        chords: [
          ['Dm', 4],
          ['Am', 4],
          ['G', 4],
          ['C', 4],
          ['Dm', 4],
          ['F', 4],
          ['Esus4', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm): poignant minor departure (4 beats)
          ['F5', 1.5, 4, 92], ['E5', 0.5, 3, 88], ['D5', 1, 2, 86], ['A4', 1, 1, 84],
          // Bar 2 (Am): lyric breath (4 beats)
          ['C5', 1, 2, 88], ['E5', 1, 4, 92], ['A5', 2, 5, 96],
          // Bar 3 (G): sweeping rock progression (4 beats)
          ['G5', 1.5, 5, 94], ['F5', 0.5, 4, 90], ['D5', 1, 2, 86], ['B4', 1, 1, 84],
          // Bar 4 (C): open nostalgic glow (4 beats)
          ['C5', 1, 1, 86], ['E5', 1, 3, 90], ['G5', 2, 5, 94],
          // Bar 5 (Dm): building rock tension (4 beats)
          ['D5', 0.5, 1, 88], ['F5', 0.5, 3, 90], ['A5', 1, 5, 96], ['G5', 1, 4, 92], ['F5', 1, 3, 90],
          // Bar 6 (F): broad lift (4 beats)
          ['C5', 1, 1, 88], ['F5', 1, 3, 92], ['A5', 2, 5, 98],
          // Bar 7 (Esus4): suspended rock anticipation (4 beats)
          ['E5', 1, 2, 94], ['A5', 1, 5, 98], ['E5', 1, 2, 92], ['D5', 1, 1, 90],
          // Bar 8 (E7): fierce V7 lead-in (4 beats)
          ['B4', 0.5, 1, 90], ['D5', 0.5, 2, 92], ['G#5', 1, 4, 96], ['E5', 2, 3, 94],
        ],
      },
      solo: {
        label: 'Solo rockowe',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): melodic guitar-style 16th-note rock solo (4 beats)
          ['A4', 0.5, 1, 94], ['C5', 0.5, 2, 96], ['E5', 0.5, 3, 98], ['A5', 0.5, 5, 102], ['G5', 0.25, 4, 98], ['E5', 0.25, 3, 96], ['C5', 0.5, 2, 92], ['E5', 1, 4, 96],
          // Bar 2 (G): energetic rock lick (4 beats)
          ['D5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['B5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['D5', 0.5, 2, 92], ['B4', 0.5, 1, 90], ['D5', 0.5, 2, 92],
          // Bar 3 (F): soaring F-major sweep (4 beats)
          ['C5', 0.5, 1, 94], ['F5', 0.5, 3, 98], ['A5', 0.5, 5, 102], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 96], ['C5', 0.5, 1, 92], ['A4', 0.5, 1, 90], ['C5', 0.5, 2, 92],
          // Bar 4 (E): sharp harmonic-minor climax run (4 beats)
          ['B4', 0.5, 1, 94], ['E5', 0.5, 3, 98], ['G#5', 0.5, 4, 100], ['B5', 0.5, 5, 104], ['G#5', 0.5, 4, 98], ['E5', 0.5, 3, 96], ['B4', 1, 1, 92],
          // Bar 5 (Am): high-register driving motif (4 beats)
          ['A5', 0.5, 5, 102], ['E5', 0.5, 3, 96], ['C5', 0.5, 1, 92], ['E5', 0.5, 3, 96], ['A5', 0.5, 5, 102], ['B5', 0.5, 5, 104], ['A5', 0.5, 4, 100], ['E5', 0.5, 2, 96],
          // Bar 6 (F): passionate rock bend-style figure (4 beats)
          ['F5', 0.5, 3, 98], ['A5', 0.5, 5, 102], ['C6', 0.5, 5, 104], ['A5', 0.5, 4, 100], ['F5', 0.5, 3, 96], ['C5', 0.5, 1, 92], ['F5', 0.5, 3, 96], ['A5', 0.5, 5, 100],
          // Bar 7 (G): cascading climb (4 beats)
          ['G5', 0.5, 4, 98], ['D5', 0.5, 2, 94], ['B5', 0.5, 5, 104], ['A5', 0.5, 4, 100], ['G5', 0.5, 3, 98], ['F5', 0.5, 2, 94], ['D5', 0.5, 1, 92], ['G5', 0.5, 4, 96],
          // Bar 8 (E7): blistering E7 turnaround (4 beats)
          ['E5', 0.5, 2, 96], ['G#5', 0.5, 4, 100], ['B5', 0.5, 5, 104], ['D5', 0.5, 1, 94], ['G#5', 0.5, 4, 98], ['E5', 0.5, 2, 96], ['B4', 1, 1, 92],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): iconic high chorus cry (4 beats)
          ['E5', 1, 2, 98], ['A5', 1, 5, 102], ['G5', 1, 4, 98], ['E5', 1, 2, 96],
          // Bar 2 (F): soaring release (4 beats)
          ['F5', 1, 3, 98], ['G5', 1, 4, 100], ['A5', 2, 5, 104],
          // Bar 3 (G): sweeping anthem step-down (4 beats)
          ['G5', 1, 4, 100], ['D5', 1, 2, 94], ['B4', 1, 1, 92], ['D5', 1, 2, 94],
          // Bar 4 (C): triumphant major lift (4 beats)
          ['E5', 1.5, 3, 98], ['D5', 0.5, 2, 94], ['C5', 1, 1, 92], ['G5', 1, 5, 100],
          // Bar 5 (Am): full-throttle final reprise (4 beats)
          ['A5', 1, 5, 104], ['G5', 1, 4, 100], ['E5', 1, 2, 96], ['C5', 1, 1, 92],
          // Bar 6 (F): passionate crest (4 beats)
          ['F5', 1, 3, 98], ['E5', 1, 2, 96], ['C5', 1, 1, 92], ['A4', 1, 1, 90],
          // Bar 7 (G): driving pre-cadence (4 beats)
          ['B4', 1, 1, 92], ['D5', 1, 2, 96], ['G5', 1, 5, 102], ['B5', 1, 5, 104],
          // Bar 8 (Am): resounding rock tonic (4 beats)
          ['A5', 4, 5, 104],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'rock',
        chords: [
          ['F', 4],
          ['G', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (F): energetic rock coda figure (4 beats)
          ['F5', 1, 4, 92], ['C5', 1, 2, 88], ['A4', 2, 1, 84],
          // Bar 2 (G): resonant turnaround (4 beats)
          ['G5', 1, 5, 92], ['D5', 1, 3, 88], ['B4', 2, 2, 84],
          // Bar 3 (E7): final Andalusian cadence (4 beats)
          ['E5', 1, 4, 90], ['D5', 1, 3, 88], ['B4', 1, 2, 86], ['G#4', 1, 1, 84],
          // Bar 4 (Am): solid tonic ending (4 beats)
          ['A4', 4, 2, 92],
        ],
      },
    },
  },
};
