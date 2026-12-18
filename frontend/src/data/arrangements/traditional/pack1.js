/**
 * Traditional & Folk Pack 1 — multi-tier (T1–T5) piano arrangement blueprints
 * for Piano Studio (Casio LK-280, 61 keys C2–C7, MIDI 36–96):
 *  - wlazl-kotek   (Tradycyjna polska — Wlazł kotek na płotek, C-dur, 3/4)
 *  - panie-janie   (Tradycyjna — Panie Janie / Frère Jacques, C-dur, 4/4)
 *  - sto-lat       (Tradycyjna polska — Sto Lat, C-dur, 4/4)
 *  - jingle-bells  (James Lord Pierpont — Jingle Bells / Dzwonią dzwonki, C-dur, 4/4)
 */

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Tradycyjna polska — Wlazł kotek na płotek (C-dur, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'wlazl-kotek': {
    defaultTier: 1,
    style: 'waltz',
    tierBpms: { 1: 92, 2: 100, 3: 106, 4: 110, 5: 116 },
    tierDescriptions: {
      1: 'Pierwsza zwrotka „Wlazł kotek na płotek” w pozycji pięciu palców C4–G4 z pojedynczym basem na raz.',
      2: 'Obie zwrotki tradycyjnej melodii z figlarnym akompaniamentem walcowym 3/4 w C-dur.',
      3: 'Rozszerzona aranżacja ze wstępem, śpiewną drugą wariacją, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełny utwór w metrum 3/4: wstęp, obie zwrotki, kontrastowy mostek w a-moll, wysoki finał i koda.',
      5: 'Wersja koncertowa z wirtuozowskim interludium ósemkowym, finałem oktawowym i pełną fakturą walca.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Wlazł kotek (zwrotka 1)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Powtórzenie', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (Kocie kroki)', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Powtórzenie', intensity: 1 },
        { part: 'verse2', label: 'Wariacja figlarna', intensity: 2 },
        { part: 'outro', label: 'Koda na płotku', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (Kocie kroki)', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Powtórzenie', intensity: 2 },
        { part: 'verse2', label: 'Wariacja figlarna', intensity: 2 },
        { part: 'bridge', label: 'Mostek liryczny (a-moll)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał (wyższy rejestr)', intensity: 3 },
        { part: 'outro', label: 'Koda na płotku', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'chorus1', label: 'Powtórzenie', intensity: 2 },
        { part: 'solo', label: 'Interludium koncertowe', intensity: 2 },
        { part: 'verse2', label: 'Wariacja figlarna', intensity: 2 },
        { part: 'bridge', label: 'Mostek liryczny (a-moll)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp (Kocie kroki)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['Fmaj7', 3],
          ['Dm7', 3],
          ['G7', 3],
        ],
        right: [
          ['G4', 1, 3, 72], ['E4', 1, 1, 70], ['G4', 1, 3, 74],
          ['A4', 1.5, 4, 76], ['G4', 0.5, 3, 72], ['E4', 1, 1, 72],
          ['F4', 1, 3, 74], ['D4', 1, 2, 70], ['F4', 1, 3, 74],
          ['G4', 1, 4, 76], ['D4', 1, 1, 70], ['B4', 1, 5, 76],
        ],
      },

      // 6 bars of 3/4 = 18 beats (canonical base stanza 1)
      verse1: {
        label: 'Zwrotka 1',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G', 3],
          ['C', 3],
          ['C', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
          ['C4', 0.5, 1], ['E4', 0.5, 3], ['G4', 2, 5],
          ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
          ['C4', 0.5, 1], ['E4', 0.5, 3], ['C4', 2, 1],
        ],
      },

      // 6 bars of 3/4 = 18 beats (canonical base stanza 2)
      chorus1: {
        label: 'Powtórzenie',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['C', 3],
          ['C', 3],
          ['G/B', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
          ['C4', 0.5, 1], ['E4', 0.5, 3], ['G4', 1, 5], ['G4', 1, 5],
          ['G4', 1, 5], ['E4', 1, 3], ['E4', 1, 3],
          ['F4', 1, 4], ['D4', 1, 2], ['D4', 1, 2],
          ['C4', 0.5, 1], ['E4', 0.5, 3], ['C4', 2, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Wariacja figlarna',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['Am', 3],
          ['G', 3],
          ['F', 3],
          ['C/E', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['G4', 1, 4, 84], ['E4', 0.5, 2, 80], ['G4', 0.5, 4, 84], ['E4', 1, 2, 82],
          ['F4', 1, 3, 84], ['D4', 0.5, 1, 80], ['F4', 0.5, 3, 84], ['D4', 1, 1, 80],
          ['C4', 0.5, 1, 80], ['E4', 0.5, 2, 82], ['A4', 1, 4, 88], ['C5', 1, 5, 90],
          ['B4', 1.5, 4, 88], ['A4', 0.5, 3, 84], ['G4', 1, 2, 84],
          ['A4', 1, 4, 88], ['F4', 0.5, 2, 84], ['A4', 0.5, 4, 86], ['C5', 1, 5, 90],
          ['G4', 1, 3, 86], ['E4', 0.5, 1, 82], ['G4', 0.5, 3, 86], ['C5', 1, 5, 90],
          ['F4', 0.5, 2, 84], ['G4', 0.5, 3, 86], ['A4', 0.5, 4, 88], ['F4', 0.5, 2, 84], ['D4', 1, 1, 82],
          ['E4', 0.5, 2, 84], ['G4', 0.5, 4, 86], ['C5', 2, 5, 90],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek liryczny (a-moll)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['Dm', 3],
          ['E7', 3],
          ['Am', 3],
          ['F', 3],
          ['C/E', 3],
          ['D7', 3],
          ['G7', 3],
        ],
        right: [
          ['E5', 1, 4, 88], ['C5', 1, 2, 84], ['A4', 1, 1, 82],
          ['D5', 1.5, 4, 88], ['E5', 0.5, 5, 90], ['F5', 1, 5, 92],
          ['E5', 1, 4, 90], ['B4', 1, 2, 84], ['G#4', 1, 1, 82],
          ['A4', 1, 1, 84], ['C5', 1, 3, 88], ['E5', 1, 5, 92],
          ['F5', 1.5, 5, 94], ['E5', 0.5, 4, 90], ['C5', 1, 2, 86],
          ['E5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 1, 2, 86],
          ['D5', 1, 3, 90], ['F#5', 1, 5, 94], ['A5', 1, 5, 96],
          ['G5', 1.5, 4, 94], ['F5', 0.5, 3, 90], ['D5', 1, 2, 88],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium koncertowe',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['Am', 3],
          ['F', 3],
          ['C/E', 3],
          ['Dm7', 3],
          ['D7', 3],
          ['G7', 3],
        ],
        right: [
          ['G5', 0.5, 5, 92], ['E5', 0.5, 3, 88], ['C5', 0.5, 1, 84], ['E5', 0.5, 3, 88], ['G5', 0.5, 5, 92], ['E5', 0.5, 3, 88],
          ['F5', 0.5, 4, 90], ['D5', 0.5, 2, 86], ['B4', 0.5, 1, 82], ['D5', 0.5, 2, 86], ['F5', 0.5, 4, 90], ['D5', 0.5, 2, 86],
          ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 92], ['A5', 0.5, 5, 96],
          ['A5', 0.5, 5, 96], ['F5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['F5', 0.5, 3, 90], ['A5', 0.5, 5, 96], ['C6', 0.5, 5, 98],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 1, 4, 94],
          ['F5', 0.5, 3, 90], ['A5', 0.5, 5, 94], ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84], ['D5', 0.5, 2, 86],
          ['F#5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['D5', 0.5, 1, 86], ['F#5', 0.5, 3, 90], ['A5', 1, 5, 96],
          ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 86], ['B4', 0.5, 1, 84], ['G4', 0.5, 1, 82], ['D5', 0.5, 3, 88],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['C', 3],
          ['A7', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['C/G', 3],
          ['C', 3],
        ],
        right: [
          ['G5', 1, 5, 96], ['E5', 1, 3, 92], ['E5', 1, 3, 92],
          ['F5', 1, 4, 94], ['D5', 1, 2, 90], ['D5', 1, 2, 90],
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['G5', 1, 4, 96], ['C6', 1, 5, 100],
          ['A5', 1, 4, 98], ['G5', 1, 3, 94], ['E5', 1, 2, 92],
          ['F5', 1, 3, 94], ['D5', 1, 2, 90], ['A5', 1, 5, 98],
          ['G5', 1, 4, 96], ['F5', 1, 3, 92], ['D5', 1, 2, 90],
          ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['G5', 1, 4, 96], ['E5', 1, 2, 92],
          ['C5', 3, 1, 96],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda na płotku',
        style: 'waltz',
        chords: [
          ['F', 3],
          ['C/G', 3],
          ['G7', 3],
          ['C', 3],
        ],
        right: [
          ['A4', 1, 3, 82], ['F4', 1, 1, 78], ['A4', 1, 3, 80],
          ['G4', 1, 3, 80], ['E4', 1, 1, 76], ['G4', 1, 3, 78],
          ['F4', 1, 3, 76], ['D4', 1, 1, 72], ['B4', 1, 5, 76],
          ['C5', 3, 5, 78],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Tradycyjna — Panie Janie / Frère Jacques (C-dur, 4/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'panie-janie': {
    defaultTier: 1,
    style: 'ballad',
    tierBpms: { 1: 88, 2: 96, 3: 102, 4: 106, 5: 112 },
    tierDescriptions: {
      1: 'Czytelny fragment tematu „Panie Janie” w C-dur z pojedynczym basem na początek taktu.',
      2: 'Pełny temat i prawdziwy dwugłosowy kanon z lewą ręką naśladującą melodię o dwa takty później.',
      3: 'Rozszerzony układ ze wstępem dzwonkowym, kanonem, klasyczną wariacją i wyciszającą kodą.',
      4: 'Pełna kompozycja: wstęp, temat, kanon, bas Albertiego, dramatyczny mostek w a-moll i finał.',
      5: 'Wersja koncertowa z wirtuozowskim interludium dzwonkowym, oktawowym finałem i pełną harmonią.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Temat (fragment)', intensity: 0, maxBeats: 24 },
      ],
      2: [
        { part: 'verse1', label: 'Temat główny', intensity: 1 },
        { part: 'chorus1', label: 'Kanon z lewą', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Poranne dzwony (wstęp)', intensity: 0 },
        { part: 'verse1', label: 'Temat główny', intensity: 1 },
        { part: 'chorus1', label: 'Kanon z lewą', intensity: 1 },
        { part: 'verse2', label: 'Wariacja klasyczna', intensity: 2 },
        { part: 'outro', label: 'Koda (Echo dzwonów)', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Poranne dzwony (wstęp)', intensity: 0 },
        { part: 'verse1', label: 'Temat główny', intensity: 1 },
        { part: 'chorus1', label: 'Kanon z lewą', intensity: 2 },
        { part: 'verse2', label: 'Wariacja Albertiego', intensity: 2 },
        { part: 'bridge', label: 'Mostek (a-moll / Mahler)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał dzwonów', intensity: 3 },
        { part: 'outro', label: 'Koda (Echo dzwonów)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Temat główny', intensity: 1 },
        { part: 'chorus1', label: 'Kanon z lewą', intensity: 2 },
        { part: 'solo', label: 'Interludium koncertowe', intensity: 2 },
        { part: 'verse2', label: 'Wariacja Albertiego', intensity: 2 },
        { part: 'bridge', label: 'Mostek (a-moll / Mahler)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Poranne dzwony (wstęp)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['Fmaj7', 4],
          ['Dm7', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['G4', 1, 1, 72], ['C5', 1, 3, 76], ['E5', 2, 5, 80],
          ['F5', 1, 5, 80], ['E5', 1, 4, 78], ['C5', 2, 2, 74],
          ['D5', 1, 4, 76], ['A4', 1, 1, 72], ['B4', 1, 2, 74], ['D5', 1, 4, 76],
          ['C5', 2, 3, 78], ['G4', 2, 1, 72],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base melody)
      verse1: {
        label: 'Temat główny',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 2], ['G', 2],
          ['C', 2], ['G', 2],
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['C', 4],
        ],
        right: [
          ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['C4', 1, 1],
          ['C4', 1, 1], ['D4', 1, 2], ['E4', 1, 3], ['C4', 1, 1],
          ['E4', 1, 3], ['F4', 1, 4], ['G4', 2, 5],
          ['E4', 1, 3], ['F4', 1, 4], ['G4', 2, 5],
          ['G4', 0.5, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['C4', 1, 1],
          ['G4', 0.5, 5], ['A4', 0.5, 5], ['G4', 0.5, 4], ['F4', 0.5, 3], ['E4', 1, 2], ['C4', 1, 1],
          ['C4', 1, 2], ['G3', 1, 1], ['C4', 2, 2],
          ['C4', 1, 2], ['G3', 1, 1], ['C4', 2, 2],
        ],
      },

      // 10 bars of 4/4 = 40 beats (authentic 2-bar delayed two-voice canon)
      chorus1: {
        label: 'Kanon z lewą',
        preserveLeft: true,
        style: 'ballad',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 2], ['G', 2],
          ['C', 2], ['G', 2],
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['G7', 2], ['C', 2],
          ['G7', 2], ['C', 2],
        ],
        left: [
          ['C3', 2, 5, 70], ['G3', 2, 1, 66],
          ['C3', 2, 5, 70], ['G3', 2, 1, 66],
          ['C3', 1, 5, 78], ['D3', 1, 4, 78], ['E3', 1, 3, 80], ['C3', 1, 5, 76],
          ['C3', 1, 5, 78], ['D3', 1, 4, 78], ['E3', 1, 3, 80], ['C3', 1, 5, 76],
          ['E3', 1, 3, 80], ['F3', 1, 2, 80], ['G3', 2, 1, 82],
          ['E3', 1, 3, 80], ['F3', 1, 2, 80], ['G3', 2, 1, 82],
          ['G3', 0.5, 1, 82], ['A3', 0.5, 1, 84], ['G3', 0.5, 2, 80], ['F3', 0.5, 3, 78], ['E3', 1, 4, 78], ['C3', 1, 5, 76],
          ['G3', 0.5, 1, 82], ['A3', 0.5, 1, 84], ['G3', 0.5, 2, 80], ['F3', 0.5, 3, 78], ['E3', 1, 4, 78], ['C3', 1, 5, 76],
          ['C3', 1, 2, 78], ['G2', 1, 5, 76], ['C3', 2, 2, 80],
          ['C3', 1, 2, 78], ['G2', 1, 5, 76], ['C3', 2, 2, 80],
        ],
        right: [
          ['C5', 1, 1, 84], ['D5', 1, 2, 86], ['E5', 1, 3, 88], ['C5', 1, 1, 84],
          ['C5', 1, 1, 84], ['D5', 1, 2, 86], ['E5', 1, 3, 88], ['C5', 1, 1, 84],
          ['E5', 1, 3, 88], ['F5', 1, 4, 90], ['G5', 2, 5, 92],
          ['E5', 1, 3, 88], ['F5', 1, 4, 90], ['G5', 2, 5, 92],
          ['G5', 0.5, 4, 92], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['E5', 1, 2, 88], ['C5', 1, 1, 84],
          ['G5', 0.5, 4, 92], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['E5', 1, 2, 88], ['C5', 1, 1, 84],
          ['C5', 1, 3, 86], ['G4', 1, 1, 82], ['C5', 2, 3, 88],
          ['C5', 1, 3, 86], ['G4', 1, 1, 82], ['C5', 2, 3, 88],
          ['D5', 1, 2, 84], ['B4', 1, 1, 82], ['C5', 2, 2, 86],
          ['F5', 1, 4, 86], ['D5', 1, 2, 84], ['E5', 2, 3, 88],
        ],
      },

      // 8 bars of 4/4 = 32 beats (Mozart-inspired Alberti variation)
      verse2: {
        label: 'Wariacja Albertiego',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['G/B', 2], ['C', 2],
          ['F', 2], ['C/E', 2],
          ['Dm7', 2], ['G7', 2],
          ['Am', 2], ['F', 2],
          ['C/E', 2], ['Am', 2],
          ['Dm7', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 86], ['D5', 0.5, 1, 84], ['F5', 0.5, 3, 88], ['E5', 1, 2, 88], ['C5', 1, 1, 84],
          ['D5', 1, 2, 86], ['G5', 1, 5, 92], ['E5', 1, 3, 88], ['C5', 1, 1, 84],
          ['F5', 1, 4, 90], ['A5', 1, 5, 94], ['G5', 1.5, 4, 92], ['E5', 0.5, 2, 86],
          ['F5', 1, 4, 90], ['D5', 1, 2, 86], ['B4', 1, 1, 84], ['G4', 1, 1, 82],
          ['E5', 0.5, 2, 88], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 2, 86], ['F5', 0.5, 3, 88], ['A5', 0.5, 5, 92], ['F5', 1, 3, 88],
          ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 86], ['C5', 1, 1, 84], ['E5', 1, 3, 88], ['A4', 1, 1, 82],
          ['D5', 1, 3, 88], ['C5', 0.5, 2, 84], ['A4', 0.5, 1, 82], ['B4', 1, 2, 86], ['G4', 1, 1, 82],
          ['C5', 2, 3, 90], ['E5', 2, 5, 88],
        ],
      },

      // 8 bars of 4/4 = 32 beats (Mahler-homage minor contrast bridge)
      bridge: {
        label: 'Mostek (a-moll / Mahler)',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Dm', 2], ['E7', 2],
          ['Am', 4],
          ['Fmaj7', 2], ['E7', 2],
          ['Dm7', 4],
          ['G7', 4],
          ['C', 2], ['F', 2],
          ['Gsus4', 2], ['G7', 2],
        ],
        right: [
          ['A4', 1, 1, 84], ['B4', 1, 2, 86], ['C5', 1, 3, 88], ['A4', 1, 1, 84],
          ['D5', 1, 4, 90], ['C5', 1, 3, 88], ['B4', 1, 2, 86], ['G#4', 1, 1, 82],
          ['A4', 1, 1, 84], ['C5', 1, 3, 88], ['E5', 2, 5, 92],
          ['F5', 1, 5, 94], ['E5', 1, 4, 90], ['D5', 1, 3, 88], ['B4', 1, 2, 84],
          ['D5', 1, 2, 88], ['E5', 1, 3, 90], ['F5', 1, 4, 92], ['D5', 1, 2, 88],
          ['B4', 1, 1, 86], ['C5', 1, 2, 88], ['D5', 1, 3, 90], ['B4', 1, 1, 86],
          ['E5', 1, 4, 92], ['C5', 1, 2, 88], ['A4', 1, 1, 84], ['F4', 1, 1, 82],
          ['G4', 1, 1, 86], ['C5', 1, 3, 90], ['D5', 1, 4, 92], ['F5', 1, 5, 94],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Interludium koncertowe',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['D7', 4],
          ['G7', 4],
        ],
        right: [
          ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 92], ['C6', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['G4', 1, 1, 84],
          ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 90], ['A5', 0.5, 5, 96], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 92],
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['C6', 0.5, 5, 98], ['A5', 0.5, 4, 94], ['F5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['A4', 1, 1, 84],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['C6', 0.5, 5, 98], ['G5', 1, 4, 94],
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['F5', 1, 4, 92],
          ['F#5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['C6', 0.5, 5, 98], ['A5', 0.5, 4, 94], ['F#5', 0.5, 3, 92], ['D5', 0.5, 1, 86], ['F#5', 0.5, 3, 90], ['A5', 0.5, 5, 96],
          ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['F5', 0.5, 5, 94],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['C', 2], ['G7', 2],
          ['C', 2], ['G7', 2],
          ['C', 2], ['F', 2],
          ['C/G', 2], ['G7', 2],
          ['C', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 1, 1, 92], ['D5', 1, 2, 94], ['E5', 1, 3, 96], ['C5', 1, 1, 92],
          ['D5', 1, 2, 94], ['B4', 1, 1, 90], ['G5', 1, 5, 98], ['D5', 1, 2, 92],
          ['E5', 1, 3, 96], ['F5', 1, 4, 98], ['G5', 2, 5, 100],
          ['E5', 1, 2, 96], ['A5', 1, 4, 100], ['B5', 1, 5, 102], ['G5', 1, 3, 96],
          ['G5', 0.5, 3, 96], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['A5', 1, 4, 98], ['F5', 1, 2, 94],
          ['G5', 0.5, 3, 96], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 94], ['F5', 0.5, 2, 92], ['D5', 1, 2, 90], ['G5', 1, 5, 96],
          ['C6', 1, 5, 102], ['G5', 1, 3, 96], ['B5', 1, 4, 100], ['G5', 1, 3, 94],
          ['C6', 4, 5, 104],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda (Echo dzwonów)',
        style: 'ballad',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['A4', 1, 3, 80], ['C5', 1, 5, 82], ['A4', 2, 3, 78],
          ['G4', 1, 2, 78], ['C5', 1, 5, 80], ['G4', 2, 2, 76],
          ['C5', 1, 4, 78], ['G4', 1, 2, 74], ['F4', 1, 1, 72], ['D4', 1, 1, 70],
          ['C4', 4, 1, 74],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Tradycyjna polska — Sto Lat (C-dur, 4/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'sto-lat': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 94, 2: 104, 3: 110, 4: 114, 5: 120 },
    tierDescriptions: {
      1: 'Główna zwrotka „Sto lat” w pozycji C4–A4 z prostym, pewnym basem na raz.',
      2: 'Pełna uroczysta wersja („Sto lat” i „Jeszcze raz”) z żywym biesiadnym akompaniamentem.',
      3: 'Rozszerzony układ z fanfarowym wstępem, drugą zwrotką, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełna aranżacja toastowa: fanfary, wszystkie zwrotki, uroczysty mostek i podniosły finał.',
      5: 'Koncertowe opracowanie z wirtuozowskim interludium, oktawowym finałem do C6 i pełnymi akordami.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Sto lat (zwrotka)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Sto lat', intensity: 1 },
        { part: 'chorus1', label: 'Jeszcze raz', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Fanfara powitalna', intensity: 0 },
        { part: 'verse1', label: 'Sto lat', intensity: 1 },
        { part: 'chorus1', label: 'Jeszcze raz', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Uroczyste zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Fanfara powitalna', intensity: 0 },
        { part: 'verse1', label: 'Sto lat', intensity: 1 },
        { part: 'chorus1', label: 'Jeszcze raz', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek toastowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał (Niech żyje nam!)', intensity: 3 },
        { part: 'outro', label: 'Koda świąteczna', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Fanfara koncertowa', intensity: 1 },
        { part: 'verse1', label: 'Sto lat', intensity: 1 },
        { part: 'chorus1', label: 'Jeszcze raz', intensity: 2 },
        { part: 'solo', label: 'Interludium koncertowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek toastowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Fanfara powitalna',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['G4', 1, 1, 80], ['C5', 1, 3, 84], ['E5', 2, 5, 88],
          ['F5', 1, 5, 90], ['C5', 1, 3, 86], ['A4', 2, 1, 82],
          ['D5', 1, 3, 86], ['F5', 1, 5, 90], ['E5', 1, 4, 86], ['D5', 1, 3, 84],
          ['B4', 1, 2, 84], ['D5', 1, 3, 86], ['G5', 2, 5, 92],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base verse)
      verse1: {
        label: 'Sto lat',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['G7', 4],
          ['G7', 4],
          ['G7', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G4', 2, 5], ['E4', 2, 3],
          ['G4', 2, 5], ['E4', 2, 3],
          ['G4', 1, 5], ['A4', 1, 5], ['G4', 1, 4], ['F4', 1, 3],
          ['E4', 1, 2], ['F4', 3, 3],
          ['F4', 2, 4], ['D4', 2, 2],
          ['F4', 2, 4], ['D4', 2, 2],
          ['F4', 1, 4], ['G4', 1, 5], ['F4', 1, 4], ['E4', 1, 3],
          ['D4', 1, 2], ['E4', 3, 3],
        ],
      },

      // 6 bars of 4/4 = 24 beats (canonical base chorus "Jeszcze raz")
      chorus1: {
        label: 'Jeszcze raz',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['F', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G4', 1, 3], ['G4', 1, 3], ['E4', 2, 1],
          ['G4', 1, 3], ['G4', 1, 3], ['E4', 2, 1],
          ['G4', 1, 2], ['C5', 2, 5], ['B4', 1, 4],
          ['A4', 4, 3],
          ['B4', 2, 4], ['B4', 1, 4], ['B4', 1, 4],
          ['C5', 4, 5],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['G7', 4],
          ['Em7', 4],
          ['Dm7', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['G4', 1.5, 4, 88], ['E4', 0.5, 2, 84], ['G4', 1, 4, 88], ['C5', 1, 5, 92],
          ['G4', 1.5, 3, 88], ['E4', 0.5, 1, 84], ['A4', 1, 4, 90], ['C5', 1, 5, 92],
          ['G4', 0.5, 2, 86], ['A4', 0.5, 3, 88], ['B4', 0.5, 4, 90], ['A4', 0.5, 3, 88], ['G4', 1, 2, 86], ['F4', 1, 1, 84],
          ['E4', 1, 2, 84], ['F4', 2, 3, 88], ['D4', 1, 1, 82],
          ['F4', 1.5, 3, 88], ['D4', 0.5, 1, 84], ['F4', 1, 3, 88], ['B4', 1, 5, 92],
          ['G4', 1.5, 3, 88], ['E4', 0.5, 1, 84], ['G4', 1, 3, 88], ['B4', 1, 5, 92],
          ['F4', 0.5, 2, 86], ['G4', 0.5, 3, 88], ['A4', 0.5, 4, 90], ['F4', 0.5, 2, 86], ['G4', 1, 3, 88], ['D4', 1, 1, 84],
          ['E4', 1, 2, 86], ['G4', 1, 3, 88], ['C5', 2, 5, 94],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek toastowy',
        style: 'pop',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['E7', 4],
          ['Am', 4],
          ['D7', 4],
          ['G7', 4],
        ],
        right: [
          ['A4', 1, 2, 86], ['C5', 1, 3, 90], ['F5', 2, 5, 94],
          ['E5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 2, 2, 88],
          ['D5', 1, 3, 90], ['F5', 1, 5, 94], ['E5', 1, 4, 90], ['C5', 1, 2, 86],
          ['B4', 1.5, 2, 88], ['C5', 0.5, 3, 90], ['D5', 2, 4, 92],
          ['E5', 1, 4, 92], ['D5', 1, 3, 90], ['B4', 1, 2, 86], ['G#4', 1, 1, 84],
          ['A4', 1, 1, 86], ['C5', 1, 3, 90], ['E5', 2, 5, 94],
          ['D5', 1, 2, 90], ['F#5', 1, 4, 94], ['A5', 2, 5, 98],
          ['G5', 1, 4, 96], ['F5', 1, 3, 92], ['D5', 1, 2, 88], ['B4', 1, 1, 86],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Interludium koncertowe',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['D7', 4],
          ['G7', 4],
        ],
        right: [
          ['G5', 0.5, 5, 94], ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 3, 90], ['G5', 1, 5, 96], ['E5', 1, 3, 90],
          ['D5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['D5', 1, 2, 88], ['B4', 1, 1, 86],
          ['E5', 0.5, 3, 92], ['C5', 0.5, 1, 88], ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['E5', 0.5, 3, 92], ['A5', 0.5, 5, 98], ['E5', 1, 3, 92],
          ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 98], ['C6', 1, 5, 100], ['A5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['C5', 1, 1, 88],
          ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['G5', 1, 4, 96],
          ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['A4', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['F5', 0.5, 3, 92], ['A5', 0.5, 5, 96], ['F5', 1, 3, 92],
          ['F#5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 96], ['F#5', 1, 3, 94], ['D5', 1, 1, 88],
          ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 86], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['G5', 0.5, 5, 96],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C/E', 4],
          ['C', 2], ['Em', 2],
          ['F', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G5', 1, 4, 98], ['G5', 1, 4, 98], ['E5', 2, 2, 94],
          ['G5', 1, 4, 98], ['G5', 1, 4, 98], ['E5', 2, 2, 94],
          ['G5', 1, 2, 96], ['C6', 2, 5, 104], ['B5', 1, 4, 100],
          ['A5', 3, 3, 102], ['F5', 1, 1, 94],
          ['A5', 2, 4, 98], ['F5', 1, 2, 94], ['D5', 1, 1, 90],
          ['B5', 2, 5, 102], ['B5', 1, 5, 100], ['B5', 1, 5, 100],
          ['G5', 1, 3, 96], ['B5', 1, 4, 100], ['D6', 1, 5, 104], ['B5', 1, 4, 100],
          ['C6', 4, 5, 106],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda świąteczna',
        style: 'pop',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['A4', 1, 2, 82], ['C5', 1, 4, 86], ['F5', 2, 5, 90],
          ['E5', 1, 4, 86], ['C5', 1, 2, 82], ['G4', 2, 1, 78],
          ['B4', 1, 3, 82], ['D5', 1, 4, 84], ['G5', 2, 5, 88],
          ['C5', 4, 3, 84],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. James Lord Pierpont — Jingle Bells / Dzwonią dzwonki (C-dur, 4/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'jingle-bells': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: { 1: 100, 2: 112, 3: 118, 4: 124, 5: 132 },
    tierDescriptions: {
      1: 'Skoczny refren „Jingle Bells” w pozycji C4–G4 ze sprężystym basem na początek taktu.',
      2: 'Pełna zwrotka („Dashing through the snow”) i refren z radosnym akompaniamentem.',
      3: 'Rozszerzona aranżacja ze wstępem dzwonkowym, drugą zwrotką, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełny świąteczny przebój: wstęp, obie zwrotki, zimowy mostek, wysoki finał i koda.',
      5: 'Wersja koncertowa z ragtime’owym solo stride, oktawowym refrenem finałowym i bogatą fakturą.',
    },
    forms: {
      1: [
        { part: 'chorus1', label: 'Jingle Bells (refren)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Zwrotka (Dashing through the snow)', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Jingle Bells)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (Sanie i dzwonki)', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1 (Dashing through the snow)', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Jingle Bells)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (Bells on bobtail ring)', intensity: 2 },
        { part: 'outro', label: 'Świąteczna koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (Sanie i dzwonki)', intensity: 0 },
        { part: 'verse1', label: 'Zwrotka 1 (Dashing through the snow)', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Jingle Bells)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (Bells on bobtail ring)', intensity: 2 },
        { part: 'bridge', label: 'Mostek zimowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Świąteczna koda', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Zwrotka 1 (Dashing through the snow)', intensity: 1 },
        { part: 'chorus1', label: 'Refren (Jingle Bells)', intensity: 2 },
        { part: 'solo', label: 'Solo stride (Sleigh Ride)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (Bells on bobtail ring)', intensity: 2 },
        { part: 'bridge', label: 'Mostek zimowy', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp (Sanie i dzwonki)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['G5', 0.5, 4, 84], ['E5', 0.5, 2, 80], ['C5', 0.5, 1, 78], ['E5', 0.5, 2, 80], ['G5', 1, 4, 86], ['E5', 1, 2, 82],
          ['F5', 0.5, 3, 84], ['C5', 0.5, 1, 80], ['A4', 0.5, 1, 78], ['C5', 0.5, 2, 80], ['F5', 1, 3, 86], ['C5', 1, 1, 82],
          ['D5', 0.5, 2, 82], ['F5', 0.5, 4, 86], ['A5', 1, 5, 88], ['F5', 1, 4, 84], ['D5', 1, 2, 80],
          ['G5', 1, 5, 88], ['F5', 1, 4, 84], ['D5', 1, 2, 82], ['B4', 1, 1, 80],
        ],
      },

      // 8 bars of 4/4 = 32 beats (authentic Verse 1: "Dashing through the snow")
      verse1: {
        label: 'Zwrotka 1 (Dashing through the snow)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['F', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G3', 1, 1, 82], ['E4', 1, 5, 86], ['D4', 1, 4, 84], ['C4', 1, 3, 82],
          ['G3', 3, 1, 82], ['G3', 0.5, 1, 78], ['G3', 0.5, 1, 78],
          ['G3', 1, 1, 82], ['E4', 1, 5, 86], ['D4', 1, 4, 84], ['C4', 1, 3, 82],
          ['A3', 3, 1, 82], ['A3', 1, 1, 80],
          ['A3', 1, 1, 82], ['F4', 1, 5, 88], ['E4', 1, 4, 86], ['D4', 1, 3, 84],
          ['B3', 4, 2, 84],
          ['G4', 1, 5, 88], ['G4', 1, 5, 88], ['F4', 1, 4, 86], ['D4', 1, 2, 82],
          ['E4', 4, 3, 88],
        ],
      },

      // 8 bars of 4/4 = 32 beats (canonical base Chorus in C4-G4)
      chorus1: {
        label: 'Refren (Jingle Bells)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['F', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['E4', 1, 3], ['E4', 1, 3], ['E4', 2, 3],
          ['E4', 1, 3], ['E4', 1, 3], ['E4', 2, 3],
          ['E4', 1, 3], ['G4', 1, 5], ['C4', 1.5, 1], ['D4', 0.5, 2],
          ['E4', 4, 3],
          ['F4', 1, 4], ['F4', 1, 4], ['F4', 1.5, 4], ['F4', 0.5, 4],
          ['F4', 1, 4], ['E4', 1, 3], ['E4', 1, 3], ['E4', 0.5, 3], ['E4', 0.5, 3],
          ['G4', 1, 5], ['G4', 1, 5], ['F4', 1, 4], ['D4', 1, 2],
          ['C4', 4, 1],
        ],
      },

      // 8 bars of 4/4 = 32 beats (authentic Verse 2: "Bells on bobtail ring")
      verse2: {
        label: 'Zwrotka 2 (Bells on bobtail ring)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C/E', 4],
          ['Am', 4],
          ['F', 4],
          ['Dm7', 4],
          ['C/G', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G4', 1, 1, 86], ['E5', 1, 5, 92], ['D5', 1, 4, 90], ['C5', 1, 3, 88],
          ['G4', 2, 1, 86], ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['E5', 1, 4, 90],
          ['G4', 1, 1, 86], ['E5', 1, 5, 92], ['D5', 1, 4, 90], ['C5', 1, 3, 88],
          ['A4', 2.5, 2, 88], ['A4', 0.5, 2, 86], ['B4', 0.5, 3, 88], ['C5', 0.5, 4, 90],
          ['A4', 1, 1, 88], ['F5', 1, 5, 94], ['E5', 1, 4, 92], ['D5', 1, 3, 90],
          ['G5', 1, 4, 94], ['G5', 1, 4, 94], ['E5', 1, 2, 90], ['G5', 1, 4, 94],
          ['A5', 1, 5, 96], ['G5', 1, 4, 94], ['F5', 1, 3, 92], ['D5', 1, 2, 88],
          ['C5', 3, 1, 92], ['G4', 1, 1, 86],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek zimowy',
        style: 'pop',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['D7', 4],
          ['G7', 4],
          ['Em7', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['A4', 1, 1, 88], ['C5', 1, 2, 90], ['F5', 1.5, 5, 94], ['C5', 0.5, 2, 88],
          ['E5', 1, 4, 92], ['C5', 1, 2, 88], ['G4', 1, 1, 84], ['C5', 1, 2, 88],
          ['D5', 1, 2, 90], ['F#5', 1, 4, 94], ['A5', 1.5, 5, 98], ['F#5', 0.5, 4, 92],
          ['G5', 2, 5, 96], ['D5', 1, 2, 90], ['B4', 1, 1, 86],
          ['E5', 1, 3, 92], ['B4', 1, 1, 86], ['G5', 1.5, 5, 96], ['E5', 0.5, 3, 90],
          ['C5', 1, 2, 90], ['A4', 1, 1, 86], ['E5', 2, 5, 94],
          ['F5', 1, 4, 94], ['D5', 1, 2, 90], ['C5', 1, 1, 88], ['A4', 1, 1, 84],
          ['B4', 1, 2, 90], ['D5', 1, 3, 92], ['G5', 1, 4, 96], ['B5', 1, 5, 98],
        ],
      },

      // 8 bars of 4/4 = 32 beats (stride ragtime solo!)
      solo: {
        label: 'Solo stride (Sleigh Ride)',
        style: 'stride',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 4],
          ['C/E', 4],
          ['D7', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 94], ['C6', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['D#5', 0.5, 2, 88], ['E5', 1, 3, 94],
          ['D5', 0.5, 1, 90], ['G5', 0.5, 3, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 3, 94], ['D5', 0.5, 1, 88], ['F5', 0.5, 2, 92], ['D5', 1, 1, 90],
          ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 88], ['E5', 1, 2, 92],
          ['F5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 88], ['C5', 1, 1, 88],
          ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['A5', 0.5, 5, 98], ['G5', 1, 4, 94],
          ['F#5', 0.5, 3, 94], ['A5', 0.5, 5, 98], ['C6', 0.5, 5, 100], ['A5', 0.5, 4, 96], ['F#5', 0.5, 3, 94], ['D5', 0.5, 1, 88], ['A5', 1, 5, 98],
          ['F5', 0.5, 3, 94], ['D5', 0.5, 2, 90], ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 90], ['D5', 0.5, 3, 92], ['F5', 0.5, 4, 96], ['A5', 1, 5, 98],
          ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 92], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 86], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 92], ['G5', 0.5, 5, 96],
        ],
      },

      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['C', 4],
          ['F', 4],
          ['C', 2], ['Am7', 2],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['E5', 1, 3, 96], ['E5', 1, 3, 96], ['E5', 2, 3, 98],
          ['E5', 1, 3, 96], ['E5', 1, 3, 96], ['E5', 2, 3, 98],
          ['E5', 1, 3, 96], ['G5', 1, 5, 100], ['C5', 1.5, 1, 94], ['D5', 0.5, 2, 92],
          ['E5', 4, 3, 100],
          ['F5', 1, 4, 98], ['F5', 1, 4, 98], ['F5', 1.5, 4, 100], ['F5', 0.5, 4, 96],
          ['F5', 1, 4, 98], ['E5', 1, 3, 96], ['E5', 1, 3, 96], ['E5', 0.5, 3, 94], ['E5', 0.5, 3, 94],
          ['G5', 1, 5, 102], ['G5', 1, 5, 102], ['F5', 1, 4, 98], ['D5', 1, 2, 94],
          ['C5', 4, 1, 104],
        ],
      },

      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Świąteczna koda',
        style: 'pop',
        chords: [
          ['F', 4],
          ['C/E', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['F5', 1, 4, 88], ['A5', 1, 5, 92], ['F5', 2, 4, 88],
          ['E5', 1, 3, 88], ['G5', 1, 5, 90], ['E5', 2, 3, 86],
          ['D5', 1, 2, 84], ['G5', 1, 5, 88], ['F5', 1, 4, 86], ['D5', 1, 2, 82],
          ['C5', 4, 1, 90],
        ],
      },
    },
  },
};
