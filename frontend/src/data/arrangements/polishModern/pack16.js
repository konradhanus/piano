/**
 * Full-length multi-tier piano arrangements (Tiers 1–5) for Polish Modern Pack 16:
 *  - brodka-miales-byc
 *  - masters-zono-moja
 *  - grzeszczak-male-rzeczy
 *  - enej-radio-hello
 */

export default {
  'brodka-miales-byc': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: {
      1: 96,
      2: 108,
      3: 114,
      4: 118,
      5: 124,
    },
    tierDescriptions: {
      1: 'Uproszczony temat zwrotki w e-moll — czytelna linia melodyczna i pojedyncze dźwięki basu.',
      2: 'Klasyczny fragment zwrotki i refrenu z pulsującym akompaniamentem popowym w lewej ręce.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, zakończeniem oraz dwudźwiękami harmonicznymi.',
      4: 'Pełny utwór z kontrastującym mostkiem i dynamicznym finałem refrenu w oryginalnym tempie.',
      5: 'Wersja koncertowa z wirtuozowskim solem fortepianowym, oktawami i pełnymi akordami.',
    },
    parts: {
      intro: {
        label: 'Wstęp (popowy puls e-moll)',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1: Em (4 beats)
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['B4', 1, 3], ['E5', 1, 5], ['B4', 1, 3],
          // Bar 2: D (4 beats)
          ['D5', 1.5, 4], ['A4', 0.5, 2], ['F#4', 1, 1], ['A4', 1, 2],
          // Bar 3: C (4 beats)
          ['G4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['D5', 1, 4], ['C5', 1, 3],
          // Bar 4: B7 (4 beats)
          ['B4', 1, 2], ['A4', 1, 1], ['F#4', 1, 1], ['D#5', 1, 5],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (synkopowane rozwinięcie)',
        style: 'pop',
        chords: [
          ['Em', 4],
          ['D/F#', 4],
          ['G', 4],
          ['B7', 4],
          ['Em', 4],
          ['Am7', 4],
          ['C', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1: Em
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['B4', 1, 3], ['E5', 1, 5], ['D5', 0.5, 4], ['B4', 0.5, 3],
          // Bar 2: D/F#
          ['A4', 1, 2], ['F#4', 0.5, 1], ['A4', 0.5, 2], ['D5', 1, 4], ['A4', 1, 2],
          // Bar 3: G
          ['B4', 0.5, 2], ['D5', 0.5, 4], ['G5', 1, 5], ['F#5', 1, 4], ['D5', 1, 2],
          // Bar 4: B7
          ['D#5', 1.5, 4], ['B4', 0.5, 2], ['F#4', 2, 1],
          // Bar 5: Em
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['B4', 1, 2],
          // Bar 6: Am7
          ['C5', 1, 3], ['A4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 7: C
          ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['G4', 1, 1], ['C5', 1, 3],
          // Bar 8: B7
          ['B4', 1, 3], ['A4', 1, 2], ['F#4', 2, 1],
        ],
      },
      bridge: {
        label: 'Mostek (harmoniczne napięcie)',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['D', 4],
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['Am7', 4],
          ['F#m7b5', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1: Am
          ['C5', 1.5, 3], ['B4', 0.5, 2], ['A4', 1, 1], ['E5', 1, 5],
          // Bar 2: D
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['A4', 1, 2], ['F#4', 1, 1],
          // Bar 3: G
          ['G4', 1, 1], ['B4', 1, 2], ['D5', 1.5, 4], ['B4', 0.5, 2],
          // Bar 4: Em
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['B4', 2, 2],
          // Bar 5: C
          ['G4', 1, 1], ['C5', 1, 3], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 6: Am7
          ['A4', 1, 2], ['C5', 1, 3], ['E5', 1.5, 5], ['G5', 0.5, 5],
          // Bar 7: F#m7b5
          ['F#5', 1, 4], ['E5', 1, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 8: B7
          ['B4', 1, 2], ['D#5', 1, 4], ['F#5', 2, 5],
        ],
      },
      solo: {
        label: 'Solo fortepianowe',
        style: 'pop_concert',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
          ['G', 4],
          ['Am', 4],
          ['B7', 4],
        ],
        right: [
          // Bar 1: Em
          ['E5', 0.5, 5], ['B4', 0.5, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['E5', 0.5, 4], ['F#5', 0.5, 5], ['G5', 1, 5],
          // Bar 2: D
          ['F#5', 0.5, 4], ['E5', 0.25, 3], ['D5', 0.25, 2], ['A4', 0.5, 1], ['D5', 0.5, 3], ['F#5', 1, 5], ['D5', 1, 3],
          // Bar 3: C
          ['E5', 0.5, 5], ['C5', 0.5, 3], ['G4', 0.5, 1], ['C5', 0.5, 3], ['E5', 0.5, 5], ['D5', 0.5, 4], ['C5', 1, 3],
          // Bar 4: B7
          ['B4', 0.5, 2], ['D#5', 0.5, 4], ['F#5', 0.5, 5], ['D#5', 0.5, 4], ['B4', 1, 2], ['F#4', 1, 1],
          // Bar 5: Em
          ['E4', 0.25, 1], ['G4', 0.25, 2], ['B4', 0.25, 3], ['E5', 0.25, 5], ['G5', 1, 5], ['F#5', 0.5, 4], ['E5', 0.5, 3], ['B4', 1, 2],
          // Bar 6: G
          ['D5', 0.5, 3], ['B4', 0.5, 1], ['D5', 0.5, 3], ['G5', 0.5, 5], ['F#5', 0.5, 4], ['D5', 0.5, 2], ['B4', 1, 1],
          // Bar 7: Am
          ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 0.5, 1], ['A4', 1, 1],
          // Bar 8: B7
          ['B4', 0.5, 1], ['D#5', 0.5, 3], ['F#5', 0.5, 4], ['A5', 0.5, 5], ['F#5', 1, 4], ['D#5', 1, 3],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (kulminacja)',
        style: 'pop_concert',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
          ['G', 4],
          ['C', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1: Em
          ['E5', 1.5, 4], ['G5', 0.5, 5], ['B5', 1, 5], ['G5', 1, 4],
          // Bar 2: D
          ['F#5', 1.5, 4], ['D5', 0.5, 2], ['A4', 1, 1], ['D5', 1, 3],
          // Bar 3: C
          ['E5', 1, 4], ['C5', 1, 2], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 4: B7
          ['D#5', 1, 3], ['B4', 1, 1], ['F#5', 2, 5],
          // Bar 5: Em
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 6: G
          ['B4', 1, 2], ['D5', 1, 3], ['G5', 2, 5],
          // Bar 7: C
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 1, 2], ['B4', 1, 1],
          // Bar 8: Em
          ['G5', 1, 5], ['F#5', 1, 4], ['E5', 2, 3],
        ],
      },
      outro: {
        label: 'Zakończenie (kadencja e-moll)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['D', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          // Bar 1: C
          ['E5', 1, 5], ['C5', 1, 3], ['G4', 1, 1], ['C5', 1, 3],
          // Bar 2: D
          ['D5', 1, 4], ['A4', 1, 2], ['F#4', 1, 1], ['A4', 1, 2],
          // Bar 3: B7
          ['B4', 1, 3], ['F#4', 1, 1], ['D#4', 1, 1], ['B4', 1, 4],
          // Bar 4: Em
          ['G4', 1, 2], ['F#4', 1, 1], ['E4', 2, 1],
        ],
      },
    },
  },

  'masters-zono-moja': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: {
      1: 102,
      2: 114,
      3: 120,
      4: 126,
      5: 132,
    },
    tierDescriptions: {
      1: 'Łatwy temat zwrotki w C-dur — prosta melodia prawą ręką i spokojny bas.',
      2: 'Klasyczna zwrotka i refren z tanecznym akompaniamentem w lewej ręce.',
      3: 'Rozszerzona wersja ze wstępem, drugą zwrotką, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełna aranżacja weselna w oryginalnym tempie z mostkiem i finałowym refrenem.',
      5: 'Wersja mistrzowska z wirtuozowskim solem klawiszowym, oktawami i pełnymi akordami.',
    },
    parts: {
      intro: {
        label: 'Wstęp (taneczny motyw C-dur)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: C
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['C5', 1, 5], ['G4', 1, 3], ['E4', 1, 1],
          // Bar 2: F
          ['F4', 0.5, 1], ['A4', 0.5, 3], ['C5', 1, 5], ['A4', 1, 3], ['F4', 1, 1],
          // Bar 3: G7
          ['G4', 0.5, 2], ['B4', 0.5, 3], ['D5', 1, 5], ['B4', 1, 3], ['G4', 1, 2],
          // Bar 4: C
          ['E4', 1, 2], ['D4', 1, 1], ['C4', 2, 1],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (taneczne rozwinięcie)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['C/E', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['Dm', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: C
          ['E4', 1, 2], ['G4', 0.5, 3], ['A4', 0.5, 4], ['G4', 1, 3], ['E4', 1, 1],
          // Bar 2: C/E
          ['G4', 1, 3], ['C5', 1, 5], ['B4', 1, 4], ['G4', 1, 2],
          // Bar 3: F
          ['A4', 1, 3], ['F4', 0.5, 1], ['A4', 0.5, 3], ['C5', 1, 5], ['A4', 1, 3],
          // Bar 4: G
          ['B4', 1, 4], ['G4', 1, 2], ['D4', 2, 1],
          // Bar 5: Am
          ['E4', 1, 1], ['A4', 1, 3], ['C5', 1, 5], ['A4', 1, 3],
          // Bar 6: Dm
          ['F4', 1, 1], ['A4', 1, 3], ['D5', 1, 5], ['A4', 1, 3],
          // Bar 7: G7
          ['G4', 1, 2], ['B4', 1, 3], ['D5', 1, 5], ['F4', 1, 1],
          // Bar 8: C
          ['E4', 1, 2], ['D4', 1, 1], ['C4', 2, 1],
        ],
      },
      bridge: {
        label: 'Mostek (biesiadne przejście)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Dm', 4],
          ['G', 4],
          ['F', 4],
          ['G7', 4],
        ],
        right: [
          // Bar 1: Am
          ['C5', 1.5, 4], ['B4', 0.5, 3], ['A4', 1, 2], ['E4', 1, 1],
          // Bar 2: F
          ['A4', 1.5, 3], ['G4', 0.5, 2], ['F4', 1, 1], ['C5', 1, 5],
          // Bar 3: G
          ['B4', 1, 3], ['D5', 1, 5], ['G4', 2, 1],
          // Bar 4: C
          ['E4', 1, 1], ['G4', 1, 2], ['C5', 2, 5],
          // Bar 5: Dm
          ['D5', 1, 4], ['C5', 1, 3], ['A4', 1, 2], ['F4', 1, 1],
          // Bar 6: G
          ['G4', 1, 2], ['B4', 1, 3], ['D5', 2, 5],
          // Bar 7: F
          ['C5', 1, 4], ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3],
          // Bar 8: G7
          ['B4', 1, 3], ['C5', 1, 4], ['D5', 2, 5],
        ],
      },
      solo: {
        label: 'Solo klawiszowe (biesiadne)',
        style: 'pop_concert',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: C
          ['E5', 0.5, 4], ['G5', 0.5, 5], ['C5', 0.5, 2], ['E5', 0.5, 4], ['G5', 0.5, 5], ['F5', 0.25, 4], ['E5', 0.25, 3], ['D5', 1, 2],
          // Bar 2: F
          ['C5', 0.5, 2], ['A4', 0.5, 1], ['C5', 0.5, 2], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 1, 2],
          // Bar 3: G
          ['B4', 0.5, 1], ['D5', 0.5, 3], ['G5', 0.5, 5], ['F5', 0.5, 4], ['D5', 0.5, 3], ['B4', 0.5, 1], ['G4', 1, 1],
          // Bar 4: C
          ['C5', 0.5, 3], ['D5', 0.5, 4], ['E5', 0.5, 5], ['C5', 0.5, 3], ['G4', 1, 1], ['E4', 1, 1],
          // Bar 5: Am
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2],
          // Bar 6: F
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 7: G7
          ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['B4', 1, 2],
          // Bar 8: C
          ['C5', 0.5, 3], ['E5', 0.5, 4], ['G5', 1, 5], ['C5', 2, 2],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (wielka zabawa)',
        style: 'pop_concert',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['C/E', 4],
          ['F', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: C
          ['C5', 1, 2], ['E5', 1, 4], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 2: F
          ['F5', 1, 5], ['E5', 1, 4], ['D5', 1, 3], ['C5', 1, 2],
          // Bar 3: G
          ['D5', 1, 3], ['B4', 1, 1], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 4: C
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 2, 2],
          // Bar 5: C/E
          ['G5', 1, 5], ['E5', 1, 3], ['C5', 1, 1], ['E5', 1, 3],
          // Bar 6: F
          ['F5', 1, 4], ['A5', 1, 5], ['G5', 1, 4], ['F5', 1, 3],
          // Bar 7: G7
          ['E5', 1, 3], ['D5', 1, 2], ['B4', 1, 1], ['D5', 1, 2],
          // Bar 8: C
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 2, 2],
        ],
      },
      outro: {
        label: 'Zakończenie (kadencja C-dur)',
        style: 'pop',
        chords: [
          ['F', 4],
          ['G7', 4],
          ['C', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: F
          ['A4', 1, 3], ['C5', 1, 5], ['F4', 2, 1],
          // Bar 2: G7
          ['G4', 1, 2], ['B4', 1, 3], ['D5', 2, 5],
          // Bar 3: C
          ['E5', 1, 5], ['C5', 1, 3], ['G4', 1, 1], ['E4', 1, 1],
          // Bar 4: C
          ['G4', 1, 3], ['E4', 1, 2], ['C4', 2, 1],
        ],
      },
    },
  },

  'grzeszczak-male-rzeczy': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: {
      1: 94,
      2: 106,
      3: 112,
      4: 116,
      5: 122,
    },
    tierDescriptions: {
      1: 'Uproszczony motyw fortepianowy w C-dur — czysta melodia i spokojny bas.',
      2: 'Klasyczny motyw i refren z płynnymi arpeggiami fortepianowymi w lewej ręce.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, zakończeniem i dwudźwiękami.',
      4: 'Pełny utwór fortepianowy z lirycznym mostkiem i wysokim finałem refrenu.',
      5: 'Wersja mistrzowska z popisowym solem fortepianowym, pasażami i oktawami.',
    },
    parts: {
      intro: {
        label: 'Wstęp (ikoniczny motyw fortepianowy)',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1: C
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['C5', 1, 5], ['G4', 0.5, 2], ['E4', 0.5, 1], ['G4', 1, 2],
          // Bar 2: Am7
          ['E4', 0.5, 1], ['A4', 0.5, 3], ['C5', 1, 5], ['A4', 0.5, 3], ['E4', 0.5, 1], ['G4', 1, 2],
          // Bar 3: Fmaj7
          ['F4', 0.5, 1], ['A4', 0.5, 3], ['C5', 1, 5], ['A4', 1, 3], ['F4', 1, 1],
          // Bar 4: G
          ['D4', 0.5, 1], ['G4', 0.5, 2], ['B4', 1, 4], ['D5', 1, 5], ['B4', 1, 3],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (płynne rozwinięcie)',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Am7', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['Dm7', 4],
          ['F', 4],
          ['Gsus4', 2],
          ['G', 2],
        ],
        right: [
          // Bar 1: C
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['C5', 1, 5], ['B4', 0.5, 4], ['A4', 0.5, 3], ['G4', 1, 2],
          // Bar 2: G/B
          ['G4', 0.5, 2], ['B4', 0.5, 3], ['D5', 1, 5], ['B4', 1, 3], ['G4', 1, 1],
          // Bar 3: Am7
          ['A4', 0.5, 2], ['C5', 0.5, 3], ['E5', 1, 5], ['C5', 1, 3], ['A4', 1, 1],
          // Bar 4: Fmaj7
          ['A4', 1, 3], ['G4', 0.5, 2], ['F4', 0.5, 1], ['E4', 2, 1],
          // Bar 5: C
          ['G4', 0.5, 2], ['C5', 0.5, 4], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['G4', 1, 1],
          // Bar 6: Dm7
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['D5', 1, 5], ['C5', 1, 4], ['A4', 1, 2],
          // Bar 7: F
          ['C5', 1, 4], ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3],
          // Bar 8: Gsus4 (2) + G (2)
          ['C5', 1, 4], ['B4', 1, 3], ['G4', 2, 1],
        ],
      },
      bridge: {
        label: 'Mostek (ciepła kantylena)',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Fmaj7', 4],
          ['C', 4],
          ['G/B', 4],
          ['Dm7', 4],
          ['Am7', 4],
          ['F', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1: Am
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 1, 1], ['C5', 1, 3],
          // Bar 2: Fmaj7
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 2, 1],
          // Bar 3: C
          ['G4', 1, 1], ['C5', 1, 3], ['E5', 1.5, 5], ['D5', 0.5, 4],
          // Bar 4: G/B
          ['B4', 2, 3], ['G4', 1, 1], ['A4', 1, 2],
          // Bar 5: Dm7
          ['D5', 1, 4], ['C5', 1, 3], ['A4', 1, 2], ['F4', 1, 1],
          // Bar 6: Am7
          ['E4', 1, 1], ['A4', 1, 2], ['C5', 1, 3], ['E5', 1, 5],
          // Bar 7: F
          ['F5', 1.5, 5], ['E5', 0.5, 4], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 8: G
          ['B4', 1, 2], ['D5', 1, 4], ['G5', 2, 5],
        ],
      },
      solo: {
        label: 'Solo fortepianowe (pasaże)',
        style: 'arpeggio_concert',
        chords: [
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['Em7', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1: C
          ['E5', 0.5, 4], ['C5', 0.5, 2], ['G4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['G5', 0.5, 5], ['E5', 1, 4],
          // Bar 2: Am
          ['C5', 0.5, 2], ['A4', 0.5, 1], ['E5', 0.5, 4], ['A5', 0.5, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2],
          // Bar 3: F
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['F5', 0.5, 5], ['E5', 0.25, 4], ['D5', 0.25, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 4: G
          ['G4', 0.25, 1], ['A4', 0.25, 2], ['B4', 0.25, 3], ['C5', 0.25, 1], ['D5', 0.5, 2], ['G5', 0.5, 5], ['D5', 1, 3], ['B4', 1, 2],
          // Bar 5: Em7
          ['E5', 0.5, 4], ['B4', 0.5, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 0.5, 5], ['E5', 1, 4],
          // Bar 6: Am7
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['G5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 7: Dm7
          ['F4', 0.5, 1], ['A4', 0.5, 2], ['D5', 0.5, 4], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 1, 2],
          // Bar 8: G
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 0.5, 5], ['F5', 0.5, 4], ['D5', 1, 3], ['B4', 1, 2],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (blask C-dur)',
        style: 'arpeggio_concert',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G', 4],
          ['Am7', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: C
          ['C5', 1, 2], ['E5', 1, 4], ['G5', 1, 5], ['E5', 1, 4],
          // Bar 2: F
          ['F5', 1, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 3: G
          ['B4', 1, 2], ['D5', 1, 3], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 4: Am7
          ['E5', 1, 4], ['C5', 1, 2], ['A4', 1, 1], ['E5', 1, 4],
          // Bar 5: F
          ['F5', 1, 5], ['C5', 1, 2], ['A4', 1, 1], ['C5', 1, 2],
          // Bar 6: G
          ['D5', 1, 3], ['B4', 1, 1], ['G5', 1, 5], ['F5', 1, 4],
          // Bar 7: C
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 8: C
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 2, 2],
        ],
      },
      outro: {
        label: 'Zakończenie (ciche arpeggio)',
        style: 'arpeggio',
        chords: [
          ['Fmaj7', 4],
          ['G', 4],
          ['Cmaj7', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1: Fmaj7
          ['A4', 0.5, 2], ['C5', 0.5, 3], ['E5', 1, 5], ['C5', 1, 3], ['A4', 1, 2],
          // Bar 2: G
          ['G4', 0.5, 1], ['B4', 0.5, 3], ['D5', 1, 5], ['B4', 1, 3], ['G4', 1, 1],
          // Bar 3: Cmaj7
          ['E4', 0.5, 1], ['G4', 0.5, 2], ['B4', 1, 4], ['G4', 2, 2],
          // Bar 4: C
          ['E4', 1, 2], ['D4', 1, 1], ['C4', 2, 1],
        ],
      },
    },
  },

  'enej-radio-hello': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: {
      1: 108,
      2: 120,
      3: 128,
      4: 134,
      5: 140,
    },
    tierDescriptions: {
      1: 'Uproszczona melodia w a-moll — taneczny temat bez trudnych skoków i prosty bas.',
      2: 'Klasyczny fragment zwrotki i refrenu z energetycznym pulsem folk-rockowym.',
      3: 'Rozszerzona aranżacja ze wstępem, drugą zwrotką, zakończeniem i dwudźwiękami.',
      4: 'Pełny utwór koncertowy w tempie 134 BPM z kontrastującym mostkiem i finałem.',
      5: 'Wersja mistrzowska z żywiołowym solem folk-rockowym, oktawami i pełnymi akordami.',
    },
    parts: {
      intro: {
        label: 'Wstęp (folk-rockowy riff)',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1: Am
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 1, 5], ['C5', 0.5, 2], ['D5', 0.5, 3], ['E5', 1, 5],
          // Bar 2: G
          ['D5', 0.5, 4], ['B4', 0.5, 2], ['G4', 1, 1], ['B4', 1, 2], ['D5', 1, 4],
          // Bar 3: F
          ['C5', 0.5, 3], ['A4', 0.5, 2], ['F4', 1, 1], ['A4', 1, 2], ['C5', 1, 4],
          // Bar 4: E7
          ['B4', 1, 3], ['G#4', 1, 2], ['E4', 1, 1], ['E5', 1, 5],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (folkowy napęd)',
        style: 'rock',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E', 4],
          ['Am', 4],
          ['Dm', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1: Am
          ['A4', 0.5, 1], ['B4', 0.5, 2], ['C5', 0.5, 3], ['D5', 0.5, 4], ['E5', 1, 5], ['C5', 1, 3],
          // Bar 2: G
          ['D5', 0.5, 4], ['B4', 0.5, 2], ['G4', 1, 1], ['B4', 0.5, 2], ['D5', 0.5, 4], ['B4', 1, 2],
          // Bar 3: F
          ['A4', 0.5, 2], ['C5', 0.5, 3], ['F5', 1, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 4: E
          ['B4', 1, 3], ['G#4', 1, 2], ['E4', 2, 1],
          // Bar 5: Am
          ['E5', 0.5, 5], ['D5', 0.5, 4], ['C5', 0.5, 3], ['B4', 0.5, 2], ['A4', 1, 1], ['C5', 1, 3],
          // Bar 6: Dm
          ['D5', 0.5, 4], ['E5', 0.5, 5], ['F5', 1, 5], ['D5', 1, 3], ['A4', 1, 1],
          // Bar 7: F
          ['C5', 1, 4], ['A4', 1, 2], ['F4', 1, 1], ['A4', 1, 2],
          // Bar 8: E7
          ['B4', 1, 3], ['G#4', 1, 2], ['E4', 2, 1],
        ],
      },
      bridge: {
        label: 'Mostek (hymniczne uniesienie)',
        style: 'pop',
        chords: [
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['Dm', 4],
          ['Am', 4],
          ['F', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1: F
          ['A4', 1.5, 2], ['C5', 0.5, 3], ['F5', 1, 5], ['C5', 1, 3],
          // Bar 2: G
          ['B4', 1.5, 2], ['D5', 0.5, 4], ['G5', 1, 5], ['D5', 1, 4],
          // Bar 3: C
          ['E5', 1.5, 5], ['D5', 0.5, 4], ['C5', 1, 2], ['G4', 1, 1],
          // Bar 4: Am
          ['A4', 1, 1], ['C5', 1, 3], ['E5', 2, 5],
          // Bar 5: Dm
          ['F5', 1, 5], ['E5', 1, 4], ['D5', 1, 3], ['A4', 1, 1],
          // Bar 6: Am
          ['C5', 1, 3], ['B4', 1, 2], ['A4', 1, 1], ['E5', 1, 5],
          // Bar 7: F
          ['F5', 1, 5], ['C5', 1, 3], ['A4', 1, 1], ['C5', 1, 3],
          // Bar 8: E7
          ['B4', 1, 2], ['D5', 1, 4], ['E5', 2, 5],
        ],
      },
      solo: {
        label: 'Solo folk-rockowe',
        style: 'rock_concert',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
          ['Dm', 4],
          ['G', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1: Am
          ['A4', 0.25, 1], ['B4', 0.25, 2], ['C5', 0.25, 3], ['D5', 0.25, 4], ['E5', 0.5, 5], ['C5', 0.5, 2], ['E5', 0.5, 5], ['D5', 0.5, 4], ['C5', 1, 3],
          // Bar 2: G
          ['B4', 0.5, 2], ['G4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 4], ['G5', 0.5, 5], ['F5', 0.5, 4], ['D5', 1, 3],
          // Bar 3: F
          ['C5', 0.5, 3], ['A4', 0.5, 1], ['C5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.5, 4], ['C5', 0.5, 2], ['A4', 1, 1],
          // Bar 4: E7
          ['G#4', 0.5, 2], ['B4', 0.5, 3], ['E5', 0.5, 5], ['D5', 0.5, 4], ['B4', 1, 2], ['G#4', 1, 1],
          // Bar 5: Am
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['E5', 0.5, 4], ['A5', 0.5, 5], ['G5', 0.5, 4], ['E5', 0.5, 3], ['C5', 1, 2],
          // Bar 6: Dm
          ['D5', 0.5, 3], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['A4', 1, 1], ['D5', 1, 3],
          // Bar 7: G
          ['B4', 0.5, 2], ['D5', 0.5, 3], ['G5', 0.5, 5], ['D5', 0.5, 3], ['B4', 1, 2], ['G4', 1, 1],
          // Bar 8: E7
          ['G#4', 0.5, 1], ['B4', 0.5, 2], ['D5', 0.5, 3], ['E5', 0.5, 4], ['G#5', 1, 5], ['E5', 1, 4],
        ],
      },
      chorusFinal: {
        label: 'Refren finałowy (Radio Hello!)',
        style: 'rock_concert',
        chords: [
          ['Am', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['Dm', 4],
          ['F', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1: Am
          ['E5', 1, 4], ['E5', 1, 4], ['C5', 1, 2], ['E5', 1, 4],
          // Bar 2: F
          ['F5', 1, 5], ['E5', 1, 4], ['C5', 1, 2], ['A4', 1, 1],
          // Bar 3: G
          ['D5', 1, 3], ['B4', 1, 1], ['G5', 1, 5], ['D5', 1, 3],
          // Bar 4: C
          ['E5', 1, 4], ['D5', 1, 3], ['C5', 2, 2],
          // Bar 5: Dm
          ['F5', 1, 5], ['D5', 1, 3], ['A4', 1, 1], ['D5', 1, 3],
          // Bar 6: F
          ['C5', 1, 3], ['A4', 1, 1], ['F5', 1, 5], ['C5', 1, 3],
          // Bar 7: E7
          ['B4', 1, 2], ['D5', 1, 4], ['G#5', 1, 5], ['E5', 1, 3],
          // Bar 8: Am
          ['A5', 1, 5], ['E5', 1, 3], ['A4', 2, 1],
        ],
      },
      outro: {
        label: 'Zakończenie (energetyczna koda)',
        style: 'rock',
        chords: [
          ['F', 4],
          ['G', 4],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1: F
          ['C5', 1, 4], ['A4', 1, 2], ['F4', 1, 1], ['A4', 1, 2],
          // Bar 2: G
          ['D5', 1, 4], ['B4', 1, 2], ['G4', 1, 1], ['B4', 1, 2],
          // Bar 3: E7
          ['E5', 1, 5], ['D5', 1, 4], ['B4', 1, 2], ['G#4', 1, 1],
          // Bar 4: Am
          ['C5', 1, 3], ['B4', 1, 2], ['A4', 2, 1],
        ],
      },
    },
  },
};
