/**
 * Bespoke multi-tier piano arrangements (Tiers 1–5) for Polish Modern pack 18:
 *  - Ralph Kaminski — "Kosmiczne energie" (C-dur, 4/4, 98 BPM)
 *  - Vito Bambino — "Etna" (a-moll, 4/4, 112 BPM)
 *  - Dawid Podsiadło — "Pięknie płyniesz" (G-dur, 4/4, 88 BPM)
 */

export default {
  'kaminski-kosmiczne-energie': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: { 1: 82, 2: 90, 3: 94, 4: 98, 5: 100 },
    tierDescriptions: {
      1: 'Oniryczny temat w C-dur — przystępny fragment zwrotki i początku refrenu z prostym basem.',
      2: 'Klasyczna zwrotka i szeroki refren z płynnym, filmowym arpeggiem w lewej ręce.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, dwudźwiękami i nastrojowym zakończeniem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek Dm7–Em7–C/E, finał i outro) w docelowym tempie.',
      5: 'Wersja koncertowa — wirtuozerskie solo arpeggiowe, oktawy w finale i pełna głębia brzmienia.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka — motyw główny', intensity: 0 },
        { part: 'base2', label: 'Refren (fragment)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren (Kosmiczne energie)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp filmowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp filmowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dm7–Em7–C/E)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i zawieszenie', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp filmowy',
        style: 'arpeggio',
        chords: [
          ['Cmaj7', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Cmaj7): shimmering cinematic arpeggio motif (4 beats)
          ['E4', 0.5, 1, 72], ['G4', 0.5, 2, 74], ['B4', 1, 4, 78], ['C5', 1, 5, 80], ['B4', 1, 4, 76],
          // Bar 2 (Am7): dreamy echo (4 beats)
          ['E4', 0.5, 1, 72], ['G4', 0.5, 2, 74], ['C5', 1.5, 5, 80], ['B4', 0.5, 4, 76], ['A4', 1, 3, 74],
          // Bar 3 (Fmaj7): warm floating suspension (4 beats)
          ['F4', 0.5, 1, 72], ['A4', 0.5, 2, 75], ['C5', 1, 3, 78], ['E5', 1, 5, 82], ['C5', 1, 3, 76],
          // Bar 4 (G): poised dominant breath into verse (4 beats)
          ['D5', 1.5, 4, 78], ['B4', 0.5, 2, 74], ['G4', 1, 1, 72], ['D4', 1, 1, 70],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Em', 4],
          ['Am', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C): flowing eighth-note variation (4 beats)
          ['E4', 0.5, 1, 80], ['G4', 0.5, 2, 82], ['C5', 1, 4, 86], ['B4', 0.5, 3, 84], ['C5', 0.5, 4, 86], ['E5', 1, 5, 90],
          // Bar 2 (Am): lyrical descent (4 beats)
          ['D5', 0.5, 4, 86], ['C5', 0.5, 3, 84], ['A4', 1, 1, 80], ['B4', 1, 2, 82], ['G4', 1, 1, 78],
          // Bar 3 (F): tender climb (4 beats)
          ['F4', 0.5, 1, 78], ['A4', 0.5, 2, 82], ['C5', 1, 4, 86], ['A4', 1, 2, 82], ['G4', 1, 1, 80],
          // Bar 4 (G): open rhythmic cadence (4 beats)
          ['B4', 1.5, 3, 84], ['A4', 0.5, 2, 80], ['G4', 1, 1, 78], ['D4', 1, 1, 76],
          // Bar 5 (Em): intimate color shift (4 beats)
          ['E4', 0.5, 1, 80], ['G4', 0.5, 2, 82], ['B4', 1, 3, 86], ['E5', 1, 5, 90], ['D5', 1, 4, 86],
          // Bar 6 (Am): soaring inner swell (4 beats)
          ['C5', 1.5, 3, 88], ['B4', 0.5, 2, 84], ['A4', 1, 1, 82], ['C5', 1, 3, 84],
          // Bar 7 (Fmaj7): luminous pre-chorus lift (4 beats)
          ['E5', 1, 5, 90], ['C5', 0.5, 3, 86], ['A4', 0.5, 2, 82], ['G4', 1, 1, 80], ['A4', 1, 2, 84],
          // Bar 8 (G): expectant dominant arrival (4 beats)
          ['B4', 1, 2, 84], ['D5', 1, 4, 88], ['G5', 1.5, 5, 92], ['F5', 0.5, 4, 88],
        ],
      },
      bridge: {
        label: 'Mostek (Dm7–Em7–C/E)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Dm7): poignant subdominant turn (4 beats)
          ['F5', 1.5, 5, 86], ['E5', 0.5, 4, 84], ['D5', 1, 3, 82], ['C5', 1, 2, 80],
          // Bar 2 (G): warm response (4 beats)
          ['B4', 1, 2, 80], ['D5', 1, 4, 84], ['G5', 1.5, 5, 88], ['D5', 0.5, 3, 84],
          // Bar 3 (Em7): floating nocturnal color (4 beats)
          ['E5', 1.5, 4, 86], ['D5', 0.5, 3, 82], ['B4', 1, 1, 78], ['D5', 1, 3, 82],
          // Bar 4 (Am): gentle resolve (4 beats)
          ['C5', 1, 3, 84], ['B4', 1, 2, 80], ['A4', 2, 1, 80],
          // Bar 5 (Fmaj7): wide cosmic horizon (4 beats)
          ['A4', 0.5, 1, 80], ['C5', 0.5, 2, 84], ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 84], ['C5', 1, 2, 82],
          // Bar 6 (C/E): descending stepwise tenderness (4 beats)
          ['G4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 1.5, 5, 88], ['D5', 0.5, 4, 84],
          // Bar 7 (Dm7): building anticipation (4 beats)
          ['C5', 1, 3, 84], ['A4', 1, 1, 80], ['D5', 1, 4, 86], ['F5', 1, 5, 90],
          // Bar 8 (G): suspended climax breath (4 beats)
          ['E5', 1, 4, 88], ['D5', 1, 3, 86], ['B4', 1, 2, 84], ['D5', 1, 4, 88],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'arpeggio_concert',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C): cascading 16th-note flourish into singing melody (4 beats)
          ['E4', 0.25, 1, 84], ['G4', 0.25, 2, 86], ['C5', 0.25, 3, 88], ['E5', 0.25, 5, 92], ['G5', 1, 5, 94], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 86], ['D5', 1, 3, 88],
          // Bar 2 (G/B): lyrical arch over descending bass (4 beats)
          ['G5', 0.5, 5, 92], ['F5', 0.5, 4, 88], ['D5', 1, 3, 86], ['B4', 0.5, 1, 82], ['D5', 0.5, 2, 84], ['G5', 1, 5, 92],
          // Bar 3 (Am): expressive minor peak (4 beats)
          ['A5', 1, 5, 96], ['G5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 84], ['D5', 0.5, 3, 86], ['E5', 1, 4, 90],
          // Bar 4 (Em): sparkling filigree descent (4 beats)
          ['G5', 0.5, 5, 92], ['E5', 0.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['B4', 0.5, 2, 84], ['E5', 0.5, 4, 88], ['D5', 1, 3, 86],
          // Bar 5 (F): sweeping concert wave (4 beats)
          ['C5', 0.5, 2, 86], ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 86], ['F5', 0.5, 4, 90], ['A5', 1, 5, 96], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88],
          // Bar 6 (C/E): glowing resolution run (4 beats)
          ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['C6', 1, 5, 98], ['G5', 0.5, 3, 90], ['E5', 0.5, 2, 86], ['C5', 1, 1, 84],
          // Bar 7 (Dm7): urgent scalar ascent (4 beats)
          ['D5', 0.25, 1, 84], ['E5', 0.25, 2, 86], ['F5', 0.25, 3, 88], ['A5', 0.25, 5, 92], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['E5', 0.5, 2, 86], ['D5', 0.5, 1, 84], ['F5', 1, 4, 90],
          // Bar 8 (G): grand dominant preparation (4 beats)
          ['G5', 0.5, 5, 94], ['D5', 0.5, 3, 88], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['B4', 0.5, 2, 86], ['D5', 0.5, 3, 90], ['G5', 1, 5, 94],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['C/E', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): soaring high chorus hook (4 beats)
          ['E5', 1.5, 3, 92], ['D5', 0.5, 2, 88], ['C5', 1, 1, 86], ['G5', 1, 5, 94],
          // Bar 2 (F): radiant upward reach (4 beats)
          ['A5', 1.5, 5, 96], ['G5', 0.5, 4, 92], ['F5', 1, 3, 90], ['C5', 1, 1, 86],
          // Bar 3 (G): expansive dominant sweep (4 beats)
          ['D5', 1, 2, 88], ['G5', 1, 4, 92], ['B5', 1.5, 5, 98], ['A5', 0.5, 4, 94],
          // Bar 4 (Am): emotional apex (4 beats)
          ['G5', 1, 4, 94], ['E5', 1, 2, 90], ['C5', 2, 1, 88],
          // Bar 5 (F): second wave climb (4 beats)
          ['A5', 1.5, 5, 96], ['G5', 0.5, 4, 92], ['F5', 1, 3, 90], ['E5', 1, 2, 88],
          // Bar 6 (C/E): luminous descent (4 beats)
          ['G5', 1.5, 5, 94], ['E5', 0.5, 3, 90], ['C5', 1, 1, 86], ['E5', 1, 3, 88],
          // Bar 7 (G): final broadening cadence (4 beats)
          ['D5', 1, 2, 88], ['E5', 1, 3, 90], ['D5', 1, 2, 88], ['B4', 1, 1, 84],
          // Bar 8 (C): triumphant tonic arrival (4 beats)
          ['C5', 4, 3, 94],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): stardust echo (4 beats)
          ['E5', 1.5, 5, 80], ['C5', 0.5, 3, 76], ['A4', 1, 2, 74], ['C5', 1, 3, 74],
          // Bar 2 (G): gentle dominant sigh (4 beats)
          ['B4', 1.5, 2, 76], ['D5', 0.5, 4, 78], ['B4', 1, 2, 74], ['G4', 1, 1, 72],
          // Bar 3 (Cmaj7): floating tonic shimmer (4 beats)
          ['E4', 1, 1, 72], ['G4', 1, 2, 74], ['B4', 1, 4, 76], ['E5', 1, 5, 78],
          // Bar 4 (C): peaceful final rest (4 beats)
          ['C5', 4, 3, 74],
        ],
      },
    },
  },

  'vito-bambino-etna': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 92, 2: 102, 3: 108, 4: 112, 5: 116 },
    tierDescriptions: {
      1: 'Liryczny motyw w a-moll — przystępna zwrotka z prostą linią basu bez synkop.',
      2: 'Zwrotka i refren z charakterystycznym, nowoczesnym groovem popowym w lewej ręce.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką z synkopami i płynnym outrem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek Dm7–E7, refren finałowy i outro) w docelowym tempie.',
      5: 'Wersja koncertowa — wirtuozerskie solo w a-moll, pełny groove, oktawy i erupcja dynamiki.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka — motyw główny', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren (Etna)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp groove', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (synkopy)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp groove', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (synkopy)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (napięcie Dm7–E7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (synkopy)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek (napięcie Dm7–E7)', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp groove',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Em', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am): crisp indie-pop motif setup (4 beats)
          ['A4', 0.5, 1, 78], ['C5', 0.5, 2, 80], ['E5', 1, 4, 84], ['C5', 1, 2, 78], ['B4', 1, 2, 76],
          // Bar 2 (Em): syncopated answer (4 beats)
          ['G4', 0.5, 1, 76], ['B4', 0.5, 2, 78], ['E5', 1.5, 5, 84], ['D5', 0.5, 4, 80], ['B4', 1, 2, 76],
          // Bar 3 (Fmaj7): warm chordal pulse (4 beats)
          ['A4', 1, 2, 78], ['C5', 0.5, 3, 80], ['E5', 1.5, 5, 84], ['C5', 1, 3, 78],
          // Bar 4 (G): anticipatory lift (4 beats)
          ['B4', 0.5, 2, 78], ['D5', 0.5, 4, 82], ['G5', 1, 5, 86], ['D5', 1, 3, 80], ['B4', 1, 2, 76],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (synkopy)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['C', 4],
          ['F', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am): conversational syncopated groove (4 beats)
          ['C5', 0.5, 2, 84], ['E5', 0.5, 4, 88], ['D5', 0.5, 3, 84], ['C5', 0.5, 2, 82], ['A4', 1, 1, 80], ['C5', 1, 2, 84],
          // Bar 2 (Em): rhythmic push (4 beats)
          ['B4', 0.5, 2, 82], ['E5', 0.5, 5, 88], ['D5', 1, 4, 86], ['B4', 1, 2, 82], ['G4', 1, 1, 78],
          // Bar 3 (F): soulful rise (4 beats)
          ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['F5', 1, 5, 90], ['E5', 0.5, 4, 86], ['C5', 0.5, 2, 82], ['A4', 1, 1, 80],
          // Bar 4 (G): crisp turnaround (4 beats)
          ['B4', 1.5, 2, 84], ['D5', 0.5, 4, 86], ['G5', 1, 5, 90], ['D5', 1, 3, 84],
          // Bar 5 (Am): intensified pulse (4 beats)
          ['E5', 0.5, 4, 88], ['C5', 0.5, 2, 84], ['A4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 1, 4, 88], ['A5', 1, 5, 94],
          // Bar 6 (C): bright major lift (4 beats)
          ['G5', 1, 5, 92], ['E5', 0.5, 3, 88], ['C5', 0.5, 2, 84], ['D5', 1, 3, 86], ['E5', 1, 4, 88],
          // Bar 7 (F): driving pre-chorus surge (4 beats)
          ['F5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['C5', 1, 2, 84], ['A4', 1, 1, 82], ['C5', 1, 2, 86],
          // Bar 8 (G): open dominant springboard (4 beats)
          ['D5', 1, 3, 88], ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 82],
        ],
      },
      bridge: {
        label: 'Mostek (napięcie Dm7–E7)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['Am/E', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm7): smoldering introspective contrast (4 beats)
          ['F5', 1.5, 5, 86], ['E5', 0.5, 4, 84], ['D5', 1, 3, 82], ['A4', 1, 1, 78],
          // Bar 2 (G): yearning upward turn (4 beats)
          ['B4', 1, 2, 82], ['D5', 1, 4, 86], ['G5', 1.5, 5, 90], ['F5', 0.5, 4, 86],
          // Bar 3 (Cmaj7): warm gleam (4 beats)
          ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 84], ['B4', 1, 1, 80], ['E5', 1, 4, 86],
          // Bar 4 (Fmaj7): suspended breath (4 beats)
          ['C5', 1, 3, 84], ['E5', 1, 5, 88], ['A4', 2, 1, 82],
          // Bar 5 (Dm7): gathering volcanic pressure (4 beats)
          ['D5', 0.5, 2, 84], ['F5', 0.5, 4, 88], ['A5', 1, 5, 94], ['G5', 1, 4, 90], ['F5', 1, 3, 88],
          // Bar 6 (Am/E): dramatic descent (4 beats)
          ['E5', 1.5, 4, 90], ['C5', 0.5, 2, 86], ['A4', 1, 1, 84], ['C5', 1, 2, 86],
          // Bar 7 (F): urgent buildup (4 beats)
          ['F5', 1, 4, 92], ['E5', 1, 3, 90], ['C5', 1, 2, 86], ['A4', 1, 1, 84],
          // Bar 8 (E7): fiery harmonic-minor leading tone (4 beats)
          ['G#4', 1, 1, 86], ['B4', 1, 2, 88], ['E5', 1, 4, 92], ['G#5', 1, 5, 96],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'pop_concert',
        chords: [
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['Dm7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): punchy groove solo run (4 beats)
          ['A4', 0.25, 1, 88], ['C5', 0.25, 2, 90], ['E5', 0.25, 3, 92], ['G5', 0.25, 5, 94], ['A5', 1, 5, 98], ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['C5', 1, 2, 88],
          // Bar 2 (Em): syncopated minor bounce (4 beats)
          ['B4', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['G5', 1, 5, 96], ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 88], ['B4', 1, 2, 86],
          // Bar 3 (F): brisk 16th-note lift (4 beats)
          ['A4', 0.25, 1, 86], ['C5', 0.25, 2, 88], ['F5', 0.25, 4, 92], ['G5', 0.25, 5, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['C5', 1, 1, 86],
          // Bar 4 (G): bright rhythmic drive (4 beats)
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 1, 5, 98], ['A5', 0.5, 4, 94], ['G5', 0.5, 3, 90], ['D5', 1, 2, 88],
          // Bar 5 (Am): cascading arpeggio peak (4 beats)
          ['E5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['C6', 1, 5, 100], ['A5', 0.5, 4, 94], ['G5', 0.5, 3, 92], ['E5', 1, 2, 90],
          // Bar 6 (F): lyrical power sequence (4 beats)
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 88], ['F5', 1, 3, 90],
          // Bar 7 (Dm7): urgent rhythmic drive into cadence (4 beats)
          ['D5', 0.25, 1, 88], ['F5', 0.25, 2, 90], ['A5', 0.25, 4, 94], ['C6', 0.25, 5, 98], ['B5', 0.5, 4, 94], ['A5', 0.5, 3, 92], ['F5', 0.5, 2, 88], ['D5', 0.5, 1, 86], ['F5', 1, 3, 90],
          // Bar 8 (E7): fiery G#5 eruptive turnaround (4 beats)
          ['E5', 0.5, 2, 92], ['G#5', 0.5, 4, 96], ['B5', 1, 5, 100], ['G#5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['B4', 1, 1, 88],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): elevated triumphant hook (4 beats)
          ['A5', 1, 5, 96], ['G5', 1, 4, 92], ['E5', 1, 3, 90], ['C5', 1, 1, 86],
          // Bar 2 (F): soaring answer (4 beats)
          ['F5', 1, 3, 92], ['A5', 1, 5, 96], ['G5', 1.5, 4, 94], ['E5', 0.5, 3, 90],
          // Bar 3 (G): climbing energy (4 beats)
          ['D5', 1, 2, 90], ['G5', 1, 4, 94], ['B5', 1.5, 5, 98], ['A5', 0.5, 4, 94],
          // Bar 4 (Am): ringing peak (4 beats)
          ['A5', 2, 5, 98], ['E5', 1, 3, 92], ['C5', 1, 1, 88],
          // Bar 5 (F): second chorus surge (4 beats)
          ['F5', 1, 3, 92], ['E5', 1, 2, 90], ['C5', 1, 1, 86], ['A5', 1, 5, 96],
          // Bar 6 (G): bright crest (4 beats)
          ['G5', 1.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 1, 2, 90], ['G5', 1, 4, 94],
          // Bar 7 (E7): dramatic dominant suspension (4 beats)
          ['E5', 1, 2, 92], ['G#5', 1, 4, 96], ['B5', 1, 5, 98], ['G#5', 1, 4, 94],
          // Bar 8 (Am): decisive tonic landing (4 beats)
          ['A5', 4, 5, 98],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'pop',
        chords: [
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (F): echoing syncopated cool-down (4 beats)
          ['C5', 0.5, 3, 82], ['A4', 0.5, 2, 80], ['F4', 1, 1, 76], ['A4', 1, 2, 78], ['C5', 1, 3, 80],
          // Bar 2 (G): smooth dominant glide (4 beats)
          ['B4', 1.5, 2, 80], ['D5', 0.5, 4, 82], ['B4', 1, 2, 78], ['G4', 1, 1, 74],
          // Bar 3 (Am): signature minor echo (4 beats)
          ['A4', 0.5, 1, 76], ['C5', 0.5, 2, 78], ['E5', 1.5, 4, 82], ['C5', 0.5, 2, 76], ['B4', 1, 2, 74],
          // Bar 4 (Am): clean tonic resolution (4 beats)
          ['A4', 4, 1, 76],
        ],
      },
    },
  },

  'podsiadlo-pieknie-plyniesz': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 74, 2: 80, 3: 85, 4: 88, 5: 90 },
    tierDescriptions: {
      1: 'Ciepły motyw ballady w G-dur — czytelna melodia z łagodnym, pojedynczym basem.',
      2: 'Zwrotka i refren z płynnym akompaniamentem balladowym w lewej ręce.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką na kroczącym basie D/F# i G/B oraz outrem.',
      4: 'Pełna ballada (Wstęp, 2 zwrotki, refreny, mostek Em–Bm, refren finałowy i outro) w docelowym tempie.',
      5: 'Wersja koncertowa — śpiewne solo arpeggiowe, pełne akordy, oktawy i subtelna kulminacja.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka — motyw główny', intensity: 0 },
        { part: 'base2', label: 'Refren (fragment)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren (Pięknie płyniesz)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp liryczny', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp liryczny', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Em–Bm–C)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek (Em–Bm–C)', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp liryczny',
        style: 'ballad',
        chords: [
          ['G', 4],
          ['Em7', 4],
          ['Cmaj7', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (G): flowing water-like G-major motif (4 beats)
          ['G4', 0.5, 1, 74], ['B4', 0.5, 2, 76], ['D5', 1, 3, 80], ['G5', 1, 5, 84], ['F#5', 1, 4, 80],
          // Bar 2 (Em7): warm echoing contour (4 beats)
          ['D5', 1.5, 3, 80], ['B4', 0.5, 2, 76], ['G4', 1, 1, 74], ['B4', 1, 2, 76],
          // Bar 3 (Cmaj7): tender major-7th color (4 beats)
          ['E4', 0.5, 1, 74], ['G4', 0.5, 2, 76], ['B4', 1, 3, 78], ['E5', 1, 5, 82], ['D5', 1, 4, 78],
          // Bar 4 (D): gentle dominant poise (4 beats)
          ['A4', 1.5, 2, 78], ['G4', 0.5, 1, 74], ['F#4', 1, 1, 74], ['A4', 1, 2, 76],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'ballad',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['C', 4],
          ['G/B', 4],
          ['C', 4],
          ['Am', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (G): expressive melodic elaboration (4 beats)
          ['B4', 0.5, 2, 82], ['D5', 0.5, 3, 84], ['G5', 1.5, 5, 88], ['F#5', 0.5, 4, 84], ['D5', 1, 3, 82],
          // Bar 2 (D/F#): stepwise bass tenderness (4 beats)
          ['A4', 1, 1, 80], ['D5', 1, 3, 84], ['F#5', 1.5, 5, 88], ['E5', 0.5, 4, 84],
          // Bar 3 (Em): lyrical sigh (4 beats)
          ['E5', 1.5, 4, 86], ['D5', 0.5, 3, 82], ['B4', 1, 1, 80], ['G4', 1, 1, 78],
          // Bar 4 (C): open warm curve (4 beats)
          ['E4', 0.5, 1, 78], ['G4', 0.5, 2, 80], ['C5', 1.5, 4, 86], ['B4', 0.5, 3, 82], ['G4', 1, 1, 80],
          // Bar 5 (G/B): lifting second half (4 beats)
          ['B4', 1, 2, 82], ['D5', 1, 4, 86], ['G5', 1, 5, 90], ['D5', 1, 3, 86],
          // Bar 6 (C): glowing subdominant bloom (4 beats)
          ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 84], ['C5', 1, 2, 82], ['E5', 1, 4, 86],
          // Bar 7 (Am): heartfelt pre-dominant (4 beats)
          ['C5', 1, 2, 84], ['B4', 0.5, 1, 80], ['A4', 0.5, 1, 78], ['C5', 1, 2, 82], ['E5', 1, 4, 86],
          // Bar 8 (D): suspended dominant crest (4 beats)
          ['D5', 1.5, 3, 88], ['E5', 0.5, 4, 90], ['F#5', 1, 5, 90], ['D5', 1, 3, 86],
        ],
      },
      bridge: {
        label: 'Mostek (Em–Bm–C)',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['Bm', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['D', 4],
          ['Em', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (Em): intimate minor reflection (4 beats)
          ['G5', 1.5, 5, 88], ['F#5', 0.5, 4, 84], ['E5', 1, 3, 82], ['B4', 1, 1, 78],
          // Bar 2 (Bm): bittersweet harmonic shade (4 beats)
          ['D5', 1.5, 3, 84], ['C#5', 0.5, 2, 80], ['B4', 1, 1, 78], ['F#5', 1, 5, 86],
          // Bar 3 (C): broad hopeful swell (4 beats)
          ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 84], ['C5', 1, 2, 82], ['G4', 1, 1, 78],
          // Bar 4 (G/B): lyrical bridge link (4 beats)
          ['B4', 1, 2, 82], ['D5', 1, 4, 86], ['G5', 2, 5, 90],
          // Bar 5 (Am7): rising emotional wave (4 beats)
          ['C5', 0.5, 2, 84], ['E5', 0.5, 3, 86], ['G5', 1.5, 5, 90], ['F#5', 0.5, 4, 86], ['E5', 1, 3, 84],
          // Bar 6 (D): tender cadence pull (4 beats)
          ['D5', 1.5, 3, 88], ['C5', 0.5, 2, 84], ['A4', 1, 1, 82], ['F#4', 1, 1, 80],
          // Bar 7 (Em): deep breath before summit (4 beats)
          ['G4', 1, 1, 82], ['B4', 1, 2, 86], ['E5', 1.5, 4, 90], ['D5', 0.5, 3, 86],
          // Bar 8 (D): shimmering dominant arrival (4 beats)
          ['A4', 1, 1, 84], ['D5', 1, 3, 88], ['F#5', 1, 5, 92], ['D5', 1, 3, 88],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'arpeggio_concert',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['C', 4],
          ['G', 4],
          ['Em', 4],
          ['Am7', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (G): rippling ballad solo ascent (4 beats)
          ['G4', 0.25, 1, 84], ['B4', 0.25, 2, 86], ['D5', 0.25, 3, 88], ['G5', 0.25, 5, 92], ['B5', 1, 5, 96], ['A5', 0.5, 4, 92], ['G5', 0.5, 3, 90], ['D5', 1, 2, 86],
          // Bar 2 (D/F#): singing cantabile curve (4 beats)
          ['F#5', 0.5, 4, 92], ['E5', 0.5, 3, 88], ['D5', 1, 2, 86], ['A4', 0.5, 1, 82], ['D5', 0.5, 2, 86], ['F#5', 1, 4, 92],
          // Bar 3 (Em): expressive filigree wave (4 beats)
          ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['B4', 0.5, 1, 84], ['E5', 0.5, 3, 88], ['G5', 0.5, 4, 92], ['B5', 1, 5, 96],
          // Bar 4 (C): luminous cascade (4 beats)
          ['A5', 0.5, 4, 94], ['G5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['E5', 1, 3, 88],
          // Bar 5 (G): expansive summit run (4 beats)
          ['D5', 0.25, 1, 86], ['G5', 0.25, 3, 90], ['A5', 0.25, 4, 94], ['B5', 0.25, 5, 96], ['B5', 1, 5, 98], ['A5', 0.5, 4, 92], ['G5', 0.5, 3, 90], ['D5', 1, 2, 86],
          // Bar 6 (Em): gentle lyrical echo (4 beats)
          ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['B4', 1, 1, 84], ['D5', 1, 2, 86],
          // Bar 7 (Am7): rising 16th-note swell (4 beats)
          ['C5', 0.25, 1, 86], ['E5', 0.25, 2, 88], ['G5', 0.25, 4, 92], ['A5', 0.25, 5, 94], ['G5', 0.5, 4, 92], ['E5', 0.5, 3, 88], ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 1, 4, 92],
          // Bar 8 (D7): glowing dominant arch into finale (4 beats)
          ['F#5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['F#5', 0.5, 4, 92], ['A5', 1, 5, 96],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'ballad',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['Em', 4],
          ['D', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (G): soaring ballad climax (4 beats)
          ['B5', 1.5, 5, 96], ['A5', 0.5, 4, 92], ['G5', 1, 3, 90], ['D5', 1, 1, 86],
          // Bar 2 (Em): expansive breath (4 beats)
          ['E5', 1, 2, 88], ['G5', 1, 4, 92], ['B5', 1.5, 5, 96], ['G5', 0.5, 3, 90],
          // Bar 3 (C): radiant lift (4 beats)
          ['A5', 1.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 1, 2, 88], ['G5', 1, 4, 92],
          // Bar 4 (D): warm dominant poise (4 beats)
          ['F#5', 1.5, 4, 94], ['E5', 0.5, 3, 90], ['D5', 2, 2, 88],
          // Bar 5 (G): second soaring phrase (4 beats)
          ['G5', 1, 3, 92], ['A5', 1, 4, 94], ['B5', 1, 5, 96], ['G5', 1, 3, 92],
          // Bar 6 (Em): tender resolution curve (4 beats)
          ['E5', 1.5, 2, 90], ['G5', 0.5, 4, 92], ['D5', 1, 1, 86], ['B4', 1, 1, 84],
          // Bar 7 (D): heartfelt slowing cadence (4 beats)
          ['C5', 1, 2, 86], ['B4', 1, 2, 84], ['A4', 1, 1, 82], ['F#4', 1, 1, 80],
          // Bar 8 (G): warm tonic arrival (4 beats)
          ['G4', 4, 2, 88],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['D', 4],
          ['Em7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C): gentle rippling reflection (4 beats)
          ['E5', 1.5, 5, 80], ['C5', 0.5, 3, 76], ['G4', 1, 1, 74], ['C5', 1, 3, 76],
          // Bar 2 (D): soft dominant sigh (4 beats)
          ['A4', 1.5, 2, 76], ['G4', 0.5, 1, 74], ['F#4', 1, 1, 72], ['A4', 1, 2, 74],
          // Bar 3 (Em7): fading water shimmer (4 beats)
          ['G4', 1, 1, 72], ['B4', 1, 2, 74], ['D5', 1, 3, 76], ['B4', 1, 2, 74],
          // Bar 4 (G): serene final tonic (4 beats)
          ['G4', 4, 1, 74],
        ],
      },
    },
  },
};
