/**
 * Bespoke multi-tier piano arrangements (Tiers 1–5) for Polish Modern pack 01:
 *  - Jeden Osiem L — "Jak zapomnieć" (a-moll, 4/4, 92 BPM)
 *  - Paktofonika — "Jestem Bogiem" (e-moll, 4/4, 94 BPM)
 *  - Paktofonika — "Chwile ulotne" (d-moll, 4/4, 88 BPM)
 *  - Golec uOrkiestra — "Ściernisko" (C-dur, 4/4, 128 BPM)
 */

export default {
  'jeden-osiem-l-jak-zapomniec': {
    defaultTier: 2,
    style: 'hiphop',
    tierBpms: { 1: 76, 2: 84, 3: 89, 4: 92, 5: 95 },
    tierDescriptions: {
      1: 'Kultowy motyw pianina w a-moll — przystępny fragment z pojedynczą melodią i prostym basem.',
      2: 'Klasyczna pętla (motyw, zwrotka i refren) z rytmicznym akompaniamentem hip-hopowym.',
      3: 'Rozszerzona wersja ze wstępem fortepianowym, drugą zwrotką i lirycznym zakończeniem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek Dm7–E7, refren finałowy i outro) w docelowym tempie.',
      5: 'Wersja koncertowa — wirtuozerskie solo fortepianowe, oktawy, bogate głosy i pełna dynamika.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Kultowy motyw pianina', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Kultowy motyw pianina', intensity: 1 },
        { part: 'base2', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base3', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Motyw główny', intensity: 1 },
        { part: 'base2', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base3', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Motyw główny', intensity: 1 },
        { part: 'base2', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base3', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base3', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dm7–E7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Motyw główny', intensity: 1 },
        { part: 'base2', label: 'Zwrotka 1', intensity: 2 },
        { part: 'base3', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base3', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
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
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am): gentle rising broken-chord anticipation (4 beats)
          ['A4', 1, 1, 74], ['C5', 1, 2, 76], ['E5', 1, 4, 80], ['C5', 1, 2, 76],
          // Bar 2 (F): lyrical sighing motif (4 beats)
          ['A4', 1, 1, 76], ['C5', 1, 3, 78], ['B4', 1, 2, 76], ['A4', 1, 1, 74],
          // Bar 3 (C): clear bell-like ascent (4 beats)
          ['G4', 0.5, 1, 74], ['C5', 0.5, 2, 78], ['E5', 1, 4, 82], ['D5', 1, 3, 80], ['C5', 1, 2, 78],
          // Bar 4 (G): poised dominant breath before the main hook (4 beats)
          ['B4', 1.5, 2, 78], ['D5', 0.5, 4, 80], ['B4', 1, 2, 76], ['G4', 1, 1, 72],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'hiphop',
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
          // Bar 1 (Am): syncopated motif variation (4 beats)
          ['E5', 0.5, 5, 88], ['C5', 0.5, 3, 84], ['A4', 1, 1, 82], ['C5', 0.5, 2, 84], ['D5', 0.5, 3, 86], ['E5', 1, 5, 90],
          // Bar 2 (F): answering step-down (4 beats)
          ['F5', 0.5, 5, 90], ['E5', 0.5, 4, 86], ['C5', 1, 2, 84], ['A4', 1, 1, 80], ['C5', 1, 3, 84],
          // Bar 3 (C): lyrical counter-phrase (4 beats)
          ['G4', 0.5, 1, 80], ['C5', 0.5, 3, 84], ['E5', 1, 5, 88], ['D5', 0.5, 4, 84], ['C5', 0.5, 3, 82], ['E5', 1, 5, 88],
          // Bar 4 (G): open rhythmic cadence (4 beats)
          ['D5', 1.5, 4, 86], ['B4', 0.5, 2, 82], ['G4', 1, 1, 80], ['B4', 1, 2, 84],
          // Bar 5 (Am): rising emotional intensity (4 beats)
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['E5', 1, 4, 90], ['A5', 1, 5, 94], ['G5', 1, 4, 90],
          // Bar 6 (F): tender descent (4 beats)
          ['F5', 1, 5, 90], ['E5', 0.5, 4, 86], ['C5', 0.5, 2, 84], ['A4', 1, 1, 82], ['C5', 1, 3, 84],
          // Bar 7 (G): pre-chorus lift (4 beats)
          ['B4', 0.5, 2, 84], ['D5', 0.5, 3, 86], ['G5', 1, 5, 92], ['F5', 0.5, 4, 88], ['D5', 0.5, 3, 84], ['B4', 1, 2, 82],
          // Bar 8 (Am): grounded arrival (4 beats)
          ['C5', 1, 3, 86], ['B4', 1, 2, 82], ['A4', 2, 1, 84],
        ],
      },
      bridge: {
        label: 'Mostek (Dm7–E7)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['E7', 4],
          ['Am', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm7): poignant subdominant turn (4 beats)
          ['F5', 1.5, 5, 88], ['E5', 0.5, 4, 84], ['D5', 1, 3, 82], ['C5', 1, 2, 80],
          // Bar 2 (G): warm response (4 beats)
          ['B4', 1, 2, 82], ['D5', 1, 4, 86], ['G5', 1.5, 5, 90], ['F5', 0.5, 4, 86],
          // Bar 3 (Cmaj7): luminous major-7th color (4 beats)
          ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 84], ['B4', 1, 1, 80], ['E5', 1, 4, 86],
          // Bar 4 (Fmaj7): floating suspension (4 beats)
          ['E5', 1, 5, 88], ['C5', 1, 3, 84], ['A4', 1, 1, 80], ['C5', 1, 3, 82],
          // Bar 5 (Dm7): yearning climb (4 beats)
          ['D5', 1, 2, 84], ['F5', 1, 4, 88], ['A5', 1, 5, 92], ['F5', 1, 4, 86],
          // Bar 6 (E7): harmonic-minor leading tone G#4/G#5 (4 beats)
          ['E5', 1, 4, 88], ['D5', 1, 3, 84], ['B4', 1, 2, 82], ['G#4', 1, 1, 82],
          // Bar 7 (Am): dramatic pause before final dominant (4 beats)
          ['A4', 1, 1, 84], ['C5', 1, 2, 86], ['E5', 2, 4, 90],
          // Bar 8 (E7): soaring dominant pickup into solo/finale (4 beats)
          ['E5', 0.5, 3, 88], ['G#5', 0.5, 5, 92], ['B5', 1, 5, 96], ['G#5', 1, 4, 90], ['E5', 1, 3, 86],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'hiphop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G', 4],
          ['Dm7', 4],
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): cascading 8th/16th piano solo (4 beats)
          ['E5', 0.5, 4, 94], ['A5', 0.5, 5, 96], ['G5', 0.25, 4, 90], ['F5', 0.25, 3, 88], ['E5', 0.5, 2, 90],
          ['C5', 0.5, 1, 86], ['E5', 0.5, 3, 90], ['A5', 1, 5, 96],
          // Bar 2 (F): lyrical arpeggiated sweep (4 beats)
          ['F5', 0.5, 4, 92], ['C5', 0.5, 2, 86], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86],
          ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 88], ['C5', 1, 1, 86],
          // Bar 3 (C): sparkling scalar run (4 beats)
          ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['E5', 0.5, 4, 92],
          ['G5', 0.5, 5, 96], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86],
          // Bar 4 (G): crisp syncopated turnaround (4 beats)
          ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['G5', 1, 5, 94],
          ['F5', 0.5, 4, 90], ['D5', 0.5, 3, 88], ['B4', 0.5, 2, 86], ['G4', 0.5, 1, 84],
          // Bar 5 (Dm7): expressive upper-register run (4 beats)
          ['A4', 0.5, 1, 86], ['D5', 0.5, 2, 90], ['F5', 0.5, 4, 92], ['A5', 0.5, 5, 96],
          ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['E5', 0.5, 2, 88], ['D5', 0.5, 1, 86],
          // Bar 6 (F): passionate chordal leaps (4 beats)
          ['C5', 0.5, 2, 88], ['F5', 0.5, 4, 92], ['A5', 1, 5, 96],
          ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['C5', 1, 1, 86],
          // Bar 7 (E7): dramatic E-harmonic-minor flourish (4 beats)
          ['B4', 0.5, 1, 88], ['E5', 0.5, 3, 92], ['G#5', 0.5, 4, 96], ['B5', 0.5, 5, 98],
          ['A5', 0.5, 4, 94], ['G#5', 0.5, 3, 92], ['E5', 0.5, 2, 88], ['B4', 0.5, 1, 86],
          // Bar 8 (Am): singing resolution into finale (4 beats)
          ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 92], ['A5', 1.5, 5, 96], ['E5', 0.5, 3, 88], ['C5', 1, 1, 86],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'hiphop',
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
          // Bar 1 (Am): soaring peak melody (4 beats)
          ['C5', 1, 2, 92], ['D5', 0.5, 3, 94], ['E5', 1.5, 4, 98], ['A5', 0.5, 5, 100], ['G5', 0.5, 4, 96],
          // Bar 2 (F): heartfelt chorus line (4 beats)
          ['F5', 1, 4, 96], ['E5', 1, 3, 92], ['C5', 1, 2, 88], ['A4', 1, 1, 86],
          // Bar 3 (C): open sky lift (4 beats)
          ['C5', 1, 2, 90], ['D5', 1, 3, 92], ['E5', 1, 4, 96], ['G5', 1, 5, 98],
          // Bar 4 (G): suspended peak (4 beats)
          ['F5', 1, 4, 94], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['B4', 2, 1, 88],
          // Bar 5 (Am): second climax wave (4 beats)
          ['E5', 1, 3, 94], ['A5', 1, 5, 100], ['E5', 1, 3, 92], ['C5', 1, 2, 88],
          // Bar 6 (F): warm echo (4 beats)
          ['F5', 1, 4, 94], ['C5', 1, 2, 88], ['A4', 2, 1, 86],
          // Bar 7 (G): triumphant cadence approach (4 beats)
          ['G4', 1, 1, 86], ['C5', 1, 3, 90], ['D5', 1, 4, 94], ['B4', 1, 2, 88],
          // Bar 8 (Am): full tonic landing (4 beats)
          ['A4', 4, 1, 94],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): iconic hook remembered softly (4 beats)
          ['E5', 0.5, 5, 82], ['C5', 0.5, 3, 78], ['A4', 1, 1, 76], ['D5', 1, 4, 78], ['C5', 1, 3, 76],
          // Bar 2 (F): gentle fading phrase (4 beats)
          ['C5', 0.5, 4, 76], ['A4', 0.5, 2, 74], ['F4', 1, 1, 72], ['A4', 2, 2, 74],
          // Bar 3 (G): soft suspended resolution (4 beats)
          ['G4', 1, 1, 72], ['C5', 1, 3, 74], ['B4', 2, 2, 72],
          // Bar 4 (Am): peaceful final A minor tonic (4 beats)
          ['A4', 4, 1, 74],
        ],
      },
    },
  },

  'paktofonika-jestem-bogiem': {
    defaultTier: 2,
    style: 'hiphop',
    tierBpms: { 1: 78, 2: 86, 3: 91, 4: 94, 5: 96 },
    tierDescriptions: {
      1: 'Mroczna pętla główna w e-moll — czytelna linia melodyczna z prostym basem.',
      2: 'Kultowa pętla i refren „Kinematografii” z charakterystycznym rytmem hip-hopowym.',
      3: 'Rozszerzony układ ze wstępem, drugą zwrotką i dramatycznym zakończeniem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek Am–D–G–B7, finał i outro) w pełnym tempie.',
      5: 'Wersja koncertowa — wirtuozerskie interludium i solo e-moll, oktawy oraz pełne akordy.',
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['Em', 4],
          ['C', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (Em): stark, hypnotic E-minor ostinato (4 beats)
          ['E4', 1, 1, 76], ['B4', 1, 4, 80], ['G4', 1, 2, 76], ['B4', 1, 4, 78],
          // Bar 2 (Em): ominous rising minor third (4 beats)
          ['E4', 1, 1, 76], ['G4', 1, 2, 78], ['B4', 1.5, 4, 82], ['A4', 0.5, 3, 78],
          // Bar 3 (C): dark submediant shift (4 beats)
          ['G4', 1, 2, 78], ['C5', 1.5, 5, 84], ['B4', 0.5, 4, 80], ['G4', 1, 2, 76],
          // Bar 4 (B7): sharp harmonic-minor dominant tension (4 beats)
          ['F#4', 1, 2, 80], ['A4', 1, 3, 82], ['B4', 1, 4, 84], ['D#4', 1, 1, 80],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'hiphop',
        chords: [
          ['Em', 4],
          ['Em', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
          ['Am', 4],
          ['C', 2],
          ['B7', 2],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): driving declamatory rhythm (4 beats)
          ['E4', 0.5, 1, 88], ['G4', 0.5, 2, 88], ['B4', 1, 4, 92], ['E5', 0.5, 5, 94], ['D5', 0.5, 4, 90], ['B4', 1, 3, 88],
          // Bar 2 (Em): tight syncopated response (4 beats)
          ['G4', 0.5, 1, 86], ['A4', 0.5, 2, 88], ['B4', 1, 3, 90], ['G4', 1, 2, 86], ['F#4', 1, 1, 84],
          // Bar 3 (C): pressing upward pulse (4 beats)
          ['C5', 1, 4, 90], ['B4', 0.5, 3, 88], ['G4', 0.5, 1, 84], ['E4', 1, 1, 84], ['C5', 1, 4, 90],
          // Bar 4 (B7): sharp dominant snap (4 beats)
          ['B4', 1, 4, 92], ['A4', 1, 3, 88], ['F#4', 1, 2, 86], ['D#4', 1, 1, 86],
          // Bar 5 (Em): fierce second half entry (4 beats)
          ['E4', 0.5, 1, 88], ['B4', 0.5, 3, 92], ['E5', 1, 5, 96], ['B4', 1, 3, 90], ['G4', 1, 2, 86],
          // Bar 6 (Am): plaintive minor subdominant (4 beats)
          ['A4', 1, 2, 88], ['C5', 1, 4, 92], ['E5', 1, 5, 94], ['C5', 1, 3, 88],
          // Bar 7 (C - B7): classic 2+2 turn (4 beats)
          ['G4', 1, 2, 88], ['C5', 1, 4, 92], ['B4', 1, 4, 90], ['F#4', 1, 1, 86],
          // Bar 8 (Em): resolute tonic anchor (4 beats)
          ['G4', 1, 2, 86], ['F#4', 1, 1, 84], ['E4', 2, 1, 88],
        ],
      },
      bridge: {
        label: 'Mostek (Am–D–G–B7)',
        style: 'hiphop',
        chords: [
          ['Am', 4],
          ['D', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['F#m7b5', 4],
          ['B7', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (Am): broad dramatic contrast (4 beats)
          ['A4', 1, 1, 86], ['C5', 1, 3, 90], ['E5', 1.5, 5, 94], ['D5', 0.5, 4, 90],
          // Bar 2 (D): modal lift toward relative major (4 beats)
          ['C5', 1, 3, 88], ['A4', 1, 2, 86], ['F#4', 1, 1, 84], ['D5', 1, 4, 90],
          // Bar 3 (G): open G major horizon (4 beats)
          ['B4', 1.5, 2, 88], ['D5', 0.5, 4, 90], ['G5', 1, 5, 94], ['D5', 1, 3, 88],
          // Bar 4 (C): intense downward sequence (4 beats)
          ['E5', 1, 5, 92], ['C5', 1, 3, 88], ['G4', 1, 1, 84], ['C5', 1, 3, 88],
          // Bar 5 (Am): tightening minor tension (4 beats)
          ['C5', 1, 3, 90], ['A4', 1, 2, 86], ['E5', 1, 5, 94], ['C5', 1, 3, 88],
          // Bar 6 (F#m7b5): half-diminished pre-dominant crunch (4 beats)
          ['A4', 1, 2, 88], ['C5', 1, 3, 90], ['E5', 1, 5, 94], ['F#5', 1, 5, 96],
          // Bar 7 (B7): commanding dominant pedal (4 beats)
          ['D#5', 1.5, 4, 94], ['B4', 0.5, 2, 88], ['F#5', 1, 5, 96], ['D#5', 1, 4, 92],
          // Bar 8 (B7): electric build into solo/finale (4 beats)
          ['B4', 0.5, 1, 88], ['D#5', 0.5, 2, 92], ['F#5', 0.5, 4, 94], ['A5', 0.5, 5, 98], ['F#5', 1, 4, 94], ['D#5', 1, 2, 90],
        ],
      },
      solo: {
        label: 'Solo koncertowe',
        style: 'hiphop',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['Am', 4],
          ['B7', 4],
          ['Em', 4],
          ['Am', 4],
          ['C', 2],
          ['B7', 2],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): razor-sharp 16th-note E-minor solo (4 beats)
          ['E5', 0.5, 2, 96], ['G5', 0.5, 3, 98], ['B5', 0.5, 5, 100], ['G5', 0.5, 3, 94],
          ['F#5', 0.25, 4, 94], ['G5', 0.25, 5, 96], ['F#5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['B4', 0.5, 1, 88],
          // Bar 2 (C): sweeping Cmaj7 arpeggio (4 beats)
          ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['B5', 0.5, 5, 98],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 1, 1, 88],
          // Bar 3 (Am): expressive descending line (4 beats)
          ['A5', 0.5, 5, 96], ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 92], ['C5', 0.5, 2, 88],
          ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 90], ['E5', 1, 4, 94],
          // Bar 4 (B7): fiery harmonic-minor turnaround (4 beats)
          ['D#5', 0.5, 2, 94], ['F#5', 0.5, 3, 96], ['A5', 0.5, 5, 98], ['F#5', 0.5, 3, 94],
          ['D#5', 0.5, 2, 92], ['B4', 0.5, 1, 88], ['F#4', 1, 1, 88],
          // Bar 5 (Em): insistent rhythmic motif (4 beats)
          ['E5', 0.5, 3, 94], ['B4', 0.5, 1, 88], ['G5', 0.5, 4, 96], ['E5', 0.5, 3, 92],
          ['B5', 1, 5, 100], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90],
          // Bar 6 (Am): dramatic climb (4 beats)
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['A5', 1, 5, 98],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 90], ['C5', 1, 1, 88],
          // Bar 7 (C - B7): condensed 2+2 climax run (4 beats)
          ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 90],
          ['D#5', 0.5, 2, 92], ['F#5', 0.5, 3, 94], ['B5', 1, 5, 98],
          // Bar 8 (Em): resolute landing (4 beats)
          ['G5', 1, 4, 94], ['F#5', 1, 3, 90], ['E5', 2, 2, 94],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'hiphop',
        chords: [
          ['Em', 4],
          ['Am', 4],
          ['C', 2],
          ['B7', 2],
          ['Em', 4],
          ['Em', 4],
          ['Am', 4],
          ['C', 2],
          ['B7', 2],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): upper-octave power hook (4 beats)
          ['E5', 1, 3, 96], ['G5', 1, 4, 98], ['B5', 2, 5, 102],
          // Bar 2 (Am): sweeping answer (4 beats)
          ['A5', 1, 5, 98], ['G5', 1, 4, 94], ['E5', 1, 3, 92], ['C5', 1, 1, 88],
          // Bar 3 (C - B7): urgent cadence (4 beats)
          ['G5', 1, 4, 94], ['E5', 1, 3, 90], ['F#5', 1, 4, 94], ['D#5', 1, 2, 92],
          // Bar 4 (Em): emphatic breath (4 beats)
          ['E5', 2, 3, 96], ['B4', 1, 1, 88], ['G5', 1, 5, 96],
          // Bar 5 (Em): final peak wave (4 beats)
          ['B5', 1.5, 5, 102], ['A5', 0.5, 4, 96], ['G5', 1, 3, 94], ['E5', 1, 2, 92],
          // Bar 6 (Am): broad heroic line (4 beats)
          ['A5', 1, 5, 98], ['E5', 1, 3, 92], ['C5', 1, 1, 88], ['E5', 1, 3, 92],
          // Bar 7 (C - B7): grand penultimate cadence (4 beats)
          ['G5', 1, 4, 96], ['E5', 1, 3, 92], ['F#5', 1, 4, 96], ['D#5', 1, 2, 92],
          // Bar 8 (Em): resolute final E5 (4 beats)
          ['E5', 4, 3, 98],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): echoing the signature opening motif (4 beats)
          ['E4', 0.5, 1, 80], ['G4', 0.5, 2, 82], ['B4', 1, 4, 84], ['B4', 1, 4, 80], ['A4', 1, 3, 78],
          // Bar 2 (C): fading memory (4 beats)
          ['G4', 1, 2, 78], ['C5', 1, 5, 80], ['B4', 1, 4, 76], ['G4', 1, 2, 74],
          // Bar 3 (B7): gentle closing dominant (4 beats)
          ['F#4', 1, 2, 74], ['A4', 1, 3, 76], ['D#4', 2, 1, 72],
          // Bar 4 (Em): stark final E minor tonic (4 beats)
          ['E4', 4, 1, 74],
        ],
      },
    },
  },

  'paktofonika-chwile-ulotne': {
    defaultTier: 2,
    style: 'hiphop',
    tierBpms: { 1: 74, 2: 81, 3: 85, 4: 88, 5: 90 },
    tierDescriptions: {
      1: 'Nostalgiczny motyw w d-moll — prosta śpiewna melodia i podstawowy bas.',
      2: 'Oryginalny temat fortepianowy i rozwinięcie w klimacie złotej ery polskiego hip-hopu.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką i refleksyjnym zakończeniem.',
      4: 'Pełny utwór (Wstęp, zwrotki, rozwinięcia, liryczny mostek F–Bbmaj7–A7 i finał).',
      5: 'Wersja koncertowa — rozbudowane solo fortepianowe, oktawy i bogate prowadzenie głosów.',
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'ballad',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Dm): wistful D-minor falling fifth & third (4 beats)
          ['A4', 1.5, 3, 76], ['F4', 0.5, 1, 74], ['D5', 1, 5, 80], ['A4', 1, 3, 76],
          // Bar 2 (Bb): warm nostalgic glow (4 beats)
          ['Bb4', 1.5, 4, 78], ['A4', 0.5, 3, 76], ['F4', 1, 1, 74], ['D5', 1, 5, 80],
          // Bar 3 (Gm): gentle descending sigh (4 beats)
          ['Bb4', 1, 3, 78], ['A4', 1, 2, 76], ['G4', 1.5, 1, 74], ['A4', 0.5, 2, 74],
          // Bar 4 (A7): delicate dominant suspension into verse (4 beats)
          ['G4', 1, 2, 74], ['F4', 1, 1, 74], ['E4', 2, 1, 72],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['Bb', 2],
          ['A', 2],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): flowing 8th-note storytelling over hip-hop groove (4 beats)
          ['A4', 0.5, 2, 86], ['D5', 0.5, 4, 88], ['F5', 1, 5, 92], ['E5', 0.5, 4, 88], ['D5', 0.5, 3, 86], ['A4', 1, 1, 84],
          // Bar 2 (Bb): lyrical Bbmaj7 contour (4 beats)
          ['Bb4', 1, 3, 88], ['D5', 0.5, 4, 90], ['C5', 0.5, 3, 86], ['Bb4', 1, 2, 84], ['F4', 1, 1, 82],
          // Bar 3 (Gm): tender sequential fall (4 beats)
          ['G4', 0.5, 1, 84], ['Bb4', 0.5, 2, 86], ['D5', 1, 4, 90], ['C5', 0.5, 3, 86], ['Bb4', 0.5, 2, 84], ['G4', 1, 1, 82],
          // Bar 4 (A7): poignant dominant leading tone C#5 (4 beats)
          ['A4', 1, 2, 84], ['G4', 1, 1, 82], ['E4', 1, 1, 80], ['C#5', 1, 4, 88],
          // Bar 5 (Dm): soaring upper echo (4 beats)
          ['D5', 1, 3, 88], ['F5', 1, 5, 92], ['E5', 1, 4, 88], ['D5', 1, 3, 86],
          // Bar 6 (Gm): expressive sigh (4 beats)
          ['Bb4', 1.5, 3, 88], ['A4', 0.5, 2, 84], ['G4', 1, 1, 82], ['D5', 1, 5, 88],
          // Bar 7 (Bb - A): tight 2+2 breath (4 beats)
          ['Bb4', 1, 3, 86], ['G4', 1, 1, 82], ['A4', 1, 3, 86], ['E4', 1, 1, 80],
          // Bar 8 (Dm): clean tonic cadence (4 beats)
          ['F4', 1, 2, 84], ['E4', 1, 1, 82], ['D4', 2, 1, 84],
        ],
      },
      bridge: {
        label: 'Mostek (F–Bbmaj7–A7)',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['C', 4],
          ['Bbmaj7', 4],
          ['A7', 4],
          ['Gm7', 4],
          ['C7', 4],
          ['Bb', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (F): bittersweet ray of light in relative major (4 beats)
          ['C5', 1.5, 3, 88], ['A4', 0.5, 2, 84], ['F4', 1, 1, 82], ['C5', 1, 3, 86],
          // Bar 2 (C): gentle open suspension (4 beats)
          ['E5', 1.5, 5, 90], ['D5', 0.5, 4, 86], ['C5', 1, 3, 84], ['G4', 1, 1, 80],
          // Bar 3 (Bbmaj7): lush A-natural color against Bb bass (4 beats)
          ['D5', 1, 4, 88], ['A4', 1, 2, 84], ['F4', 1, 1, 82], ['D5', 1, 4, 86],
          // Bar 4 (A7): yearning minor return (4 beats)
          ['C#5', 1.5, 3, 88], ['A4', 0.5, 1, 84], ['E5', 1, 5, 90], ['C#5', 1, 3, 86],
          // Bar 5 (Gm7): mellow circle-of-fifths motion (4 beats)
          ['D5', 1, 3, 88], ['F5', 1, 5, 92], ['D5', 1, 3, 86], ['Bb4', 1, 2, 84],
          // Bar 6 (C7): warm dominant glow (4 beats)
          ['C5', 1, 3, 86], ['E5', 1, 5, 90], ['G5', 1, 5, 92], ['E5', 1, 4, 88],
          // Bar 7 (Bb): broad emotional crest (4 beats)
          ['F5', 1.5, 5, 92], ['D5', 0.5, 3, 88], ['Bb4', 1, 2, 84], ['D5', 1, 3, 86],
          // Bar 8 (A7): dramatic dominant pause before solo/finale (4 beats)
          ['C#5', 1, 3, 88], ['E5', 1, 4, 90], ['A5', 1, 5, 94], ['E5', 1, 3, 88],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['C', 4],
          ['Bb', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Dm): singing 16th-note D-minor solo (4 beats)
          ['D5', 0.5, 2, 92], ['F5', 0.5, 3, 94], ['A5', 1, 5, 98],
          ['G5', 0.25, 4, 92], ['F5', 0.25, 3, 90], ['E5', 0.5, 2, 90], ['D5', 0.5, 1, 88], ['A4', 0.5, 1, 86],
          // Bar 2 (Bb): graceful arpeggiated cascade (4 beats)
          ['Bb4', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['F5', 0.5, 4, 94], ['Bb5', 0.5, 5, 98],
          ['A5', 0.5, 4, 94], ['F5', 0.5, 3, 90], ['D5', 1, 1, 88],
          // Bar 3 (Gm): fluid scalar phrasing (4 beats)
          ['G4', 0.5, 1, 86], ['Bb4', 0.5, 2, 88], ['D5', 0.5, 3, 92], ['G5', 0.5, 5, 96],
          ['F5', 0.5, 4, 92], ['D5', 0.5, 3, 90], ['C5', 0.5, 2, 88], ['Bb4', 0.5, 1, 86],
          // Bar 4 (A7): expressive D-harmonic-minor run (4 beats)
          ['A4', 0.5, 1, 88], ['C#5', 0.5, 2, 90], ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 96],
          ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['C#5', 1, 2, 88],
          // Bar 5 (Dm): passionate melodic climb (4 beats)
          ['D5', 0.5, 1, 90], ['A5', 1, 5, 98], ['G5', 0.5, 4, 94],
          ['F5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['D5', 1, 1, 88],
          // Bar 6 (C): bright passing breeze (4 beats)
          ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86],
          ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 1, 4, 92],
          // Bar 7 (Bb): warm yearning swell (4 beats)
          ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 90], ['Bb4', 0.5, 1, 86], ['D5', 0.5, 2, 90],
          ['F5', 1, 4, 94], ['D5', 1, 2, 90],
          // Bar 8 (A7): poised cadence into final chorus (4 beats)
          ['E5', 0.5, 3, 92], ['C#5', 0.5, 2, 88], ['A4', 1, 1, 86], ['E5', 1, 4, 92], ['C#5', 1, 2, 88],
        ],
      },
      chorusFinal: {
        label: 'Rozwinięcie finałowe',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['Bb', 2],
          ['A', 2],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): high-register emotional theme (4 beats)
          ['A4', 1, 1, 90], ['D5', 1, 3, 94], ['F5', 1, 4, 98], ['E5', 1, 3, 94],
          // Bar 2 (Bb): soaring Bb peak (4 beats)
          ['D5', 1, 2, 92], ['F5', 1, 4, 96], ['Bb5', 1, 5, 100], ['F5', 1, 3, 94],
          // Bar 3 (Gm): poignant descent (4 beats)
          ['G5', 1, 4, 96], ['F5', 1, 3, 92], ['D5', 1, 2, 90], ['Bb4', 1, 1, 88],
          // Bar 4 (A): expressive dominant arc (4 beats)
          ['C#5', 1.5, 3, 92], ['E5', 0.5, 4, 94], ['A5', 1, 5, 98], ['E5', 1, 3, 92],
          // Bar 5 (Dm): second peak wave (4 beats)
          ['F5', 1, 4, 96], ['D5', 1, 2, 92], ['A4', 1, 1, 88], ['D5', 1, 3, 92],
          // Bar 6 (Gm): tender echoing swell (4 beats)
          ['G5', 1, 4, 94], ['D5', 1, 2, 90], ['Bb4', 2, 1, 88],
          // Bar 7 (Bb - A): final cadence turn (4 beats)
          ['D5', 1, 3, 90], ['Bb4', 1, 1, 86], ['A4', 1, 2, 88], ['E5', 1, 5, 94],
          // Bar 8 (Dm): deep resolving D5 (4 beats)
          ['D5', 4, 3, 94],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): recalling the opening theme softly (4 beats)
          ['A4', 1, 3, 80], ['F4', 0.5, 1, 76], ['G4', 0.5, 2, 76], ['A4', 1, 3, 78], ['D5', 1, 5, 80],
          // Bar 2 (Bb): gentle settling phrase (4 beats)
          ['C5', 1, 4, 78], ['Bb4', 1, 3, 76], ['A4', 2, 2, 74],
          // Bar 3 (A7): fading dominant sigh (4 beats)
          ['G4', 1, 2, 74], ['F4', 1, 1, 72], ['E4', 2, 1, 70],
          // Bar 4 (Dm): peaceful tonic D4 (4 beats)
          ['D4', 4, 1, 72],
        ],
      },
    },
  },

  'golec-sciernisko': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: { 1: 104, 2: 116, 3: 122, 4: 128, 5: 132 },
    tierDescriptions: {
      1: 'Skoczny motyw zwrotki w C-dur — wesoła melodia i prosty bas na każdą miarę.',
      2: 'Zwrotka i porywający refren „Tu na razie jest ściernisko” w tanecznym rytmie.',
      3: 'Rozszerzona wersja z góralską fanfarą wstępną, drugą zwrotką i zakończeniem.',
      4: 'Pełny utwór w koncertowym tempie — wstęp, 2 zwrotki, refreny, mostek z D7–G7 i finał.',
      5: 'Wersja mistrzowska — wirtuozerskie solo inspirowane góralskimi skrzypcami i oktawowy finał.',
    },
    parts: {
      intro: {
        label: 'Wstęp (fanfara góralska)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 4],
          ['F', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C): bright folk-brass fanfare motif (4 beats)
          ['C5', 0.5, 3, 88], ['G4', 0.5, 1, 84], ['C5', 1, 3, 90], ['E5', 1, 5, 92], ['C5', 1, 3, 88],
          // Bar 2 (G): energetic Podhale rhythmic snap (4 beats)
          ['D5', 0.5, 4, 90], ['B4', 0.5, 2, 86], ['G4', 1, 1, 84], ['B4', 1, 2, 86], ['D5', 1, 4, 88],
          // Bar 3 (F): joyful Lydian-flavored bounce (4 beats)
          ['C5', 0.5, 3, 88], ['A4', 0.5, 2, 86], ['F4', 1, 1, 84], ['A4', 1, 2, 86], ['C5', 1, 4, 90],
          // Bar 4 (G): punchy dominant launch into verse (4 beats)
          ['B4', 0.5, 2, 88], ['C5', 0.5, 3, 90], ['D5', 1, 4, 92], ['G4', 2, 1, 86],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G', 4],
          ['G', 4],
          ['C', 4],
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): jaunty syncopated folk bounce (4 beats)
          ['E4', 0.5, 1, 86], ['G4', 0.5, 2, 88], ['C5', 1, 4, 92], ['G4', 0.5, 2, 86], ['A4', 0.5, 3, 88], ['G4', 1, 2, 86],
          // Bar 2 (G): crisp answering step (4 beats)
          ['F4', 0.5, 2, 86], ['D4', 0.5, 1, 84], ['G4', 1, 3, 88], ['B4', 1, 4, 90], ['D5', 1, 5, 92],
          // Bar 3 (G): playful highlander turn (4 beats)
          ['B4', 0.5, 3, 88], ['G4', 0.5, 1, 84], ['A4', 0.5, 2, 86], ['B4', 0.5, 3, 88], ['D5', 1, 5, 92], ['B4', 1, 3, 88],
          // Bar 4 (C): brisk C major landing (4 beats)
          ['C5', 1, 4, 92], ['G4', 1, 2, 86], ['E4', 2, 1, 84],
          // Bar 5 (C): rising celebration (4 beats)
          ['G4', 0.5, 1, 86], ['C5', 0.5, 3, 90], ['E5', 1, 5, 94], ['D5', 0.5, 4, 90], ['C5', 0.5, 3, 88], ['E5', 1, 5, 94],
          // Bar 6 (F): sunny subdominant jump (4 beats)
          ['F5', 1, 5, 94], ['C5', 1, 3, 88], ['A4', 1, 2, 86], ['C5', 1, 3, 88],
          // Bar 7 (G): upbeat turnaround (4 beats)
          ['D5', 1, 4, 92], ['B4', 0.5, 2, 88], ['G4', 0.5, 1, 84], ['B4', 1, 2, 88], ['D5', 1, 4, 92],
          // Bar 8 (C): bright tonic close (4 beats)
          ['C5', 2, 3, 92], ['G4', 2, 1, 86],
        ],
      },
      bridge: {
        label: 'Mostek (Am–D7–G7)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['D7', 4],
          ['G', 4],
          ['G7', 4],
        ],
        right: [
          // Bar 1 (Am): contrasting minor build (4 beats)
          ['A4', 1, 1, 88], ['C5', 1, 3, 90], ['E5', 1.5, 5, 94], ['C5', 0.5, 3, 88],
          // Bar 2 (Em): steady rhythmic stride (4 beats)
          ['B4', 1, 2, 88], ['E5', 1, 5, 92], ['B4', 1, 2, 88], ['G4', 1, 1, 84],
          // Bar 3 (F): broad lift (4 beats)
          ['A4', 1, 1, 88], ['C5', 1, 3, 90], ['F5', 1.5, 5, 96], ['C5', 0.5, 3, 90],
          // Bar 4 (G): energetic push (4 beats)
          ['D5', 1, 4, 92], ['B4', 1, 2, 88], ['G4', 1, 1, 84], ['D5', 1, 4, 92],
          // Bar 5 (Am): rising tension (4 beats)
          ['E5', 1, 4, 94], ['C5', 1, 2, 88], ['A4', 1, 1, 86], ['E5', 1, 4, 94],
          // Bar 6 (D7): Podhale Lydian F# lift (V/V) (4 beats)
          ['F#5', 1, 5, 96], ['D5', 1, 3, 92], ['A4', 1, 1, 88], ['D5', 1, 3, 92],
          // Bar 7 (G): triumphant brass call (4 beats)
          ['G5', 1.5, 5, 98], ['D5', 0.5, 3, 92], ['B4', 1, 2, 88], ['D5', 1, 3, 92],
          // Bar 8 (G7): exuberant dominant fanfare (4 beats)
          ['F5', 1, 4, 96], ['D5', 1, 3, 92], ['B4', 1, 2, 88], ['G4', 1, 1, 86],
        ],
      },
      solo: {
        label: 'Solo góralskie',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): sparkling fiddle-style 16th/8th run (4 beats)
          ['C5', 0.5, 1, 94], ['E5', 0.5, 2, 96], ['G5', 0.5, 4, 98], ['E5', 0.5, 2, 94],
          ['F#5', 0.25, 3, 94], ['G5', 0.25, 4, 98], ['E5', 0.5, 2, 92], ['C5', 1, 1, 90],
          // Bar 2 (F): leaping highlander arpeggio (4 beats)
          ['F5', 0.5, 3, 96], ['A5', 0.5, 5, 100], ['F5', 0.5, 3, 94], ['C5', 0.5, 1, 90],
          ['A4', 0.5, 1, 88], ['C5', 0.5, 2, 92], ['F5', 1, 4, 96],
          // Bar 3 (G): agile scalar cascade (4 beats)
          ['D5', 0.5, 2, 92], ['G5', 0.5, 5, 98], ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 90],
          ['B4', 0.5, 1, 88], ['D5', 0.5, 3, 92], ['G5', 1, 5, 98],
          // Bar 4 (C): brisk rhythmic punctuation (4 beats)
          ['E5', 0.5, 3, 94], ['C5', 0.5, 1, 90], ['G5', 1, 5, 98],
          ['E5', 0.5, 3, 94], ['D5', 0.5, 2, 90], ['C5', 1, 1, 90],
          // Bar 5 (Am): folk dance turn (4 beats)
          ['A4', 0.5, 1, 88], ['C5', 0.5, 2, 92], ['E5', 0.5, 4, 96], ['A5', 0.5, 5, 100],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 3, 92], ['C5', 1, 1, 88],
          // Bar 6 (F): sunny syncopated lift (4 beats)
          ['F5', 0.5, 3, 96], ['C5', 0.5, 1, 90], ['A5', 1, 5, 100],
          ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 92], ['C5', 1, 1, 88],
          // Bar 7 (G): racing dominant sprint (4 beats)
          ['B4', 0.5, 1, 90], ['D5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 94],
          ['D5', 0.5, 2, 92], ['B4', 0.5, 1, 88], ['G4', 0.5, 1, 86], ['B4', 0.5, 2, 90],
          // Bar 8 (C): joyous peak arrival (4 beats)
          ['C5', 0.5, 1, 92], ['E5', 0.5, 3, 96], ['G5', 1, 4, 98], ['C5', 2, 1, 96],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): soaring climax ("Tu na razie jest ściernisko") (4 beats)
          ['G5', 1, 4, 98], ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 94], ['E5', 1, 2, 94], ['C5', 1, 1, 92],
          // Bar 2 (F): celebratory peak (4 beats)
          ['F5', 1, 3, 96], ['A5', 1, 5, 102], ['G5', 2, 4, 98],
          // Bar 3 (G): buoyant cadence (4 beats)
          ['F5', 1, 3, 94], ['E5', 1, 2, 92], ['D5', 1, 1, 90], ['G5', 1, 5, 98],
          // Bar 4 (C): triumphant answer (4 beats)
          ['E5', 2, 3, 96], ['C5', 1, 1, 90], ['G5', 1, 5, 98],
          // Bar 5 (C): second ecstatic wave (4 beats)
          ['C5', 1, 1, 92], ['E5', 1, 3, 96], ['G5', 1, 4, 98], ['A5', 1, 5, 102],
          // Bar 6 (F): radiant subdominant hold (4 beats)
          ['F5', 1, 3, 96], ['A5', 1, 5, 102], ['G5', 2, 4, 98],
          // Bar 7 (G): grand final cadence (4 beats)
          ['F5', 1, 3, 94], ['D5', 1, 2, 92], ['B4', 1, 1, 90], ['G5', 1, 5, 98],
          // Bar 8 (C): bold C5 finish (4 beats)
          ['C5', 4, 3, 100],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): jaunty recap of the opening jump (4 beats)
          ['G4', 0.5, 2, 88], ['A4', 0.5, 3, 90], ['G4', 0.5, 2, 88], ['E4', 0.5, 1, 84], ['C4', 1, 1, 84], ['G4', 1, 3, 88],
          // Bar 2 (F): upbeat flourish (4 beats)
          ['F4', 1, 2, 86], ['A4', 1, 4, 90], ['C5', 2, 5, 92],
          // Bar 3 (G): crisp closing dominant (4 beats)
          ['B4', 1, 3, 90], ['D5', 1, 5, 94], ['G4', 2, 1, 88],
          // Bar 4 (C): clean bright final tonic (4 beats)
          ['C5', 4, 3, 96],
        ],
      },
    },
  },
};
