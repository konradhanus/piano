/**
 * Bespoke multi-tier piano arrangements (Tiers 1–5) for Polish Modern pack 17:
 *  - LemON — "Napraw" (e-moll, 4/4, 76 BPM)
 *  - Donatan & Cleo — "My Słowianie" (d-moll, 4/4, 100 BPM)
 *  - Taco Hemingway — "Deszcz na betonie" (a-moll, 4/4, 94 BPM)
 *  - Daria Zawiałow — "Hej Hej!" (e-moll, 4/4, 124 BPM)
 */

export default {
  'lemon-napraw': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 66, 2: 72, 3: 74, 4: 76, 5: 78 },
    tierDescriptions: {
      1: 'Liryczny motyw zwrotki i otwarcie refrenu w e-moll — przystępny fragment z prostym basem.',
      2: 'Klasyczna zwrotka i refren („Napraw mnie”) ze spokojnym akompaniamentem balladowym.',
      3: 'Rozszerzona aranżacja ze wstępem fortepianowym, drugą zwrotką i nastrojowym zakończeniem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, emocjonalny mostek przez Am7–B7, refren finałowy i koda) w oryginalnym tempie.',
      5: 'Wersja koncertowa — śpiewne solo fortepianowe, rozłożyste arpeggia, pełne brzmienie oktaw i kulminacja finałowa.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (motyw główny)', intensity: 0 },
        { part: 'base2', label: 'Refren (otwarcie)', intensity: 0, maxBeats: 8 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren (Napraw mnie)', intensity: 1 },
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
        { part: 'bridge', label: 'Mostek (Am7–B7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek i napięcie (B7)', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (Napraw mnie)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'ballad',
        chords: [
          ['Em7', 4],
          ['D/F#', 4],
          ['Cmaj7', 4],
          ['Bm7', 4],
        ],
        right: [
          // Bar 1 (Em7): intimate broken piano figure (4 beats)
          ['E4', 1, 1, 68], ['B4', 1, 3, 74], ['G4', 1, 2, 70], ['B4', 1, 3, 74],
          // Bar 2 (D/F#): stepwise descent in upper voice (4 beats)
          ['F#4', 1, 1, 70], ['A4', 1, 2, 74], ['D5', 1.5, 4, 78], ['A4', 0.5, 2, 72],
          // Bar 3 (Cmaj7): warm luminous suspension (4 beats)
          ['G4', 1, 1, 72], ['C5', 1, 3, 76], ['E5', 1, 5, 80], ['B4', 1, 2, 74],
          // Bar 4 (Bm7): quiet breath into verse 1 (4 beats)
          ['A4', 1.5, 3, 74], ['F#4', 0.5, 1, 70], ['B4', 2, 4, 76],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['Bm7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): expressive pickup variation (4 beats)
          ['B4', 1, 4, 82], ['A4', 0.5, 3, 78], ['G4', 0.5, 2, 76], ['E4', 1, 1, 74], ['G4', 1, 2, 78],
          // Bar 2 (D): yearning upper turn (4 beats)
          ['F#4', 1.5, 2, 80], ['A4', 0.5, 3, 82], ['D5', 1, 5, 86], ['A4', 1, 3, 78],
          // Bar 3 (C): lyrical rising line (4 beats)
          ['G4', 0.5, 1, 76], ['A4', 0.5, 2, 78], ['B4', 1, 3, 82], ['C5', 1, 4, 84], ['E5', 1, 5, 88],
          // Bar 4 (G): open singing answer (4 beats)
          ['D5', 1.5, 4, 86], ['B4', 0.5, 2, 80], ['G4', 2, 1, 78],
          // Bar 5 (Em): deeper emotional plea (4 beats)
          ['E5', 1, 5, 88], ['D5', 0.5, 4, 84], ['B4', 0.5, 2, 80], ['G4', 1, 1, 78], ['B4', 1, 3, 82],
          // Bar 6 (C): tender suspension (4 beats)
          ['C5', 1.5, 4, 86], ['B4', 0.5, 3, 82], ['A4', 1, 2, 80], ['G4', 1, 1, 76],
          // Bar 7 (Bm7): poignant cadence approach (4 beats)
          ['F#4', 1, 1, 78], ['A4', 1, 3, 82], ['B4', 1, 4, 84], ['F#4', 1, 1, 76],
          // Bar 8 (Em): quiet resolution (4 beats)
          ['G4', 1.5, 2, 80], ['F#4', 0.5, 1, 76], ['E4', 2, 1, 78],
        ],
      },
      bridge: {
        label: 'Mostek (Am7–B7)',
        style: 'ballad',
        chords: [
          ['Am7', 4],
          ['D', 4],
          ['G', 4],
          ['Em', 4],
          ['Am7', 4],
          ['B7', 4],
          ['Cmaj7', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (Am7): subdominant shift with fragile longing (4 beats)
          ['C5', 1.5, 3, 84], ['B4', 0.5, 2, 80], ['A4', 1, 1, 78], ['E5', 1, 5, 86],
          // Bar 2 (D): bright lift (4 beats)
          ['D5', 1.5, 4, 86], ['C5', 0.5, 3, 82], ['A4', 1, 1, 78], ['F#4', 1, 1, 76],
          // Bar 3 (G): relative major release (4 beats)
          ['G4', 1, 1, 80], ['B4', 1, 3, 84], ['D5', 1.5, 5, 88], ['B4', 0.5, 3, 82],
          // Bar 4 (Em): gentle shadow return (4 beats)
          ['E5', 1, 5, 88], ['B4', 1, 3, 82], ['G4', 2, 1, 78],
          // Bar 5 (Am7): building dramatic intensity (4 beats)
          ['A4', 0.5, 1, 80], ['C5', 0.5, 2, 84], ['E5', 1, 4, 88], ['A5', 1.5, 5, 92], ['G5', 0.5, 4, 88],
          // Bar 6 (B7): harmonic-minor leading tone D#5 tension (4 beats)
          ['F#5', 1.5, 4, 90], ['D#5', 0.5, 2, 86], ['B4', 1, 1, 82], ['F#5', 1, 4, 88],
          // Bar 7 (Cmaj7): deceptive surge (4 beats)
          ['G5', 1.5, 5, 92], ['E5', 0.5, 3, 88], ['C5', 1, 2, 84], ['B4', 1, 1, 82],
          // Bar 8 (B7): poised dominant climax (4 beats)
          ['D#5', 1, 2, 88], ['F#5', 1, 4, 90], ['B5', 2, 5, 94],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['G', 4],
          ['Am7', 4],
          ['Em/B', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): singing 8th-note ballad improvisation (4 beats)
          ['E5', 1, 5, 90], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['B4', 0.5, 3, 86], ['E5', 1, 5, 90],
          // Bar 2 (D): cascading 16th-note ornament into D5 (4 beats)
          ['F#5', 1, 5, 92], ['E5', 0.25, 4, 88], ['F#5', 0.25, 5, 90], ['E5', 0.5, 4, 86], ['D5', 1, 3, 86], ['A4', 1, 1, 82],
          // Bar 3 (C): sweeping lyrical ascent (4 beats)
          ['G4', 0.5, 1, 82], ['C5', 0.5, 2, 84], ['E5', 0.5, 4, 88], ['G5', 0.5, 5, 92], ['E5', 1, 4, 88], ['C5', 1, 2, 84],
          // Bar 4 (G): delicate descending filigree (4 beats)
          ['B4', 0.5, 2, 84], ['D5', 0.5, 3, 86], ['G5', 1, 5, 92], ['F#5', 0.5, 4, 88], ['D5', 0.5, 3, 84], ['B4', 1, 2, 82],
          // Bar 5 (Am7): expressive subdominant climb (4 beats)
          ['C5', 0.5, 2, 84], ['E5', 0.5, 3, 88], ['A5', 1, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 3, 86], ['C5', 1, 2, 84],
          // Bar 6 (Em/B): broad singing phrasing (4 beats)
          ['B4', 1, 2, 86], ['E5', 0.5, 4, 88], ['G5', 0.5, 5, 92], ['F#5', 1, 4, 88], ['E5', 1, 3, 86],
          // Bar 7 (B7): fiery harmonic-minor turn (4 beats)
          ['D#5', 0.5, 2, 88], ['F#5', 0.5, 3, 90], ['B5', 1, 5, 94], ['A5', 0.5, 4, 90], ['F#5', 0.5, 3, 88], ['D#5', 1, 2, 86],
          // Bar 8 (Em): dramatic arrival on tonic (4 beats)
          ['E5', 2, 4, 92], ['B4', 1, 2, 86], ['G4', 1, 1, 82],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Napraw mnie)',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['Am7', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): soaring high hook (4 beats)
          ['E5', 1.5, 4, 92], ['G5', 0.5, 5, 94], ['E5', 1, 4, 90], ['B4', 1, 2, 86],
          // Bar 2 (C): heartfelt answer (4 beats)
          ['C5', 1.5, 3, 88], ['D5', 0.5, 4, 90], ['E5', 1, 5, 92], ['C5', 1, 2, 86],
          // Bar 3 (D): climbing plea (4 beats)
          ['D5', 1, 3, 88], ['F#5', 1, 5, 92], ['A5', 1.5, 5, 96], ['F#5', 0.5, 4, 90],
          // Bar 4 (G): radiant peak (4 beats)
          ['G5', 2, 5, 94], ['D5', 1, 3, 88], ['B4', 1, 1, 84],
          // Bar 5 (Am7): urgent emotional lift (4 beats)
          ['C5', 1, 2, 88], ['E5', 1, 4, 92], ['A5', 1, 5, 96], ['G5', 1, 4, 92],
          // Bar 6 (C): broad sostenuto descent (4 beats)
          ['E5', 1.5, 4, 90], ['D5', 0.5, 3, 88], ['C5', 2, 2, 86],
          // Bar 7 (B7): poignant dominant resolve (4 beats)
          ['B4', 1, 2, 86], ['D#5', 1, 3, 88], ['F#5', 1, 5, 92], ['D#5', 1, 3, 86],
          // Bar 8 (Em): full triumphant tonic hold (4 beats)
          ['E5', 4, 4, 92],
        ],
      },
      outro: {
        label: 'Koda fortepianowa',
        style: 'ballad',
        chords: [
          ['Cmaj7', 4],
          ['D', 4],
          ['Em', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Cmaj7): tender fading echo (4 beats)
          ['E5', 1.5, 4, 82], ['D5', 0.5, 3, 78], ['C5', 1, 2, 76], ['B4', 1, 1, 74],
          // Bar 2 (D): gentle sigh (4 beats)
          ['A4', 1.5, 2, 76], ['F#4', 0.5, 1, 72], ['D4', 2, 1, 70],
          // Bar 3 (Em): quiet arpeggiated repose (4 beats)
          ['E4', 1, 1, 72], ['G4', 1, 2, 74], ['B4', 2, 4, 76],
          // Bar 4 (Em): final clear tonic note (4 beats)
          ['E4', 4, 1, 72],
        ],
      },
    },
  },

  'donatan-cleo-my-slowianie': {
    defaultTier: 2,
    style: 'hiphop',
    tierBpms: { 1: 84, 2: 92, 3: 97, 4: 100, 5: 104 },
    tierDescriptions: {
      1: 'Chwytliwy motyw ludowy w d-moll — prosta linia melodyczna i czytelny bas.',
      2: 'Skoczny temat ludowy oraz refren („My Słowianie”) z pulsującym akompaniamentem hip-hopowym.',
      3: 'Rozszerzona wersja ze wstępem folk-piano, drugą zwrotką i rytmicznym zakończeniem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, mostek przez F-dur i E7–A7, refren finałowy i koda) w docelowym tempie.',
      5: 'Wersja koncertowa — wirtuozerskie solo w stylu skrzypiec ludowych, oktawy i pełna energia folk-hip-hopu.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Motyw ludowy', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Motyw ludowy', intensity: 1 },
        { part: 'base2', label: 'Refren (My Słowianie)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp folk-piano', intensity: 0 },
        { part: 'base1', label: 'Motyw ludowy', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp folk-piano', intensity: 0 },
        { part: 'base1', label: 'Motyw ludowy', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (F–E7–A7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Motyw ludowy', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
        { part: 'solo', label: 'Solo ludowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (My Słowianie)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp folk-piano',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['A', 4],
        ],
        right: [
          // Bar 1 (Dm): punchy open-fifth Slavic folk call (4 beats)
          ['D4', 1, 1, 78], ['A4', 1, 4, 84], ['F4', 1, 2, 80], ['A4', 1, 4, 84],
          // Bar 2 (Dm): rhythmic anticipation (4 beats)
          ['D5', 0.5, 5, 86], ['C5', 0.5, 4, 82], ['Bb4', 1, 3, 84], ['A4', 1, 2, 82], ['F4', 1, 1, 78],
          // Bar 3 (Gm): modal turn (4 beats)
          ['G4', 1, 2, 82], ['Bb4', 1, 4, 86], ['A4', 1, 3, 84], ['G4', 1, 2, 80],
          // Bar 4 (A): crisp harmonic-minor C# leading tone (4 beats)
          ['F4', 1, 2, 80], ['E4', 1, 1, 78], ['C#4', 1, 1, 80], ['A4', 1, 4, 84],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['A', 4],
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A', 4],
        ],
        right: [
          // Bar 1 (Dm): staccato rap-cadence folk bounce (4 beats)
          ['D4', 0.5, 1, 82], ['D4', 0.5, 1, 80], ['F4', 0.5, 2, 84], ['A4', 0.5, 4, 88], ['D5', 1, 5, 90], ['A4', 1, 3, 84],
          // Bar 2 (Dm): agile syncopated hook (4 beats)
          ['Bb4', 0.5, 4, 88], ['A4', 0.5, 3, 84], ['G4', 0.5, 2, 82], ['F4', 0.5, 1, 80], ['E4', 1, 1, 82], ['D4', 1, 1, 80],
          // Bar 3 (Gm): energetic climb (4 beats)
          ['G4', 0.5, 2, 84], ['A4', 0.5, 3, 86], ['Bb4', 1, 4, 88], ['D5', 1, 5, 90], ['Bb4', 1, 4, 86],
          // Bar 4 (A): bright dominant snap (4 beats)
          ['A4', 0.5, 3, 86], ['G4', 0.5, 2, 82], ['F4', 0.5, 1, 80], ['E4', 0.5, 1, 80], ['C#4', 1, 1, 82], ['E4', 1, 2, 84],
          // Bar 5 (Dm): second half intensified (4 beats)
          ['D4', 0.5, 1, 84], ['F4', 0.5, 2, 86], ['A4', 1, 4, 90], ['D5', 1, 5, 92], ['F5', 1, 5, 94],
          // Bar 6 (Bb): warm Slavic lift (4 beats)
          ['D5', 1, 4, 90], ['Bb4', 0.5, 2, 86], ['D5', 0.5, 4, 88], ['F5', 1, 5, 92], ['D5', 1, 4, 88],
          // Bar 7 (Gm): driving step-down (4 beats)
          ['C5', 0.5, 4, 88], ['Bb4', 0.5, 3, 86], ['A4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['Bb4', 1, 3, 86], ['G4', 1, 2, 82],
          // Bar 8 (A): dramatic pause on dominant (4 beats)
          ['A4', 1, 3, 88], ['G4', 0.5, 2, 84], ['F4', 0.5, 1, 82], ['E4', 2, 1, 86],
        ],
      },
      bridge: {
        label: 'Mostek (F–E7–A7)',
        style: 'pop',
        chords: [
          ['Bb', 4],
          ['C', 4],
          ['F', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['Dm/F', 4],
          ['E7', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Bb): lyrical contrast in relative major region (4 beats)
          ['D5', 1.5, 4, 86], ['C5', 0.5, 3, 82], ['Bb4', 1, 2, 80], ['F4', 1, 1, 78],
          // Bar 2 (C): bright pre-tonic lift (4 beats)
          ['G4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 1.5, 5, 88], ['D5', 0.5, 4, 84],
          // Bar 3 (F): open relative major bloom (4 beats)
          ['C5', 1.5, 3, 88], ['A4', 0.5, 1, 82], ['F4', 1, 1, 80], ['C5', 1, 3, 86],
          // Bar 4 (Dm): return to minor intensity (4 beats)
          ['D5', 1, 4, 88], ['A4', 1, 2, 84], ['F4', 2, 1, 82],
          // Bar 5 (Gm): rising tension (4 beats)
          ['G4', 0.5, 1, 82], ['Bb4', 0.5, 2, 84], ['D5', 1, 4, 88], ['G5', 1, 5, 92], ['F5', 1, 4, 88],
          // Bar 6 (Dm/F): earnest melodic step (4 beats)
          ['E5', 1, 4, 88], ['D5', 1, 3, 86], ['A4', 1, 1, 82], ['D5', 1, 3, 86],
          // Bar 7 (E7): secondary dominant V/V color with G#4 (4 beats)
          ['B4', 1, 2, 86], ['G#4', 1, 1, 84], ['E5', 1.5, 5, 92], ['D5', 0.5, 4, 88],
          // Bar 8 (A7): crisp dominant lock before solo (4 beats)
          ['C#5', 1, 3, 90], ['A4', 1, 1, 86], ['E5', 1, 4, 92], ['G5', 1, 5, 94],
        ],
      },
      solo: {
        label: 'Solo ludowe',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Gm', 4],
          ['A', 4],
          ['Dm', 4],
          ['Bb', 4],
          ['C', 4],
          ['Gm', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Dm): lively folk-fiddle 16th-note ornament (4 beats)
          ['D5', 0.5, 3, 90], ['E5', 0.25, 4, 88], ['F5', 0.25, 5, 92], ['E5', 0.5, 4, 88], ['D5', 0.5, 3, 88], ['A4', 1, 1, 86], ['D5', 1, 3, 90],
          // Bar 2 (Gm): rapid modal dance turn (4 beats)
          ['G5', 0.5, 5, 94], ['F5', 0.5, 4, 90], ['Eb5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['Bb4', 1, 1, 84], ['D5', 1, 3, 88],
          // Bar 3 (A): harmonic-minor A-Bb-C#-D filigree (4 beats)
          ['C#5', 0.5, 3, 90], ['Bb4', 0.5, 2, 88], ['A4', 0.5, 1, 86], ['C#5', 0.5, 3, 90], ['E5', 1, 5, 92], ['A5', 1, 5, 94],
          // Bar 4 (Dm): crisp descending arpeggio (4 beats)
          ['F5', 0.5, 4, 92], ['D5', 0.5, 3, 88], ['A4', 0.5, 1, 86], ['F4', 0.5, 1, 84], ['D4', 1, 1, 84], ['F4', 0.5, 2, 86], ['A4', 0.5, 4, 88],
          // Bar 5 (Bb): joyous leap (4 beats)
          ['Bb4', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['F5', 1, 5, 94], ['D5', 0.5, 3, 88], ['Bb4', 0.5, 2, 86], ['F5', 1, 5, 92],
          // Bar 6 (C): driving 8th-note run (4 beats)
          ['E5', 0.5, 4, 90], ['D5', 0.5, 3, 88], ['C5', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['E5', 1, 4, 92], ['G5', 1, 5, 94],
          // Bar 7 (Gm): nimble syncopated turn (4 beats)
          ['F5', 0.5, 4, 92], ['D5', 0.5, 3, 88], ['Bb4', 1, 2, 86], ['G4', 0.5, 1, 84], ['Bb4', 0.5, 2, 86], ['D5', 1, 4, 90],
          // Bar 8 (A7): fiery dominant climax into final chorus (4 beats)
          ['C#5', 0.5, 3, 92], ['E5', 0.5, 4, 94], ['G5', 0.5, 5, 96], ['E5', 0.5, 4, 92], ['A4', 2, 1, 90],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (My Słowianie)',
        style: 'hiphop',
        chords: [
          ['Dm', 4],
          ['Gm', 4],
          ['A', 4],
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): soaring main hook in upper register (4 beats)
          ['D5', 1, 4, 92], ['A4', 1, 1, 86], ['Bb4', 1, 2, 88], ['A4', 1, 1, 86],
          // Bar 2 (Gm): energetic descent (4 beats)
          ['G4', 1, 1, 86], ['Bb4', 1, 2, 88], ['D5', 1, 4, 92], ['G5', 1, 5, 94],
          // Bar 3 (A): piercing folk turn (4 beats)
          ['F5', 1, 5, 94], ['E5', 1, 4, 90], ['C#5', 1, 2, 88], ['A4', 1, 1, 86],
          // Bar 4 (Dm): firm arrival (4 beats)
          ['D5', 2, 4, 92], ['A4', 1, 2, 88], ['F4', 1, 1, 84],
          // Bar 5 (Bb): triumphant climb (4 beats)
          ['Bb4', 1, 2, 88], ['D5', 1, 3, 90], ['F5', 1.5, 5, 94], ['D5', 0.5, 3, 90],
          // Bar 6 (Gm): lively answer (4 beats)
          ['G5', 1, 5, 94], ['F5', 1, 4, 90], ['D5', 1, 3, 88], ['Bb4', 1, 2, 86],
          // Bar 7 (A7): final dominant push (4 beats)
          ['A4', 1, 1, 88], ['C#5', 1, 2, 90], ['E5', 1, 4, 92], ['G5', 1, 5, 94],
          // Bar 8 (Dm): proud tonic cadence (4 beats)
          ['F5', 1, 5, 92], ['E5', 1, 4, 90], ['D5', 2, 3, 94],
        ],
      },
      outro: {
        label: 'Koda fortepianowa',
        style: 'hiphop',
        chords: [
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Gm): rhythmic echo of the folk motif (4 beats)
          ['G4', 0.5, 2, 82], ['Bb4', 0.5, 4, 86], ['A4', 1, 3, 84], ['G4', 1, 2, 80], ['F4', 1, 1, 78],
          // Bar 2 (A7): brisk cadence turn (4 beats)
          ['E4', 1, 1, 78], ['C#4', 1, 1, 76], ['E4', 1, 2, 80], ['A4', 1, 4, 84],
          // Bar 3 (Dm): decisive folk-piano drop (4 beats)
          ['D5', 1, 5, 86], ['A4', 1, 3, 82], ['F4', 1, 2, 80], ['D4', 1, 1, 78],
          // Bar 4 (Dm): clean tonic finish (4 beats)
          ['D4', 4, 1, 80],
        ],
      },
    },
  },

  'taco-deszcz-na-betonie': {
    defaultTier: 2,
    style: 'hiphop',
    tierBpms: { 1: 78, 2: 86, 3: 91, 4: 94, 5: 98 },
    tierDescriptions: {
      1: 'Kultowy, deszczowy motyw pianina w a-moll — przystępny fragment z prostym basem.',
      2: 'Motyw główny i refren („Deszcz na betonie”) z bujającym podkładem hip-hopowym.',
      3: 'Rozszerzona aranżacja z nastrojowym wstępem, drugą zwrotką i spokojnym wyciszeniem.',
      4: 'Pełny utwór (Wstęp, motyw, refreny, nocny mostek Dm7–G–Cmaj7–E7, refren finałowy i koda) w docelowym tempie.',
      5: 'Wersja koncertowa — lekko jazzowe solo fortepianowe, kaskady szesnastek niczym deszcz i pełne brzmienie akordów.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Motyw pianina', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Motyw pianina', intensity: 1 },
        { part: 'base2', label: 'Refren (Deszcz na betonie)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (Warszawski deszcz)', intensity: 0 },
        { part: 'base1', label: 'Motyw pianina', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (Warszawski deszcz)', intensity: 0 },
        { part: 'base1', label: 'Motyw pianina', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Dm7–E7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Motyw pianina', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek i nocny dialog', intensity: 2 },
        { part: 'solo', label: 'Solo jazzowo-hip-hopowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (Deszcz na betonie)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp (Warszawski deszcz)',
        style: 'ballad',
        chords: [
          ['Am7', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['Em7', 4],
        ],
        right: [
          // Bar 1 (Am7): gentle raindrop piano motif (4 beats)
          ['E5', 1, 5, 78], ['C5', 0.5, 3, 74], ['B4', 0.5, 2, 72], ['A4', 1, 1, 70], ['G4', 1, 1, 68],
          // Bar 2 (G): warm descending reply (4 beats)
          ['D5', 1, 4, 78], ['B4', 0.5, 2, 74], ['A4', 0.5, 1, 72], ['G4', 2, 1, 70],
          // Bar 3 (Fmaj7): luminous major-7th rain shimmer (4 beats)
          ['E5', 1, 5, 80], ['C5', 1, 3, 76], ['A4', 1, 1, 72], ['E4', 1, 1, 70],
          // Bar 4 (Em7): soft suspended breath into loop (4 beats)
          ['G4', 1, 2, 72], ['B4', 1, 3, 74], ['D5', 1, 5, 76], ['B4', 1, 3, 72],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'hiphop',
        chords: [
          ['Am7', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['Em7', 4],
          ['Fmaj7', 4],
          ['Cmaj7', 4],
          ['G', 4],
          ['Am7', 4],
        ],
        right: [
          // Bar 1 (Am7): conversational syncopated groove (4 beats)
          ['E4', 0.5, 1, 80], ['G4', 0.5, 2, 82], ['A4', 0.5, 3, 84], ['C5', 0.5, 5, 86], ['B4', 1, 4, 84], ['A4', 1, 3, 82],
          // Bar 2 (G): relaxed laid-back drop (4 beats)
          ['B4', 0.5, 4, 84], ['A4', 0.5, 3, 82], ['G4', 1, 2, 80], ['D4', 1, 1, 78], ['G4', 1, 2, 80],
          // Bar 3 (Fmaj7): jazzy 7th color (4 beats)
          ['E4', 0.5, 1, 80], ['A4', 0.5, 2, 82], ['C5', 1, 4, 86], ['E5', 1, 5, 88], ['C5', 1, 4, 84],
          // Bar 4 (Em7): floating transition (4 beats)
          ['B4', 1.5, 3, 84], ['A4', 0.5, 2, 80], ['G4', 1, 1, 78], ['E4', 1, 1, 76],
          // Bar 5 (Fmaj7): rising melodic reflection (4 beats)
          ['F4', 0.5, 1, 80], ['A4', 0.5, 2, 84], ['C5', 1, 3, 86], ['E5', 1.5, 5, 90], ['D5', 0.5, 4, 86],
          // Bar 6 (Cmaj7): clear Warsaw dusk chord (4 beats)
          ['C5', 1, 3, 86], ['G4', 1, 1, 82], ['E5', 1, 5, 88], ['B4', 1, 2, 84],
          // Bar 7 (G): pre-chorus turn (4 beats)
          ['A4', 0.5, 2, 82], ['B4', 0.5, 3, 84], ['D5', 1, 5, 88], ['B4', 1, 3, 84], ['G4', 1, 1, 80],
          // Bar 8 (Am7): smooth arrival (4 beats)
          ['A4', 1.5, 2, 84], ['G4', 0.5, 1, 80], ['E4', 2, 1, 80],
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
          ['Am7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm7): jazzy nocturnal ii chord (4 beats)
          ['F5', 1.5, 5, 86], ['E5', 0.5, 4, 82], ['D5', 1, 3, 80], ['C5', 1, 2, 78],
          // Bar 2 (G): smooth V7 resolution feel (4 beats)
          ['B4', 1, 2, 80], ['D5', 1, 4, 84], ['F5', 1.5, 5, 88], ['D5', 0.5, 3, 82],
          // Bar 3 (Cmaj7): calm open city night (4 beats)
          ['E5', 1.5, 4, 86], ['D5', 0.5, 3, 82], ['C5', 1, 2, 80], ['G4', 1, 1, 78],
          // Bar 4 (Fmaj7): warm floating answer (4 beats)
          ['A4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 2, 5, 86],
          // Bar 5 (Dm7): deeper contemplative turn (4 beats)
          ['D5', 1, 2, 82], ['F5', 1, 4, 86], ['A5', 1.5, 5, 90], ['F5', 0.5, 4, 86],
          // Bar 6 (E7): harmonic-minor G# leading tone (4 beats)
          ['E5', 1, 4, 86], ['D5', 1, 3, 82], ['B4', 1, 2, 80], ['G#4', 1, 1, 80],
          // Bar 7 (Am7): poignant landing (4 beats)
          ['A4', 1, 1, 82], ['C5', 1, 2, 84], ['E5', 2, 4, 88],
          // Bar 8 (E7): lifted dominant pickup into solo (4 beats)
          ['G#5', 1.5, 5, 90], ['E5', 0.5, 3, 86], ['B4', 1, 2, 82], ['E5', 1, 4, 86],
        ],
      },
      solo: {
        label: 'Solo jazzowo-hip-hopowe',
        style: 'hiphop',
        chords: [
          ['Am7', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['Em7', 4],
          ['Dm7', 4],
          ['Cmaj7', 4],
          ['E7', 4],
          ['Am7', 4],
        ],
        right: [
          // Bar 1 (Am7): liquid jazz-piano 16th rain cascade (4 beats)
          ['E5', 0.5, 4, 88], ['D5', 0.25, 3, 86], ['E5', 0.25, 4, 88], ['C5', 0.5, 2, 84], ['A4', 0.5, 1, 82], ['G4', 1, 1, 82], ['C5', 1, 3, 86],
          // Bar 2 (G): buoyant syncopated turnaround (4 beats)
          ['D5', 0.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 0.5, 1, 82], ['B4', 0.5, 2, 84], ['D5', 1, 4, 88], ['G5', 1, 5, 92],
          // Bar 3 (Fmaj7): shimmering major-7th descending arpeggio (4 beats)
          ['E5', 0.5, 4, 88], ['C5', 0.5, 3, 86], ['A4', 0.5, 2, 84], ['E4', 0.5, 1, 80], ['A4', 1, 2, 84], ['C5', 1, 3, 86],
          // Bar 4 (Em7): smooth step-run (4 beats)
          ['B4', 0.5, 2, 84], ['D5', 0.5, 3, 86], ['E5', 0.5, 4, 88], ['G5', 0.5, 5, 90], ['F#5', 1, 4, 88], ['D5', 1, 3, 84],
          // Bar 5 (Dm7): expressive upper-register jazz line (4 beats)
          ['F5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84], ['D5', 1, 2, 86], ['F5', 1, 4, 90],
          // Bar 6 (Cmaj7): sunlit break through clouds (4 beats)
          ['E5', 0.5, 4, 88], ['G5', 0.5, 5, 92], ['B5', 1, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 3, 86], ['C5', 1, 2, 84],
          // Bar 7 (E7): bluesy harmonic-minor turn (4 beats)
          ['B4', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['E5', 0.5, 4, 90], ['G#5', 0.5, 5, 92], ['E5', 1, 4, 88], ['B4', 1, 2, 84],
          // Bar 8 (Am7): sleek return to tonic (4 beats)
          ['C5', 1, 3, 88], ['B4', 1, 2, 84], ['A4', 2, 1, 86],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Deszcz na betonie)',
        style: 'hiphop',
        chords: [
          ['Fmaj7', 4],
          ['Cmaj7', 4],
          ['G', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['Cmaj7', 4],
          ['E7', 4],
          ['Am7', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): elevated final chorus entry (4 beats)
          ['E5', 1, 4, 90], ['G5', 1, 5, 94], ['E5', 1, 4, 90], ['C5', 1, 2, 86],
          // Bar 2 (Cmaj7): singing step-down (4 beats)
          ['B4', 1, 2, 86], ['C5', 1, 3, 88], ['E5', 2, 5, 92],
          // Bar 3 (G): buoyant echo (4 beats)
          ['D5', 1.5, 4, 90], ['B4', 0.5, 2, 86], ['G4', 1, 1, 84], ['B4', 1, 2, 86],
          // Bar 4 (Am7): centered pulse (4 beats)
          ['C5', 1, 3, 88], ['E5', 1, 5, 92], ['A4', 2, 1, 86],
          // Bar 5 (Fmaj7): soaring second half (4 beats)
          ['A4', 1, 1, 86], ['C5', 1, 2, 88], ['E5', 1, 4, 92], ['A5', 1, 5, 96],
          // Bar 6 (Cmaj7): broad lyrical arch (4 beats)
          ['G5', 1.5, 5, 94], ['E5', 0.5, 4, 90], ['C5', 2, 2, 88],
          // Bar 7 (E7): expressive dominant pause (4 beats)
          ['B4', 1, 2, 88], ['G#4', 1, 1, 86], ['B4', 1, 2, 88], ['E5', 1, 5, 92],
          // Bar 8 (Am7): full resolving arrival (4 beats)
          ['C5', 1, 3, 90], ['B4', 1, 2, 86], ['A4', 2, 1, 88],
        ],
      },
      outro: {
        label: 'Koda fortepianowa',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['Em7', 4],
          ['Dm7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): raindrop echoes fading out (4 beats)
          ['E5', 1, 5, 80], ['C5', 1, 3, 76], ['A4', 1, 1, 74], ['E4', 1, 1, 70],
          // Bar 2 (Em7): soft reflection (4 beats)
          ['G4', 1, 2, 74], ['B4', 1, 3, 76], ['D5', 1, 5, 78], ['B4', 1, 3, 74],
          // Bar 3 (Dm7): warm settling cadence (4 beats)
          ['C5', 1.5, 3, 76], ['A4', 0.5, 2, 72], ['F4', 1, 1, 70], ['E4', 1, 1, 70],
          // Bar 4 (Am): quiet clean tonic ending (4 beats)
          ['A4', 4, 2, 72],
        ],
      },
    },
  },

  'zawialow-hej-hej': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 100, 2: 112, 3: 119, 4: 124, 5: 128 },
    tierDescriptions: {
      1: 'Dynamiczny motyw zwrotki w e-moll — przystępna linia melodyczna i równy bas.',
      2: 'Energetyczna zwrotka i przebojowy refren („Hej Hej!”) z rockowym pulsem lewej ręki.',
      3: 'Rozszerzona aranżacja z napędzającym wstępem, drugą zwrotką i zdecydowanym zakończeniem.',
      4: 'Pełny utwór (Wstęp, 2 zwrotki, refreny, alt-rockowy mostek przez G-dur i B7, refren finałowy i koda) w docelowym tempie.',
      5: 'Wersja koncertowa — brawurowe solo alt-rockowe, oktawy w wielkim finale i pełna moc sceniczna.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (motyw główny)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren (Hej Hej!)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp rockowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp rockowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (G–C–B7)', intensity: 2 },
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
        { part: 'solo', label: 'Solo alt-rockowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (Hej Hej!)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp rockowy',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (Em): driving indie-rock synth/piano hook (4 beats)
          ['E4', 0.5, 1, 84], ['B4', 0.5, 4, 88], ['E5', 1, 5, 90], ['B4', 1, 4, 86], ['G4', 1, 2, 82],
          // Bar 2 (D): crisp forward drive (4 beats)
          ['F#4', 0.5, 2, 84], ['A4', 0.5, 3, 86], ['D5', 1, 5, 90], ['A4', 1, 3, 86], ['F#4', 1, 2, 82],
          // Bar 3 (C): open energetic pulse (4 beats)
          ['G4', 0.5, 2, 84], ['C5', 0.5, 4, 88], ['E5', 1, 5, 90], ['C5', 1, 4, 86], ['G4', 1, 2, 82],
          // Bar 4 (D): anthemic pickup into verse 1 (4 beats)
          ['A4', 1, 3, 86], ['F#4', 1, 2, 84], ['D5', 1, 5, 90], ['A4', 1, 3, 86],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['C', 4],
          ['Bm', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): punchy syncopated vocal rhythm (4 beats)
          ['E5', 0.5, 5, 90], ['E5', 0.5, 5, 88], ['B4', 1, 3, 86], ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['B4', 1, 3, 86],
          // Bar 2 (D): bright driving answer (4 beats)
          ['A4', 0.5, 3, 86], ['F#4', 0.5, 1, 82], ['D4', 1, 1, 80], ['F#4', 1, 2, 84], ['A4', 1, 3, 86],
          // Bar 3 (C): soaring pre-chorus climb (4 beats)
          ['C5', 1, 4, 88], ['B4', 0.5, 3, 86], ['G4', 0.5, 1, 82], ['E4', 1, 1, 80], ['G4', 1, 2, 84],
          // Bar 4 (D): eager anticipation (4 beats)
          ['A4', 1, 3, 86], ['B4', 0.5, 4, 88], ['A4', 0.5, 3, 86], ['F#4', 2, 2, 84],
          // Bar 5 (Em): heightened verse climax (4 beats)
          ['E5', 1, 5, 92], ['D5', 0.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 1, 1, 82], ['B4', 1, 3, 86],
          // Bar 6 (C): wide open arch (4 beats)
          ['C5', 1, 3, 88], ['D5', 1, 4, 90], ['E5', 1, 5, 92], ['C5', 1, 3, 88],
          // Bar 7 (Bm): edgy rock suspension (4 beats)
          ['B4', 0.5, 3, 88], ['A4', 0.5, 2, 84], ['F#4', 1, 1, 82], ['B4', 1, 3, 86], ['D5', 1, 5, 90],
          // Bar 8 (Em): firm launch into chorus (4 beats)
          ['B4', 1, 3, 88], ['G4', 1, 2, 84], ['E4', 2, 1, 86],
        ],
      },
      bridge: {
        label: 'Mostek (G–C–B7)',
        style: 'rock',
        chords: [
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['Am', 4],
          ['B7', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1 (C): open stadium breakdown (4 beats)
          ['E5', 1.5, 4, 88], ['D5', 0.5, 3, 86], ['C5', 1, 2, 84], ['G4', 1, 1, 82],
          // Bar 2 (D): lifting major color (4 beats)
          ['F#4', 1, 1, 84], ['A4', 1, 2, 86], ['D5', 1.5, 5, 90], ['C5', 0.5, 4, 86],
          // Bar 3 (G): bright relative major surge (4 beats)
          ['B4', 1.5, 3, 88], ['D5', 0.5, 4, 90], ['G5', 2, 5, 94],
          // Bar 4 (Em): grounded shadow return (4 beats)
          ['E5', 1, 4, 90], ['B4', 1, 2, 86], ['G4', 2, 1, 84],
          // Bar 5 (C): rising energy (4 beats)
          ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['E5', 1, 4, 90], ['G5', 1, 5, 94], ['E5', 1, 4, 90],
          // Bar 6 (Am): dramatic subdominant push (4 beats)
          ['A5', 1.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 1, 3, 88], ['C5', 1, 2, 86],
          // Bar 7 (B7): tense dominant build with D#5 (4 beats)
          ['B4', 0.5, 2, 88], ['D#5', 0.5, 3, 90], ['F#5', 1, 5, 92], ['B5', 1, 5, 96], ['F#5', 1, 4, 90],
          // Bar 8 (B7): relentless rock drum-fill accent (4 beats)
          ['D#5', 1, 2, 90], ['F#5', 1, 4, 92], ['B5', 2, 5, 96],
        ],
      },
      solo: {
        label: 'Solo alt-rockowe',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): blistering 8th/16th alt-rock riff (4 beats)
          ['E5', 0.5, 3, 92], ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 90], ['B4', 1, 1, 88], ['E5', 1, 3, 92],
          // Bar 2 (D): agile rapid turn (4 beats)
          ['F#5', 0.5, 4, 92], ['G5', 0.25, 5, 94], ['F#5', 0.25, 4, 90], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['A4', 1, 1, 86], ['D5', 1, 3, 90],
          // Bar 3 (C): soaring melodic burst (4 beats)
          ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['G5', 1, 5, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 2, 88], ['G5', 1, 5, 94],
          // Bar 4 (D): driving scalar ascent (4 beats)
          ['F#5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['F#5', 1, 4, 92], ['A5', 1, 5, 96],
          // Bar 5 (Em): high-energy octave leap (4 beats)
          ['B5', 1, 5, 96], ['G5', 0.5, 3, 92], ['E5', 0.5, 2, 90], ['B4', 1, 1, 88], ['E5', 1, 3, 92],
          // Bar 6 (C): cascading 8th-note run (4 beats)
          ['G5', 0.5, 5, 94], ['E5', 0.5, 4, 90], ['C5', 0.5, 2, 88], ['E5', 0.5, 4, 90], ['G5', 1, 5, 94], ['E5', 1, 4, 90],
          // Bar 7 (B7): sharp harmonic-minor climax (4 beats)
          ['D#5', 0.5, 2, 90], ['F#5', 0.5, 3, 92], ['B5', 1, 5, 96], ['A5', 0.5, 4, 92], ['F#5', 0.5, 3, 90], ['D#5', 1, 2, 88],
          // Bar 8 (Em): triumphant launch into final chorus (4 beats)
          ['E5', 2, 4, 94], ['B4', 1, 2, 88], ['G4', 1, 1, 86],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Hej Hej!)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Em): shouting anthem hook in upper register (4 beats)
          ['E5', 1, 4, 94], ['E5', 1, 4, 94], ['G5', 1, 5, 96], ['E5', 1, 4, 92],
          // Bar 2 (C): powerful melodic answer (4 beats)
          ['C5', 1, 2, 90], ['D5', 1, 3, 92], ['E5', 2, 4, 94],
          // Bar 3 (D): climbing drive (4 beats)
          ['D5', 1, 3, 90], ['F#5', 1, 4, 92], ['A5', 1.5, 5, 96], ['F#5', 0.5, 4, 92],
          // Bar 4 (G): stadium peak (4 beats)
          ['G5', 2, 5, 96], ['D5', 1, 3, 90], ['B4', 1, 2, 88],
          // Bar 5 (C): broad heroic lift (4 beats)
          ['C5', 1, 2, 90], ['E5', 1, 4, 94], ['G5', 1, 5, 96], ['E5', 1, 4, 92],
          // Bar 6 (Am): soaring resolution setup (4 beats)
          ['A5', 1.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 1, 3, 90], ['C5', 1, 2, 88],
          // Bar 7 (B7): sharp dominant snap (4 beats)
          ['B4', 1, 2, 90], ['D#5', 1, 3, 92], ['F#5', 1, 5, 94], ['D#5', 1, 3, 90],
          // Bar 8 (Em): decisive final hold (4 beats)
          ['E5', 4, 4, 96],
        ],
      },
      outro: {
        label: 'Koda rockowa',
        style: 'rock',
        chords: [
          ['C', 4],
          ['D', 4],
          ['Em', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (C): punchy anthem echo (4 beats)
          ['E5', 1, 5, 88], ['C5', 1, 3, 84], ['G4', 1, 1, 80], ['C5', 1, 3, 84],
          // Bar 2 (D): final upward drive (4 beats)
          ['D5', 1, 4, 88], ['A4', 1, 2, 84], ['F#4', 1, 1, 82], ['D5', 1, 4, 88],
          // Bar 3 (Em): decisive closing riff (4 beats)
          ['E5', 1, 5, 90], ['B4', 1, 3, 86], ['G4', 1, 2, 84], ['F#4', 1, 1, 82],
          // Bar 4 (Em): clean rock tonic hit (4 beats)
          ['E4', 4, 1, 86],
        ],
      },
    },
  },
};
