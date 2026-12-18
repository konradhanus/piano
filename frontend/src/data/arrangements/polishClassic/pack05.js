/**
 * Polish Classic — Pack 05 (1982 rock & ballad anthems)
 * Full-length multi-tier arrangements (Tiers 1–5) for:
 *   - perfect-autobiografia   (Perfect — Autobiografia, G-dur, 4/4, 108 BPM)
 *   - republika-biala-flaga   (Republika — Biała flaga, a-moll, 4/4, 126 BPM)
 *   - budka-suflera-jolka     (Budka Suflera — Jolka, Jolka pamiętasz, d-moll, 4/4, 112 BPM)
 *   - lombard-przezyj-to-sam  (Lombard — Przeżyj to sam, C-dur, 4/4, 92 BPM)
 */

export default {
  'perfect-autobiografia': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 90, 2: 98, 3: 104, 4: 108, 5: 112 },
    tierDescriptions: {
      1: 'Uproszczony motyw główny z pojedynczym basem w G-dur — idealny na start.',
      2: 'Klasyczna zwrotka i refren z równym rockowym akompaniamentem lewej ręki.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką i zakończeniem.',
      4: 'Pełny utwór rockowy z mostkiem i podniosłym finałem w oryginalnym tempie 108 BPM.',
      5: 'Pełna wersja koncertowa — wirtuozowskie solo fortepianowe, oktawy i gęsty puls rockowy.',
    },
    parts: {
      intro: {
        label: 'Wstęp fortepianowy',
        style: 'ballad',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['D', 4],
        ],
        right: [
          // Bar 1 (G): 4 beats
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 1.5, 4], ['B4', 0.5, 2], ['A4', 1, 1],
          // Bar 2 (Em): 4 beats
          ['G4', 1, 2], ['E4', 1.5, 1], ['G4', 0.5, 2], ['B4', 1, 4],
          // Bar 3 (C): 4 beats
          ['C5', 1, 3], ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3],
          // Bar 4 (D): 4 beats
          ['B4', 1, 2], ['A4', 2, 1], ['D5', 1, 4],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozwinięcie)',
        style: 'rock',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['Em/D', 4],
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (G): 4 beats
          ['B4', 1, 2], ['D5', 1, 4], ['B4', 0.5, 2], ['A4', 0.5, 1], ['G4', 1, 1],
          // Bar 2 (D/F#): 4 beats
          ['A4', 1.5, 2], ['B4', 0.5, 3], ['A4', 1, 2], ['F#4', 1, 1],
          // Bar 3 (Em): 4 beats
          ['G4', 0.5, 1], ['A4', 0.5, 2], ['B4', 1, 3], ['E5', 1, 5], ['D5', 1, 4],
          // Bar 4 (Em/D): 4 beats
          ['B4', 1.5, 3], ['A4', 0.5, 2], ['G4', 2, 1],
          // Bar 5 (C): 4 beats
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['C5', 1, 4], ['E5', 1, 5], ['D5', 1, 4],
          // Bar 6 (G/B): 4 beats
          ['B4', 1, 3], ['D5', 1, 5], ['B4', 1, 3], ['G4', 1, 1],
          // Bar 7 (Am7): 4 beats
          ['A4', 0.5, 2], ['B4', 0.5, 3], ['C5', 1, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 8 (D7): 4 beats
          ['A4', 1.5, 2], ['B4', 0.5, 3], ['A4', 2, 2],
        ],
      },
      bridge: {
        label: 'Mostek liryczny',
        style: 'ballad',
        chords: [
          ['Em', 4],
          ['Bm', 4],
          ['C', 4],
          ['G', 4],
          ['Am7', 4],
          ['Em7', 4],
          ['C', 4],
          ['Dsus4', 2],
          ['D7', 2],
        ],
        right: [
          // Bar 1 (Em): 4 beats
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 2 (Bm): 4 beats
          ['D5', 1.5, 4], ['C#5', 0.5, 3], ['B4', 2, 2],
          // Bar 3 (C): 4 beats
          ['C5', 1, 3], ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3],
          // Bar 4 (G): 4 beats
          ['B4', 1.5, 3], ['A4', 0.5, 2], ['G4', 2, 1],
          // Bar 5 (Am7): 4 beats
          ['A4', 1, 2], ['C5', 1, 3], ['E5', 1.5, 5], ['D5', 0.5, 4],
          // Bar 6 (Em7): 4 beats
          ['B4', 1, 2], ['D5', 1, 4], ['B4', 2, 2],
          // Bar 7 (C): 4 beats
          ['C5', 0.5, 2], ['D5', 0.5, 3], ['E5', 1, 4], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 8 (Dsus4 -> D7): 4 beats
          ['D5', 2, 4], ['C5', 1, 3], ['A4', 1, 1],
        ],
      },
      solo: {
        label: 'Solo rockowe fortepianu',
        style: 'rock',
        chords: [
          ['G', 4],
          ['D/F#', 4],
          ['Em', 4],
          ['C', 4],
          ['G', 4],
          ['Em', 4],
          ['C', 2],
          ['D7', 2],
          ['G', 4],
        ],
        right: [
          // Bar 1 (G): 4 beats
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 1, 5], ['F#5', 0.5, 4], ['E5', 0.5, 3], ['D5', 0.5, 2],
          // Bar 2 (D/F#): 4 beats
          ['F#5', 1, 4], ['D5', 0.5, 2], ['A4', 0.5, 1], ['D5', 0.5, 3], ['E5', 0.5, 4], ['F#5', 0.5, 5], ['D5', 0.5, 3],
          // Bar 3 (Em): 4 beats
          ['E5', 0.5, 4], ['B4', 0.5, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['E5', 1, 4], ['G5', 0.5, 5], ['E5', 0.5, 4],
          // Bar 4 (C): 4 beats
          ['C5', 0.5, 1], ['D5', 0.5, 2], ['E5', 0.5, 3], ['G5', 0.5, 5], ['E5', 1, 3], ['C5', 1, 1],
          // Bar 5 (G): 4 beats
          ['B4', 0.25, 2], ['C5', 0.25, 3], ['D5', 0.5, 4], ['G5', 1, 5], ['D5', 0.5, 3], ['B4', 0.5, 2], ['G4', 1, 1],
          // Bar 6 (Em): 4 beats
          ['E5', 0.5, 4], ['D5', 0.5, 3], ['B4', 0.5, 2], ['G4', 0.5, 1], ['A4', 0.5, 2], ['B4', 0.5, 3], ['D5', 1, 4],
          // Bar 7 (C -> D7): 4 beats
          ['E5', 0.5, 4], ['C5', 0.5, 2], ['G5', 0.5, 5], ['E5', 0.5, 3], ['F#5', 0.5, 4], ['D5', 0.5, 2], ['C5', 0.5, 1], ['A4', 0.5, 1],
          // Bar 8 (G): 4 beats
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 2, 5], ['D5', 1, 3],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (kulminacja)',
        style: 'rock',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['D', 4],
          ['G', 4],
          ['D/F#', 4],
          ['C', 2],
          ['D7', 2],
          ['G', 4],
        ],
        right: [
          // Bar 1 (G): 4 beats
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 2 (Em): 4 beats
          ['E5', 1, 4], ['D5', 1, 3], ['B4', 1.5, 2], ['G4', 0.5, 1],
          // Bar 3 (C): 4 beats
          ['C5', 1, 2], ['E5', 1, 4], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 4 (D): 4 beats
          ['D5', 1.5, 3], ['C5', 0.5, 2], ['A4', 2, 1],
          // Bar 5 (G): 4 beats
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 6 (D/F#): 4 beats
          ['F#5', 1, 5], ['D5', 1, 3], ['A4', 1.5, 1], ['D5', 0.5, 3],
          // Bar 7 (C -> D7): 4 beats
          ['E5', 1, 4], ['C5', 1, 2], ['D5', 1, 3], ['A4', 1, 1],
          // Bar 8 (G): 4 beats
          ['G4', 1, 1], ['B4', 1, 2], ['G5', 2, 5],
        ],
      },
      outro: {
        label: 'Zakończenie (coda)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['D7', 4],
          ['Gmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C): 4 beats
          ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3], ['G4', 1, 1],
          // Bar 2 (D7): 4 beats
          ['A4', 1.5, 2], ['B4', 0.5, 3], ['A4', 1, 2], ['F#4', 1, 1],
          // Bar 3 (Gmaj7): 4 beats
          ['G4', 1, 1], ['B4', 1, 2], ['D5', 1, 4], ['F#5', 1, 5],
          // Bar 4 (G): 4 beats
          ['G5', 1, 5], ['D5', 1, 3], ['G4', 2, 1],
        ],
      },
    },
  },

  'republika-biala-flaga': {
    defaultTier: 3,
    style: 'tango',
    tierBpms: { 1: 104, 2: 114, 3: 120, 4: 126, 5: 130 },
    tierDescriptions: {
      1: 'Oszczędny riff fortepianowy w a-moll z prostym podparciem basowym.',
      2: 'Ikoniczny staccato-temat i refren w rytmie ostrego tanga rockowego.',
      3: 'Rozszerzona forma ze wstępem, drugą zwrotką i wyrazistym zakończeniem.',
      4: 'Pełny utwór Republiki z dramatycznym mostkiem i finałem w tempie 126 BPM.',
      5: 'Wersja koncertowa — wirtuozowska kadencja w a-moll, ostre akcenty i pełne oktawy.',
    },
    parts: {
      intro: {
        label: 'Wstęp (ostinato fortepianowe)',
        style: 'tango',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): 4 beats
          ['A4', 0.5, 2], ['A4', 0.5, 2], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 1, 2], ['E4', 1, 1],
          // Bar 2 (G): 4 beats
          ['G4', 0.5, 2], ['G4', 0.5, 2], ['B4', 0.5, 4], ['A4', 0.5, 3], ['G4', 1, 2], ['D4', 1, 1],
          // Bar 3 (F): 4 beats
          ['F4', 0.5, 2], ['F4', 0.5, 2], ['A4', 0.5, 4], ['G4', 0.5, 3], ['F4', 1, 2], ['C4', 1, 1],
          // Bar 4 (E7): 4 beats
          ['E4', 0.5, 1], ['G#4', 0.5, 2], ['B4', 1, 3], ['E5', 1.5, 5], ['B4', 0.5, 3],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (wariacja staccato)',
        style: 'tango',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
          ['Am/G', 4],
          ['Dm7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am): 4 beats
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['D5', 0.5, 3], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 2 (G): 4 beats
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 1, 4], ['C5', 0.5, 3], ['B4', 0.5, 2], ['G4', 1, 1],
          // Bar 3 (F): 4 beats
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['C5', 1, 4], ['B4', 0.5, 3], ['A4', 0.5, 2], ['F4', 1, 1],
          // Bar 4 (E7): 4 beats
          ['E4', 1, 1], ['G#4', 1, 2], ['B4', 1, 3], ['D5', 1, 5],
          // Bar 5 (Am): 4 beats
          ['C5', 0.5, 2], ['C5', 0.5, 2], ['E5', 1, 4], ['C5', 0.5, 2], ['B4', 0.5, 1], ['A4', 1, 1],
          // Bar 6 (Am/G): 4 beats
          ['C5', 0.5, 2], ['C5', 0.5, 2], ['E5', 1, 4], ['D5', 1, 3], ['C5', 1, 2],
          // Bar 7 (Dm7): 4 beats
          ['D5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 8 (E7): 4 beats
          ['B4', 1, 3], ['G#4', 1, 2], ['E4', 1, 1], ['E5', 1, 5],
        ],
      },
      bridge: {
        label: 'Mostek (napięcie chromatyczne)',
        style: 'tango',
        chords: [
          ['Dm', 4],
          ['G', 4],
          ['C', 4],
          ['F', 4],
          ['Dm', 4],
          ['B7', 4],
          ['E', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Dm): 4 beats
          ['F5', 1, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['A4', 1, 1], ['D5', 1, 3],
          // Bar 2 (G): 4 beats
          ['D5', 1, 3], ['C5', 0.5, 2], ['B4', 0.5, 1], ['G4', 1, 1], ['B4', 1, 2],
          // Bar 3 (C): 4 beats
          ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['G4', 1, 1], ['C5', 1, 3],
          // Bar 4 (F): 4 beats
          ['C5', 1, 3], ['B4', 0.5, 2], ['A4', 0.5, 1], ['F4', 2, 1],
          // Bar 5 (Dm): 4 beats
          ['D5', 0.5, 2], ['E5', 0.5, 3], ['F5', 1, 4], ['A5', 1, 5], ['F5', 1, 4],
          // Bar 6 (B7): 4 beats
          ['D#5', 1, 3], ['F#5', 1, 5], ['D#5', 1, 3], ['B4', 1, 1],
          // Bar 7 (E): 4 beats
          ['E5', 1.5, 4], ['B4', 0.5, 2], ['G#4', 1, 1], ['B4', 1, 2],
          // Bar 8 (E7): 4 beats
          ['E5', 1, 4], ['D5', 1, 3], ['B4', 1, 2], ['G#4', 1, 1],
        ],
      },
      solo: {
        label: 'Kadencja i solo fortepianowe',
        style: 'tango',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
          ['Dm', 4],
          ['F', 2],
          ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): 4 beats
          ['A4', 0.25, 1], ['B4', 0.25, 2], ['C5', 0.25, 3], ['D5', 0.25, 4], ['E5', 0.5, 5], ['C5', 0.5, 3], ['A4', 0.5, 1], ['E5', 0.5, 5], ['C5', 0.5, 3], ['A4', 0.5, 1],
          // Bar 2 (G): 4 beats
          ['G4', 0.25, 1], ['A4', 0.25, 2], ['B4', 0.25, 3], ['C5', 0.25, 4], ['D5', 0.5, 5], ['B4', 0.5, 3], ['G4', 0.5, 1], ['D5', 0.5, 5], ['B4', 0.5, 3], ['G4', 0.5, 1],
          // Bar 3 (F): 4 beats
          ['F4', 0.25, 1], ['G4', 0.25, 2], ['A4', 0.25, 3], ['B4', 0.25, 4], ['C5', 0.5, 5], ['A4', 0.5, 3], ['F4', 0.5, 1], ['C5', 0.5, 5], ['A4', 0.5, 3], ['F4', 0.5, 1],
          // Bar 4 (E7): 4 beats
          ['E4', 0.5, 1], ['G#4', 0.5, 2], ['B4', 0.5, 3], ['D5', 0.5, 4], ['E5', 0.5, 5], ['G#5', 0.5, 5], ['E5', 0.5, 3], ['B4', 0.5, 2],
          // Bar 5 (Am): 4 beats
          ['A5', 1, 5], ['E5', 0.5, 3], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 3], ['A5', 0.5, 5],
          // Bar 6 (Dm): 4 beats
          ['F5', 0.5, 4], ['D5', 0.5, 2], ['A4', 0.5, 1], ['D5', 0.5, 2], ['F5', 1, 4], ['D5', 1, 2],
          // Bar 7 (F -> E7): 4 beats
          ['C5', 0.5, 2], ['A4', 0.5, 1], ['F5', 0.5, 5], ['C5', 0.5, 3], ['B4', 0.5, 2], ['G#4', 0.5, 1], ['E5', 0.5, 5], ['B4', 0.5, 3],
          // Bar 8 (Am): 4 beats
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['A5', 2, 5],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Gdzie oni są)',
        style: 'tango',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
          ['G', 4],
          ['F', 2],
          ['E7', 2],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am): 4 beats
          ['E5', 1, 3], ['E5', 1, 3], ['A5', 1, 5], ['E5', 1, 3],
          // Bar 2 (G): 4 beats
          ['D5', 1, 3], ['D5', 1, 3], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 3 (F): 4 beats
          ['C5', 1, 2], ['D5', 1, 3], ['F5', 1, 5], ['C5', 1, 2],
          // Bar 4 (E7): 4 beats
          ['B4', 1, 2], ['E5', 1, 4], ['G#5', 1, 5], ['E5', 1, 4],
          // Bar 5 (Am): 4 beats
          ['A5', 1.5, 5], ['G5', 0.5, 4], ['E5', 1, 3], ['C5', 1, 2],
          // Bar 6 (G): 4 beats
          ['D5', 1, 3], ['B4', 1, 2], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 7 (F -> E7): 4 beats
          ['C5', 1, 2], ['A4', 1, 1], ['B4', 1, 2], ['G#4', 1, 1],
          // Bar 8 (Am): 4 beats
          ['A4', 1, 1], ['E5', 1, 4], ['A5', 2, 5],
        ],
      },
      outro: {
        label: 'Zakończenie (coda)',
        style: 'tango',
        chords: [
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (F): 4 beats
          ['F4', 0.5, 1], ['F4', 0.5, 1], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 1, 1], ['C5', 1, 5],
          // Bar 2 (E7): 4 beats
          ['B4', 0.5, 4], ['G#4', 0.5, 2], ['E4', 1, 1], ['B4', 1, 4], ['G#4', 1, 2],
          // Bar 3 (Am): 4 beats
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 4], ['A5', 1, 5], ['E5', 1, 4],
          // Bar 4 (Am): 4 beats
          ['C5', 1, 3], ['A4', 1, 1], ['A4', 2, 1],
        ],
      },
    },
  },

  'budka-suflera-jolka': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 92, 2: 102, 3: 108, 4: 112, 5: 116 },
    tierDescriptions: {
      1: 'Melodia zwrotki i refrenu w d-moll z oszczędnym basem — pierwszy krok do ballady.',
      2: 'Klasyczna forma z pełnym rockowym pulsem w lewej ręce.',
      3: 'Rozszerzona ballada ze wstępem, rozwiniętą zwrotką i lirycznym zakończeniem.',
      4: 'Pełny dramatyczny przebieg z mostkiem w F-dur i finałowym refrenem.',
      5: 'Wersja koncertowa — porywające solo w d-moll, pełne akordy i szeroki finał.',
    },
    parts: {
      intro: {
        label: 'Wstęp (ballada d-moll)',
        style: 'ballad',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm7', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Dm): 4 beats
          ['D4', 0.5, 1], ['F4', 0.5, 2], ['A4', 1.5, 4], ['G4', 0.5, 3], ['F4', 1, 2],
          // Bar 2 (Bb): 4 beats
          ['D4', 1, 1], ['Bb4', 1.5, 5], ['A4', 0.5, 4], ['G4', 1, 3],
          // Bar 3 (Gm7): 4 beats
          ['G4', 1, 2], ['Bb4', 1, 4], ['D5', 1.5, 5], ['C5', 0.5, 4],
          // Bar 4 (A7): 4 beats
          ['A4', 2, 3], ['G4', 1, 2], ['E4', 1, 1],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (opowieść)',
        style: 'rock',
        chords: [
          ['Dm', 4],
          ['Dm/C', 4],
          ['Bb', 4],
          ['A7', 4],
          ['Gm', 4],
          ['C', 4],
          ['F', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Dm): 4 beats
          ['A4', 1, 2], ['D5', 1, 5], ['C5', 0.5, 4], ['Bb4', 0.5, 3], ['A4', 1, 2],
          // Bar 2 (Dm/C): 4 beats
          ['F4', 1, 1], ['A4', 1, 2], ['D5', 1.5, 5], ['C5', 0.5, 4],
          // Bar 3 (Bb): 4 beats
          ['Bb4', 1, 3], ['D5', 1, 5], ['C5', 1, 4], ['Bb4', 1, 3],
          // Bar 4 (A7): 4 beats
          ['A4', 1.5, 2], ['G4', 0.5, 1], ['E4', 2, 1],
          // Bar 5 (Gm): 4 beats
          ['G4', 0.5, 1], ['A4', 0.5, 2], ['Bb4', 1, 3], ['D5', 1, 5], ['Bb4', 1, 3],
          // Bar 6 (C): 4 beats
          ['C5', 1, 3], ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3],
          // Bar 7 (F): 4 beats
          ['A4', 1, 2], ['C5', 1, 4], ['F5', 1.5, 5], ['D5', 0.5, 3],
          // Bar 8 (A7): 4 beats
          ['C#5', 1, 3], ['E5', 1, 5], ['A4', 2, 1],
        ],
      },
      bridge: {
        label: 'Mostek (uniesienie)',
        style: 'ballad',
        chords: [
          ['Bb', 4],
          ['C', 4],
          ['F', 4],
          ['Dm', 4],
          ['Gm7', 4],
          ['C', 4],
          ['Asus4', 4],
          ['A7', 4],
        ],
        right: [
          // Bar 1 (Bb): 4 beats
          ['D5', 1.5, 3], ['E5', 0.5, 4], ['F5', 1, 5], ['D5', 1, 3],
          // Bar 2 (C): 4 beats
          ['E5', 1.5, 4], ['F5', 0.5, 5], ['G5', 1, 5], ['E5', 1, 3],
          // Bar 3 (F): 4 beats
          ['F5', 1, 5], ['C5', 1, 2], ['A4', 1.5, 1], ['C5', 0.5, 2],
          // Bar 4 (Dm): 4 beats
          ['D5', 2, 3], ['A4', 2, 1],
          // Bar 5 (Gm7): 4 beats
          ['Bb4', 1, 2], ['D5', 1, 4], ['F5', 1.5, 5], ['E5', 0.5, 4],
          // Bar 6 (C): 4 beats
          ['E5', 1, 4], ['C5', 1, 2], ['G4', 2, 1],
          // Bar 7 (Asus4): 4 beats
          ['A4', 1, 1], ['D5', 1.5, 4], ['E5', 0.5, 5], ['D5', 1, 4],
          // Bar 8 (A7): 4 beats
          ['C#5', 1.5, 3], ['E5', 0.5, 5], ['A4', 2, 1],
        ],
      },
      solo: {
        label: 'Solo rockowe w d-moll',
        style: 'rock',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['Bb', 2],
          ['A7', 2],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): 4 beats
          ['D5', 0.5, 2], ['F5', 0.5, 4], ['A5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3], ['E5', 0.5, 2], ['D5', 0.5, 1],
          // Bar 2 (Bb): 4 beats
          ['Bb4', 0.5, 1], ['D5', 0.5, 2], ['F5', 1, 4], ['G5', 0.5, 5], ['F5', 0.5, 4], ['D5', 1, 2],
          // Bar 3 (Gm): 4 beats
          ['G4', 0.5, 1], ['Bb4', 0.5, 2], ['D5', 0.5, 3], ['G5', 1, 5], ['F5', 0.5, 4], ['D5', 0.5, 2], ['Bb4', 0.5, 1],
          // Bar 4 (A7): 4 beats
          ['A4', 0.5, 1], ['C#5', 0.5, 2], ['E5', 0.5, 3], ['G5', 0.5, 5], ['E5', 1, 3], ['C#5', 1, 2],
          // Bar 5 (Dm): 4 beats
          ['D5', 0.25, 1], ['E5', 0.25, 2], ['F5', 0.5, 3], ['A5', 1, 5], ['F5', 0.5, 3], ['D5', 0.5, 2], ['A4', 1, 1],
          // Bar 6 (Gm): 4 beats
          ['Bb4', 0.5, 1], ['D5', 0.5, 3], ['G5', 1, 5], ['F5', 0.5, 4], ['E5', 0.5, 3], ['D5', 1, 2],
          // Bar 7 (Bb -> A7): 4 beats
          ['F5', 0.5, 4], ['D5', 0.5, 2], ['Bb4', 0.5, 1], ['D5', 0.5, 2], ['E5', 0.5, 3], ['C#5', 0.5, 2], ['A4', 0.5, 1], ['E5', 0.5, 5],
          // Bar 8 (Dm): 4 beats
          ['D5', 0.5, 2], ['F5', 0.5, 4], ['A5', 2, 5], ['D5', 1, 2],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Jolka, Jolka)',
        style: 'rock',
        chords: [
          ['Dm', 4],
          ['Bb', 4],
          ['Gm', 4],
          ['A', 4],
          ['Dm', 4],
          ['Gm', 4],
          ['C', 2],
          ['A7', 2],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Dm): 4 beats
          ['A5', 1.5, 5], ['G5', 0.5, 4], ['F5', 1, 3], ['D5', 1, 2],
          // Bar 2 (Bb): 4 beats
          ['F5', 1, 4], ['D5', 1, 2], ['Bb4', 1.5, 1], ['D5', 0.5, 2],
          // Bar 3 (Gm): 4 beats
          ['G5', 1, 5], ['F5', 1, 4], ['D5', 1, 2], ['Bb4', 1, 1],
          // Bar 4 (A): 4 beats
          ['C#5', 1.5, 3], ['E5', 0.5, 5], ['A4', 2, 1],
          // Bar 5 (Dm): 4 beats
          ['D5', 1.5, 2], ['F5', 0.5, 4], ['A5', 1, 5], ['F5', 1, 4],
          // Bar 6 (Gm): 4 beats
          ['G5', 1, 5], ['D5', 1, 3], ['Bb4', 1.5, 1], ['D5', 0.5, 3],
          // Bar 7 (C -> A7): 4 beats
          ['E5', 1, 4], ['C5', 1, 2], ['C#5', 1, 3], ['A4', 1, 1],
          // Bar 8 (Dm): 4 beats
          ['D5', 1, 2], ['F5', 1, 4], ['D5', 2, 2],
        ],
      },
      outro: {
        label: 'Zakończenie (coda)',
        style: 'ballad',
        chords: [
          ['Bb', 4],
          ['Gm7', 4],
          ['A7', 4],
          ['Dm', 4],
        ],
        right: [
          // Bar 1 (Bb): 4 beats
          ['F5', 1, 5], ['D5', 1, 3], ['Bb4', 1.5, 1], ['D5', 0.5, 3],
          // Bar 2 (Gm7): 4 beats
          ['D5', 1, 4], ['Bb4', 1, 2], ['G4', 2, 1],
          // Bar 3 (A7): 4 beats
          ['A4', 1, 2], ['G4', 1, 1], ['F4', 1, 2], ['E4', 1, 1],
          // Bar 4 (Dm): 4 beats
          ['D4', 1, 1], ['A4', 1, 3], ['D5', 2, 5],
        ],
      },
    },
  },

  'lombard-przezyj-to-sam': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 78, 2: 84, 3: 88, 4: 92, 5: 96 },
    tierDescriptions: {
      1: 'Spokojna kantylena w C-dur z prostym podparciem basu — łatwa nauka hymnu.',
      2: 'Ciepła ballada z pełnym rozłożonym akompaniamentem arpeggiowym.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką i spokojnym finałem.',
      4: 'Pełny hymn pokoleniowy z podniosłym mostkiem i finałem w tempie 92 BPM.',
      5: 'Wersja koncertowa — bogate arpeggia, liryczne solo i tryumfalne oktawy finałowe.',
    },
    parts: {
      intro: {
        label: 'Wstęp (hymn w C-dur)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C): 4 beats
          ['E4', 1, 1], ['G4', 1, 2], ['C5', 1.5, 4], ['B4', 0.5, 3],
          // Bar 2 (G/B): 4 beats
          ['B4', 1, 3], ['D5', 1, 5], ['G4', 2, 1],
          // Bar 3 (Am7): 4 beats
          ['A4', 1, 2], ['C5', 1, 4], ['E5', 1.5, 5], ['C5', 0.5, 3],
          // Bar 4 (G): 4 beats
          ['B4', 2, 3], ['A4', 1, 2], ['G4', 1, 1],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozkwit melodii)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['C/E', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['Fmaj7', 4],
          ['Dm7', 4],
          ['G7', 4],
        ],
        right: [
          // Bar 1 (C): 4 beats
          ['G4', 1, 2], ['C5', 1, 4], ['E5', 1, 5], ['D5', 1, 4],
          // Bar 2 (C/E): 4 beats
          ['C5', 1.5, 3], ['B4', 0.5, 2], ['G4', 2, 1],
          // Bar 3 (F): 4 beats
          ['A4', 1, 2], ['C5', 1, 4], ['F5', 1.5, 5], ['E5', 0.5, 4],
          // Bar 4 (G): 4 beats
          ['D5', 2, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 5 (Am): 4 beats
          ['C5', 1, 3], ['E5', 1, 5], ['C5', 1, 3], ['A4', 1, 1],
          // Bar 6 (Fmaj7): 4 beats
          ['A4', 1, 1], ['C5', 1, 3], ['E5', 1.5, 5], ['C5', 0.5, 3],
          // Bar 7 (Dm7): 4 beats
          ['D5', 1, 4], ['C5', 1, 3], ['A4', 1, 1], ['F4', 1, 1],
          // Bar 8 (G7): 4 beats
          ['G4', 1.5, 2], ['A4', 0.5, 3], ['B4', 2, 4],
        ],
      },
      bridge: {
        label: 'Mostek hymniczny',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Em', 4],
          ['F', 4],
          ['C', 4],
          ['Dm7', 4],
          ['Am', 4],
          ['F', 4],
          ['Gsus4', 2],
          ['G7', 2],
        ],
        right: [
          // Bar 1 (Am): 4 beats
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3], ['A4', 1, 1],
          // Bar 2 (Em): 4 beats
          ['B4', 1.5, 2], ['C5', 0.5, 3], ['E5', 1, 5], ['B4', 1, 2],
          // Bar 3 (F): 4 beats
          ['C5', 1, 3], ['F5', 1.5, 5], ['E5', 0.5, 4], ['C5', 1, 3],
          // Bar 4 (C): 4 beats
          ['G4', 1, 1], ['C5', 1, 3], ['E5', 2, 5],
          // Bar 5 (Dm7): 4 beats
          ['F5', 1.5, 5], ['E5', 0.5, 4], ['D5', 1, 3], ['A4', 1, 1],
          // Bar 6 (Am): 4 beats
          ['C5', 1.5, 3], ['B4', 0.5, 2], ['A4', 2, 1],
          // Bar 7 (F): 4 beats
          ['A4', 1, 1], ['C5', 1, 3], ['F5', 1, 5], ['E5', 1, 4],
          // Bar 8 (Gsus4 -> G7): 4 beats
          ['D5', 2, 4], ['B4', 1, 2], ['G4', 1, 1],
        ],
      },
      solo: {
        label: 'Solo liryczne (arpeggio)',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am', 4],
          ['F', 4],
          ['C', 4],
          ['F', 4],
          ['Dm7', 2],
          ['G7', 2],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): 4 beats
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['C5', 0.5, 3], ['E5', 0.5, 4], ['G5', 1, 5], ['E5', 0.5, 4], ['C5', 0.5, 2],
          // Bar 2 (G/B): 4 beats
          ['D5', 0.5, 3], ['G5', 0.5, 5], ['F5', 0.5, 4], ['D5', 0.5, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 3 (Am): 4 beats
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 3], ['A5', 1, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 0.5, 2],
          // Bar 4 (F): 4 beats
          ['F5', 0.5, 4], ['E5', 0.5, 3], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 1, 2], ['F5', 1, 5],
          // Bar 5 (C): 4 beats
          ['G5', 0.5, 5], ['E5', 0.5, 3], ['C5', 0.5, 2], ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['G5', 1, 5],
          // Bar 6 (F): 4 beats
          ['A5', 0.5, 5], ['F5', 0.5, 4], ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 1, 2], ['F5', 1, 5],
          // Bar 7 (Dm7 -> G7): 4 beats
          ['D5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['D5', 0.5, 3], ['B4', 0.5, 2], ['G4', 0.5, 1], ['D5', 0.5, 4],
          // Bar 8 (C): 4 beats
          ['C5', 0.5, 2], ['E5', 0.5, 3], ['G5', 2, 5], ['E5', 1, 3],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Przeżyj to sam)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['F', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (C): 4 beats
          ['G5', 1.5, 5], ['E5', 0.5, 3], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 2 (Am): 4 beats
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 3], ['A4', 1, 1],
          // Bar 3 (F): 4 beats
          ['C5', 1, 2], ['F5', 1, 4], ['A5', 1, 5], ['F5', 1, 4],
          // Bar 4 (G): 4 beats
          ['G5', 2, 5], ['D5', 1, 3], ['B4', 1, 2],
          // Bar 5 (C): 4 beats
          ['E5', 1.5, 4], ['F5', 0.5, 5], ['G5', 1, 5], ['E5', 1, 3],
          // Bar 6 (F): 4 beats
          ['F5', 1, 4], ['C5', 1, 2], ['A4', 1.5, 1], ['C5', 0.5, 2],
          // Bar 7 (G7): 4 beats
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 8 (C): 4 beats
          ['C5', 1, 2], ['E5', 1, 4], ['C5', 2, 2],
        ],
      },
      outro: {
        label: 'Zakończenie (coda)',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (Fmaj7): 4 beats
          ['A4', 1, 2], ['C5', 1, 3], ['E5', 1.5, 5], ['C5', 0.5, 3],
          // Bar 2 (G7): 4 beats
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 3 (Cmaj7): 4 beats
          ['E4', 1, 1], ['G4', 1, 2], ['B4', 1, 4], ['E5', 1, 5],
          // Bar 4 (C): 4 beats
          ['G5', 1, 5], ['E5', 1, 3], ['C5', 2, 1],
        ],
      },
    },
  },
};
