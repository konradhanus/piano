/**
 * Bespoke multi-tier piano arrangements (Tiers 1–5) for Polish Modern pack 12:
 *  - sanah — "Nic dwa razy (W. Szymborska)" (a-moll, 4/4, 106 BPM)
 *  - Dawid Podsiadło — "Mori" (C-dur, 4/4, 84 BPM)
 *  - Mrozu — "Złoto" (e-moll, 4/4, 118 BPM)
 *  - Męskie Granie Orkiestra — "Supermoce" (G-dur, 4/4, 122 BPM)
 */

export default {
  'sanah-nic-dwa-razy': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: { 1: 86, 2: 96, 3: 102, 4: 106, 5: 110 },
    tierDescriptions: {
      1: 'Liryczny motyw główny w a-moll — przystępna melodia pojedynczą ręką z prostym basem.',
      2: 'Zwrotka i refren („Nic dwa razy się nie zdarza”) z płynnym akompaniamentem arpeggio.',
      3: 'Rozszerzona aranżacja ze wstępem fortepianowym, drugą zwrotką i subtelnymi dwudźwiękami.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek Bm7b5–E7, refren finałowy i outro) w tempie 106 BPM.',
      5: 'Wersja koncertowa — koronkowe interludium arpeggio, bogate trójdźwięki, oktawy i poetycka koda.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 0 },
        { part: 'base2', label: 'Refren (fragment)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek poetycki', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i napięcie (E7)', intensity: 2 },
        { part: 'solo', label: 'Interludium fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am, 4b): crystalline rising motif
          ['E4', 0.5, 1, 70], ['A4', 0.5, 2, 74], ['B4', 1, 3, 78], ['C5', 1, 4, 80], ['E5', 1, 5, 82],
          // Bar 2 (Fmaj7, 4b): gentle lyrical sigh
          ['E5', 1.5, 5, 82], ['C5', 0.5, 3, 78], ['A4', 1, 1, 74], ['C5', 1, 3, 76],
          // Bar 3 (Dm7, 4b): tender stepwise arc
          ['D5', 1, 4, 80], ['C5', 0.5, 3, 78], ['B4', 0.5, 2, 76], ['A4', 1, 1, 74], ['F4', 1, 1, 72],
          // Bar 4 (E7, 4b): suspended dominant breath with G#4
          ['E4', 1, 1, 72], ['G#4', 1, 2, 76], ['B4', 1, 3, 78], ['E5', 1, 5, 80],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['Am/G', 4],
          ['Bdim', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am, 4b): echoing Szymborska cadence higher
          ['A4', 0.5, 1, 80], ['C5', 0.5, 2, 82], ['E5', 1, 4, 88], ['D5', 1, 3, 84], ['C5', 1, 2, 82],
          // Bar 2 (G, 4b): graceful descent
          ['B4', 1.5, 3, 84], ['A4', 0.5, 2, 80], ['G4', 1, 1, 78], ['B4', 1, 3, 82],
          // Bar 3 (Fmaj7, 4b): flowing melodic turn
          ['A4', 0.5, 1, 80], ['B4', 0.5, 2, 82], ['C5', 1, 3, 86], ['E5', 1, 5, 88], ['C5', 1, 3, 82],
          // Bar 4 (C/E, 4b): bright open cadence
          ['G4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 2, 5, 88],
          // Bar 5 (Dm7, 4b): expressive peak
          ['F5', 1.5, 5, 90], ['E5', 0.5, 4, 86], ['D5', 1, 3, 84], ['C5', 1, 2, 82],
          // Bar 6 (Am/G, 4b): tender reflection
          ['E5', 1, 4, 86], ['C5', 1, 2, 82], ['A4', 1, 1, 78], ['C5', 1, 3, 82],
          // Bar 7 (Bdim, 4b): poignant tension
          ['D5', 1.5, 4, 86], ['C5', 0.5, 3, 82], ['B4', 1, 2, 80], ['A4', 1, 1, 78],
          // Bar 8 (E7, 4b): harmonic minor lift into chorus
          ['G#4', 1, 1, 80], ['B4', 1, 2, 84], ['E5', 1, 5, 88], ['D5', 1, 4, 84],
        ],
      },
      bridge: {
        label: 'Mostek poetycki',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['Fmaj7', 4],
          ['Bm7b5', 4],
          ['E7', 4],
          ['Am', 4],
          ['Esus4', 2],
          ['E7', 2],
        ],
        right: [
          // Bar 1 (Dm7, 4b)
          ['F5', 1, 5, 88], ['E5', 1, 4, 86], ['D5', 1, 3, 84], ['A4', 1, 1, 80],
          // Bar 2 (G, 4b)
          ['B4', 1.5, 2, 84], ['D5', 0.5, 3, 86], ['G5', 1, 5, 92], ['F5', 1, 4, 88],
          // Bar 3 (Cmaj7, 4b)
          ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 84], ['B4', 1, 1, 80], ['E5', 1, 4, 86],
          // Bar 4 (Fmaj7, 4b)
          ['E5', 1, 4, 88], ['C5', 1, 2, 84], ['A4', 2, 1, 80],
          // Bar 5 (Bm7b5, 4b)
          ['B4', 1, 2, 82], ['D5', 1, 3, 86], ['F5', 1.5, 5, 90], ['D5', 0.5, 3, 84],
          // Bar 6 (E7, 4b)
          ['E5', 1, 4, 88], ['D5', 1, 3, 84], ['B4', 1, 2, 82], ['G#4', 1, 1, 80],
          // Bar 7 (Am, 4b)
          ['A4', 1, 1, 82], ['C5', 1, 2, 86], ['E5', 2, 4, 90],
          // Bar 8 (Esus4 2b + E7 2b)
          ['E5', 1, 3, 88], ['A5', 1, 5, 92], ['G#5', 1, 4, 90], ['E5', 1, 2, 86],
        ],
      },
      solo: {
        label: 'Interludium fortepianowe',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['G', 4],
          ['Dm7', 4],
          ['Am', 4],
          ['F', 2],
          ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am, 4b): sweeping 8th-note filigree
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['E5', 0.5, 3, 90], ['A5', 0.5, 5, 94],
          ['G5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 84], ['E5', 0.5, 3, 86],
          // Bar 2 (Fmaj7, 4b): lyrical cascade
          ['F5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 84], ['A4', 0.5, 1, 82],
          ['E5', 1, 4, 88], ['C5', 1, 2, 84],
          // Bar 3 (C, 4b): luminous scalar ascent
          ['G4', 0.5, 1, 82], ['C5', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['E5', 0.5, 4, 90],
          ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84],
          // Bar 4 (G, 4b): poised baroque-pop turn
          ['B4', 0.5, 2, 84], ['D5', 0.5, 3, 88], ['G5', 1, 5, 92],
          ['F5', 0.5, 4, 88], ['D5', 0.5, 3, 86], ['B4', 1, 2, 82],
          // Bar 5 (Dm7, 4b): upper-register bloom
          ['A4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['F5', 0.5, 4, 92], ['A5', 0.5, 5, 96],
          ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['D5', 0.5, 1, 86],
          // Bar 6 (Am, 4b): flowing answer
          ['C5', 0.5, 2, 86], ['E5', 0.5, 3, 90], ['A5', 1, 5, 96],
          ['E5', 0.5, 3, 90], ['C5', 0.5, 2, 86], ['B4', 0.5, 1, 84], ['A4', 0.5, 1, 82],
          // Bar 7 (F 2b + E7 2b): dramatic cadence
          ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84],
          ['B4', 0.5, 2, 86], ['G#4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['E5', 0.5, 4, 92],
          // Bar 8 (Am, 4b): crystalline arrival
          ['A5', 1, 5, 94], ['E5', 1, 3, 88], ['C5', 2, 1, 84],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['G', 4],
          ['Dm7', 2],
          ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (C, 4b): soaring chorus lift
          ['C5', 1, 1, 90], ['D5', 1, 2, 92], ['E5', 1, 3, 96], ['G5', 1, 5, 98],
          // Bar 2 (G/B, 4b): broad melodic sweep
          ['G5', 1, 5, 96], ['D5', 1, 3, 92], ['B4', 2, 1, 88],
          // Bar 3 (Am, 4b): emotional climb
          ['C5', 1, 2, 90], ['E5', 1, 3, 94], ['A5', 1.5, 5, 98], ['G5', 0.5, 4, 94],
          // Bar 4 (Fmaj7, 4b): radiant release
          ['E5', 2, 3, 92], ['C5', 1, 1, 88], ['E5', 1, 3, 90],
          // Bar 5 (C, 4b): triumphant statement
          ['C5', 1, 1, 90], ['D5', 1, 2, 92], ['E5', 1, 3, 96], ['C5', 1, 1, 90],
          // Bar 6 (G, 4b): open dominant arch
          ['D5', 1, 4, 92], ['B4', 1, 2, 88], ['G4', 2, 1, 86],
          // Bar 7 (Dm7 2b + E7 2b): expressive final cadence
          ['A4', 0.5, 1, 88], ['B4', 0.5, 2, 90], ['C5', 0.5, 3, 92], ['D5', 0.5, 4, 94],
          ['E5', 1, 4, 94], ['G#4', 1, 1, 88],
          // Bar 8 (Am, 4b): clear tonic peak
          ['A4', 1, 1, 90], ['C5', 1, 2, 92], ['A4', 2, 1, 88],
        ],
      },
      outro: {
        label: 'Koda',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['Dm7', 2],
          ['E7', 2],
          ['Am', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Fmaj7, 4b): fading music-box motif
          ['E5', 1, 5, 80], ['C5', 1, 3, 76], ['A4', 2, 1, 74],
          // Bar 2 (Dm7 2b + E7 2b): final tender sigh
          ['D5', 1, 4, 76], ['C5', 1, 3, 74], ['B4', 1, 2, 72], ['G#4', 1, 1, 70],
          // Bar 3 (Am, 4b): gentle resolution
          ['A4', 1, 1, 74], ['C5', 1, 2, 72], ['E5', 2, 4, 74],
          // Bar 4 (Am, 4b): pure calm tonic rest
          ['A4', 4, 2, 70],
        ],
      },
    },
  },

  'podsiadlo-mori': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 72, 2: 78, 3: 82, 4: 84, 5: 88 },
    tierDescriptions: {
      1: 'Delikatna linia zwrotki w C-dur — spokojne tempo 72 BPM i pojedyncze nuty w lewej ręce.',
      2: 'Zwrotka i refren ballady „Mori” z miękkim, falującym akompaniamentem fortepianowym.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką i ciepłymi dwudźwiękami w refrenie.',
      4: 'Pełna ballada (Wstęp, 2 zwrotki, refreny, mostek Am–Em7–Fmaj7, finał i outro) w tempie 84 BPM.',
      5: 'Wersja koncertowa — śpiewne solo fortepianowe, rozbudowane głosy i subtelna koda molowo-plagalna (Fm–C).',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 0 },
        { part: 'base2', label: 'Refren (fragment)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek refleksyjny', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek (Am–Fmaj7–G)', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['Fmaj7', 4],
          ['Am7', 4],
          ['Gsus4', 2],
          ['G', 2],
        ],
        right: [
          // Bar 1 (C, 4b): intimate bell-like motif
          ['E4', 1, 1, 70], ['G4', 1, 2, 74], ['C5', 1, 4, 78], ['G4', 1, 2, 74],
          // Bar 2 (Fmaj7, 4b): warm suspended color
          ['E4', 1, 1, 72], ['A4', 1, 3, 76], ['G4', 2, 2, 74],
          // Bar 3 (Am7, 4b): tender yearning ascent
          ['C5', 1.5, 4, 78], ['B4', 0.5, 3, 76], ['A4', 1, 2, 74], ['E4', 1, 1, 70],
          // Bar 4 (Gsus4 2b + G 2b): poised breath before verse
          ['F4', 1, 2, 74], ['D4', 1, 1, 72], ['G4', 2, 3, 76],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['C/E', 4],
          ['F', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C, 4b): richer lyrical contour
          ['G4', 1, 2, 82], ['C5', 1, 4, 86], ['E5', 1.5, 5, 88], ['D5', 0.5, 4, 84],
          // Bar 2 (G/B, 4b): descending step bass harmony
          ['D5', 2, 4, 84], ['B4', 1, 2, 80], ['G4', 1, 1, 78],
          // Bar 3 (Am7, 4b): expressive upward reach
          ['A4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 1.5, 5, 88], ['C5', 0.5, 3, 82],
          // Bar 4 (Fmaj7, 4b): gentle answer
          ['A4', 2, 2, 82], ['G4', 1, 1, 78], ['A4', 1, 2, 80],
          // Bar 5 (Dm7, 4b): warm pre-chorus swell
          ['F4', 1, 1, 80], ['A4', 1, 2, 84], ['D5', 1.5, 5, 88], ['C5', 0.5, 4, 84],
          // Bar 6 (C/E, 4b): smooth connection
          ['C5', 1, 3, 84], ['G4', 1, 1, 80], ['E5', 2, 5, 88],
          // Bar 7 (F, 4b): emotional climb
          ['C5', 1, 2, 84], ['D5', 1, 3, 86], ['E5', 1, 4, 90], ['C5', 1, 2, 84],
          // Bar 8 (G, 4b): expectant dominant hold
          ['D5', 1.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 2, 1, 82],
        ],
      },
      bridge: {
        label: 'Mostek refleksyjny',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Em7', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['F', 4],
          ['Gsus4', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am, 4b)
          ['E5', 1.5, 5, 88], ['D5', 0.5, 4, 84], ['C5', 1, 3, 82], ['A4', 1, 1, 78],
          // Bar 2 (Em7, 4b)
          ['B4', 1, 2, 82], ['D5', 1, 4, 86], ['E5', 2, 5, 88],
          // Bar 3 (Fmaj7, 4b)
          ['F5', 1.5, 5, 90], ['E5', 0.5, 4, 86], ['C5', 1, 2, 82], ['A4', 1, 1, 80],
          // Bar 4 (C/E, 4b)
          ['G4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 2, 5, 88],
          // Bar 5 (Dm7, 4b)
          ['F5', 1, 5, 88], ['D5', 1, 3, 84], ['A4', 1, 1, 80], ['C5', 1, 2, 84],
          // Bar 6 (F, 4b)
          ['D5', 1, 3, 86], ['F5', 1, 4, 90], ['A5', 2, 5, 94],
          // Bar 7 (Gsus4, 4b): suspended yearning
          ['G5', 1.5, 4, 92], ['F5', 0.5, 3, 88], ['D5', 1, 2, 84], ['C5', 1, 1, 82],
          // Bar 8 (G, 4b): resolving suspension into D–G
          ['B4', 1, 2, 84], ['D5', 1, 3, 88], ['G5', 2, 5, 92],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['Fmaj7', 4],
          ['Am7', 4],
          ['G', 4],
          ['Dm7', 4],
          ['C/E', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C, 4b): singing piano ballad solo
          ['E4', 0.5, 1, 84], ['G4', 0.5, 2, 86], ['C5', 1, 3, 90],
          ['E5', 0.5, 4, 92], ['G5', 0.5, 5, 96], ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 88],
          // Bar 2 (Fmaj7, 4b): gentle cascade
          ['C5', 1, 2, 88], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86],
          ['E5', 1, 4, 92], ['D5', 0.5, 3, 88], ['C5', 0.5, 2, 86],
          // Bar 3 (Am7, 4b): expressive rising line
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['E5', 0.5, 3, 90], ['G5', 0.5, 4, 92],
          ['A5', 1, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 88],
          // Bar 4 (G, 4b): poised turnaround
          ['D5', 1, 3, 88], ['B4', 0.5, 2, 84], ['D5', 0.5, 3, 86],
          ['G5', 1, 5, 92], ['D5', 1, 3, 86],
          // Bar 5 (Dm7, 4b): tender stepwise flow
          ['F5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84],
          ['D5', 0.5, 2, 86], ['F5', 0.5, 4, 90], ['A5', 1, 5, 96],
          // Bar 6 (C/E, 4b): luminous high descent
          ['G5', 1, 5, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 2, 86],
          ['G4', 1, 1, 84], ['E5', 1, 4, 90],
          // Bar 7 (Fmaj7, 4b): warm climb
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 90],
          ['C5', 1, 2, 86], ['A4', 1, 1, 84],
          // Bar 8 (G, 4b): dramatic pickup to grand finale
          ['B4', 0.5, 2, 86], ['D5', 0.5, 3, 90], ['G5', 1, 5, 94],
          ['F5', 0.5, 4, 90], ['D5', 0.5, 3, 88], ['B4', 1, 2, 86],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['G', 4],
          ['Gsus4', 2],
          ['G', 2],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C, 4b): high soaring chorus motif
          ['C5', 1.5, 2, 90], ['D5', 0.5, 3, 92], ['E5', 1, 4, 96], ['G5', 1, 5, 98],
          // Bar 2 (F, 4b): broad emotional arch
          ['A5', 1.5, 5, 100], ['G5', 0.5, 4, 96], ['F5', 1, 3, 92], ['C5', 1, 1, 88],
          // Bar 3 (G, 4b): radiant release
          ['D5', 1, 3, 92], ['G5', 1, 5, 96], ['B4', 2, 2, 88],
          // Bar 4 (Am7, 4b): reflective turn
          ['C5', 1.5, 3, 90], ['B4', 0.5, 2, 86], ['A4', 1, 1, 84], ['E5', 1, 5, 92],
          // Bar 5 (Fmaj7, 4b): final heartfelt lift
          ['F5', 1, 4, 94], ['E5', 1, 3, 90], ['C5', 1, 1, 86], ['A4', 1, 1, 84],
          // Bar 6 (G, 4b): grand cadence preparation
          ['B4', 1, 2, 88], ['D5', 1, 3, 92], ['G5', 2, 5, 96],
          // Bar 7 (Gsus4 2b + G 2b): tender breath
          ['F5', 1, 4, 90], ['E5', 1, 3, 88], ['D5', 1, 2, 86], ['B4', 1, 1, 84],
          // Bar 8 (C, 4b): clear high arrival
          ['C5', 4, 3, 90],
        ],
      },
      outro: {
        label: 'Koda',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['Fm', 4],
          ['C', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (Fmaj7, 4b): quiet remembrance
          ['E5', 1.5, 5, 80], ['C5', 0.5, 3, 76], ['A4', 2, 1, 74],
          // Bar 2 (Fm, 4b): bittersweet minor plagal Ab4 color
          ['C5', 1.5, 4, 78], ['Ab4', 0.5, 2, 74], ['G4', 2, 1, 72],
          // Bar 3 (C, 4b): gentle echo of the opening motif
          ['E4', 1, 1, 72], ['G4', 1, 2, 74], ['C5', 2, 4, 76],
          // Bar 4 (C, 4b): serene tonic rest
          ['E4', 4, 1, 68],
        ],
      },
    },
  },

  'mrozu-zloto': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 96, 2: 108, 3: 114, 4: 118, 5: 122 },
    tierDescriptions: {
      1: 'Chwytliwy groove w e-moll — przystępna melodia i prosty puls basowy.',
      2: 'Zwrotka i refren („Złoto”) z rytmicznym akompaniamentem pop-funkowym.',
      3: 'Rozszerzona aranżacja z synkopowanym wstępem, drugą zwrotką i dwudźwiękami.',
      4: 'Pełny przebój (Wstęp, 2 zwrotki, refreny, mostek soulowy Am7–B7, finał i outro) w tempie 118 BPM.',
      5: 'Wersja koncertowa — dorycko-funkowe solo klawiszowe, oktawy w refrenie i energetyczny finał.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Motyw główny (Groove)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Groove i Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp funkowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp funkowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek soulowy (Am7–B7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (groove)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek soulowy', intensity: 2 },
        { part: 'solo', label: 'Solo klawiszowe (E doryckie)', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda funkowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp funkowy',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['Em7', 4],
          ['Cmaj7', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (Em, 4b): punchy keyboard hook
          ['E4', 0.5, 1, 82], ['G4', 0.5, 2, 84], ['B4', 1, 4, 88], ['E5', 1, 5, 92], ['B4', 1, 3, 86],
          // Bar 2 (Em7, 4b): syncopated funk bounce
          ['D5', 0.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 1, 1, 82], ['A4', 1, 2, 84], ['B4', 1, 3, 86],
          // Bar 3 (Cmaj7, 4b): warm chordal lift
          ['C5', 1, 3, 88], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['E4', 1, 1, 80], ['G4', 1, 2, 84],
          // Bar 4 (D, 4b): crisp turnaround
          ['A4', 1, 3, 86], ['F#4', 1, 1, 84], ['D4', 1, 1, 80], ['B4', 1, 4, 88],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (groove)',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['G', 4],
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['Bm7', 4],
          ['C', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (Em, 4b): syncopated vocal-like phrasing
          ['B4', 0.5, 2, 86], ['E5', 1, 5, 90], ['D5', 0.5, 4, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 82],
          // Bar 2 (G, 4b): bright rhythmic answer
          ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['B4', 1, 3, 88], ['D5', 1, 5, 90], ['B4', 1, 3, 86],
          // Bar 3 (C, 4b): bouncy step-down
          ['C5', 0.5, 3, 88], ['D5', 0.5, 4, 90], ['E5', 1, 5, 92], ['C5', 1, 3, 86], ['G4', 1, 1, 82],
          // Bar 4 (D, 4b): crisp D-major cadence
          ['A4', 1, 2, 86], ['F#4', 1, 1, 84], ['D5', 1, 5, 90], ['A4', 1, 2, 84],
          // Bar 5 (Em, 4b): climbing groove
          ['E4', 0.5, 1, 82], ['G4', 0.5, 2, 84], ['B4', 0.5, 3, 88], ['E5', 0.5, 5, 92],
          ['D5', 1, 4, 88], ['B4', 1, 2, 84],
          // Bar 6 (Bm7, 4b): soulful modal color
          ['F#5', 1, 5, 92], ['D5', 1, 3, 88], ['B4', 1, 2, 84], ['A4', 1, 1, 82],
          // Bar 7 (C, 4b): driving pre-chorus build
          ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 1, 4, 92], ['D5', 1, 3, 88], ['C5', 1, 2, 86],
          // Bar 8 (D, 4b): punchy setup for chorus
          ['A4', 1, 2, 88], ['B4', 1, 3, 90], ['D5', 1, 4, 92], ['F#4', 1, 1, 86],
        ],
      },
      bridge: {
        label: 'Mostek soulowy',
        style: 'pop',
        chords: [
          ['Am7', 4],
          ['D', 4],
          ['Gmaj7', 4],
          ['Cmaj7', 4],
          ['Am7', 4],
          ['Em/B', 4],
          ['B7', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (Am7, 4b): warm soul circle-of-fifths
          ['E5', 1.5, 5, 90], ['C5', 0.5, 3, 86], ['A4', 1, 1, 84], ['C5', 1, 3, 86],
          // Bar 2 (D, 4b)
          ['D5', 1.5, 4, 90], ['A4', 0.5, 2, 86], ['F#4', 1, 1, 84], ['A4', 1, 2, 86],
          // Bar 3 (Gmaj7, 4b)
          ['B4', 1, 2, 86], ['D5', 1, 4, 90], ['F#5', 1.5, 5, 92], ['D5', 0.5, 3, 88],
          // Bar 4 (Cmaj7, 4b)
          ['E5', 1.5, 4, 90], ['C5', 0.5, 2, 86], ['G4', 2, 1, 82],
          // Bar 5 (Am7, 4b): climbing tension
          ['A4', 1, 1, 84], ['C5', 1, 2, 88], ['E5', 1, 4, 92], ['G5', 1, 5, 94],
          // Bar 6 (Em/B, 4b)
          ['E5', 1, 4, 90], ['B4', 1, 2, 86], ['G4', 1, 1, 84], ['B4', 1, 2, 86],
          // Bar 7 (B7, 4b): harmonic minor D# tension
          ['F#4', 1, 1, 86], ['B4', 1, 3, 90], ['D#5', 1, 4, 94], ['F#5', 1, 5, 96],
          // Bar 8 (B7, 4b): dominant hit into solo/finale
          ['B5', 1, 5, 98], ['F#5', 1, 4, 94], ['D#5', 1, 3, 90], ['B4', 1, 2, 88],
        ],
      },
      solo: {
        label: 'Solo klawiszowe (E doryckie)',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['G', 4],
          ['C', 4],
          ['D', 4],
          ['Em7', 4],
          ['A7', 4],
          ['C', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (Em, 4b): crisp funk-synth 8th-note riff
          ['E5', 0.5, 3, 94], ['G5', 0.5, 5, 96], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88],
          ['B4', 0.5, 1, 86], ['D5', 0.5, 2, 90], ['E5', 1, 4, 94],
          // Bar 2 (G, 4b): sparkling upper line
          ['G5', 0.5, 5, 96], ['F#5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 86],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 5, 96], ['D5', 1, 3, 90],
          // Bar 3 (C, 4b): playful syncopated run
          ['C5', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['G5', 0.5, 5, 96], ['E5', 0.5, 3, 90],
          ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['E5', 1, 3, 90],
          // Bar 4 (D, 4b): bright scalar climb
          ['D5', 0.5, 2, 90], ['F#5', 0.5, 4, 94], ['A5', 1, 5, 98],
          ['G5', 0.5, 4, 92], ['F#5', 0.5, 3, 90], ['D5', 1, 2, 88],
          // Bar 5 (Em7, 4b): energetic peak
          ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 94], ['B5', 1, 5, 98],
          ['A5', 0.5, 4, 94], ['G5', 0.5, 3, 92], ['E5', 1, 2, 88],
          // Bar 6 (A7, 4b): Dorian C#5 funk color!
          ['C#5', 0.5, 2, 90], ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 94], ['A5', 0.5, 5, 96],
          ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['C#5', 1, 2, 88],
          // Bar 7 (C, 4b): driving cadence
          ['C5', 0.5, 1, 88], ['E5', 0.5, 3, 92], ['G5', 1, 5, 96],
          ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['C5', 1, 1, 86],
          // Bar 8 (B7, 4b): fiery turnaround into finale
          ['B4', 0.5, 1, 88], ['D#5', 0.5, 2, 92], ['F#5', 0.5, 4, 94], ['A5', 0.5, 5, 98],
          ['F#5', 0.5, 4, 92], ['D#5', 0.5, 2, 90], ['B4', 1, 1, 88],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['G', 4],
          ['C', 4],
          ['D', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em, 4b): soaring chorus hook
          ['E5', 1, 4, 94], ['D5', 1, 3, 92], ['B4', 1, 1, 88], ['E5', 1, 4, 94],
          // Bar 2 (C, 4b): high euphoric rise
          ['G5', 1, 5, 98], ['E5', 1, 3, 94], ['C5', 2, 1, 90],
          // Bar 3 (D, 4b): bright answer
          ['D5', 1, 3, 92], ['F#5', 1, 5, 96], ['A5', 1.5, 5, 98], ['F#5', 0.5, 4, 94],
          // Bar 4 (Em, 4b): bold arrival
          ['E5', 2, 3, 94], ['B4', 1, 1, 88], ['E5', 1, 3, 92],
          // Bar 5 (G, 4b): stadium lift
          ['G5', 1, 5, 98], ['D5', 1, 3, 92], ['B4', 1, 1, 88], ['D5', 1, 3, 92],
          // Bar 6 (C, 4b): joyful climax
          ['E5', 1, 3, 94], ['G5', 1, 5, 98], ['E5', 1, 3, 92], ['C5', 1, 1, 88],
          // Bar 7 (D, 4b): golden turnaround
          ['D5', 1, 3, 92], ['F#5', 1, 5, 96], ['D5', 1, 3, 90], ['B4', 1, 1, 88],
          // Bar 8 (Em, 4b): strong tonic landing
          ['E5', 4, 4, 96],
        ],
      },
      outro: {
        label: 'Koda funkowa',
        style: 'pop',
        chords: [
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (C, 4b): funky vamp
          ['E5', 0.5, 3, 88], ['G5', 0.5, 5, 90], ['E5', 1, 3, 86], ['C5', 1, 1, 84], ['E5', 1, 3, 86],
          // Bar 2 (D, 4b): upbeat push
          ['D5', 1, 3, 86], ['F#4', 1, 1, 82], ['A4', 1, 2, 84], ['B4', 1, 3, 88],
          // Bar 3 (Em, 4b): crisp closing riff
          ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 82], ['B4', 1, 2, 84],
          // Bar 4 (Em, 4b): decisive tonic hit
          ['E4', 4, 1, 88],
        ],
      },
    },
  },

  'meskie-granie-supermoce': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 98, 2: 110, 3: 116, 4: 122, 5: 126 },
    tierDescriptions: {
      1: 'Jasny motyw zwrotki w G-dur — wygodne tempo 98 BPM i przejrzysta linia melodyczna.',
      2: 'Zwrotka i hymn refrenu („Mam supermoce”) z dynamicznym akompaniamentem pop.',
      3: 'Rozszerzona wersja ze wstępem synth-popowym, drugą zwrotką i dwudźwiękami.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek Em–C–G–D/F#, finał i outro) w tempie 122 BPM.',
      5: 'Wersja koncertowa — festiwalowe solo fortepianowe, oktawy w wielkim finale i pełna energia.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 0 },
        { part: 'base2', label: 'Refren (fragment)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp synth-popowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp synth-popowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek festiwalowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i budowanie napięcia', intensity: 2 },
        { part: 'solo', label: 'Solo synth-fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda festiwalowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp synth-popowy',
        style: 'pop',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (G, 4b): shimmering 80s synth-pop pulse
          ['G4', 0.5, 1, 82], ['B4', 0.5, 2, 84], ['D5', 1, 4, 88], ['G5', 1, 5, 92], ['D5', 1, 4, 86],
          // Bar 2 (D/F#, 4b): radiant downward step
          ['F#5', 1, 5, 90], ['D5', 1, 3, 86], ['A4', 1, 1, 82], ['D5', 1, 3, 86],
          // Bar 3 (Em, 4b): driving anthem lift
          ['E5', 1, 4, 88], ['B4', 1, 2, 84], ['G4', 1, 1, 82], ['B4', 1, 2, 84],
          // Bar 4 (C, 4b): open hook pickup
          ['C5', 1, 3, 86], ['D5', 1, 4, 88], ['E5', 1, 5, 90], ['D5', 1, 4, 86],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['Bm', 4],
          ['C', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (G, 4b): energetic bouncy rhythm
          ['D5', 0.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 1, 1, 82], ['B4', 1, 2, 86], ['D5', 1, 4, 88],
          // Bar 2 (Em, 4b): bright answering phrase
          ['E5', 1, 5, 90], ['D5', 0.5, 4, 86], ['B4', 0.5, 2, 84], ['G4', 1, 1, 82], ['B4', 1, 2, 84],
          // Bar 3 (C, 4b): rhythmic drive
          ['C5', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['E5', 1, 4, 90], ['G5', 1, 5, 94], ['E5', 1, 4, 88],
          // Bar 4 (D, 4b): clean dominant answer
          ['D5', 1.5, 4, 88], ['B4', 0.5, 2, 84], ['A4', 2, 1, 82],
          // Bar 5 (G, 4b): uplifting ascent
          ['G4', 0.5, 1, 84], ['A4', 0.5, 2, 86], ['B4', 1, 3, 88], ['D5', 1, 4, 90], ['G5', 1, 5, 94],
          // Bar 6 (Bm, 4b): crisp mediant color
          ['F#5', 1.5, 5, 92], ['D5', 0.5, 3, 88], ['B4', 1, 2, 84], ['D5', 1, 3, 86],
          // Bar 7 (C, 4b): pre-chorus surge
          ['E5', 1, 4, 90], ['C5', 1, 2, 86], ['G4', 1, 1, 84], ['C5', 1, 2, 88],
          // Bar 8 (D, 4b): open dominant anticipation
          ['D5', 1, 3, 90], ['A4', 1, 1, 86], ['F#4', 1, 1, 84], ['D5', 1, 4, 90],
        ],
      },
      bridge: {
        label: 'Mostek festiwalowy',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['C', 4],
          ['Am7', 4],
          ['Dsus4', 2],
          ['D', 2],
        ],
        right: [
          // Bar 1 (Em, 4b): broad anthemic lift
          ['E5', 1.5, 4, 90], ['D5', 0.5, 3, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 80],
          // Bar 2 (C, 4b)
          ['C5', 1, 2, 86], ['E5', 1, 4, 90], ['G5', 2, 5, 94],
          // Bar 3 (G, 4b)
          ['D5', 1.5, 3, 90], ['B4', 0.5, 2, 86], ['G4', 1, 1, 82], ['B4', 1, 2, 86],
          // Bar 4 (D/F#, 4b)
          ['A4', 1, 1, 84], ['D5', 1, 3, 88], ['F#5', 2, 5, 92],
          // Bar 5 (Em, 4b): climbing higher
          ['G5', 1.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 1, 3, 88], ['B4', 1, 1, 84],
          // Bar 6 (C, 4b)
          ['C5', 1, 2, 88], ['E5', 1, 3, 90], ['G5', 1, 4, 94], ['A5', 1, 5, 96],
          // Bar 7 (Am7, 4b): emotional climax
          ['G5', 1.5, 5, 94], ['E5', 0.5, 3, 90], ['C5', 1, 2, 86], ['E5', 1, 4, 90],
          // Bar 8 (Dsus4 2b + D 2b): suspended build into finale
          ['D5', 1, 3, 90], ['G5', 1, 5, 94], ['F#5', 1, 4, 92], ['D5', 1, 3, 88],
        ],
      },
      solo: {
        label: 'Solo synth-fortepianowe',
        style: 'pop',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['Bm7', 4],
          ['Em', 4],
          ['C', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (G, 4b): sparkling 8th-note synth solo
          ['G4', 0.5, 1, 86], ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 92], ['G5', 0.5, 5, 96],
          ['F#5', 0.5, 4, 92], ['D5', 0.5, 3, 90], ['B4', 0.5, 2, 86], ['D5', 0.5, 3, 88],
          // Bar 2 (Em, 4b): energetic leap
          ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 94], ['B5', 1, 5, 98],
          ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['B4', 1, 1, 86],
          // Bar 3 (C, 4b): bright scalar sweep
          ['C5', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 96],
          ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['C5', 1, 1, 86],
          // Bar 4 (D, 4b): radiant turnaround
          ['D5', 0.5, 2, 90], ['F#5', 0.5, 4, 94], ['A5', 1, 5, 98],
          ['F#5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['A4', 1, 1, 86],
          // Bar 5 (Bm7, 4b): soaring sequence
          ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['F#5', 0.5, 4, 94], ['A5', 0.5, 5, 96],
          ['G5', 0.5, 4, 92], ['F#5', 0.5, 3, 90], ['D5', 1, 2, 88],
          // Bar 6 (Em, 4b): high festival cascade
          ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 94], ['B5', 1, 5, 98],
          ['A5', 0.5, 4, 94], ['G5', 0.5, 3, 92], ['E5', 1, 2, 88],
          // Bar 7 (C, 4b): triumphant rise
          ['C5', 0.5, 1, 88], ['E5', 0.5, 3, 92], ['G5', 0.5, 4, 96], ['C6', 0.5, 5, 98],
          ['B5', 0.5, 4, 94], ['G5', 0.5, 3, 92], ['E5', 1, 2, 88],
          // Bar 8 (D, 4b): driving dominant pickup
          ['D5', 0.5, 2, 90], ['F#5', 0.5, 3, 94], ['A5', 1, 5, 98],
          ['G5', 0.5, 4, 94], ['F#5', 0.5, 3, 92], ['D5', 1, 2, 88],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['G', 4],
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 2],
          ['D', 2],
          ['G', 4],
        ],
        right: [
          // Bar 1 (G, 4b): anthemic high chorus
          ['D5', 1, 2, 92], ['E5', 1, 3, 94], ['G5', 1, 5, 98], ['D5', 1, 2, 92],
          // Bar 2 (C, 4b): bright lift
          ['E5', 1, 3, 94], ['G5', 1, 5, 98], ['C5', 2, 1, 90],
          // Bar 3 (D, 4b): radiant crest
          ['D5', 1, 2, 92], ['F#5', 1, 4, 96], ['A5', 1.5, 5, 100], ['F#5', 0.5, 4, 94],
          // Bar 4 (Em, 4b): broad festival sustain
          ['G5', 2, 5, 96], ['E5', 1, 3, 92], ['B4', 1, 1, 88],
          // Bar 5 (C, 4b): final peak
          ['C5', 1, 1, 90], ['E5', 1, 3, 94], ['G5', 1.5, 5, 98], ['E5', 0.5, 3, 92],
          // Bar 6 (G/B, 4b): soaring descent
          ['D5', 1, 3, 92], ['G5', 1, 5, 96], ['B4', 2, 2, 88],
          // Bar 7 (Am7 2b + D 2b): decisive final cadence
          ['C5', 0.5, 2, 90], ['D5', 0.5, 3, 92], ['E5', 0.5, 4, 94], ['D5', 0.5, 3, 92],
          ['A4', 1, 1, 88], ['F#4', 1, 1, 88],
          // Bar 8 (G, 4b): strong G-major arrival
          ['G4', 1, 1, 90], ['B4', 1, 2, 92], ['G4', 2, 1, 90],
        ],
      },
      outro: {
        label: 'Koda festiwalowa',
        style: 'pop',
        chords: [
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C, 4b): bright synth echo
          ['E5', 1, 4, 88], ['C5', 1, 2, 84], ['G4', 1, 1, 82], ['C5', 1, 2, 84],
          // Bar 2 (D, 4b): uplifting final cadence
          ['D5', 1, 3, 88], ['F#5', 1, 5, 90], ['D5', 1, 3, 86], ['A4', 1, 1, 84],
          // Bar 3 (G, 4b): clean melodic sign-off
          ['B4', 1, 2, 86], ['D5', 1, 3, 88], ['G5', 2, 5, 92],
          // Bar 4 (G, 4b): decisive tonic hold
          ['G4', 4, 1, 86],
        ],
      },
    },
  },
};
