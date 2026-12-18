/**
 * Bespoke full-length multi-tier piano arrangements (Tiers 1–5) — World Pack 4.
 *
 * Covered song IDs:
 *  - schifrin-mission-impossible  (g-moll, 4/4, spy-tango / jazz)
 *  - hisaishi-howls-moving-castle (g-moll, 3/4, romantic Viennese waltz)
 *  - kondo-super-mario            (C-dur,  4/4, arcade pop / ragtime stride)
 *  - survivor-eye-of-the-tiger    (c-moll, 4/4, 80s arena rock)
 *
 * All parts are authored comfortably inside the Casio LK-280 61-key range (C2–C7, MIDI 36–96),
 * with exact beat parity between `right` melodies and `chords` progressions.
 */

export default {
  'schifrin-mission-impossible': {
    defaultTier: 2,
    style: 'tango',
    tierBpms: { 1: 112, 2: 124, 3: 132, 4: 138, 5: 144 },
    tierDescriptions: {
      1: 'Kultowy 8-taktowy motyw szpiegowski z prostym basem — idealny start w spokojniejszym tempie.',
      2: 'Wstęp budujący napięcie i pełny temat główny z charakterystycznym, pulsującym akompaniamentem.',
      3: 'Rozszerzona aranżacja z wariacją motywu w wyższym rejestrze, dwudźwiękami i tajemniczą kodą.',
      4: 'Pełny utwór filmowy w oryginalnym tempie — wariacja, dynamiczny mostek pościgowy i finał.',
      5: 'Wersja koncertowa z jazzowym solem fortepianowym, oktawowym finałem i bogatą harmonią.',
    },
    parts: {
      // 4 bars = 16 beats (4/4) — stealthy chromatic spy pulse
      intro: {
        label: 'Wstęp – sygnał',
        style: 'tango',
        chords: [
          ['Gm', 4],
          ['Gm', 4],
          ['Cm', 4],
          ['D7', 4],
        ],
        right: [
          ['G4', 1.5, 1, 82, 0.55], ['G4', 0.5, 1, 78, 0.55], ['Bb4', 1, 3, 84, 0.55], ['C5', 1, 4, 86, 0.55],
          ['G4', 1.5, 2, 82, 0.55], ['G4', 0.5, 2, 78, 0.55], ['F4', 1, 1, 80, 0.55], ['F#4', 1, 2, 86, 0.55],
          ['G4', 1.5, 1, 86, 0.6], ['C5', 0.5, 3, 84, 0.55], ['Eb5', 1, 5, 90, 0.6], ['C5', 1, 3, 84, 0.55],
          ['D5', 1.5, 5, 94, 0.65], ['C#5', 0.5, 4, 86, 0.55], ['C5', 1, 3, 88, 0.6], ['A4', 0.5, 1, 82, 0.6], [null, 0.5],
        ],
      },

      // 8 bars = 32 beats (4/4) — sharpened upper-register variation
      verse2: {
        label: 'Motyw główny (wariacja)',
        style: 'tango',
        chords: [
          ['Gm', 4],
          ['Gm7', 4],
          ['Cm', 4],
          ['D7', 4],
          ['Eb', 4],
          ['Cm7', 4],
          ['D7', 4],
          ['Gm', 4],
        ],
        right: [
          ['Bb5', 0.5, 5, 92, 0.6], ['G5', 0.5, 3, 88, 0.6], ['D5', 1.5, 1, 90, 0.7], ['G5', 0.5, 3, 86, 0.6], ['Bb5', 0.5, 5, 92, 0.6], ['A5', 0.5, 4, 88, 0.6],
          ['Bb5', 0.5, 5, 92, 0.6], ['G5', 0.5, 3, 88, 0.6], ['F5', 1.5, 2, 90, 0.7], ['D5', 0.5, 1, 86, 0.6], ['F5', 0.5, 3, 88, 0.6], ['G5', 0.5, 4, 90, 0.6],
          ['Eb5', 0.5, 4, 90, 0.6], ['C5', 0.5, 2, 86, 0.6], ['G4', 1.5, 1, 88, 0.7], ['C5', 0.5, 2, 86, 0.6], ['Eb5', 0.5, 4, 90, 0.6], ['F5', 0.5, 5, 92, 0.6],
          ['F#5', 1, 5, 96, 0.65], ['D5', 0.5, 3, 88, 0.6], ['C5', 0.5, 2, 86, 0.6], ['A4', 1, 1, 90, 0.7], ['D5', 1, 4, 92, 0.6],
          ['G5', 0.5, 5, 94, 0.6], ['Eb5', 0.5, 3, 90, 0.6], ['Bb4', 1.5, 1, 92, 0.75], ['Eb5', 0.5, 2, 88, 0.6], ['G5', 0.5, 4, 92, 0.6], ['Bb5', 0.5, 5, 96, 0.6],
          ['G5', 1, 5, 92, 0.7], ['Eb5', 0.5, 3, 88, 0.6], ['C5', 0.5, 2, 86, 0.6], ['Bb4', 1, 1, 86, 0.7], ['C5', 0.5, 2, 88, 0.6], ['Eb5', 0.5, 3, 90, 0.6],
          ['D5', 0.5, 4, 92, 0.65], ['C5', 0.5, 3, 88, 0.65], ['A4', 0.5, 2, 86, 0.65], ['F#4', 0.5, 1, 88, 0.65], ['A4', 0.5, 2, 90, 0.65], ['C5', 0.5, 3, 92, 0.65], ['Eb5', 0.5, 4, 96, 0.65], ['D5', 0.5, 3, 94, 0.65],
          ['G4', 1.5, 1, 96, 0.65], ['Bb4', 0.5, 2, 92, 0.6], ['D5', 1, 4, 96, 0.65], ['G5', 1, 5, 98, 0.6],
        ],
      },

      // 8 bars = 32 beats (4/4) — dramatic pursuit bridge via iv–bVII–bIII–bVI–V/V–Vsus4–V7
      bridge: {
        label: 'Mostek – pościg',
        style: 'rock',
        chords: [
          ['Cm7', 4],
          ['F7', 4],
          ['Bbmaj7', 4],
          ['Ebmaj7', 4],
          ['Cm', 4],
          ['A7', 4],
          ['Dsus4', 2],
          ['D7', 2],
          ['D7', 4],
        ],
        right: [
          ['G5', 1.5, 5, 94, 0.7], ['Eb5', 0.5, 3, 88, 0.65], ['C5', 1, 2, 90, 0.7], ['Bb4', 0.5, 1, 86, 0.65], ['C5', 0.5, 2, 88, 0.65],
          ['A4', 1.5, 1, 92, 0.7], ['C5', 0.5, 2, 88, 0.65], ['Eb5', 1, 4, 94, 0.7], ['F5', 1, 5, 96, 0.7],
          ['D5', 1.5, 2, 94, 0.7], ['F5', 0.5, 4, 90, 0.65], ['A5', 1, 5, 98, 0.75], ['F5', 1, 3, 92, 0.7],
          ['G5', 1.5, 5, 96, 0.7], ['D5', 0.5, 3, 90, 0.65], ['Bb4', 1, 1, 90, 0.7], ['D5', 0.5, 3, 90, 0.65], ['F5', 0.5, 4, 94, 0.65],
          ['Eb5', 1, 3, 96, 0.7], ['G5', 1, 5, 100, 0.7], ['F5', 0.5, 4, 94, 0.65], ['Eb5', 0.5, 3, 92, 0.65], ['D5', 0.5, 2, 90, 0.65], ['C5', 0.5, 1, 90, 0.65],
          ['C#5', 1, 2, 96, 0.7], ['E5', 1, 3, 98, 0.7], ['G5', 1, 5, 102, 0.7], ['E5', 0.5, 3, 94, 0.65], ['C#5', 0.5, 2, 94, 0.65],
          ['G5', 1.5, 5, 102, 0.75], ['D5', 0.5, 2, 94, 0.65], ['F#5', 1.5, 4, 104, 0.75], ['D5', 0.5, 2, 96, 0.65],
          ['A5', 1, 5, 104, 0.7], ['F#5', 0.5, 4, 98, 0.65], ['D5', 0.5, 2, 94, 0.65], ['C5', 0.5, 1, 94, 0.65], ['D5', 0.5, 2, 96, 0.65], ['F#5', 0.5, 4, 102, 0.65], ['A5', 0.5, 5, 106, 0.65],
        ],
      },

      // 8 bars = 32 beats (4/4) — Lalo Schifrin hard-bop / Latin-jazz piano solo
      solo: {
        label: 'Solo fortepianowe',
        style: 'tango',
        chords: [
          ['Gm7', 4],
          ['C7', 4],
          ['Gm7', 4],
          ['A7', 4],
          ['Cm7', 4],
          ['F#dim', 4],
          ['Gm', 2],
          ['D7', 2],
          ['Gm', 4],
        ],
        right: [
          ['G4', 0.5, 1, 92, 0.7], ['Bb4', 0.5, 2, 90, 0.7], ['D5', 0.5, 3, 92, 0.7], ['F5', 0.5, 5, 96, 0.7], ['E5', 0.5, 4, 92, 0.7], ['D5', 0.5, 3, 90, 0.7], ['C#5', 0.5, 2, 90, 0.7], ['D5', 0.5, 3, 94, 0.7],
          ['E5', 0.5, 3, 94, 0.7], ['G5', 0.5, 5, 96, 0.7], ['F5', 0.5, 4, 92, 0.7], ['E5', 0.5, 3, 90, 0.7], ['Bb4', 0.5, 1, 88, 0.7], ['C5', 0.5, 2, 90, 0.7], ['E5', 0.5, 4, 94, 0.7], ['G5', 0.5, 5, 98, 0.7],
          ['Bb5', 0.5, 5, 98, 0.7], ['A5', 0.5, 4, 94, 0.7], ['G5', 0.5, 3, 92, 0.7], ['F5', 0.5, 2, 90, 0.7], ['D5', 0.5, 1, 88, 0.7], ['F5', 0.5, 2, 92, 0.7], ['G5', 0.5, 3, 96, 0.7], ['Bb5', 0.5, 5, 100, 0.7],
          ['A5', 0.5, 4, 96, 0.7], ['G5', 0.5, 3, 92, 0.7], ['E5', 0.5, 2, 90, 0.7], ['C#5', 0.5, 1, 90, 0.7], ['E5', 0.5, 2, 92, 0.7], ['G5', 0.5, 3, 96, 0.7], ['Bb5', 0.5, 5, 100, 0.7], ['A5', 0.5, 4, 96, 0.7],
          ['G5', 0.5, 4, 94, 0.7], ['Eb5', 0.5, 2, 90, 0.7], ['C5', 0.5, 1, 88, 0.7], ['Eb5', 0.5, 2, 92, 0.7], ['G5', 0.5, 3, 94, 0.7], ['Bb5', 0.5, 5, 98, 0.7], ['A5', 0.5, 4, 94, 0.7], ['G5', 0.5, 3, 92, 0.7],
          ['F#5', 0.5, 1, 94, 0.7], ['A5', 0.5, 2, 96, 0.7], ['C6', 0.5, 3, 98, 0.7], ['Eb6', 0.5, 5, 104, 0.7], ['C6', 0.5, 3, 96, 0.7], ['A5', 0.5, 2, 94, 0.7], ['F#5', 0.5, 1, 92, 0.7], ['Eb5', 0.5, 2, 90, 0.7],
          ['D5', 0.5, 1, 94, 0.7], ['G5', 0.5, 3, 96, 0.7], ['Bb5', 0.5, 5, 100, 0.7], ['G5', 0.5, 3, 94, 0.7], ['F#5', 0.5, 2, 96, 0.7], ['A5', 0.5, 4, 98, 0.7], ['C6', 0.5, 5, 102, 0.7], ['A5', 0.5, 3, 96, 0.7],
          ['G5', 1.5, 3, 100, 0.7], ['D5', 0.5, 1, 92, 0.65], ['Bb5', 1, 5, 104, 0.65], ['G5', 1, 3, 98, 0.6],
        ],
      },

      // 8 bars = 32 beats (4/4) — soaring high-register climax
      chorusFinal: {
        label: 'Finał szpiegowski',
        style: 'tango',
        chords: [
          ['Gm', 4],
          ['Gm', 4],
          ['Cm', 4],
          ['D7', 4],
          ['Gm', 4],
          ['Eb', 4],
          ['D7', 4],
          ['Gm', 4],
        ],
        right: [
          ['Bb5', 0.5, 5, 102, 0.65], ['G5', 0.5, 3, 96, 0.65], ['D5', 2, 1, 100, 0.75], ['G5', 0.5, 3, 96, 0.65], ['Bb5', 0.5, 5, 102, 0.65],
          ['Bb5', 0.5, 5, 102, 0.65], ['G5', 0.5, 3, 96, 0.65], ['C#5', 2, 1, 100, 0.75], ['D5', 0.5, 2, 96, 0.65], ['G5', 0.5, 3, 100, 0.65],
          ['C6', 0.5, 5, 104, 0.65], ['G5', 0.5, 3, 98, 0.65], ['Eb5', 2, 2, 100, 0.75], ['D5', 0.5, 1, 94, 0.65], ['Eb5', 0.5, 2, 98, 0.65],
          ['F#5', 1, 2, 102, 0.7], ['A5', 1, 3, 104, 0.7], ['C6', 1, 4, 106, 0.7], ['D6', 1, 5, 110, 0.7],
          ['D6', 0.5, 5, 106, 0.65], ['Bb5', 0.5, 3, 100, 0.65], ['G5', 2, 1, 104, 0.75], ['Bb5', 0.5, 3, 100, 0.65], ['D6', 0.5, 5, 106, 0.65],
          ['Eb6', 0.5, 5, 108, 0.65], ['Bb5', 0.5, 3, 100, 0.65], ['G5', 2, 1, 104, 0.75], ['G5', 0.5, 2, 98, 0.65], ['Bb5', 0.5, 3, 102, 0.65],
          ['D6', 1, 4, 106, 0.7], ['C6', 1, 3, 104, 0.7], ['F#6', 1, 5, 110, 0.7], ['D6', 1, 4, 106, 0.7],
          ['G6', 2, 5, 112, 0.85], ['D6', 1, 3, 102, 0.7], ['G6', 1, 5, 114, 0.65],
        ],
      },

      // 4 bars = 16 beats (4/4) — crisp espionage stinger coda
      outro: {
        label: 'Koda – misja wykonana',
        style: 'tango',
        chords: [
          ['Cm', 4],
          ['D7', 4],
          ['Gm', 2],
          ['D7', 2],
          ['Gm', 4],
        ],
        right: [
          ['C6', 0.5, 5, 96, 0.65], ['G5', 0.5, 3, 92, 0.65], ['Eb5', 2, 3, 94, 0.75], ['D5', 0.5, 2, 88, 0.65], ['C5', 0.5, 1, 88, 0.65],
          ['D5', 1.5, 4, 96, 0.7], ['C5', 0.5, 3, 90, 0.65], ['A4', 1, 2, 90, 0.65], ['F#4', 1, 1, 92, 0.65],
          ['G4', 1, 1, 92, 0.6], ['Bb4', 1, 2, 94, 0.6], ['D5', 1, 4, 98, 0.6], ['F#5', 1, 5, 102, 0.55],
          ['G5', 1.5, 5, 108, 0.55], [null, 0.5], ['G4', 2, 1, 112, 0.85],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Motyw szpiegowski', intensity: 0 },
        { part: 'base2', label: 'Rozwinięcie', intensity: 0 },
      ],
      2: [
        { part: 'intro', label: 'Wstęp – sygnał', intensity: 0 },
        { part: 'base1', label: 'Motyw szpiegowski', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp – sygnał', intensity: 0 },
        { part: 'base1', label: 'Motyw szpiegowski', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie', intensity: 1 },
        { part: 'verse2', label: 'Motyw główny (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda – misja wykonana', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp – sygnał', intensity: 0 },
        { part: 'base1', label: 'Motyw szpiegowski', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie', intensity: 2 },
        { part: 'verse2', label: 'Motyw główny (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Powrót tematu', intensity: 2 },
        { part: 'bridge', label: 'Mostek – pościg', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał szpiegowski', intensity: 3 },
        { part: 'outro', label: 'Koda – misja wykonana', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Motyw szpiegowski', intensity: 1 },
        { part: 'base2', label: 'Rozwinięcie', intensity: 2 },
        { part: 'verse2', label: 'Motyw główny (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Powrót tematu', intensity: 2 },
        { part: 'bridge', label: 'Mostek – pościg', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },

  'hisaishi-howls-moving-castle': {
    defaultTier: 3,
    style: 'waltz',
    tierBpms: { 1: 108, 2: 120, 3: 130, 4: 138, 5: 144 },
    tierDescriptions: {
      1: 'Liryczny pierwszy temat walca z prostym basem na raz — spokojne poznanie melodii w 3/4.',
      2: 'Oba główne tematy walca (A i B) z klasycznym, kołyszącym akompaniamentem walcowym.',
      3: 'Rozszerzona wersja z pozytywkowym wstępem, zdobioną wariacją tematu A i delikatną kodą.',
      4: 'Pełny romantyczny walc z modulującym mostkiem, bogatymi akordami i podniosłym finałem.',
      5: 'Wersja koncertowa z epizodem w B-dur, wirtuozowskim solem ósemkowym i oktawową kulminacją.',
    },
    parts: {
      // 8 bars = 24 beats (3/4) — nostalgic music-box lament-bass intro
      intro: {
        label: 'Wstęp – pozytywka',
        style: 'waltz',
        chords: [
          ['Gm', 3],
          ['D/F#', 3],
          ['F', 3],
          ['C/E', 3],
          ['Eb', 3],
          ['Cm', 3],
          ['Dsus4', 3],
          ['D7', 3],
        ],
        right: [
          ['D5', 1, 1, 76, 0.9], ['G5', 1, 3, 80, 0.9], ['Bb5', 1, 5, 84, 0.92],
          ['A5', 2, 4, 82, 0.94], ['F#5', 1, 2, 76, 0.9],
          ['A5', 1, 5, 82, 0.9], ['F5', 1, 3, 78, 0.9], ['C5', 1, 1, 74, 0.9],
          ['G5', 2, 4, 80, 0.94], ['E5', 1, 2, 74, 0.9],
          ['G5', 1, 5, 80, 0.9], ['Eb5', 1, 3, 76, 0.9], ['Bb4', 1, 1, 72, 0.9],
          ['Eb5', 1, 4, 78, 0.9], ['C5', 1, 2, 74, 0.9], ['G4', 1, 1, 72, 0.9],
          ['A4', 1, 1, 78, 0.9], ['D5', 1, 3, 82, 0.9], ['G5', 1, 5, 86, 0.92],
          ['F#5', 2, 4, 84, 0.94], ['D5', 1, 2, 78, 0.9],
        ],
      },

      // 8 bars = 24 beats (3/4) — ornamented carousel variation over circle of fifths
      verse2: {
        label: 'Temat walca A (wariacja)',
        style: 'waltz',
        chords: [
          ['Gm', 3],
          ['Gm7', 3],
          ['Cm7', 3],
          ['F7', 3],
          ['Bbmaj7', 3],
          ['Ebmaj7', 3],
          ['D7', 3],
          ['Gm', 3],
        ],
        right: [
          ['D5', 0.5, 1, 86, 0.88], ['G5', 0.5, 2, 88, 0.88], ['Bb5', 1, 4, 92, 0.9], ['A5', 0.5, 3, 88, 0.88], ['G5', 0.5, 2, 86, 0.88],
          ['F5', 1.5, 2, 88, 0.92], ['G5', 0.5, 3, 86, 0.88], ['Bb5', 1, 5, 92, 0.9],
          ['G5', 0.5, 5, 90, 0.88], ['F5', 0.5, 4, 86, 0.88], ['Eb5', 1, 3, 88, 0.9], ['D5', 0.5, 2, 84, 0.88], ['C5', 0.5, 1, 82, 0.88],
          ['A4', 1, 1, 84, 0.9], ['C5', 0.5, 2, 84, 0.88], ['Eb5', 0.5, 3, 86, 0.88], ['F5', 0.5, 4, 88, 0.88], ['A5', 0.5, 5, 92, 0.88],
          ['A5', 1, 5, 94, 0.9], ['F5', 1, 3, 88, 0.9], ['D5', 0.5, 1, 84, 0.88], ['F5', 0.5, 2, 86, 0.88],
          ['G5', 1.5, 4, 92, 0.92], ['F5', 0.5, 3, 88, 0.88], ['Eb5', 0.5, 2, 86, 0.88], ['D5', 0.5, 1, 84, 0.88],
          ['C5', 0.5, 1, 86, 0.88], ['D5', 0.5, 2, 88, 0.88], ['F#5', 0.5, 3, 90, 0.88], ['A5', 0.5, 4, 94, 0.88], ['C6', 0.5, 5, 98, 0.88], ['A5', 0.5, 4, 92, 0.88],
          ['Bb5', 1, 5, 96, 0.92], ['G5', 1, 3, 90, 0.9], ['D5', 1, 1, 86, 0.9],
        ],
      },

      // 8 bars = 24 beats (3/4) — warm cantabile episode in relative Bb major (for Tier 5)
      interlude: {
        label: 'Epizod w B-dur',
        style: 'waltz',
        chords: [
          ['Bb', 3],
          ['F/A', 3],
          ['Gm', 3],
          ['Eb', 3],
          ['Cm', 3],
          ['F7', 3],
          ['Bb', 3],
          ['D7', 3],
        ],
        right: [
          ['F5', 1, 2, 86, 0.92], ['Bb5', 1, 4, 90, 0.92], ['D6', 1, 5, 94, 0.94],
          ['C6', 2, 4, 92, 0.95], ['A5', 1, 2, 86, 0.92],
          ['Bb5', 1, 4, 90, 0.92], ['G5', 1, 2, 86, 0.92], ['D5', 1, 1, 82, 0.92],
          ['G5', 2, 4, 88, 0.95], ['F5', 0.5, 3, 84, 0.88], ['Eb5', 0.5, 2, 82, 0.88],
          ['Eb5', 1, 2, 86, 0.92], ['G5', 1, 3, 90, 0.92], ['C6', 1, 5, 94, 0.94],
          ['A5', 2, 4, 92, 0.95], ['F5', 0.5, 2, 86, 0.88], ['A5', 0.5, 4, 90, 0.88],
          ['Bb5', 2, 5, 94, 0.95], ['F5', 1, 2, 86, 0.92],
          ['F#5', 1, 2, 90, 0.92], ['A5', 1, 3, 94, 0.92], ['C6', 1, 5, 98, 0.94],
        ],
      },

      // 8 bars = 24 beats (3/4) — luminous romantic lift soaring above the clouds
      bridge: {
        label: 'Mostek – taniec w chmurach',
        style: 'waltz',
        chords: [
          ['Ebmaj7', 3],
          ['F7', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['Cm7', 3],
          ['A7', 3],
          ['Dsus4', 3],
          ['D7', 3],
        ],
        right: [
          ['Bb4', 1, 1, 88, 0.92], ['D5', 1, 2, 92, 0.92], ['G5', 1, 5, 96, 0.94],
          ['F5', 2, 4, 94, 0.95], ['Eb5', 0.5, 3, 88, 0.88], ['C5', 0.5, 1, 86, 0.88],
          ['F5', 1, 3, 92, 0.92], ['A5', 1, 5, 98, 0.92], ['G5', 0.5, 4, 94, 0.88], ['F5', 0.5, 3, 92, 0.88],
          ['B5', 1.5, 5, 100, 0.94], ['A5', 0.5, 4, 94, 0.88], ['G5', 0.5, 3, 92, 0.88], ['F5', 0.5, 2, 90, 0.88],
          ['Eb5', 1, 2, 92, 0.92], ['G5', 1, 4, 96, 0.92], ['C6', 1, 5, 102, 0.94],
          ['C#6', 1.5, 5, 102, 0.94], ['Bb5', 0.5, 4, 96, 0.88], ['A5', 0.5, 3, 94, 0.88], ['G5', 0.5, 2, 92, 0.88],
          ['G5', 1, 3, 96, 0.92], ['A5', 1, 4, 100, 0.92], ['D6', 1, 5, 104, 0.94],
          ['C6', 1, 4, 100, 0.92], ['A5', 1, 3, 96, 0.92], ['F#5', 1, 2, 94, 0.92],
        ],
      },

      // 8 bars = 24 beats (3/4) — glittering Chopin-esque spinning arpeggio solo
      solo: {
        label: 'Wirtuozowska wariacja walca',
        style: 'waltz',
        chords: [
          ['Gm', 3],
          ['D/F#', 3],
          ['Eb', 3],
          ['D7', 3],
          ['Cm7', 3],
          ['F#dim', 3],
          ['Gm', 3],
          ['D7', 3],
        ],
        right: [
          ['G4', 0.5, 1, 90, 0.88], ['Bb4', 0.5, 2, 92, 0.88], ['D5', 0.5, 3, 94, 0.88], ['G5', 0.5, 1, 96, 0.88], ['Bb5', 0.5, 2, 98, 0.88], ['D6', 0.5, 4, 102, 0.88],
          ['F#6', 0.5, 5, 104, 0.88], ['D6', 0.5, 4, 100, 0.88], ['C6', 0.5, 3, 96, 0.88], ['A5', 0.5, 2, 94, 0.88], ['F#5', 0.5, 1, 92, 0.88], ['A5', 0.5, 2, 94, 0.88],
          ['G5', 0.5, 1, 94, 0.88], ['Bb5', 0.5, 2, 96, 0.88], ['Eb6', 0.5, 4, 100, 0.88], ['G6', 0.5, 5, 106, 0.88], ['Eb6', 0.5, 4, 100, 0.88], ['Bb5', 0.5, 2, 96, 0.88],
          ['A5', 0.5, 1, 94, 0.88], ['C6', 0.5, 2, 96, 0.88], ['F#6', 0.5, 5, 104, 0.88], ['D6', 0.5, 3, 98, 0.88], ['C6', 0.5, 2, 96, 0.88], ['A5', 0.5, 1, 92, 0.88],
          ['C5', 0.5, 1, 92, 0.88], ['Eb5', 0.5, 2, 94, 0.88], ['G5', 0.5, 3, 96, 0.88], ['Bb5', 0.5, 4, 98, 0.88], ['Eb6', 0.5, 5, 102, 0.88], ['C6', 0.5, 3, 96, 0.88],
          ['Eb6', 0.5, 5, 102, 0.88], ['C6', 0.5, 4, 98, 0.88], ['A5', 0.5, 3, 96, 0.88], ['F#5', 0.5, 1, 94, 0.88], ['A5', 0.5, 2, 96, 0.88], ['C6', 0.5, 4, 100, 0.88],
          ['D6', 0.5, 4, 102, 0.88], ['Bb5', 0.5, 2, 96, 0.88], ['G5', 0.5, 1, 94, 0.88], ['Bb5', 0.5, 2, 96, 0.88], ['D6', 0.5, 3, 100, 0.88], ['G6', 0.5, 5, 106, 0.88],
          ['F#6', 1, 5, 106, 0.92], ['D6', 0.5, 3, 100, 0.88], ['C6', 0.5, 2, 96, 0.88], ['A5', 0.5, 1, 94, 0.88], ['F#5', 0.5, 2, 92, 0.88],
        ],
      },

      // 8 bars = 24 beats (3/4) — grand soaring climax of Theme B
      chorusFinal: {
        label: 'Finałowy walc',
        style: 'waltz',
        chords: [
          ['Gm', 3],
          ['Eb', 3],
          ['Cm7', 3],
          ['Bb/D', 3],
          ['Eb', 3],
          ['Gm', 3],
          ['D7', 3],
          ['Gm', 3],
        ],
        right: [
          ['G5', 1, 1, 98, 0.94], ['Bb5', 1, 2, 102, 0.94], ['D6', 1, 4, 106, 0.95],
          ['G6', 2, 5, 112, 0.96], ['F6', 1, 4, 106, 0.94],
          ['Eb6', 1, 3, 104, 0.94], ['D6', 1, 2, 102, 0.94], ['C6', 1, 1, 100, 0.94],
          ['D6', 2, 4, 106, 0.96], ['Bb5', 1, 2, 100, 0.94],
          ['C6', 1, 3, 102, 0.94], ['Bb5', 1, 2, 100, 0.94], ['G5', 1, 1, 98, 0.94],
          ['D6', 2, 4, 106, 0.96], ['Bb5', 1, 2, 100, 0.94],
          ['A5', 1, 2, 102, 0.94], ['F#6', 1, 5, 112, 0.95], ['D6', 1, 3, 106, 0.94],
          ['G6', 3, 5, 112, 0.96],
        ],
      },

      // 8 bars = 24 beats (3/4) — fading carousel music-box coda
      outro: {
        label: 'Koda – pozytywka',
        style: 'waltz',
        chords: [
          ['Cm', 3],
          ['Gm', 3],
          ['Ebmaj7', 3],
          ['D7', 3],
          ['Gm', 3],
          ['D/F#', 3],
          ['Gm', 3],
          ['Gm', 3],
        ],
        right: [
          ['Eb6', 1, 5, 86, 0.94], ['C6', 1, 3, 82, 0.94], ['G5', 1, 1, 78, 0.94],
          ['D6', 2, 4, 84, 0.96], ['Bb5', 1, 2, 78, 0.94],
          ['D6', 1, 4, 82, 0.94], ['Bb5', 1, 2, 78, 0.94], ['G5', 1, 1, 74, 0.94],
          ['A5', 2, 3, 80, 0.96], ['F#5', 1, 1, 74, 0.94],
          ['D5', 1, 1, 74, 0.94], ['G5', 1, 2, 78, 0.94], ['Bb5', 1, 4, 82, 0.94],
          ['A5', 2, 3, 78, 0.96], ['F#5', 1, 1, 72, 0.94],
          ['G5', 1, 1, 74, 0.94], ['Bb5', 1, 2, 76, 0.94], ['D6', 1, 4, 80, 0.94],
          ['G6', 3, 5, 76, 0.98],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Temat walca A (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Temat walca A', intensity: 1 },
        { part: 'base2', label: 'Temat walca B', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp – pozytywka', intensity: 0 },
        { part: 'base1', label: 'Temat walca A', intensity: 1 },
        { part: 'base2', label: 'Temat walca B', intensity: 1 },
        { part: 'verse2', label: 'Temat walca A (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda – pozytywka', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp – pozytywka', intensity: 0 },
        { part: 'base1', label: 'Temat walca A', intensity: 1 },
        { part: 'base2', label: 'Temat walca B', intensity: 2 },
        { part: 'verse2', label: 'Temat walca A (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Powrót tematu B', intensity: 2 },
        { part: 'bridge', label: 'Mostek – taniec w chmurach', intensity: 2 },
        { part: 'chorusFinal', label: 'Finałowy walc', intensity: 3 },
        { part: 'outro', label: 'Koda – pozytywka', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 0 },
        { part: 'base1', label: 'Temat walca A', intensity: 1 },
        { part: 'base2', label: 'Temat walca B', intensity: 2 },
        { part: 'interlude', label: 'Epizod w B-dur', intensity: 2 },
        { part: 'verse2', label: 'Temat walca A (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Powrót tematu B', intensity: 2 },
        { part: 'bridge', label: 'Mostek – taniec w chmurach', intensity: 2 },
        { part: 'solo', label: 'Wirtuozowska wariacja walca', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },

  'kondo-super-mario': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 112, 2: 126, 3: 138, 4: 148, 5: 156 },
    tierDescriptions: {
      1: 'Kultowe intro i temat główny z prostym basem — lekkie tempo do opanowania synkop.',
      2: 'Radosny prolog i oba główne motywy ze sprężystym akompaniamentem w stylu arcade.',
      3: 'Rozszerzona aranżacja z sekcją B, chromatycznymi zwrotami i fanfarą ukończenia poziomu.',
      4: 'Pełny utwór w żwawym tempie — bonusowy mostek jazzowy, bogate akordy i radosny finał.',
      5: 'Wersja koncertowa z wirtuozowskim solem ragtime (stride) i brawurowym finałem w oktawach.',
    },
    parts: {
      // 4 bars = 16 beats (4/4) — bright arcade ragtime curtain-raiser
      intro: {
        label: 'Prolog – Start gry',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['D7', 4],
          ['G7', 4],
        ],
        right: [
          ['C5', 0.5, 1, 86, 0.6], ['E5', 0.5, 2, 86, 0.6], ['G5', 1, 4, 92, 0.6], ['C6', 1, 5, 96, 0.6], ['G5', 1, 3, 88, 0.6],
          ['A5', 0.5, 4, 90, 0.6], ['F5', 0.5, 2, 86, 0.6], ['C5', 1, 1, 86, 0.6], ['F5', 0.5, 2, 88, 0.6], ['A5', 0.5, 4, 92, 0.6], ['C6', 1, 5, 94, 0.6],
          ['B5', 0.5, 5, 92, 0.6], ['A5', 0.5, 4, 88, 0.6], ['F#5', 1, 2, 90, 0.6], ['A5', 0.5, 4, 90, 0.6], ['D6', 1.5, 5, 96, 0.6],
          ['B5', 1, 5, 96, 0.55], ['G5', 0.5, 3, 90, 0.55], ['F5', 0.5, 2, 88, 0.55], ['D5', 1, 1, 90, 0.55], ['G5', 1, 4, 98, 0.5],
        ],
      },

      // 8 bars = 32 beats (4/4) — bouncy Section B with signature bVI–bVII–I cadence
      verse2: {
        label: 'Sekcja B – skoki po platformach',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['Ab', 2],
          ['Bb', 2],
          ['C', 4],
        ],
        right: [
          ['G5', 0.5, 5, 92, 0.55], ['F#5', 0.5, 4, 88, 0.55], ['F5', 0.5, 3, 90, 0.55], ['Eb5', 1, 2, 92, 0.55], ['E5', 1.5, 3, 94, 0.65],
          ['A4', 0.5, 1, 86, 0.6], ['C5', 0.5, 2, 88, 0.6], ['F5', 1, 4, 92, 0.6], ['C5', 0.5, 2, 86, 0.6], ['F5', 0.5, 4, 90, 0.6], ['G5', 1, 5, 94, 0.6],
          ['G5', 0.5, 5, 92, 0.55], ['F#5', 0.5, 4, 88, 0.55], ['F5', 0.5, 3, 90, 0.55], ['Eb5', 1, 2, 92, 0.55], ['E5', 0.5, 3, 92, 0.55], ['C6', 1, 5, 98, 0.55],
          ['C6', 0.5, 5, 96, 0.5], ['C6', 1, 5, 98, 0.55], ['B5', 0.5, 4, 92, 0.55], ['G5', 1, 3, 90, 0.55], ['D5', 1, 1, 86, 0.55],
          ['G5', 0.5, 5, 92, 0.55], ['F#5', 0.5, 4, 88, 0.55], ['F5', 0.5, 3, 90, 0.55], ['Eb5', 1, 2, 92, 0.55], ['E5', 1.5, 3, 94, 0.65],
          ['A5', 1, 5, 94, 0.6], ['G5', 0.5, 4, 90, 0.55], ['F5', 0.5, 3, 90, 0.55], ['D5', 1, 2, 88, 0.6], ['C5', 1, 1, 86, 0.6],
          ['Eb5', 1.5, 3, 94, 0.65], ['C5', 0.5, 1, 88, 0.6], ['D5', 1.5, 2, 96, 0.65], ['F5', 0.5, 4, 92, 0.6],
          ['E5', 1, 3, 96, 0.6], ['C5', 1, 1, 92, 0.6], ['G5', 1, 5, 96, 0.6], ['C5', 1, 1, 94, 0.6],
        ],
      },

      // 8 bars = 32 beats (4/4) — breezy Latin-fusion / Overworld bridge
      bridge: {
        label: 'Mostek – bonusowy świat',
        style: 'pop',
        chords: [
          ['C7', 4],
          ['Fmaj7', 4],
          ['Fm7', 4],
          ['Em7', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['D7', 4],
          ['G7', 4],
        ],
        right: [
          ['G4', 0.5, 1, 90, 0.65], ['C5', 0.5, 2, 90, 0.65], ['E5', 1, 3, 94, 0.65], ['Bb5', 1, 5, 98, 0.65], ['G5', 0.5, 4, 92, 0.65], ['E5', 0.5, 2, 90, 0.65],
          ['A5', 1.5, 5, 96, 0.7], ['G5', 0.5, 4, 92, 0.65], ['F5', 1, 3, 92, 0.65], ['E5', 0.5, 2, 88, 0.65], ['C5', 0.5, 1, 88, 0.65],
          ['Ab5', 1.5, 5, 96, 0.7], ['G5', 0.5, 4, 92, 0.65], ['F5', 1, 3, 92, 0.65], ['Eb5', 0.5, 2, 88, 0.65], ['C5', 0.5, 1, 88, 0.65],
          ['G5', 1.5, 5, 94, 0.7], ['E5', 0.5, 3, 90, 0.65], ['D5', 1, 2, 90, 0.65], ['B4', 1, 1, 88, 0.65],
          ['C#5', 0.5, 2, 92, 0.65], ['E5', 0.5, 3, 94, 0.65], ['G5', 1, 4, 96, 0.65], ['A5', 1, 5, 100, 0.65], ['G5', 0.5, 4, 94, 0.65], ['E5', 0.5, 2, 92, 0.65],
          ['F5', 1, 3, 94, 0.65], ['D5', 0.5, 1, 90, 0.65], ['A5', 1, 5, 98, 0.65], ['G5', 0.5, 4, 94, 0.65], ['F5', 1, 3, 92, 0.65],
          ['F#5', 1, 2, 96, 0.65], ['A5', 0.5, 3, 94, 0.65], ['C6', 1, 5, 100, 0.65], ['A5', 0.5, 3, 94, 0.65], ['F#5', 1, 2, 94, 0.65],
          ['G5', 0.5, 2, 94, 0.65], ['B5', 0.5, 3, 96, 0.65], ['D6', 1, 5, 102, 0.65], ['F5', 0.5, 1, 92, 0.65], ['G5', 0.5, 2, 94, 0.65], ['B5', 1, 4, 100, 0.65],
        ],
      },

      // 8 bars = 32 beats (4/4) — sparkling ragtime-stride solo (Super Star energy)
      solo: {
        label: 'Solo ragtime',
        style: 'stride',
        chords: [
          ['C', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['E7', 4],
          ['Am', 4],
          ['Ab', 2],
          ['Bb', 2],
          ['G7', 4],
        ],
        right: [
          ['E5', 0.5, 1, 94, 0.65], ['G5', 0.5, 2, 94, 0.65], ['C6', 0.5, 4, 98, 0.65], ['E6', 0.5, 5, 102, 0.65], ['D6', 0.5, 4, 98, 0.65], ['C6', 0.5, 3, 96, 0.65], ['A5', 0.5, 2, 94, 0.65], ['G5', 0.5, 1, 92, 0.65],
          ['C#6', 0.5, 4, 98, 0.65], ['A5', 0.5, 2, 94, 0.65], ['G5', 0.5, 1, 92, 0.65], ['A5', 0.5, 2, 94, 0.65], ['C#6', 0.5, 4, 98, 0.65], ['E6', 0.5, 5, 104, 0.65], ['D6', 0.5, 4, 98, 0.65], ['C#6', 0.5, 3, 96, 0.65],
          ['D6', 0.5, 5, 100, 0.65], ['C6', 0.5, 4, 96, 0.65], ['A5', 0.5, 2, 94, 0.65], ['F5', 0.5, 1, 92, 0.65], ['A5', 0.5, 2, 94, 0.65], ['C6', 0.5, 3, 98, 0.65], ['D6', 0.5, 4, 100, 0.65], ['F6', 0.5, 5, 104, 0.65],
          ['E6', 0.5, 5, 102, 0.65], ['D6', 0.5, 4, 98, 0.65], ['B5', 0.5, 3, 96, 0.65], ['G5', 0.5, 2, 94, 0.65], ['F5', 0.5, 1, 92, 0.65], ['G5', 0.5, 2, 94, 0.65], ['B5', 0.5, 3, 98, 0.65], ['D6', 0.5, 5, 102, 0.65],
          ['G#5', 0.5, 1, 94, 0.65], ['B5', 0.5, 2, 96, 0.65], ['D6', 0.5, 4, 100, 0.65], ['E6', 0.5, 5, 104, 0.65], ['D6', 0.5, 4, 98, 0.65], ['B5', 0.5, 2, 96, 0.65], ['G#5', 0.5, 1, 94, 0.65], ['B5', 0.5, 2, 96, 0.65],
          ['C6', 0.5, 3, 98, 0.65], ['A5', 0.5, 2, 94, 0.65], ['E5', 0.5, 1, 92, 0.65], ['A5', 0.5, 2, 94, 0.65], ['C6', 0.5, 3, 98, 0.65], ['E6', 0.5, 5, 104, 0.65], ['D6', 0.5, 4, 98, 0.65], ['C6', 0.5, 3, 96, 0.65],
          ['Ab5', 0.5, 1, 96, 0.65], ['C6', 0.5, 2, 98, 0.65], ['Eb6', 0.5, 4, 102, 0.65], ['C6', 0.5, 2, 96, 0.65], ['Bb5', 0.5, 1, 98, 0.65], ['D6', 0.5, 3, 100, 0.65], ['F6', 0.5, 5, 106, 0.65], ['D6', 0.5, 3, 98, 0.65],
          ['G6', 0.5, 5, 108, 0.65], ['F6', 0.5, 4, 104, 0.65], ['D6', 0.5, 3, 100, 0.65], ['B5', 0.5, 2, 96, 0.65], ['G5', 0.5, 1, 94, 0.65], ['B5', 0.5, 2, 98, 0.65], ['D6', 0.5, 3, 102, 0.65], ['F6', 0.5, 5, 106, 0.65],
        ],
      },

      // 8 bars = 32 beats (4/4) — triumphant high-register main theme finale
      chorusFinal: {
        label: 'Finał – wyścig do flagi',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['C', 4],
          ['D7', 4],
          ['Ab', 2],
          ['Bb', 2],
          ['C', 4],
        ],
        right: [
          ['E6', 0.5, 4, 102, 0.55], ['E6', 1, 4, 104, 0.55], ['E6', 1, 4, 104, 0.55], ['C6', 0.5, 2, 98, 0.55], ['E6', 1, 4, 106, 0.6],
          ['G6', 2, 5, 110, 0.65], ['G5', 1, 1, 100, 0.6], ['B5', 1, 3, 102, 0.6],
          ['C6', 1.5, 4, 106, 0.7], ['G5', 1.5, 2, 100, 0.7], ['E5', 1, 1, 98, 0.65],
          ['A5', 1, 2, 102, 0.65], ['B5', 1, 4, 104, 0.65], ['Bb5', 0.5, 3, 100, 0.6], ['A5', 1.5, 2, 102, 0.7],
          ['G5', 1, 1, 102, 0.65], ['E6', 1, 4, 108, 0.65], ['G6', 1, 5, 112, 0.65], ['E6', 1, 4, 106, 0.65],
          ['F#6', 1, 5, 108, 0.65], ['D6', 1, 3, 104, 0.65], ['C6', 1, 2, 102, 0.65], ['A5', 1, 1, 100, 0.65],
          ['C6', 1, 3, 104, 0.65], ['Eb6', 1, 4, 108, 0.65], ['D6', 1, 3, 106, 0.65], ['F6', 1, 5, 110, 0.65],
          ['E6', 1, 3, 108, 0.65], ['G6', 1, 5, 112, 0.65], ['E6', 1, 3, 106, 0.65], ['C6', 1, 1, 108, 0.65],
        ],
      },

      // 4 bars = 16 beats (4/4) — jubilant level-clear fanfare coda
      outro: {
        label: 'Koda – Poziom ukończony',
        style: 'pop',
        chords: [
          ['C', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['C', 4],
        ],
        right: [
          ['G4', 0.5, 1, 92, 0.7], ['C5', 0.5, 2, 94, 0.7], ['E5', 0.5, 3, 96, 0.7], ['G5', 0.5, 1, 98, 0.7], ['C6', 0.5, 3, 102, 0.7], ['E6', 0.5, 5, 106, 0.7], ['G5', 0.5, 2, 96, 0.7], ['E5', 0.5, 1, 94, 0.7],
          ['Ab4', 0.5, 1, 94, 0.7], ['C5', 0.5, 2, 96, 0.7], ['Eb5', 0.5, 3, 98, 0.7], ['Ab5', 0.5, 1, 100, 0.7], ['C6', 0.5, 3, 104, 0.7], ['Eb6', 0.5, 5, 108, 0.7], ['C6', 1, 3, 102, 0.7],
          ['Bb4', 0.5, 1, 96, 0.7], ['D5', 0.5, 2, 98, 0.7], ['F5', 0.5, 3, 100, 0.7], ['Bb5', 0.5, 1, 102, 0.7], ['D6', 0.5, 3, 106, 0.7], ['F6', 0.5, 5, 110, 0.7], ['D6', 1, 3, 104, 0.7],
          ['G6', 0.5, 5, 108, 0.55], [null, 0.5], ['E6', 0.5, 3, 106, 0.55], [null, 0.5], ['C6', 2, 1, 114, 0.9],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Kultowe intro', intensity: 0 },
        { part: 'base2', label: 'Temat główny', intensity: 0 },
      ],
      2: [
        { part: 'intro', label: 'Prolog – Start gry', intensity: 0 },
        { part: 'base1', label: 'Kultowe intro', intensity: 1 },
        { part: 'base2', label: 'Temat główny', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Prolog – Start gry', intensity: 0 },
        { part: 'base1', label: 'Kultowe intro', intensity: 1 },
        { part: 'base2', label: 'Temat główny', intensity: 1 },
        { part: 'verse2', label: 'Sekcja B – skoki po platformach', intensity: 2 },
        { part: 'outro', label: 'Koda – Poziom ukończony', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Prolog – Start gry', intensity: 0 },
        { part: 'base1', label: 'Kultowe intro', intensity: 1 },
        { part: 'base2', label: 'Temat główny', intensity: 2 },
        { part: 'verse2', label: 'Sekcja B – skoki po platformach', intensity: 2 },
        { part: 'base2', label: 'Powrót tematu', intensity: 2 },
        { part: 'bridge', label: 'Mostek – bonusowy świat', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał – wyścig do flagi', intensity: 3 },
        { part: 'outro', label: 'Koda – Poziom ukończony', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Prolog koncertowy', intensity: 1 },
        { part: 'base1', label: 'Kultowe intro', intensity: 1 },
        { part: 'base2', label: 'Temat główny', intensity: 2 },
        { part: 'verse2', label: 'Sekcja B – skoki po platformach', intensity: 2 },
        { part: 'bridge', label: 'Mostek – bonusowy świat', intensity: 2 },
        { part: 'base1', label: 'Repryza fanfary', intensity: 2 },
        { part: 'base2', label: 'Powrót tematu', intensity: 2 },
        { part: 'solo', label: 'Solo ragtime', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda – Poziom ukończony', intensity: 0 },
      ],
    },
  },

  'survivor-eye-of-the-tiger': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 88, 2: 96, 3: 103, 4: 109, 5: 114 },
    tierDescriptions: {
      1: 'Kultowy riff i główny refren z prostym basem — wygodne tempo na start.',
      2: 'Dynamiczny wstęp, słynny riff i energetyczny refren z rockowymi kwintami w lewej ręce.',
      3: 'Rozszerzona aranżacja z drugą zwrotką, mocniejszymi dwudźwiękami i finałowym riffem.',
      4: 'Pełny hymn rockowy w docelowym tempie — stadionowy mostek i potężny refren finałowy.',
      5: 'Wersja koncertowa z rockowym solem w stylu gitarowym, oktawami i pełną fakturą.',
    },
    parts: {
      // 4 bars = 16 beats (4/4) — pulsing arena-rock intro buildup
      intro: {
        label: 'Wstęp – odliczanie na ringu',
        style: 'rock',
        chords: [
          ['Cm', 4],
          ['Cm', 4],
          ['Ab', 4],
          ['Bb', 4],
        ],
        right: [
          ['C5', 1.5, 3, 94, 0.55], ['C5', 0.5, 3, 90, 0.55], ['C5', 1, 3, 92, 0.55], ['G4', 1, 1, 86, 0.55],
          ['C5', 1.5, 3, 96, 0.55], ['D5', 0.5, 4, 92, 0.55], ['Eb5', 1, 5, 98, 0.55], ['C5', 1, 3, 92, 0.55],
          ['C5', 1, 3, 96, 0.6], ['Eb5', 1, 5, 98, 0.6], ['C5', 1, 3, 94, 0.6], ['Ab4', 1, 1, 90, 0.6],
          ['Bb4', 1, 2, 96, 0.6], ['D5', 1, 4, 100, 0.6], ['F5', 1, 5, 104, 0.6], ['D5', 1, 4, 100, 0.6],
        ],
      },

      // 8 bars = 32 beats (4/4) — driving anthemic 80s rock verse 2
      verse2: {
        label: 'Zwrotka 2 – duch walki',
        style: 'rock',
        chords: [
          ['Cm', 4],
          ['Fm', 4],
          ['Bb', 4],
          ['Cm', 4],
          ['Cm', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['Cm', 4],
        ],
        right: [
          ['G4', 0.5, 1, 90, 0.7], ['G4', 0.5, 1, 88, 0.7], ['C5', 1, 3, 94, 0.7], ['D5', 0.5, 4, 92, 0.7], ['Eb5', 1.5, 5, 96, 0.75],
          ['C5', 0.5, 2, 92, 0.7], ['C5', 0.5, 2, 90, 0.7], ['F5', 1, 5, 96, 0.7], ['Eb5', 0.5, 4, 92, 0.7], ['C5', 1.5, 2, 94, 0.75],
          ['Bb4', 0.5, 1, 90, 0.7], ['D5', 0.5, 3, 92, 0.7], ['F5', 1, 5, 96, 0.7], ['Eb5', 0.5, 4, 92, 0.7], ['D5', 1.5, 3, 94, 0.75],
          ['C5', 1.5, 3, 96, 0.75], ['Bb4', 0.5, 2, 90, 0.7], ['G4', 1, 1, 90, 0.7], ['Bb4', 1, 2, 92, 0.7],
          ['G4', 0.5, 1, 92, 0.7], ['C5', 0.5, 2, 94, 0.7], ['D5', 0.5, 3, 96, 0.7], ['Eb5', 1, 4, 98, 0.7], ['G5', 1.5, 5, 102, 0.75],
          ['F5', 0.5, 4, 96, 0.7], ['Eb5', 0.5, 3, 94, 0.7], ['C5', 1, 1, 92, 0.7], ['Eb5', 0.5, 3, 94, 0.7], ['C5', 1.5, 1, 94, 0.75],
          ['D5', 1, 3, 96, 0.7], ['F5', 1, 5, 100, 0.7], ['D5', 0.5, 3, 94, 0.7], ['Eb5', 0.5, 4, 96, 0.7], ['F5', 1, 5, 100, 0.7],
          ['Eb5', 1.5, 4, 100, 0.75], ['D5', 0.5, 3, 94, 0.7], ['C5', 2, 2, 100, 0.8],
        ],
      },

      // 8 bars = 32 beats (4/4) — climbing stadium bridge Fm–Eb/G–Ab–Bb → Gsus4–G7
      bridge: {
        label: 'Mostek – decydująca runda',
        style: 'rock',
        chords: [
          ['Fm', 4],
          ['Eb/G', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['Fm', 4],
          ['Eb/G', 4],
          ['Ab', 2],
          ['Gsus4', 2],
          ['G7', 4],
        ],
        right: [
          ['C5', 1, 2, 96, 0.75], ['F5', 1.5, 5, 100, 0.8], ['Eb5', 0.5, 4, 94, 0.7], ['C5', 1, 2, 94, 0.75],
          ['Bb4', 1, 1, 94, 0.75], ['Eb5', 1.5, 4, 98, 0.8], ['D5', 0.5, 3, 92, 0.7], ['Bb4', 1, 1, 92, 0.75],
          ['C5', 1, 1, 96, 0.75], ['Eb5', 1, 2, 98, 0.75], ['Ab5', 1, 5, 102, 0.75], ['G5', 1, 4, 100, 0.75],
          ['F5', 1.5, 4, 100, 0.8], ['D5', 0.5, 2, 94, 0.7], ['F5', 1, 4, 100, 0.75], ['Bb5', 1, 5, 104, 0.75],
          ['Ab5', 1.5, 5, 102, 0.8], ['G5', 0.5, 4, 96, 0.7], ['F5', 1, 3, 96, 0.75], ['Eb5', 0.5, 2, 92, 0.7], ['C5', 0.5, 1, 92, 0.7],
          ['G5', 1.5, 5, 102, 0.8], ['F5', 0.5, 4, 96, 0.7], ['Eb5', 1, 3, 96, 0.75], ['G5', 1, 5, 100, 0.75],
          ['Ab5', 1.5, 4, 104, 0.8], ['Eb5', 0.5, 2, 96, 0.7], ['G5', 1.5, 3, 104, 0.8], ['C6', 0.5, 5, 106, 0.7],
          ['B5', 1, 5, 106, 0.75], ['G5', 0.5, 3, 98, 0.7], ['F5', 0.5, 2, 96, 0.7], ['D5', 0.5, 1, 94, 0.7], ['F5', 0.5, 2, 96, 0.7], ['G5', 0.5, 3, 100, 0.7], ['B5', 0.5, 5, 108, 0.7],
        ],
      },

      // 8 bars = 32 beats (4/4) — ripping 80s electric-guitar-style piano solo
      solo: {
        label: 'Solo rockowe',
        style: 'rock',
        chords: [
          ['Cm', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['Cm', 4],
          ['Fm', 4],
          ['Eb', 4],
          ['Ab', 2],
          ['Bb', 2],
          ['G7', 4],
        ],
        right: [
          ['G5', 0.5, 3, 98, 0.7], ['Eb5', 0.5, 1, 94, 0.7], ['G5', 0.5, 3, 98, 0.7], ['Bb5', 0.5, 4, 100, 0.7], ['C6', 0.5, 5, 104, 0.7], ['Bb5', 0.5, 4, 100, 0.7], ['G5', 0.5, 3, 96, 0.7], ['F5', 0.5, 2, 94, 0.7],
          ['Eb5', 0.5, 1, 96, 0.7], ['Ab5', 0.5, 3, 98, 0.7], ['C6', 0.5, 4, 102, 0.7], ['Eb6', 0.5, 5, 106, 0.7], ['C6', 0.5, 4, 100, 0.7], ['Ab5', 0.5, 3, 98, 0.7], ['G5', 0.5, 2, 96, 0.7], ['Eb5', 0.5, 1, 94, 0.7],
          ['F5', 0.5, 1, 98, 0.7], ['Bb5', 0.5, 3, 100, 0.7], ['D6', 0.5, 4, 104, 0.7], ['F6', 0.5, 5, 108, 0.7], ['D6', 0.5, 4, 102, 0.7], ['Bb5', 0.5, 3, 98, 0.7], ['C6', 0.5, 4, 100, 0.7], ['D6', 0.5, 5, 104, 0.7],
          ['Eb6', 1, 5, 108, 0.75], ['D6', 0.5, 4, 102, 0.7], ['C6', 0.5, 3, 98, 0.7], ['Bb5', 0.5, 2, 96, 0.7], ['C6', 0.5, 3, 100, 0.7], ['G5', 1, 1, 98, 0.75],
          ['F5', 0.5, 1, 96, 0.7], ['Ab5', 0.5, 2, 98, 0.7], ['C6', 0.5, 4, 102, 0.7], ['Ab5', 0.5, 2, 98, 0.7], ['F6', 0.5, 5, 108, 0.7], ['Eb6', 0.5, 4, 104, 0.7], ['C6', 0.5, 3, 100, 0.7], ['Ab5', 0.5, 1, 96, 0.7],
          ['G5', 0.5, 1, 98, 0.7], ['Bb5', 0.5, 2, 100, 0.7], ['Eb6', 0.5, 4, 104, 0.7], ['G6', 0.5, 5, 110, 0.7], ['F6', 0.5, 4, 106, 0.7], ['Eb6', 0.5, 3, 102, 0.7], ['D6', 0.5, 2, 98, 0.7], ['Bb5', 0.5, 1, 96, 0.7],
          ['C6', 0.5, 2, 100, 0.7], ['Eb6', 0.5, 4, 104, 0.7], ['C6', 0.5, 2, 100, 0.7], ['Ab5', 0.5, 1, 96, 0.7], ['D6', 0.5, 3, 102, 0.7], ['F6', 0.5, 5, 106, 0.7], ['D6', 0.5, 3, 102, 0.7], ['Bb5', 0.5, 1, 98, 0.7],
          ['B5', 0.5, 1, 100, 0.7], ['D6', 0.5, 2, 104, 0.7], ['F6', 0.5, 4, 106, 0.7], ['G6', 1, 5, 112, 0.75], ['F6', 0.5, 4, 106, 0.7], ['D6', 0.5, 2, 102, 0.7], ['B5', 0.5, 1, 100, 0.7],
        ],
      },

      // 8 bars = 32 beats (4/4) — thunderous high-register championship chorus
      chorusFinal: {
        label: 'Refren finałowy',
        style: 'rock',
        chords: [
          ['Cm', 4],
          ['Fm', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['Cm', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['Cm', 4],
        ],
        right: [
          ['G5', 1.5, 1, 104, 0.75], ['G5', 0.5, 1, 100, 0.7], ['C6', 0.5, 3, 106, 0.7], ['D6', 1.5, 4, 108, 0.8],
          ['Eb6', 1, 5, 110, 0.75], ['D6', 0.5, 4, 104, 0.7], ['C6', 1.5, 3, 106, 0.8], ['Ab5', 1, 1, 102, 0.75],
          ['C6', 1, 2, 104, 0.75], ['Eb6', 1, 4, 108, 0.75], ['C6', 1, 2, 104, 0.75], ['Ab5', 1, 1, 100, 0.75],
          ['Bb5', 1, 2, 104, 0.75], ['D6', 1, 3, 108, 0.75], ['F6', 1, 5, 112, 0.75], ['D6', 1, 3, 106, 0.75],
          ['G6', 1.5, 5, 112, 0.8], ['F6', 0.5, 4, 106, 0.7], ['Eb6', 1, 3, 108, 0.75], ['D6', 0.5, 2, 104, 0.7], ['C6', 0.5, 1, 104, 0.7],
          ['Eb6', 1.5, 4, 108, 0.8], ['C6', 0.5, 2, 102, 0.7], ['Ab5', 1, 1, 102, 0.75], ['C6', 1, 2, 104, 0.75],
          ['D6', 1, 3, 106, 0.75], ['F6', 1, 5, 112, 0.75], ['D6', 1, 3, 106, 0.75], ['Bb5', 1, 1, 102, 0.75],
          ['C6', 2, 2, 112, 0.9], ['G5', 1, 1, 104, 0.75], ['C6', 1, 2, 114, 0.85],
        ],
      },

      // 4 bars = 16 beats (4/4) — knockout reprise of the iconic riff
      outro: {
        label: 'Koda – powrót riffu',
        style: 'rock',
        chords: [
          ['Cm', 4],
          ['Ab', 4],
          ['Bb', 4],
          ['Cm', 4],
        ],
        right: [
          ['C6', 1.5, 4, 104, 0.55], ['C6', 0.5, 4, 100, 0.55], ['Bb5', 0.5, 3, 98, 0.55], ['C6', 1.5, 4, 106, 0.65],
          ['C6', 0.5, 4, 102, 0.55], ['Bb5', 0.5, 3, 98, 0.55], ['Ab5', 1.5, 2, 104, 0.65], ['G5', 0.5, 1, 96, 0.55], ['Ab5', 1, 2, 100, 0.6],
          ['Bb5', 1, 3, 104, 0.6], ['D6', 1, 4, 106, 0.6], ['F6', 1, 5, 110, 0.6], ['D6', 1, 4, 104, 0.6],
          ['C6', 0.5, 3, 108, 0.5], ['G5', 0.5, 1, 102, 0.5], ['Bb5', 0.5, 2, 106, 0.5], [null, 0.5], ['C6', 2, 3, 116, 0.9],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Kultowy riff', intensity: 0 },
        { part: 'base2', label: 'Refren (Eye of the Tiger)', intensity: 0 },
      ],
      2: [
        { part: 'intro', label: 'Wstęp – odliczanie na ringu', intensity: 0 },
        { part: 'base1', label: 'Kultowy riff', intensity: 1 },
        { part: 'base2', label: 'Refren (Eye of the Tiger)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp – odliczanie na ringu', intensity: 0 },
        { part: 'base1', label: 'Kultowy riff', intensity: 1 },
        { part: 'base2', label: 'Refren (Eye of the Tiger)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 – duch walki', intensity: 2 },
        { part: 'outro', label: 'Koda – powrót riffu', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp – odliczanie na ringu', intensity: 0 },
        { part: 'base1', label: 'Kultowy riff', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 – duch walki', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek – decydująca runda', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda – powrót riffu', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Kultowy riff', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 – duch walki', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek – decydująca runda', intensity: 2 },
        { part: 'solo', label: 'Solo rockowe', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },
};
