/**
 * Full-length multi-tier piano arrangements (Tiers 1–5) for Polish Modern Pack 11:
 *  - Kaśka Sochacka — "Ciche dni" (a-moll, 4/4, 84 BPM)
 *  - Kwiat Jabłoni — "Mogło być nic" (a-moll, 4/4, 110 BPM)
 *  - Young Leosia — "Szklanki" (a-moll, 4/4, 124 BPM)
 *  - sanah & Dawid Podsiadło — "Ostatnia nadzieja" (G-dur, 4/4, 98 BPM)
 */

export default {
  'sochacka-ciche-dni': {
    defaultTier: 1,
    style: 'ballad',
    tierBpms: {
      1: 72,
      2: 78,
      3: 82,
      4: 84,
      5: 86,
    },
    tierDescriptions: {
      1: 'Kameralna zwrotka w a-moll — prosta, śpiewna melodia z oszczędnym basem.',
      2: 'Zwrotka i refren z delikatnym, balladowym akompaniamentem w lewej ręce.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, lirycznymi dwudźwiękami i zakończeniem.',
      4: 'Pełna ballada (wstęp, 2 zwrotki, refreny, nastrojowy mostek, finał i outro) w docelowym tempie.',
      5: 'Wersja koncertowa — refleksyjne solo fortepianowe, oktawy, bogata harmonia i pełna dynamika.',
    },
    forms: {
      1: [
        { part: '_fullBase', label: 'Zwrotka i początek refrenu (fragment)', intensity: 0, maxBeats: 24 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Fmaj7–E7)', intensity: 2 },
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
          ['Am7', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['Em7', 4],
        ],
        right: [
          // Bar 1 (Am7): intimate bell-like figure (4 beats)
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 1, 1], ['C5', 1, 3],
          // Bar 2 (G): warm descending sigh (4 beats)
          ['B4', 1.5, 3], ['G4', 0.5, 1], ['D5', 1, 5], ['B4', 1, 3],
          // Bar 3 (Fmaj7): tender major-7th suspension (4 beats)
          ['A4', 1.5, 2], ['E5', 0.5, 5], ['C5', 1, 3], ['A4', 1, 2],
          // Bar 4 (Em7): quiet breath before verse (4 beats)
          ['G4', 1.5, 1], ['B4', 0.5, 3], ['G4', 2, 1],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['G/B', 4],
          ['C', 4],
          ['Em7', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): flowing lyrical opening (4 beats)
          ['C5', 1, 3], ['B4', 0.5, 2], ['A4', 0.5, 1], ['C5', 1, 3], ['E5', 1, 5],
          // Bar 2 (G/B): stepwise lifting response (4 beats)
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 1, 1], ['D5', 1, 4],
          // Bar 3 (C): open yearning crest (4 beats)
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3], ['G4', 1, 1],
          // Bar 4 (Em7): gentle resolve (4 beats)
          ['B4', 1.5, 3], ['A4', 0.5, 2], ['G4', 2, 1],
          // Bar 5 (Fmaj7): intimate second half (4 beats)
          ['A4', 1, 2], ['C5', 0.5, 4], ['E5', 0.5, 5], ['C5', 1, 3], ['A4', 1, 2],
          // Bar 6 (C/E): warm descending line (4 beats)
          ['G4', 1, 1], ['C5', 1, 3], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 7 (Dm7): subdominant poignancy (4 beats)
          ['D5', 1, 4], ['C5', 0.5, 3], ['A4', 0.5, 1], ['F4', 1, 1], ['A4', 1, 2],
          // Bar 8 (E7): harmonic-minor leading-tone turn (4 beats)
          ['G#4', 1.5, 2], ['B4', 0.5, 3], ['E5', 2, 5],
        ],
      },
      bridge: {
        label: 'Mostek (Fmaj7–E7)',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): broad singing arch (4 beats)
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 1, 1], ['C5', 1, 3],
          // Bar 2 (G): rising hope (4 beats)
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 1, 1], ['D5', 1, 4],
          // Bar 3 (Em7): soft reflection (4 beats)
          ['E5', 1, 5], ['D5', 1, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 4 (Am7): sustained inner glow (4 beats)
          ['C5', 1.5, 3], ['B4', 0.5, 2], ['A4', 2, 1],
          // Bar 5 (Dm7): emotional climb (4 beats)
          ['A4', 0.5, 1], ['D5', 0.5, 3], ['F5', 1.5, 5], ['E5', 0.5, 4], ['D5', 1, 3],
          // Bar 6 (G): poised dominant breath (4 beats)
          ['B4', 1, 2], ['D5', 1, 4], ['G5', 1.5, 5], ['F5', 0.5, 4],
          // Bar 7 (Cmaj7): luminous plateau (4 beats)
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['B4', 1, 1],
          // Bar 8 (E7): poignant dominant pull (4 beats)
          ['B4', 1, 2], ['G#4', 1, 1], ['B4', 1, 2], ['D5', 1, 4],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'ballad_rich',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G', 4],
          ['C', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): expressive 8th-note singing arc (4 beats)
          ['E5', 0.5, 3], ['A5', 1, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 2 (G): cascading lyrical turn (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 1, 5], ['F#5', 0.5, 4], ['G5', 0.5, 5], ['D5', 1, 3],
          // Bar 3 (Fmaj7): warm rubato-style arpeggio (4 beats)
          ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 1, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2],
          // Bar 4 (C/E): tender stepwise answer (4 beats)
          ['E5', 1, 4], ['D5', 0.5, 3], ['C5', 0.5, 2], ['G4', 1, 1], ['C5', 1, 3],
          // Bar 5 (Dm7): impassioned 16th-note ornament climb (4 beats)
          ['D5', 0.5, 2], ['F5', 0.5, 4], ['A5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3], ['E5', 0.5, 2], ['D5', 0.5, 1],
          // Bar 6 (G): soaring dominant sweep (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 1, 5], ['F5', 0.5, 4], ['D5', 0.5, 2], ['B4', 1, 1],
          // Bar 7 (C): crystal upper-register phrasing (4 beats)
          ['C5', 0.5, 1], ['E5', 0.5, 3], ['G5', 1, 5], ['E5', 1, 3], ['C5', 1, 1],
          // Bar 8 (E7): dramatic harmonic-minor flourish (4 beats)
          ['B4', 0.5, 2], ['G#4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['F5', 1, 5], ['E5', 1, 4],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'ballad_concert',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (C): elevated chorus statement (4 beats)
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 2 (G/B): soaring response (4 beats)
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 3 (Am7): peak emotional crest (4 beats)
          ['E5', 1, 3], ['A5', 1.5, 5], ['G5', 0.5, 4], ['E5', 1, 3],
          // Bar 4 (Fmaj7): warm falling tenderness (4 beats)
          ['C5', 1.5, 2], ['D5', 0.5, 3], ['E5', 2, 5],
          // Bar 5 (C): reprise of main refrain high (4 beats)
          ['G5', 1.5, 5], ['E5', 0.5, 3], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 6 (F): heartfelt swell (4 beats)
          ['A4', 1, 1], ['C5', 1, 3], ['F5', 1, 5], ['E5', 1, 4],
          // Bar 7 (G): final cadence suspension (4 beats)
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['B4', 1, 2], ['D5', 1, 4],
          // Bar 8 (Am): full bittersweet arrival (4 beats)
          ['C5', 1, 3], ['B4', 1, 2], ['A4', 2, 1],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['Em7', 4],
          ['Dm7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): fading echo of intro (4 beats)
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 2, 1],
          // Bar 2 (Em7): soft sigh (4 beats)
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 2, 1],
          // Bar 3 (Dm7): tender closing cadence (4 beats)
          ['C5', 1, 3], ['A4', 1, 2], ['F4', 1, 1], ['G4', 1, 2],
          // Bar 4 (Am): peaceful tonic resolution (4 beats)
          ['A4', 4, 3],
        ],
      },
    },
  },

  'kwiat-jabloni-moglo-byc-nic': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: {
      1: 90,
      2: 100,
      3: 106,
      4: 110,
      5: 114,
    },
    tierDescriptions: {
      1: 'Czytelny temat zwrotki w a-moll — przystępna melodia z pojedynczym basem.',
      2: 'Zwrotka i refren z płynnym, akustycznym arpeggiem w lewej ręce.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką, zakończeniem oraz dwudźwiękami.',
      4: 'Pełny utwór w tempie koncertowym z mostkiem i podniosłym finałem refrenu.',
      5: 'Wersja mistrzowska — wirtuozowskie solo folk-fortepianowe, oktawy i pełna faktura.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (motyw główny)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (akustyczne arpeggio)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (akustyczne arpeggio)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (kontemplacja)', intensity: 2 },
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
        label: 'Wstęp (akustyczne arpeggio)',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['Fmaj7', 4],
          ['G', 4],
          ['Asus2', 4],
        ],
        right: [
          // Bar 1 (Am): shimmering mandolin-like 8th-note ostinato (4 beats)
          ['E4', 0.5, 1], ['A4', 0.5, 2], ['C5', 0.5, 4], ['E5', 0.5, 5], ['C5', 0.5, 4], ['A4', 0.5, 2], ['E4', 1, 1],
          // Bar 2 (Fmaj7): warm open folk figure (4 beats)
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['C5', 0.5, 3], ['E5', 0.5, 5], ['C5', 0.5, 3], ['A4', 0.5, 2], ['F4', 1, 1],
          // Bar 3 (G): buoyant fifths lift (4 beats)
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 4], ['G5', 0.5, 5], ['D5', 0.5, 4], ['B4', 0.5, 2], ['G4', 1, 1],
          // Bar 4 (Asus2): open suspended ring (4 beats)
          ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3], ['E5', 0.5, 5], ['B4', 1, 3], ['A4', 1, 2],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Dm7', 4],
          ['Am', 4],
          ['F', 4],
          ['Em7', 4],
        ],
        right: [
          // Bar 1 (Am): agile folk-pop phrasing (4 beats)
          ['E4', 0.5, 1], ['A4', 0.5, 2], ['C5', 1, 4], ['D5', 0.5, 5], ['C5', 0.5, 4], ['B4', 1, 3],
          // Bar 2 (F): lyrical descent (4 beats)
          ['A4', 1, 2], ['C5', 0.5, 4], ['A4', 0.5, 2], ['F4', 1, 1], ['A4', 1, 2],
          // Bar 3 (G): rising melodic arc (4 beats)
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 1, 4], ['E5', 0.5, 5], ['D5', 0.5, 4], ['B4', 1, 2],
          // Bar 4 (C): bright major arrival (4 beats)
          ['C5', 1.5, 3], ['E5', 0.5, 5], ['G4', 2, 1],
          // Bar 5 (Dm7): heartfelt second phrase (4 beats)
          ['A4', 0.5, 1], ['D5', 0.5, 3], ['F5', 1, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 1, 2],
          // Bar 6 (Am): answering contour (4 beats)
          ['E5', 1, 5], ['C5', 0.5, 3], ['A4', 0.5, 1], ['B4', 1, 2], ['C5', 1, 3],
          // Bar 7 (F): buoyant pre-chorus push (4 beats)
          ['A4', 0.5, 2], ['C5', 0.5, 4], ['F5', 1, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 8 (Em7): modal Aeolian turn (4 beats)
          ['G4', 1, 1], ['B4', 1, 3], ['D5', 1, 5], ['B4', 1, 3],
        ],
      },
      bridge: {
        label: 'Mostek (kontemplacja)',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Am7', 4],
          ['Em7', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['Gsus4', 2],
          ['G', 2],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): wide chamber-folk theme (4 beats)
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 1, 1], ['C5', 1, 3],
          // Bar 2 (G): hopeful swell (4 beats)
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 1, 1], ['B4', 1, 2],
          // Bar 3 (Am7): luminous sustain (4 beats)
          ['C5', 1, 3], ['E5', 1, 5], ['G5', 1, 5], ['E5', 1, 3],
          // Bar 4 (Em7): warm descending answer (4 beats)
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 2, 1],
          // Bar 5 (Fmaj7): second arch climbing higher (4 beats)
          ['A4', 1, 1], ['C5', 1, 3], ['E5', 1, 4], ['F5', 1, 5],
          // Bar 6 (Dm7): expressive yearning (4 beats)
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 7 (Gsus4 -> G): suspended tension resolving (4 beats)
          ['C5', 1, 3], ['D5', 1, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 8 (E7): dramatic dominant anticipation (4 beats)
          ['G#4', 1, 2], ['B4', 1, 3], ['E5', 1, 5], ['D5', 1, 4],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'arpeggio_concert',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): flowing folk-baroque 8th/16th filigree (4 beats)
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 3], ['A5', 0.5, 5], ['G5', 0.25, 4], ['A5', 0.25, 5], ['E5', 0.5, 3], ['C5', 1, 2],
          // Bar 2 (F): soaring arpeggio burst (4 beats)
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['C5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 3 (C): bright upper-voice runs (4 beats)
          ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['G5', 0.5, 5], ['F5', 0.5, 4], ['E5', 0.5, 3], ['D5', 0.5, 2], ['C5', 0.5, 1],
          // Bar 4 (G/B): syncopated chamber bounce (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 1, 5], ['D5', 0.5, 3], ['B4', 0.5, 2], ['G4', 1, 1],
          // Bar 5 (Am): rising dramatic sequence (4 beats)
          ['A4', 0.5, 1], ['B4', 0.5, 2], ['C5', 0.5, 3], ['E5', 0.5, 4], ['A5', 1, 5], ['E5', 0.5, 3], ['C5', 0.5, 2],
          // Bar 6 (Fmaj7): glowing 7th cascade (4 beats)
          ['F5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 0.5, 1], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 7 (Dm7): urgent rhythmic drive (4 beats)
          ['D5', 0.5, 2], ['F5', 0.5, 4], ['A5', 0.5, 5], ['F5', 0.5, 4], ['D5', 0.5, 2], ['C5', 0.5, 1], ['D5', 1, 2],
          // Bar 8 (E7): brilliant harmonic-minor turn into finale (4 beats)
          ['E5', 0.5, 3], ['D5', 0.5, 2], ['B4', 0.5, 1], ['G#4', 0.5, 1], ['B4', 0.5, 2], ['E5', 0.5, 3], ['G#5', 1, 5],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'arpeggio_concert',
        chords: [
          ['C', 4],
          ['G', 4],
          ['F', 2],
          ['Em', 2],
          ['Am', 4],
          ['C', 4],
          ['G/B', 4],
          ['Fmaj7', 2],
          ['G', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (C): uplifted high chorus hook (4 beats)
          ['G5', 1, 5], ['E5', 1, 3], ['C5', 1, 2], ['D5', 1, 3],
          // Bar 2 (G): broad anthemic sweep (4 beats)
          ['E5', 1, 4], ['D5', 1, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 3 (F -> Em): urgent chorus turn (4 beats)
          ['A4', 1, 2], ['C5', 1, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 4 (Am): resonant crest (4 beats)
          ['A4', 1, 1], ['C5', 1, 2], ['E5', 2, 4],
          // Bar 5 (C): highest climax phrasing (4 beats)
          ['G5', 1, 5], ['E5', 1, 3], ['C5', 1, 2], ['E5', 1, 4],
          // Bar 6 (G/B): soaring response (4 beats)
          ['D5', 1, 3], ['G5', 1, 5], ['F#5', 1, 4], ['D5', 1, 2],
          // Bar 7 (Fmaj7 -> G): triumphant cadence lift (4 beats)
          ['E5', 1, 4], ['C5', 1, 2], ['D5', 1, 3], ['B4', 1, 2],
          // Bar 8 (Am): full heroic arrival (4 beats)
          ['A4', 4, 1],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'arpeggio',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Asus2', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): unwinding acoustic pattern (4 beats)
          ['E5', 0.5, 5], ['C5', 0.5, 3], ['A4', 0.5, 2], ['F4', 0.5, 1], ['A4', 1, 2], ['C5', 1, 3],
          // Bar 2 (G): lingering gentle breath (4 beats)
          ['D5', 1, 4], ['B4', 1, 2], ['G4', 2, 1],
          // Bar 3 (Asus2): open suspended shimmer (4 beats)
          ['E4', 0.5, 1], ['A4', 0.5, 2], ['B4', 1, 3], ['E5', 2, 5],
          // Bar 4 (Am): clean tonic rest (4 beats)
          ['A4', 4, 2],
        ],
      },
    },
  },

  'young-leosia-szklanki': {
    defaultTier: 1,
    style: 'hiphop',
    tierBpms: {
      1: 102,
      2: 112,
      3: 118,
      4: 124,
      5: 128,
    },
    tierDescriptions: {
      1: 'Rozpoznawalna pętla klawiszowa w a-moll — lekka melodia i prosty puls basu.',
      2: 'Pętla i refren z klubowym, synkopowanym groovem w lewej ręce.',
      3: 'Rozszerzony układ ze wstępem synth, drugą zwrotką i zakończeniem.',
      4: 'Pełny utwór w klubowym tempie 124 BPM z mostkiem, podwójnym finałem i outro.',
      5: 'Wersja mistrzowska — energiczne solo klawiszowe, oktawy, dwudźwięki i pełny bit.',
    },
    forms: {
      1: [
        { part: 'base1', label: 'Pętla synth (motyw)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Pętla synth', intensity: 1 },
        { part: 'base2', label: 'Refren', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (synth-bell)', intensity: 0 },
        { part: 'base1', label: 'Pętla główna', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (flow)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (synth-bell)', intensity: 0 },
        { part: 'base1', label: 'Pętla główna', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (flow)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (break)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp klubowy', intensity: 1 },
        { part: 'base1', label: 'Pętla główna', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (flow)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 3 },
        { part: 'bridge', label: 'Mostek (break)', intensity: 2 },
        { part: 'solo', label: 'Solo klawiszowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda klubowa', intensity: 0 },
      ],
    },
    parts: {
      intro: {
        label: 'Wstęp (synth-bell)',
        style: 'hiphop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1 (Am): crisp plucked synth-piano anticipation (4 beats)
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 1, 5],
          // Bar 2 (F): bouncy off-beat hook (4 beats)
          ['F5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1], ['C5', 1, 2],
          // Bar 3 (G): sunny Mediterranean lift (4 beats)
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 1, 5], ['D5', 1, 3], ['B4', 1, 2],
          // Bar 4 (Em): crisp turnaround into the drop (4 beats)
          ['E5', 1, 4], ['B4', 1, 2], ['G4', 1, 1], ['E4', 1, 1],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (flow)',
        style: 'hiphop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Em', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): rhythmic vocal-flow syncopation (4 beats)
          ['A4', 0.5, 1], ['A4', 0.5, 1], ['C5', 0.5, 3], ['A4', 0.5, 1], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 2 (F): playful bounce (4 beats)
          ['A4', 0.5, 2], ['A4', 0.5, 2], ['C5', 0.5, 3], ['D5', 0.5, 4], ['C5', 1, 3], ['A4', 1, 2],
          // Bar 3 (G): upbeat rhythmic push (4 beats)
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 4], ['B4', 0.5, 2], ['G5', 1, 5], ['D5', 1, 4],
          // Bar 4 (Em): punchy turnaround (4 beats)
          ['E5', 0.5, 4], ['D5', 0.5, 3], ['B4', 1, 2], ['G4', 2, 1],
          // Bar 5 (Am): second half higher energy (4 beats)
          ['C5', 0.5, 2], ['C5', 0.5, 2], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A5', 1, 5], ['G5', 1, 4],
          // Bar 6 (F): melodic snap (4 beats)
          ['F5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1], ['C5', 1, 2],
          // Bar 7 (G): pre-chorus build (4 beats)
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['E5', 0.5, 4], ['D5', 0.5, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 8 (Em/Am): crisp landing on tonic (4 beats)
          ['A4', 1, 1], ['C5', 1, 3], ['A4', 2, 1],
        ],
      },
      bridge: {
        label: 'Mostek (break)',
        style: 'pop',
        chords: [
          ['Dm7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['Em7', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm7): melodic half-time contrast (4 beats)
          ['F5', 1.5, 5], ['E5', 0.5, 4], ['D5', 1, 3], ['A4', 1, 1],
          // Bar 2 (G): buoyant lift (4 beats)
          ['B4', 1, 2], ['D5', 1, 3], ['G5', 1.5, 5], ['F5', 0.5, 4],
          // Bar 3 (Cmaj7): sunny open chord shimmer (4 beats)
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 4 (Fmaj7): laid-back groove breath (4 beats)
          ['A4', 1, 2], ['C5', 1, 3], ['E5', 2, 5],
          // Bar 5 (Dm7): building back up (4 beats)
          ['D5', 0.5, 2], ['F5', 0.5, 4], ['A5', 1, 5], ['G5', 1, 4], ['F5', 1, 3],
          // Bar 6 (Em7): crisp syncopated answer (4 beats)
          ['E5', 1, 4], ['D5', 0.5, 3], ['B4', 0.5, 2], ['G4', 1, 1], ['B4', 1, 2],
          // Bar 7 (F): anticipation rise (4 beats)
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['F5', 1, 4], ['E5', 1, 3], ['C5', 1, 2],
          // Bar 8 (E7): club riser before drop (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['E5', 0.5, 3], ['G#5', 0.5, 5], ['E5', 2, 3],
        ],
      },
      solo: {
        label: 'Solo klawiszowe',
        style: 'hiphop_rich',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Em', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): punchy synth-piano pentatonic hook (4 beats)
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['D5', 0.25, 3], ['E5', 0.25, 4], ['G5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 2 (F): agile 16th turn (4 beats)
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['C5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.25, 4], ['D5', 0.25, 3], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 3 (G): bright club arpeggio (4 beats)
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 0.5, 5], ['F5', 0.5, 4], ['D5', 0.5, 3], ['B4', 1, 2],
          // Bar 4 (Em): snappy syncopation (4 beats)
          ['E5', 0.5, 4], ['B4', 0.5, 2], ['D5', 0.5, 3], ['E5', 0.5, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 5 (Am7): soaring high-register solo peak (4 beats)
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 3], ['G5', 0.5, 4], ['A5', 1, 5], ['G5', 0.5, 4], ['E5', 0.5, 3],
          // Bar 6 (Fmaj7): rhythmic cascade (4 beats)
          ['F5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 0.5, 1], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 7 (G): upbeat build into final drop (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 0.5, 4], ['A5', 0.5, 5], ['G5', 0.5, 4], ['D5', 0.5, 2], ['B4', 1, 1],
          // Bar 8 (Am): tight drop landing (4 beats)
          ['C5', 0.5, 2], ['E5', 0.5, 3], ['A5', 1, 5], ['E5', 1, 3], ['A4', 1, 1],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'hiphop_rich',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Em', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): lifted party hook (4 beats)
          ['A5', 0.5, 5], ['A5', 0.5, 5], ['G5', 1, 4], ['E5', 1, 3], ['C5', 1, 2],
          // Bar 2 (F): bouncy chorus crest (4 beats)
          ['F5', 1, 4], ['E5', 1, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 3 (G): high rhythmic groove (4 beats)
          ['G5', 0.5, 5], ['G5', 0.5, 5], ['F5', 1, 4], ['D5', 1, 3], ['B4', 1, 2],
          // Bar 4 (Em): snappy turnaround (4 beats)
          ['E5', 1, 4], ['D5', 1, 3], ['B4', 2, 2],
          // Bar 5 (Am): full-energy second half (4 beats)
          ['C5', 1, 2], ['E5', 1, 3], ['A5', 1, 5], ['G5', 1, 4],
          // Bar 6 (F): soaring answer (4 beats)
          ['F5', 1, 4], ['C5', 1, 2], ['A4', 1, 1], ['C5', 1, 2],
          // Bar 7 (G): final upbeat climb (4 beats)
          ['D5', 1, 3], ['G5', 1, 5], ['E5', 1, 4], ['D5', 1, 3],
          // Bar 8 (Am): decisive tonic finish (4 beats)
          ['C5', 1, 2], ['B4', 1, 1], ['A4', 2, 1],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'hiphop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): echo of the main synth loop (4 beats)
          ['A4', 0.5, 1], ['A4', 0.5, 1], ['C5', 1, 3], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 2 (F): relaxed cool-down (4 beats)
          ['A4', 1, 2], ['C5', 1, 3], ['A4', 2, 2],
          // Bar 3 (G): gentle final lift (4 beats)
          ['B4', 1, 2], ['D5', 1, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 4 (Am): clean tonic settle (4 beats)
          ['A4', 4, 2],
        ],
      },
    },
  },

  'sanah-podsiadlo-ostatnia-nadzieja': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: {
      1: 82,
      2: 90,
      3: 95,
      4: 98,
      5: 102,
    },
    tierDescriptions: {
      1: 'Ciepła melodia zwrotki w G-dur — śpiewna prawa ręka i prosty bas.',
      2: 'Zwrotka i refren „Ostatnia nadzieja” z płynnym akompaniamentem balladowym.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką (dialog duetowy), dwudźwiękami i zakończeniem.',
      4: 'Pełny utwór (wstęp, 2 zwrotki, refreny, emocjonalny mostek, finał i outro) w docelowym tempie.',
      5: 'Wersja koncertowa — romantyczne solo fortepianowe, oktawy i pełna symfonia dźwięków.',
    },
    forms: {
      1: [
        { part: '_fullBase', label: 'Zwrotka i początek refrenu (fragment)', intensity: 0, maxBeats: 24 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren (Ostatnia nadzieja)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (duet)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp fortepianowy', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (duet)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Em7–Cmaj7)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (duet)', intensity: 2 },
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
        style: 'ballad',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em7', 4],
          ['Cmaj7', 4],
        ],
        right: [
          // Bar 1 (G): warm acoustic bell motif (4 beats)
          ['D5', 1.5, 5], ['B4', 0.5, 3], ['G4', 1, 1], ['B4', 1, 3],
          // Bar 2 (D/F#): tender descending bass color (4 beats)
          ['A4', 1.5, 2], ['F#4', 0.5, 1], ['D5', 1, 5], ['A4', 1, 2],
          // Bar 3 (Em7): wistful open glow (4 beats)
          ['B4', 1.5, 3], ['G4', 0.5, 1], ['E5', 1, 5], ['D5', 1, 4],
          // Bar 4 (Cmaj7): poignant floating anticipation (4 beats)
          ['B4', 1.5, 3], ['G4', 0.5, 1], ['A4', 2, 2],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (duet)',
        style: 'ballad',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em7', 4],
          ['Bm7', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['Dsus4', 2],
          ['D', 2],
        ],
        right: [
          // Bar 1 (G): warm lower-voice duet opening (4 beats)
          ['G4', 1, 1], ['B4', 0.5, 3], ['D5', 0.5, 5], ['B4', 1, 3], ['G4', 1, 1],
          // Bar 2 (D/F#): gentle answering contour (4 beats)
          ['A4', 1.5, 2], ['F#4', 0.5, 1], ['A4', 1, 2], ['D5', 1, 5],
          // Bar 3 (Em7): expressive lyrical swell (4 beats)
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 4 (Bm7): soft wistful reply (4 beats)
          ['F#4', 1.5, 1], ['A4', 0.5, 2], ['B4', 2, 3],
          // Bar 5 (C): upper-voice duet lift (4 beats)
          ['E5', 1, 4], ['G5', 1, 5], ['E5', 1, 4], ['C5', 1, 2],
          // Bar 6 (G/B): soaring lyrical line (4 beats)
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['F#5', 1, 5], ['D5', 1, 3],
          // Bar 7 (Am7): tender pre-chorus descent (4 beats)
          ['E5', 1, 5], ['C5', 0.5, 3], ['A4', 0.5, 1], ['C5', 1, 3], ['B4', 1, 2],
          // Bar 8 (Dsus4 -> D): suspended dominant resolution (4 beats)
          ['G4', 1, 1], ['A4', 1, 2], ['F#4', 1, 1], ['A4', 1, 2],
        ],
      },
      bridge: {
        label: 'Mostek (Em7–Cmaj7)',
        style: 'ballad_rich',
        chords: [
          ['Em7', 4],
          ['Cmaj7', 4],
          ['G', 4],
          ['D/F#', 4],
          ['Em7', 4],
          ['Am7', 4],
          ['C', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (Em7): emotional depth in minor VI (4 beats)
          ['G5', 1.5, 5], ['E5', 0.5, 3], ['B4', 1, 1], ['E5', 1, 3],
          // Bar 2 (Cmaj7): warm major-7th answer (4 beats)
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['B4', 1, 1],
          // Bar 3 (G): radiant release (4 beats)
          ['D5', 1, 3], ['G5', 1.5, 5], ['F#5', 0.5, 4], ['D5', 1, 3],
          // Bar 4 (D/F#): bittersweet turn (4 beats)
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['A4', 2, 1],
          // Bar 5 (Em7): rising duet harmony (4 beats)
          ['B4', 1, 1], ['E5', 1, 3], ['G5', 1, 5], ['F#5', 1, 4],
          // Bar 6 (Am7): heartfelt arch (4 beats)
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 7 (C): building momentum (4 beats)
          ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 8 (D7): dominant 7th lift into solo/finale (4 beats)
          ['D5', 1, 3], ['C5', 1, 2], ['A4', 1, 1], ['F#4', 1, 1],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'ballad_concert',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em7', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['C', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (G): sweeping concert ballad 8th-note melody (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 1, 4], ['B5', 0.5, 5], ['A5', 0.5, 4], ['G5', 1, 3],
          // Bar 2 (D/F#): cascading romantic ornament (4 beats)
          ['F#5', 0.5, 4], ['G5', 0.25, 5], ['F#5', 0.25, 4], ['D5', 0.5, 2], ['A4', 0.5, 1], ['D5', 1, 3], ['F#5', 1, 4],
          // Bar 3 (Em7): luminous lyrical flight (4 beats)
          ['E5', 0.5, 3], ['G5', 0.5, 4], ['B5', 1, 5], ['A5', 0.5, 4], ['G5', 0.5, 3], ['E5', 1, 2],
          // Bar 4 (C): warm arpeggiated reply (4 beats)
          ['C5', 0.5, 1], ['E5', 0.5, 3], ['G5', 1, 5], ['E5', 0.5, 3], ['D5', 0.5, 2], ['C5', 1, 1],
          // Bar 5 (G/B): expressive rising sequence (4 beats)
          ['B4', 0.5, 1], ['D5', 0.5, 2], ['G5', 1, 4], ['F#5', 0.5, 3], ['G5', 0.5, 4], ['B5', 1, 5],
          // Bar 6 (Am7): tender falling filigree (4 beats)
          ['A5', 0.5, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 0.5, 1], ['E5', 0.5, 3], ['C5', 0.5, 1], ['A4', 1, 1],
          // Bar 7 (C): pre-climax lift (4 beats)
          ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 3], ['G5', 0.5, 5], ['E5', 1, 3], ['C5', 1, 2],
          // Bar 8 (D): golden dominant flourish (4 beats)
          ['D5', 0.5, 2], ['F#5', 0.5, 3], ['A5', 1, 5], ['F#5', 1, 3], ['D5', 1, 2],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'ballad_concert',
        chords: [
          ['G', 4],
          ['C', 4],
          ['D', 4],
          ['Em7', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 2],
          ['D', 2],
          ['G', 4],
        ],
        right: [
          // Bar 1 (G): soaring high duet refrain (4 beats)
          ['G5', 1.5, 4], ['A5', 0.5, 5], ['G5', 1, 4], ['D5', 1, 2],
          // Bar 2 (C): radiant lift (4 beats)
          ['E5', 1.5, 3], ['F#5', 0.5, 4], ['G5', 1, 5], ['E5', 1, 3],
          // Bar 3 (D): expressive peak (4 beats)
          ['F#5', 1, 4], ['D5', 1, 2], ['A4', 1, 1], ['D5', 1, 2],
          // Bar 4 (Em7): emotional turn (4 beats)
          ['E5', 1.5, 3], ['D5', 0.5, 2], ['B4', 2, 1],
          // Bar 5 (C): final passionate chorus statement (4 beats)
          ['E5', 1, 3], ['G5', 1, 5], ['E5', 1, 3], ['C5', 1, 2],
          // Bar 6 (G/B): tender descent (4 beats)
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 7 (Am7 -> D): heartfelt final cadence (4 beats)
          ['C5', 1, 3], ['B4', 1, 2], ['A4', 1, 1], ['F#4', 1, 1],
          // Bar 8 (G): warm home arrival (4 beats)
          ['G4', 4, 2],
        ],
      },
      outro: {
        label: 'Outro',
        style: 'ballad',
        chords: [
          ['Cmaj7', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Cmaj7): soft echo of chorus (4 beats)
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3], ['B4', 1, 2],
          // Bar 2 (G/B): warm quiet smile (4 beats)
          ['D5', 1.5, 4], ['B4', 0.5, 2], ['G4', 2, 1],
          // Bar 3 (Am7): plagal sigh (4 beats)
          ['C5', 1, 3], ['B4', 1, 2], ['A4', 1, 1], ['F#4', 1, 1],
          // Bar 4 (G): serene final tonic (4 beats)
          ['G4', 4, 2],
        ],
      },
    },
  },
};
