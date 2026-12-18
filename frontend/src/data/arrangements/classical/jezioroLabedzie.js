/**
 * Piotr Iljicz Czajkowski — „Jezioro Łabędzie”, op. 20, Akt II, nr 10: Scène (Moderato, 1876).
 * Domena publiczna. Autentyczne, 5-poziomowe opracowanie dla Piano Studio
 * (Casio LK-280, 61 klawiszy C2–C7, MIDI 36–96).
 *
 * Tonacja: a-moll (czysta transpozycja o sekundę wielką w dół z oryginału h-moll,
 * zgodna z metadanymi utworu w katalogu). Metrum: 4/4 (4 ćwierćnuty na takt).
 * Format zdarzenia: [noteOrChordOrNull, beats, fingerOrFingers?, velocity?, gateRatio?].
 *
 * Pełna forma koncertowa (Poziom 5, 60 taktów = 240 uderzeń):
 *   tt.  1– 4  Wstęp harfy i smyczków (a-moll)                          [beat   0]
 *   tt.  5– 8  Temat A1 — solo oboju (poprzednik)                       [beat  16]
 *   tt.  9–12  Temat A2 — kontrapunkt (następnik)                       [beat  32]
 *   tt. 13–20  Epizod B — śpiewny (C-dur / d-moll / D#dim7 / E7)        [beat  48]
 *   tt. 21–28  Temat waltorni i wiolonczel (faktura odwrócona)          [beat  80]
 *   tt. 29–36  Rozwinięcie dramatyczne (d-moll / B-dur / C-dur / E7)    [beat 112]
 *   tt. 37–40  Stringendo na pedale dominanty (E7)                      [beat 144]
 *   tt. 41–48  Kulminacja tutti (wielkie oktawy ff)                     [beat 160]
 *   tt. 49–52  Maestoso (finałowa kulminacja)                           [beat 192]
 *   tt. 53–60  Echo i koda harfowa (morendo)                            [beat 208]
 */

const T = 1 / 3; // triola ósemkowa (3 = 1 ćwierćnuta)
const r = (beats) => [null, beats];

// Pomocnicza funkcja sumująca czas trwania (w uderzeniach)
function sumBeats(events) {
  let total = 0;
  for (const ev of events) total += ev[1];
  return total;
}

// Składa bloki sekcji z twardą weryfikacją równej długości prawej i lewej ręki
function assemble(blocks) {
  const right = [];
  const left = [];
  const sections = [];
  let cursor = 0;
  for (const b of blocks) {
    const rb = sumBeats(b.r);
    const lb = sumBeats(b.l);
    if (Math.abs(rb - lb) > 1e-5) {
      throw new Error(`jezioro-labedzie unbalanced block "${b.label || ''}": R=${rb} L=${lb}`);
    }
    if (b.label) sections.push({ label: b.label, beat: Number(cursor.toFixed(4)) });
    right.push(...b.r);
    left.push(...b.l);
    cursor += rb;
  }
  return { right, left, sections };
}

// ── Słownik układów harmonicznych lewej ręki (C2–E4, brak kolizji z PR) ──────

const H = {
  Am:     ['A2', 'E3', 'A3', 'C4', 'E4'],
  'Am/E': ['E2', 'B2', 'E3', 'A3', 'C4'],
  'Am/C': ['C3', 'E3', 'A3', 'C4', 'E4'],
  'Am7':  ['A2', 'E3', 'G3', 'C4', 'E4'],
  F:      ['F2', 'C3', 'F3', 'A3', 'C4'],
  'F/C':  ['C2', 'F2', 'C3', 'F3', 'A3'],
  'F/A':  ['A2', 'C3', 'F3', 'A3', 'C4'],
  Fmaj7:  ['F2', 'C3', 'F3', 'A3', 'E4'],
  Dm:     ['D2', 'A2', 'D3', 'F3', 'A3'],
  'Dm/F': ['F2', 'A2', 'D3', 'F3', 'A3'],
  Dm7:    ['D2', 'A2', 'D3', 'F3', 'C4'],
  'Dm7/C':['C2', 'A2', 'D3', 'F3', 'C4'],
  Dm6:    ['D2', 'A2', 'B2', 'F3', 'A3'],
  E:      ['E2', 'B2', 'E3', 'G#3', 'B3'],
  E7:     ['E2', 'B2', 'E3', 'G#3', 'D4'],
  'E7/G#':['G#2', 'B2', 'E3', 'G#3', 'D4'],
  G:      ['G2', 'D3', 'G3', 'B3', 'D4'],
  G7:     ['G2', 'D3', 'G3', 'B3', 'F4'],
  'G7/B': ['B2', 'D3', 'F3', 'G3', 'D4'],
  C:      ['C3', 'E3', 'G3', 'C4', 'E4'],
  'C/G':  ['G2', 'C3', 'E3', 'G3', 'C4'],
  'A7/C#':['C#3', 'E3', 'G3', 'A3', 'E4'],
  'A7/G': ['G2', 'C#3', 'E3', 'A3', 'C#4'],
  A7:     ['A2', 'E3', 'G3', 'C#4', 'E4'],
  Bm7b5:  ['B2', 'D3', 'F3', 'A3', 'D4'],
  'D#dim7':['D#3', 'F#3', 'A3', 'C4', 'D#4'],
  'G#dim7':['G#2', 'B2', 'D3', 'F3', 'B3'],
  Bb:     ['Bb2', 'D3', 'F3', 'Bb3', 'D4'],
};

// Oktawy i trójdźwięki tutti dla lewej ręki (każdy akord <= 3 nuty, rozpiętość <= 12 półtonów, top <= E4)
const TV = {
  Am:      { b: ['A2', 'A3'],   m: ['E3', 'A3', 'C4'],   h: ['A3', 'C4', 'E4'] },
  'Am/E':  { b: ['E2', 'E3'],   m: ['E3', 'A3', 'C4'],   h: ['A3', 'C4', 'E4'] },
  F:       { b: ['F2', 'F3'],   m: ['C3', 'F3', 'A3'],   h: ['F3', 'A3', 'C4'] },
  'F/C':   { b: ['C2', 'C3'],   m: ['C3', 'F3', 'A3'],   h: ['F3', 'A3', 'C4'] },
  Dm:      { b: ['D2', 'D3'],   m: ['D3', 'F3', 'A3'],   h: ['F3', 'A3', 'D4'] },
  Dm7:     { b: ['D2', 'D3'],   m: ['D3', 'F3', 'C4'],   h: ['F3', 'A3', 'C4'] },
  'Dm7/C': { b: ['C2', 'C3'],   m: ['D3', 'F3', 'A3'],   h: ['F3', 'A3', 'C4'] },
  E7:      { b: ['E2', 'E3'],   m: ['E3', 'G#3', 'B3'],  h: ['G#3', 'B3', 'D4'] },
  G:       { b: ['G2', 'G3'],   m: ['D3', 'G3', 'B3'],   h: ['G3', 'B3', 'D4'] },
  G7:      { b: ['G2', 'G3'],   m: ['D3', 'F3', 'B3'],   h: ['F3', 'G3', 'B3'] },
  C:       { b: ['C2', 'C3'],   m: ['C3', 'E3', 'G3'],   h: ['E3', 'G3', 'C4'] },
  Bb:      { b: ['Bb2', 'Bb3'], m: ['D3', 'F3', 'Bb3'],  h: ['F3', 'Bb3', 'D4'] },
  'D#dim7':{ b: ['D#2', 'D#3'], m: ['D#3', 'F#3', 'A3'], h: ['F#3', 'A3', 'C4'] },
  'G#dim7':{ b: ['G#2', 'G#3'], m: ['B2', 'D3', 'F3'],   h: ['D3', 'F3', 'B3'] },
  Bm7b5:   { b: ['B2', 'B3'],   m: ['D3', 'F3', 'A3'],   h: ['F3', 'A3', 'D4'] },
  A7:      { b: ['A2', 'A3'],   m: ['E3', 'G3', 'C#4'],  h: ['G3', 'C#4', 'E4'] },
  'A7/G':  { b: ['G2', 'G3'],   m: ['C#3', 'E3', 'A3'],  h: ['E3', 'A3', 'C#4'] },
};

// ── Generatory akompaniamentu lewej ręki ─────────────────────────────────────

// Płynna ósemkowa fala harfy (Poziom 2): 4 uderzenia = 8 ósemek
const arp8_4 = (ch, v = 64, g = 0.94) => {
  const [a, b, c, d, e] = H[ch];
  return [
    [a, 0.5, 5, v, g], [b, 0.5, 3, v - 6, g], [c, 0.5, 2, v - 4, g], [d, 0.5, 1, v - 5, g],
    [e, 0.5, 1, v - 3, g], [d, 0.5, 2, v - 6, g], [c, 0.5, 3, v - 6, g], [b, 0.5, 4, v - 8, g],
  ];
};

// Płynna ósemkowa fala harfy: 2 uderzenia = 4 ósemki
const arp8_2 = (ch, v = 64, g = 0.94) => {
  const [a, b, c, d] = H[ch];
  return [
    [a, 0.5, 5, v, g], [b, 0.5, 3, v - 6, g], [c, 0.5, 2, v - 4, g], [d, 0.5, 1, v - 5, g],
  ];
};

// Ósemkowa para: 1 uderzenie = 2 ósemki
const arp8_1 = (n1, n2, v = 62, g = 0.94) => [
  [n1, 0.5, 5, v, g], [n2, 0.5, 1, v - 6, g],
];

// Pojedyncza triola (1 uderzenie)
const tri = (n1, n2, n3, v = 64, f = [5, 2, 1], g = 0.96) => [
  [n1, T, f[0], v, g],
  [n2, T, f[1], Math.max(36, v - 6), g],
  [n3, T, f[2], Math.max(36, v - 8), g],
];

// Triolowa fala harfy (2 uderzenia = 6 triol)
const harp2 = (ch, v = 64, octBass = false, g = 0.96) => {
  const [a, b, c, d, e] = H[ch];
  const first = octBass ? [a, c] : a;
  const f1 = octBass ? [5, 1] : 5;
  return [
    [first, T, f1, v + (octBass ? 4 : 0), g], [b, T, 3, v - 6, g], [c, T, 2, v - 4, g],
    [d, T, 2, v - 5, g], [e, T, 1, v - 3, g], [d, T, 2, v - 7, g],
  ];
};

// Triolowa fala harfy (4 uderzenia = 12 triol)
const harp4 = (ch, v = 64, octBass = false, g = 0.96) => {
  const [a, b, c, d, e] = H[ch];
  const first = octBass ? [a, c] : a;
  const f1 = octBass ? [5, 1] : 5;
  return [
    [first, T, f1, v + (octBass ? 4 : 0), g], [b, T, 3, v - 6, g], [c, T, 2, v - 4, g],
    [d, T, 2, v - 5, g], [e, T, 1, v - 3, g], [d, T, 2, v - 7, g],
    [c, T, 3, v - 4, g], [d, T, 2, v - 5, g], [e, T, 1, v - 4, g],
    [d, T, 2, v - 6, g], [c, T, 3, v - 7, g], [b, T, 4, v - 8, g],
  ];
};

// Triola dla zwrotu kadencyjnego na 4. miarę taktu (Am/E -> E7)
const turnE7Tri = (v = 64, octBass = false) => [
  [octBass ? ['E2', 'E3'] : 'E2', T, octBass ? [5, 1] : 5, v, 0.95],
  ['A3', T, 1, v - 6, 0.95],
  ['G#3', T, 2, v - 5, 0.95],
];

// Potężny triolowy akompaniament orkiestrowy tutti (1, 2 lub 4 uderzenia)
const tuttiBeat = (ch, v = 90, full = true, g = 0.86) => {
  const tv = TV[ch];
  const bass = full ? tv.b : tv.b[0];
  const bf = full ? [5, 1] : 5;
  return [
    [bass, T, bf, v, g],
    [tv.m, T, [5, 3, 1], v - 10, g],
    [full ? tv.h : tv.m, T, [5, 2, 1], v - 8, g],
  ];
};

const tutti2 = (ch, v = 90, full = true) => [
  ...tuttiBeat(ch, v, full),
  ...tuttiBeat(ch, v - 3, full),
];

const tutti4 = (ch, v = 90, full = true) => [
  ...tutti2(ch, v, full),
  ...tutti2(ch, v - 4, full),
];

// Koncertowy akompaniament rozbudowany (T5): oktawa basowa + triolowy rozmach akordowy
const surgeBeat = (ch, v = 86) => {
  const tv = TV[ch];
  return [
    [tv.b, T, [5, 1], v, 0.88],
    [tv.m, T, [5, 3, 1], v - 8, 0.88],
    [tv.h, T, [5, 2, 1], v - 6, 0.88],
  ];
};

// Oktawa w prawej ręce
const oct = (lo, hi) => [lo, hi];

// ── Wstęp harfy (Intro) ──────────────────────────────────────────────────────

// 2-taktowy wstęp harfy dla Poziomu 2 (8 uderzeń)
const makeIntroT2 = (label) => ({
  label,
  r: [
    r(4),
    r(2), ['A4', 1, 2, 56, 0.94], ['C5', 1, 3, 60, 0.94],
  ],
  l: [
    ...arp8_4('Am', 58),
    ...arp8_4('Am', 60),
  ],
});

// 2-taktowy triolowy wstęp harfy dla Poziomów 3 i 4 (8 uderzeń)
const makeIntroT34 = (label, rich = false) => ({
  label,
  r: rich
    ? [
        ...tri('A4', 'C5', 'E5', 56, [1, 2, 4]),
        ...tri('A5', 'E5', 'C5', 60, [5, 3, 2]),
        ...tri('A4', 'C5', 'E5', 56, [1, 2, 4]),
        ...tri('C5', 'E5', 'A5', 62, [1, 2, 5]),
        ...tri('E5', 'C5', 'A4', 58, [4, 2, 1]),
        ...tri('C5', 'E5', 'A5', 64, [1, 2, 5]),
        ...tri('E5', 'C5', 'A4', 60, [4, 2, 1]),
        ...tri('C5', 'E5', 'C5', 62, [2, 4, 2]),
      ]
    : [
        r(4),
        ['A4', 2, 2, 54, 0.95], ['C5', 2, 3, 58, 0.95],
      ],
  l: [
    ...harp4('Am', 58, rich),
    ...harp4('Am', 60, rich),
  ],
});

// 4-taktowy księżycowy wstęp harfy i smyczków dla Poziomu 5 (16 uderzeń)
const makeIntroT5 = (label) => ({
  label,
  r: [
    // t. 1: pp — delikatny blask nad jeziorem
    ...tri('A4', 'C5', 'E5', 50, [1, 2, 4]),
    ...tri('A5', 'E5', 'C5', 54, [5, 3, 2]),
    ...tri('A4', 'C5', 'E5', 50, [1, 2, 4]),
    ...tri('C5', 'E5', 'C5', 48, [2, 4, 2]),
    // t. 2: unoszenie fali harfy
    ...tri('A4', 'C5', 'E5', 54, [1, 2, 4]),
    ...tri('A5', 'C6', 'A5', 60, [3, 5, 3]),
    ...tri('E5', 'C5', 'A4', 56, [4, 2, 1]),
    ...tri('C5', 'E5', 'A5', 60, [1, 2, 5]),
    // t. 3: ciepły oddech Fmaj7 -> Am (tremolo/triole dwudźwiękowe)
    ...tri(['A4', 'C5'], 'E5', ['A4', 'C5'], 58, [[1, 2], 4, [1, 2]]),
    ...tri(['C5', 'E5'], 'A5', ['C5', 'E5'], 64, [[1, 2], 5, [1, 2]]),
    ...tri(['A4', 'C5'], 'E5', ['A4', 'C5'], 60, [[1, 2], 4, [1, 2]]),
    ...tri(['C5', 'E5'], 'A4', ['C5', 'E5'], 58, [[2, 4], 1, [2, 4]]),
    // t. 4: wyciszenie i przygotowanie oboju (Am -> E7 -> Am)
    ...tri('A4', 'C5', 'E5', 60, [1, 2, 4]),
    ...tri('E5', 'A5', 'E5', 66, [2, 5, 2]),
    ...tri('G#4', 'B4', 'D5', 62, [1, 2, 4]),
    ...tri('E5', 'D5', 'B4', 60, [5, 4, 2]),
  ],
  l: [
    ...harp4('Am', 50, true),
    ...harp4('Am', 54, true),
    ...harp2('Fmaj7', 58, true), ...harp2('Am/E', 58, true),
    ...harp2('Am', 60, true), ...harp2('E7', 60, true),
  ],
});

// ── Temat A (Solo oboju — autentyczna melodia w a-moll) ──────────────────────

// 3 pierwsze takty tematu A (12 uderzeń) — jednogłosowe (T1–T3)
const themeABodySingle = (v = 84) => [
  // t. 1: E5 (2), A4 B4 C5 D5
  ['E5', 2, 5, v, 0.96],
  ['A4', 0.5, 1, v - 8, 0.92], ['B4', 0.5, 2, v - 6, 0.92],
  ['C5', 0.5, 3, v - 4, 0.92], ['D5', 0.5, 4, v - 2, 0.92],
  // t. 2: E5. C5 | E5. C5
  ['E5', 1.5, 5, v + 2, 0.94], ['C5', 0.5, 3, v - 6, 0.9],
  ['E5', 1.5, 5, v, 0.94], ['C5', 0.5, 3, v - 6, 0.9],
  // t. 3: E5. A4 | C5 A4 F4 C5
  ['E5', 1.5, 5, v + 3, 0.94], ['A4', 0.5, 2, v - 4, 0.9],
  ['C5', 0.5, 4, v - 2, 0.92], ['A4', 0.5, 2, v - 6, 0.9],
  ['F4', 0.5, 1, v - 8, 0.9], ['C5', 0.5, 4, v - 2, 0.94],
];

// 3 pierwsze takty tematu A z subtelnym głosem wewnętrznym (T3 repryza / T4)
const themeABodyRich = (v = 86) => [
  // t. 1
  [['A4', 'C5', 'E5'], 2, [1, 2, 5], v + 2, 0.96],
  ['A4', 0.5, 1, v - 8, 0.92], ['B4', 0.5, 2, v - 6, 0.92],
  ['C5', 0.5, 3, v - 4, 0.92], ['D5', 0.5, 4, v - 2, 0.92],
  // t. 2
  [['C5', 'E5'], 1.5, [3, 5], v + 2, 0.94], ['C5', 0.5, 3, v - 6, 0.9],
  [['A4', 'E5'], 1.5, [1, 5], v + 1, 0.94], ['C5', 0.5, 3, v - 6, 0.9],
  // t. 3
  [['C5', 'E5'], 1.5, [3, 5], v + 4, 0.94], ['A4', 0.5, 2, v - 4, 0.9],
  [['A4', 'C5'], 0.5, [2, 4], v - 1, 0.92], ['A4', 0.5, 2, v - 6, 0.9],
  ['F4', 0.5, 1, v - 8, 0.9], [['A4', 'C5'], 0.5, [2, 4], v - 1, 0.94],
];

// 3 pierwsze takty tematu A koncertowe z polifonicznym echem (T5)
const themeABodyConcert = (v = 88) => [
  // t. 1: śpiewne E5 (pełna półnuta) z bogatym wzniesieniem w tercjach
  [['A4', 'C5', 'E5'], 2, [1, 2, 5], v + 3, 0.98],
  ['A4', 0.5, 1, v - 6, 0.92], ['B4', 0.5, 2, v - 4, 0.92],
  [['A4', 'C5'], 0.5, [1, 3], v - 2, 0.92], [['B4', 'D5'], 0.5, [2, 4], v, 0.92],
  // t. 2: podwójne westchnienie z bogatą tercjową/sekstową barwą
  [['A4', 'C5', 'E5'], 1.5, [1, 2, 5], v + 3, 0.95], [['A4', 'C5'], 0.5, [1, 3], v - 5, 0.92],
  [['G4', 'C5', 'E5'], 1.5, [1, 3, 5], v + 1, 0.95], [['G4', 'C5'], 0.5, [1, 3], v - 6, 0.92],
  // t. 3: opadanie łabędzia Fmaj7 -> F z pełnym wsparciem
  [['A4', 'C5', 'E5'], 1.5, [1, 2, 5], v + 4, 0.95], ['A4', 0.5, 2, v - 4, 0.9],
  [['F4', 'A4', 'C5'], 0.5, [1, 2, 4], v, 0.92], [['F4', 'A4'], 0.5, [1, 2], v - 6, 0.9],
  ['F4', 0.5, 1, v - 8, 0.9], [['A4', 'C5'], 0.5, [2, 4], v, 0.94],
];

// 3 pierwsze takty tematu A w oktawach tutti (T4)
const themeABodyOct = (v = 98) => [
  [oct('E5', 'E6'), 2, [1, 5], v + 4, 0.94],
  [oct('A4', 'A5'), 0.5, [1, 5], v - 6, 0.9], [oct('B4', 'B5'), 0.5, [1, 5], v - 4, 0.9],
  [oct('C5', 'C6'), 0.5, [1, 5], v - 2, 0.9], [oct('D5', 'D6'), 0.5, [1, 5], v, 0.9],
  [oct('E5', 'E6'), 1.5, [1, 5], v + 6, 0.92], [oct('C5', 'C6'), 0.5, [1, 5], v - 4, 0.88],
  [oct('E5', 'E6'), 1.5, [1, 5], v + 4, 0.92], [oct('C5', 'C6'), 0.5, [1, 5], v - 4, 0.88],
  [oct('E5', 'E6'), 1.5, [1, 5], v + 6, 0.92], [oct('A4', 'A5'), 0.5, [1, 5], v - 2, 0.88],
  [oct('C5', 'C6'), 0.5, [1, 5], v, 0.9], [oct('A4', 'A5'), 0.5, [1, 5], v - 4, 0.88],
  [oct('F4', 'F5'), 0.5, [1, 5], v - 4, 0.88], [oct('C5', 'C6'), 0.5, [1, 5], v + 2, 0.92],
];

// 3 pierwsze takty tematu A w wielkich oktawach z wypełnieniem akordowym (T5)
const themeABodyGrand = (v = 104) => [
  [['E5', 'A5', 'C6', 'E6'], 2, [1, 2, 3, 5], v + 6, 0.94],
  [oct('A4', 'A5'), 0.5, [1, 5], v - 4, 0.9], [oct('B4', 'B5'), 0.5, [1, 5], v - 2, 0.9],
  [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v, 0.9], [['D5', 'F5', 'D6'], 0.5, [1, 2, 5], v + 2, 0.9],
  [['E5', 'A5', 'C6', 'E6'], 1.5, [1, 2, 3, 5], v + 8, 0.92], [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v - 2, 0.88],
  [['E5', 'A5', 'E6'], 1.5, [1, 2, 5], v + 6, 0.92], [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v - 2, 0.88],
  [['E5', 'A5', 'C6', 'E6'], 1.5, [1, 2, 3, 5], v + 8, 0.92], [['A4', 'C5', 'A5'], 0.5, [1, 2, 5], v, 0.88],
  [['C5', 'F5', 'C6'], 0.5, [1, 2, 5], v + 2, 0.9], [['A4', 'C5', 'A5'], 0.5, [1, 2, 5], v - 2, 0.88],
  [oct('F4', 'F5'), 0.5, [1, 5], v - 2, 0.88], [['C5', 'F5', 'A5', 'C6'], 0.5, [1, 2, 4, 5], v + 4, 0.92],
];

// 4-taktowy blok Tematu A1 (z powrotem do A2 przez zwrot D5–C5–B4)
const makeA1 = (label, mode = 't3', v = 84) => {
  if (mode === 't1') {
    return {
      label,
      r: [
        ...themeABodySingle(v),
        ['A4', 3, 2, v - 4, 0.95], r(1),
      ],
      l: [
        ['A2', 4, 5, 58, 0.94],
        ['A2', 4, 5, 58, 0.94],
        ['F2', 4, 5, 58, 0.94],
        ['A2', 4, 5, 58, 0.94],
      ],
    };
  }
  if (mode === 't2') {
    return {
      label,
      r: [
        ...themeABodySingle(v),
        ['A4', 2, 2, v - 2, 0.95], r(0.5),
        ['D5', 0.5, 4, v - 4, 0.92], ['C5', 0.5, 3, v - 6, 0.92], ['B4', 0.5, 2, v - 6, 0.92],
      ],
      l: [
        ...arp8_4('Am', 62),
        ...arp8_4('Am', 62),
        ...arp8_2('Am', 62), ...arp8_2('F', 64),
        ...arp8_2('Am', 62), ...arp8_1('D2', 'A2', 62), ...arp8_1('E2', 'G#3', 62),
      ],
    };
  }
  const octB = mode === 't4' || mode === 't5';
  const rhBody = mode === 't5' ? themeABodyConcert(v) : mode === 't4' ? themeABodyRich(v) : themeABodySingle(v);
  const bar4R = mode === 't5'
    ? [
        [['E4', 'A4'], 2, [1, 3], v - 2, 0.96], r(0.5),
        [['F4', 'D5'], 0.5, [1, 5], v - 2, 0.92],
        [['E4', 'C5'], 0.5, [1, 4], v - 4, 0.92],
        [['D4', 'G#4', 'B4'], 0.5, [1, 3, 5], v - 2, 0.92],
      ]
    : [
        ['A4', 2, 2, v - 2, 0.95], r(0.5),
        ['D5', 0.5, 4, v - 4, 0.92], ['C5', 0.5, 3, v - 6, 0.92], ['B4', 0.5, 2, v - 6, 0.92],
      ];
  return {
    label,
    r: [...rhBody, ...bar4R],
    l: [
      ...harp4('Am', 62, octB),
      ...harp2('Am', 62, octB), ...harp2(mode === 't5' ? 'Am7' : 'Am', 62, false),
      ...harp2('Fmaj7', 64, octB), ...harp2('F', 64, false),
      ...harp2('Am', 62, octB), ...tri('D2', 'A2', 'F3', 62), ...turnE7Tri(64, octB),
    ],
  };
};

// 4-taktowy blok Tematu A2 (przechodzący w Epizod B przez oddech na A4)
const makeA2ToB = (label, mode = 't3', v = 86) => {
  const octB = mode === 't4' || mode === 't5';
  const rhBody = mode === 't5' ? themeABodyConcert(v) : themeABodyRich(v);
  const bar4R = mode === 't5'
    ? [
        [['E4', 'A4'], 2, [1, 3], v - 2, 0.96],
        r(0.5),
        ...tri('A4', 'C5', 'E5', v - 14, [1, 2, 4]),
        ['C5', 0.5, 3, v - 4, 0.92],
      ]
    : [
        [['E4', 'A4'], 2, [1, 3], v - 2, 0.95],
        r(1),
        ['A4', 0.5, 2, v - 8, 0.92], ['C5', 0.5, 3, v - 6, 0.92],
      ];
  return {
    label,
    r: [...rhBody, ...bar4R],
    l: [
      ...harp4('Am', 64, octB),
      ...harp2('Am', 64, octB), ...harp2('Am7', 64, false),
      ...harp2('Fmaj7', 66, octB), ...harp2('F', 66, false),
      ...harp2('Am', 64, octB), ...harp2('Am/E', 60, false),
    ],
  };
};

// 5-taktowy finałowy blok Tematu A' dla T1 (prosty) i T2 (ósemkowy)
const makeAFinalSimple = (label, mode = 't1', v = 84) => {
  const rh = [
    // t. 1–2
    ['E5', 2, 5, v, 0.96],
    ['A4', 0.5, 1, v - 8, 0.92], ['B4', 0.5, 2, v - 6, 0.92],
    ['C5', 0.5, 3, v - 4, 0.92], ['D5', 0.5, 4, v - 2, 0.92],
    ['E5', 1.5, 5, v + 2, 0.94], ['C5', 0.5, 3, v - 6, 0.9],
    ['E5', 1.5, 5, v, 0.94], ['C5', 0.5, 3, v - 6, 0.9],
    // t. 3: dramatyczne wzniesienie E5 -> F5 -> E5 -> D5 -> C5
    ['E5', 1, 4, v + 2, 0.94], ['F5', 0.5, 5, v + 4, 0.92], ['E5', 0.5, 4, v + 1, 0.92],
    ['D5', 1, 3, v, 0.94], ['C5', 1, 2, v - 2, 0.94],
    // t. 4: B4 -> E5 (kadencja na E7)
    ['B4', 2, 2, v - 3, 0.94], ['E5', 2, 5, v - 1, 0.94],
    // t. 5: rozwiązanie na A4
    [mode === 't2' ? ['A4', 'C5', 'E5'] : 'A4', 4, mode === 't2' ? [1, 2, 4] : 1, v - 8, 0.96],
  ];
  if (mode === 't1') {
    return {
      label,
      r: rh,
      l: [
        ['A2', 4, 5, 58, 0.94],
        ['A2', 4, 5, 58, 0.94],
        ['D2', 4, 5, 58, 0.94],
        ['E2', 4, 5, 60, 0.94],
        ['A2', 4, 5, 56, 0.96],
      ],
    };
  }
  return {
    label,
    r: rh,
    l: [
      ...arp8_4('Am', 64),
      ...arp8_2('Am', 64), ...arp8_2('C/G', 64),
      ...arp8_2('F', 66), ...arp8_2('Dm', 66),
      ...arp8_2('Am/E', 66), ...arp8_2('E7', 66),
      [['A2', 'E3', 'A3'], 4, [5, 2, 1], 60, 0.96],
    ],
  };
};

// ── Epizod B — Śpiewny (C-dur / d-moll / D#dim7 / E7) ────────────────────────

// Pierwsze 4 takty Epizodu B (16 uderzeń) — używane w T2 (ósemki) i jako początek T3–T5
const makeBPart1 = (label, mode = 't3', v = 88) => {
  const isT2 = mode === 't2';
  const rich = mode === 't4' || mode === 't5';
  const rh = rich
    ? [
        // t. 1: G7 — wznoszący motyw łabędzia od B4
        [['F4', 'G4', 'B4'], 2, [1, 2, 4], v, 0.96],
        ['C5', 0.5, 1, v - 4, 0.92], ['D5', 0.5, 2, v - 2, 0.92],
        ['E5', 0.5, 3, v, 0.92], ['F5', 0.5, 4, v + 2, 0.92],
        // t. 2: C-dur — świetlisty szczyt G5
        [['C5', 'E5', 'G5'], 1.5, [1, 2, 5], v + 6, 0.94], [['C5', 'E5'], 0.5, [1, 3], v - 2, 0.9],
        [['C5', 'E5', 'G5'], 1.5, [1, 2, 5], v + 4, 0.94], [['C5', 'E5'], 0.5, [1, 3], v - 2, 0.9],
        // t. 3: F -> Dm7 — ekspresyjne zejście od A5
        [['C5', 'F5', 'A5'], 1.5, [1, 3, 5], v + 7, 0.94], [['C5', 'F5'], 0.5, [1, 3], v - 1, 0.9],
        [['A4', 'F5'], 0.5, [1, 5], v + 1, 0.92], ['E5', 0.5, 4, v - 2, 0.92],
        [['F4', 'D5'], 0.5, [1, 4], v - 2, 0.92], ['C5', 0.5, 3, v - 4, 0.92],
        // t. 4: Am/E -> E7 — zawieszenie dominantowe
        [['E4', 'A4', 'C5'], 1, [1, 2, 4], v - 1, 0.94],
        [['E4', 'A4'], 1, [1, 3], v - 4, 0.94],
        [['E4', 'G#4', 'B4'], 1.5, [1, 2, 4], v + 1, 0.94],
        [['G#4', 'D5'], 0.5, [2, 5], v, 0.92],
      ]
    : [
        ['B4', 2, 2, v, 0.96],
        ['C5', 0.5, 1, v - 4, 0.92], ['D5', 0.5, 2, v - 2, 0.92],
        ['E5', 0.5, 3, v, 0.92], ['F5', 0.5, 4, v + 2, 0.92],
        ['G5', 1.5, 5, v + 4, 0.94], ['E5', 0.5, 3, v - 4, 0.9],
        ['G5', 1.5, 5, v + 2, 0.94], ['E5', 0.5, 3, v - 4, 0.9],
        ['A5', 1.5, 5, v + 5, 0.94], ['F5', 0.5, 3, v - 2, 0.9],
        ['F5', 0.5, 4, v - 1, 0.92], ['E5', 0.5, 3, v - 4, 0.92],
        ['D5', 0.5, 2, v - 4, 0.92], ['C5', 0.5, 1, v - 6, 0.92],
        ['C5', 1, 3, v - 2, 0.94], ['A4', 1, 1, v - 4, 0.94],
        ['B4', 1.5, 2, v, 0.94], ['D5', 0.5, 4, v - 2, 0.92],
      ];

  if (isT2) {
    return {
      label,
      r: rh,
      l: [
        ...arp8_4('G7', 64),
        ...arp8_4('C', 66),
        ...arp8_2('F', 68), ...arp8_2('Dm7', 66),
        ...arp8_2('Am/E', 66), ...arp8_2('E7', 68),
      ],
    };
  }
  const octB = mode === 't4' || mode === 't5';
  return {
    label,
    r: rh,
    l: [
      ...harp2('G7/B', 64, false), ...harp2('G7', 66, octB),
      ...harp4('C', 68, octB),
      ...harp2('F', 70, octB), ...harp2('Dm7', 68, octB),
      ...harp2('Am/E', 68, octB), ...harp2('E7', 70, octB),
    ],
  };
};

// Drugie 4 takty Epizodu B (16 uderzeń): C -> A7/C# -> Dm -> F/C -> Bm7b5 -> D#dim7 -> Am/E -> E7
const makeBPart2 = (mode = 't3', v = 90) => {
  const octB = mode === 't4' || mode === 't5';
  const concert = mode === 't5';
  const rh = concert
    ? [
        // t. 5: C -> A7/C#
        [['G4', 'C5', 'E5'], 1.5, [1, 3, 5], v + 2, 0.95], [['C5', 'E5'], 0.5, [2, 4], v - 2, 0.92],
        [['A4', 'C#5', 'G5'], 1.5, [1, 2, 5], v + 5, 0.95], [['C#5', 'E5'], 0.5, [2, 4], v, 0.92],
        // t. 6: Dm -> F/C
        [['A4', 'D5', 'F5'], 1.5, [1, 3, 5], v + 6, 0.95], [['A4', 'D5'], 0.5, [1, 3], v - 1, 0.92],
        [['C5', 'F5', 'A5'], 1.5, [1, 3, 5], v + 8, 0.95], [['C5', 'F5'], 0.5, [1, 3], v, 0.92],
        // t. 7: Bm7b5 -> D#dim7 (charakterystyczne napięcie vii°7/V Czajkowskiego)
        [['B4', 'D5', 'F5'], 1.5, [1, 2, 4], v + 6, 0.95], [['B4', 'D5'], 0.5, [1, 3], v, 0.92],
        [['C5', 'D#5', 'F#5'], 1, [1, 2, 4], v + 8, 0.95], [['D#5', 'F#5', 'A5'], 1, [1, 2, 5], v + 9, 0.95],
        // t. 8: Am/E -> E7 — kulminacyjne westchnienie i zwrot
        [['C5', 'E5', 'A5'], 1, [1, 2, 5], v + 7, 0.95], [['C5', 'E5'], 1, [2, 4], v + 1, 0.94],
        [['B4', 'E5', 'G#5'], 1.5, [1, 3, 5], v + 5, 0.95], [['G#4', 'B4', 'D5'], 0.5, [1, 2, 4], v + 2, 0.92],
      ]
    : [
        // t. 5
        [['G4', 'C5'], 1.5, [1, 3], v, 0.94], ['E5', 0.5, 5, v - 2, 0.92],
        [['C#5', 'G5'], 1.5, [2, 5], v + 3, 0.94], ['E5', 0.5, 3, v - 2, 0.92],
        // t. 6
        [['D5', 'F5'], 1.5, [2, 4], v + 4, 0.94], ['D5', 0.5, 2, v - 2, 0.92],
        [['C5', 'A5'], 1.5, [1, 5], v + 6, 0.94], ['F5', 0.5, 3, v - 1, 0.92],
        // t. 7
        [['D5', 'F5'], 1.5, [2, 4], v + 4, 0.94], ['D5', 0.5, 2, v - 2, 0.92],
        [['C5', 'D#5'], 1, [1, 2], v + 5, 0.94], [['D#5', 'F#5'], 1, [2, 4], v + 6, 0.94],
        // t. 8
        [['C5', 'E5'], 1.5, [2, 4], v + 4, 0.94], ['C5', 0.5, 2, v - 2, 0.92],
        [['G#4', 'B4'], 1.5, [1, 2], v + 2, 0.94], ['D5', 0.5, 4, v, 0.92],
      ];
  return {
    r: rh,
    l: [
      ...harp2('C', 68, octB), ...harp2('A7/C#', 70, false),
      ...harp2('Dm', 72, octB), ...harp2('F/C', 74, octB),
      ...harp2('Bm7b5', 74, false), ...harp2('D#dim7', 76, false),
      ...harp2('Am/E', 74, octB), ...harp2('E7', 74, octB),
    ],
  };
};

// ── Temat waltorni i wiolonczel (Faktura odwrócona — 8 taktów = 32 uderzenia) ─

// Migoczące triole smyczków/harfy w prawej ręce (wszystkie dźwięki >= G4)
const shimBeat = (a, b, c, v = 64, thick = false) =>
  thick
    ? [
        [[a, b], T, [1, 2], v, 0.95],
        [[b, c], T, [2, 4], v - 5, 0.95],
        [[a, c], T, [1, 5], v - 4, 0.95],
      ]
    : [
        [a, T, 1, v, 0.95],
        [b, T, 3, v - 6, 0.95],
        [c, T, 5, v - 5, 0.95],
      ];

const shim2 = (a, b, c, v = 64, thick = false) => [
  ...shimBeat(a, b, c, v, thick),
  ...shimBeat(a, b, c, v - 3, thick),
];

const shim4 = (a, b, c, v = 64, thick = false) => [
  ...shim2(a, b, c, v, thick),
  ...shim2(a, b, c, v - 4, thick),
];

const makeHornSection = (label, concert = false) => {
  const hv = concert ? 96 : 90;
  const n = (lo, hi) => (concert ? [lo, hi] : hi);
  const f = (single) => (concert ? [5, 1] : single);

  const hornBody = [
    [n('E3', 'E4'), 2, f(1), hv, 0.96],
    [n('A2', 'A3'), 0.5, f(4), hv - 6, 0.92], [n('B2', 'B3'), 0.5, f(3), hv - 4, 0.92],
    [n('C3', 'C4'), 0.5, f(2), hv - 2, 0.92], [n('D3', 'D4'), 0.5, f(1), hv, 0.92],
    [n('E3', 'E4'), 1.5, f(1), hv + 3, 0.94], [n('C3', 'C4'), 0.5, f(2), hv - 4, 0.9],
    [n('E3', 'E4'), 1.5, f(1), hv + 1, 0.94], [n('C3', 'C4'), 0.5, f(2), hv - 4, 0.9],
    [n('E3', 'E4'), 1.5, f(1), hv + 4, 0.94], [n('A2', 'A3'), 0.5, f(3), hv - 2, 0.9],
    [n('C3', 'C4'), 0.5, f(2), hv, 0.92], [n('A2', 'A3'), 0.5, f(3), hv - 4, 0.9],
    [n('F2', 'F3'), 0.5, f(5), hv - 4, 0.9], [n('C3', 'C4'), 0.5, f(2), hv + 1, 0.94],
  ];

  return {
    label,
    r: [
      // tt. 1–4: migotanie Am -> Fmaj7 -> F -> Am -> Dm -> E7
      ...shim4('A4', 'C5', 'E5', 62, concert),
      ...shim2('A4', 'C5', 'E5', 64, concert), ...shim2('C5', 'E5', 'A5', 66, concert),
      ...shim2('A4', 'C5', 'E5', 66, concert), ...shim2('A4', 'C5', 'F5', 68, concert),
      ...shim2('A4', 'C5', 'E5', 64, concert), ...shimBeat('A4', 'D5', 'F5', 64, concert), ...shimBeat('G#4', 'B4', 'E5', 66, concert),
      // tt. 5–8: narastające napięcie prowadzące w A7 do d-moll
      ...shim4('A4', 'C5', 'E5', 66, concert),
      ...shim2('C5', 'E5', 'A5', 68, concert), ...shim2('A4', 'C5', 'E5', 68, concert),
      ...shim2('A4', 'C5', 'E5', 70, concert), ...shim2('A4', 'C5', 'F5', 72, concert),
      ...shim2('A4', 'C5', 'E5', 70, concert), ...shim2('G4', 'C#5', 'E5', 74, concert),
    ],
    l: [
      // tt. 1–4
      ...hornBody,
      [n('A2', 'A3'), 2, f(4), hv - 2, 0.95], r(0.5),
      [n('D3', 'D4'), 0.5, f(1), hv - 2, 0.92],
      [n('C3', 'C4'), 0.5, f(2), hv - 3, 0.92],
      [n('B2', 'B3'), 0.5, f(3), hv - 2, 0.92],
      // tt. 5–8
      ...hornBody,
      [n('A2', 'A3'), 2, f(4), hv, 0.95], r(0.5),
      [n('E3', 'E4'), 0.5, f(1), hv + 2, 0.92],
      [n('D3', 'D4'), 0.5, f(2), hv + 2, 0.92],
      [n('C#3', 'C#4'), 0.5, f(3), hv + 3, 0.92],
    ],
  };
};

// ── Rozwinięcie dramatyczne (8 taktów = 32 uderzenia) ────────────────────────

const makeDevelopment = (label, concert = false) => {
  const v = concert ? 96 : 90;
  const rh = concert
    ? [
        // t. 1: Dm — motyw łabędzia w subdominancie
        [['D5', 'F5', 'A5'], 2, [1, 2, 5], v + 2, 0.94],
        [oct('D5', 'D6'), 0.5, [1, 5], v - 2, 0.9], [oct('E5', 'E6'), 0.5, [1, 5], v, 0.9],
        [oct('F5', 'F6'), 0.5, [1, 5], v + 2, 0.9], [oct('G5', 'G6'), 0.5, [1, 5], v + 4, 0.9],
        // t. 2: Dm -> Dm7/C
        [['A5', 'D6', 'A6'], 1.5, [1, 2, 5], v + 6, 0.92], [oct('F5', 'F6'), 0.5, [1, 5], v, 0.88],
        [['A5', 'C6', 'A6'], 1.5, [1, 2, 5], v + 5, 0.92], [oct('F5', 'F6'), 0.5, [1, 5], v, 0.88],
        // t. 3: Bb-dur — dramatyczny zwrot molowo-durowy
        [['Bb4', 'D5', 'F5', 'Bb5'], 1.5, [1, 2, 3, 5], v + 6, 0.92], [oct('D5', 'D6'), 0.5, [1, 5], v, 0.88],
        [oct('F5', 'F6'), 0.5, [1, 5], v + 2, 0.9], [oct('D5', 'D6'), 0.5, [1, 5], v, 0.88],
        [oct('Bb4', 'Bb5'), 0.5, [1, 5], v - 2, 0.88], [oct('F5', 'F6'), 0.5, [1, 5], v + 2, 0.92],
        // t. 4: G7 — napięcie w stronę C-dur
        [['B4', 'D5', 'F5', 'B5'], 1.5, [1, 2, 3, 5], v + 5, 0.94], [oct('D5', 'D6'), 0.5, [1, 5], v + 1, 0.9],
        [oct('G5', 'G6'), 1, [1, 5], v + 6, 0.92], [oct('F5', 'F6'), 0.5, [1, 5], v + 3, 0.9], [oct('D5', 'D6'), 0.5, [1, 5], v + 2, 0.9],
        // t. 5: C-dur — promienny zryw
        [['G4', 'C5', 'E5', 'G5'], 2, [1, 2, 3, 5], v + 4, 0.94],
        [oct('C5', 'C6'), 0.5, [1, 5], v, 0.9], [oct('D5', 'D6'), 0.5, [1, 5], v + 2, 0.9],
        [oct('E5', 'E6'), 0.5, [1, 5], v + 4, 0.9], [oct('F5', 'F6'), 0.5, [1, 5], v + 5, 0.9],
        // t. 6: C -> Am
        [['G5', 'C6', 'G6'], 1.5, [1, 2, 5], v + 8, 0.92], [oct('E5', 'E6'), 0.5, [1, 5], v + 2, 0.88],
        [['A5', 'C6', 'E6', 'A6'], 1.5, [1, 2, 3, 5], v + 9, 0.92], [oct('E5', 'E6'), 0.5, [1, 5], v + 2, 0.88],
        // t. 7: F -> Dm
        [['F5', 'A5', 'C6', 'F6'], 1, [1, 2, 3, 5], v + 8, 0.92], [oct('A5', 'A6'), 1, [1, 5], v + 10, 0.92],
        [['F5', 'A5', 'D6', 'F6'], 1, [1, 2, 3, 5], v + 9, 0.92], [oct('D5', 'D6'), 1, [1, 5], v + 5, 0.92],
        // t. 8: E7 — grzmiące wejście na dominantę
        [['E5', 'G#5', 'B5', 'E6'], 1, [1, 2, 3, 5], v + 8, 0.9],
        [['G#5', 'B5', 'D6', 'G#6'], 1, [1, 2, 3, 5], v + 10, 0.9],
        [['E5', 'G#5', 'B5', 'E6'], 1, [1, 2, 3, 5], v + 10, 0.9],
        [oct('D5', 'D6'), 0.5, [1, 5], v + 6, 0.9], [oct('B4', 'B5'), 0.5, [1, 5], v + 6, 0.9],
      ]
    : [
        // t. 1: Dm
        [['D5', 'A5'], 2, [1, 5], v, 0.94],
        ['D5', 0.5, 1, v - 4, 0.9], ['E5', 0.5, 2, v - 2, 0.9],
        ['F5', 0.5, 3, v, 0.9], ['G5', 0.5, 4, v + 2, 0.9],
        // t. 2: Dm -> Dm7/C
        [['F5', 'A5'], 1.5, [3, 5], v + 4, 0.92], ['F5', 0.5, 3, v - 2, 0.88],
        [['D5', 'A5'], 1.5, [1, 5], v + 3, 0.92], ['F5', 0.5, 3, v - 2, 0.88],
        // t. 3: Bb
        [['D5', 'Bb5'], 1.5, [1, 5], v + 5, 0.92], ['D5', 0.5, 2, v - 2, 0.88],
        ['F5', 0.5, 3, v, 0.9], ['D5', 0.5, 2, v - 2, 0.88],
        ['Bb4', 0.5, 1, v - 4, 0.88], ['F5', 0.5, 4, v + 1, 0.92],
        // t. 4: G7
        [['D5', 'B5'], 1.5, [1, 5], v + 4, 0.94], ['D5', 0.5, 2, v - 1, 0.9],
        [['B4', 'G5'], 1, [1, 5], v + 4, 0.92], ['F5', 0.5, 4, v, 0.9], ['D5', 0.5, 2, v - 1, 0.9],
        // t. 5: C
        [['C5', 'G5'], 2, [1, 5], v + 3, 0.94],
        ['C5', 0.5, 1, v - 2, 0.9], ['D5', 0.5, 2, v, 0.9],
        ['E5', 0.5, 3, v + 2, 0.9], ['F5', 0.5, 4, v + 4, 0.9],
        // t. 6: C -> Am
        [['E5', 'G5'], 1.5, [3, 5], v + 6, 0.92], ['E5', 0.5, 3, v, 0.88],
        [['C5', 'A5'], 1.5, [1, 5], v + 7, 0.92], ['E5', 0.5, 3, v, 0.88],
        // t. 7: F -> Dm
        [['C5', 'F5'], 1, [2, 4], v + 6, 0.92], [['C5', 'A5'], 1, [1, 5], v + 8, 0.92],
        [['A4', 'F5'], 1, [1, 5], v + 7, 0.92], [['A4', 'D5'], 1, [1, 3], v + 4, 0.92],
        // t. 8: E7
        [oct('E5', 'E6'), 1, [1, 5], v + 7, 0.9],
        [['G#5', 'D6'], 1, [1, 5], v + 8, 0.9],
        [['B5', 'E6'], 1, [2, 5], v + 9, 0.9],
        ['D6', 0.5, 4, v + 6, 0.9], ['B5', 0.5, 2, v + 6, 0.9],
      ];

  const lh = concert
    ? [
        ...tutti4('Dm', 86, true),
        ...tutti2('Dm', 88, true), ...tutti2('Dm7/C', 88, true),
        ...tutti4('Bb', 90, true),
        ...tutti4('G7', 90, true),
        ...tutti4('C', 92, true),
        ...tutti2('C', 94, true), ...tutti2('Am', 96, true),
        ...tutti2('F', 98, true), ...tutti2('Dm', 98, true),
        ...tutti4('E7', 100, true),
      ]
    : [
        ...harp4('Dm', 76, true),
        ...harp2('Dm', 78, true), ...harp2('Dm7/C', 78, false),
        ...harp4('Bb', 80, true),
        ...harp4('G7', 80, true),
        ...harp4('C', 82, true),
        ...harp2('C', 84, true), ...harp2('Am', 86, true),
        ...tutti2('F', 86, false), ...tutti2('Dm', 86, false),
        ...tutti4('E7', 90, false),
      ];

  return { label, r: rh, l: lh };
};

// ── Stringendo na pedale dominanty (tylko T5 — 4 takty = 16 uderzeń) ─────────

const makeStringendoT5 = (label) => ({
  label,
  r: [
    // t. 1: F -> D#dim7
    [['A4', 'C5', 'F5', 'A5'], 1, [1, 2, 3, 5], 100, 0.88],
    ...tri('F5', 'A5', 'C6', 96, [1, 3, 5]),
    [['C5', 'D#5', 'F#5', 'A5'], 1, [1, 2, 3, 5], 102, 0.88],
    ...tri('F#5', 'A5', 'C6', 98, [1, 3, 5]),
    // t. 2: Am/E -> G#dim7
    [['C5', 'E5', 'A5', 'C6'], 1, [1, 2, 3, 5], 104, 0.88],
    ...tri('A5', 'C6', 'E6', 100, [1, 2, 4]),
    [['B4', 'D5', 'F5', 'G#5'], 1, [1, 2, 3, 5], 104, 0.88],
    ...tri('D5', 'F5', 'B5', 100, [1, 2, 5]),
    // t. 3: E7 — rwąca kaskada arpeggiowa w górę
    ...tri('E4', 'G#4', 'B4', 94, [1, 2, 3]),
    ...tri('D5', 'E5', 'G#5', 98, [1, 2, 4]),
    ...tri('B5', 'D6', 'E6', 104, [1, 2, 3]),
    ...tri('G#6', 'E6', 'D6', 108, [5, 3, 2]),
    // t. 4: E7 — cztery potężne uderzenia prowadzące w tutti
    [['B5', 'E6', 'G#6'], 1, [1, 3, 5], 108, 0.84],
    [['G#5', 'B5', 'E6'], 1, [1, 2, 5], 106, 0.84],
    [['E5', 'G#5', 'B5', 'D6'], 1, [1, 2, 3, 5], 108, 0.84],
    [['E5', 'G#5', 'B5', 'E6'], 1, [1, 2, 3, 5], 112, 0.86],
  ],
  l: [
    ...tutti2('F', 98, true), ...tutti2('D#dim7', 100, true),
    ...tutti2('Am/E', 102, true), ...tutti2('G#dim7', 102, true),
    ...surgeBeat('E7', 104), ...surgeBeat('E7', 106), ...surgeBeat('E7', 108), ...surgeBeat('E7', 110),
    ...surgeBeat('E7', 110), ...surgeBeat('E7', 110), ...surgeBeat('E7', 112), ...surgeBeat('E7', 114),
  ],
});

// ── Kulminacja Tutti (8 taktów = 32 uderzenia) ───────────────────────────────

const makeTutti = (label, concert = false) => {
  const v = concert ? 104 : 98;
  const body = concert ? themeABodyGrand(v) : themeABodyOct(v);
  const full = concert;

  const bar4R = concert
    ? [
        [['A4', 'C5', 'E5', 'A5'], 2, [1, 2, 3, 5], v + 4, 0.94], r(0.5),
        [['D5', 'F5', 'D6'], 0.5, [1, 2, 5], v + 2, 0.9],
        [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v + 2, 0.9],
        [['B4', 'G#5', 'B5'], 0.5, [1, 4, 5], v + 4, 0.9],
      ]
    : [
        [oct('A4', 'A5'), 2, [1, 5], v + 2, 0.94], r(0.5),
        [oct('D5', 'D6'), 0.5, [1, 5], v, 0.9],
        [oct('C5', 'C6'), 0.5, [1, 5], v, 0.9],
        [oct('B4', 'B5'), 0.5, [1, 5], v + 2, 0.9],
      ];

  const a2PeakR = concert
    ? [
        // tt. 5–6: E6 — A B C D | E6. C6 E6. C6
        [['E5', 'A5', 'C6', 'E6'], 2, [1, 2, 3, 5], v + 8, 0.94],
        [oct('A4', 'A5'), 0.5, [1, 5], v - 2, 0.9], [oct('B4', 'B5'), 0.5, [1, 5], v, 0.9],
        [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v + 2, 0.9], [['D5', 'F5', 'D6'], 0.5, [1, 2, 5], v + 4, 0.9],
        [['E5', 'A5', 'C6', 'E6'], 1.5, [1, 2, 3, 5], v + 9, 0.92], [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v, 0.88],
        [['E5', 'G5', 'C6', 'E6'], 1.5, [1, 2, 4, 5], v + 8, 0.92], [['C5', 'E5', 'C6'], 0.5, [1, 2, 5], v, 0.88],
        // t. 7: dramatyczne E6 -> F6 -> E6 -> D6 -> C6
        [['E5', 'A5', 'C6', 'E6'], 1, [1, 2, 3, 5], v + 10, 0.92],
        [['F5', 'A5', 'C6', 'F6'], 0.5, [1, 2, 3, 5], v + 12, 0.9],
        [oct('E5', 'E6'), 0.5, [1, 5], v + 8, 0.9],
        [['D5', 'F5', 'A5', 'D6'], 1, [1, 2, 3, 5], v + 10, 0.92],
        [['C5', 'E5', 'A5', 'C6'], 1, [1, 2, 3, 5], v + 8, 0.92],
        // t. 8: B5 -> E6 -> G#5 -> B5
        [['B4', 'E5', 'G#5', 'B5'], 1.5, [1, 2, 3, 5], v + 10, 0.92],
        [oct('E5', 'E6'), 1.5, [1, 5], v + 12, 0.92],
        [oct('D5', 'D6'), 0.5, [1, 5], v + 8, 0.9],
        [oct('B4', 'B5'), 0.5, [1, 5], v + 8, 0.9],
      ]
    : [
        [oct('E5', 'E6'), 2, [1, 5], v + 6, 0.94],
        [oct('A4', 'A5'), 0.5, [1, 5], v - 4, 0.9], [oct('B4', 'B5'), 0.5, [1, 5], v - 2, 0.9],
        [oct('C5', 'C6'), 0.5, [1, 5], v, 0.9], [oct('D5', 'D6'), 0.5, [1, 5], v + 2, 0.9],
        [oct('E5', 'E6'), 1.5, [1, 5], v + 6, 0.92], [oct('C5', 'C6'), 0.5, [1, 5], v - 2, 0.88],
        [oct('E5', 'E6'), 1.5, [1, 5], v + 5, 0.92], [oct('C5', 'C6'), 0.5, [1, 5], v - 2, 0.88],
        [oct('E5', 'E6'), 1, [1, 5], v + 6, 0.92],
        [oct('F5', 'F6'), 0.5, [1, 5], v + 8, 0.9],
        [oct('E5', 'E6'), 0.5, [1, 5], v + 4, 0.9],
        [oct('D5', 'D6'), 1, [1, 5], v + 6, 0.92],
        [oct('C5', 'C6'), 1, [1, 5], v + 4, 0.92],
        [oct('B4', 'B5'), 2, [1, 5], v + 5, 0.92],
        [oct('E5', 'E6'), 2, [1, 5], v + 7, 0.92],
      ];

  return {
    label,
    r: [...body, ...bar4R, ...a2PeakR],
    l: [
      ...tutti4('Am', 96, full),
      ...tutti4('Am', 98, full),
      ...tutti2('F', 100, full), ...tutti2('F', 100, full),
      ...tutti2('Am', 98, full), ...tuttiBeat('Dm', 98, full), ...tuttiBeat('E7', 100, full),
      ...tutti4('Am', 102, full),
      ...tutti2('Am', 102, full), ...tutti2('C', 100, full),
      ...tutti2('F', 104, full), ...tutti2('Dm', 104, full),
      ...tutti2('E7', 106, full), ...tutti2('E7', 108, full),
    ],
  };
};

// ── Maestoso — finałowa kulminacja (tylko T5 — 4 takty = 16 uderzeń) ─────────

const makeMaestosoT5 = (label) => ({
  label,
  r: [
    // t. 1: F -> Dm — tragiczny szczyt na A6
    [['A5', 'C6', 'F6', 'A6'], 1.5, [1, 2, 4, 5], 116, 0.94],
    [oct('F5', 'F6'), 0.5, [1, 5], 106, 0.9],
    [['D5', 'F5', 'A5', 'D6'], 1.5, [1, 2, 3, 5], 112, 0.94],
    [oct('A4', 'A5'), 0.5, [1, 5], 102, 0.9],
    // t. 2: Am/E -> D#dim7
    [['C5', 'E5', 'A5', 'C6'], 2, [1, 2, 3, 5], 114, 0.94],
    [['D#5', 'F#5', 'A5', 'C6'], 1, [1, 2, 3, 5], 114, 0.92],
    [['C5', 'D#5', 'F#5', 'A5'], 1, [1, 2, 3, 5], 110, 0.92],
    // t. 3: Am/E -> E7
    [['E5', 'A5', 'C6', 'E6'], 2, [1, 2, 3, 5], 116, 0.94],
    [['E5', 'G#5', 'B5', 'D6'], 1, [1, 2, 3, 5], 114, 0.92],
    [['E5', 'G#5', 'D6', 'E6'], 1, [1, 2, 4, 5], 118, 0.94],
    // t. 4: rozwiązanie na Am i dramatyczne opadanie w cichą kodę
    [['E5', 'A5', 'C6', 'E6'], 2, [1, 2, 3, 5], 112, 0.96],
    [['C5', 'E5', 'A5', 'C6'], 1, [1, 2, 3, 5], 94, 0.96],
    [['A4', 'C5', 'E5', 'A5'], 1, [1, 2, 3, 5], 80, 0.96],
  ],
  l: [
    ...tutti2('F', 110, true), ...tutti2('Dm', 108, true),
    ...tutti2('Am/E', 110, true), ...tutti2('D#dim7', 110, true),
    ...tutti2('Am/E', 112, true), ...tutti2('E7', 114, true),
    ...tutti2('Am', 108, true), ...harp2('Am', 78, true),
  ],
});

// ── Kulminacja i koda dla T3 (6 taktów = 24 uderzenia) ───────────────────────

const makeClimaxCodaT3 = (label) => ({
  label,
  r: [
    // tt. 1–2: wzmocniony powrót A2
    [['C5', 'E5'], 2, [3, 5], 92, 0.95],
    ['A4', 0.5, 1, 82, 0.92], ['B4', 0.5, 2, 84, 0.92],
    ['C5', 0.5, 3, 86, 0.92], ['D5', 0.5, 4, 88, 0.92],
    [['C5', 'E5'], 1.5, [3, 5], 94, 0.94], ['C5', 0.5, 3, 84, 0.9],
    [['A4', 'E5'], 1.5, [1, 5], 92, 0.94], ['C5', 0.5, 3, 84, 0.9],
    // t. 3: F -> Dm
    [['C5', 'E5'], 1, [3, 5], 92, 0.94], [['C5', 'F5'], 0.5, [2, 5], 94, 0.92],
    ['E5', 0.5, 4, 88, 0.92], [['A4', 'D5'], 1, [1, 4], 88, 0.94],
    [['A4', 'C5'], 1, [1, 3], 84, 0.94],
    // t. 4: Am/E -> E7
    [['G#4', 'B4'], 2, [1, 2], 82, 0.94],
    [['G#4', 'E5'], 2, [1, 5], 84, 0.94],
    // t. 5: echo wygasające (Am)
    [['A4', 'C5', 'E5'], 2, [1, 2, 4], 74, 0.96],
    ['E5', 1, 4, 64, 0.96], ['C5', 1, 2, 58, 0.96],
    // t. 6: akord końcowy
    [['A4', 'C5', 'E5'], 4, [1, 2, 4], 56, 0.96],
  ],
  l: [
    ...harp4('Am', 72, false),
    ...harp2('Am', 72, false), ...harp2('C/G', 70, false),
    ...harp2('F', 74, false), ...harp2('Dm', 72, false),
    ...harp2('Am/E', 70, false), ...harp2('E7', 72, false),
    ...harp4('Am', 60, false),
    [['A2', 'E3', 'A3'], 4, [5, 2, 1], 54, 0.96],
  ],
});

// ── Echo i koda dla T4 (6 taktów = 24 uderzenia) ─────────────────────────────

const makeCodaT4 = (label) => ({
  label,
  r: [
    // t. 1: pp — dalekie echo tematu oboju
    ['E5', 2, 5, 68, 0.96],
    ['A4', 0.5, 1, 60, 0.94], ['B4', 0.5, 2, 62, 0.94],
    ['C5', 0.5, 3, 64, 0.94], ['D5', 0.5, 4, 64, 0.94],
    // t. 2: westchnienie
    ['E5', 1.5, 5, 66, 0.95], ['C5', 0.5, 3, 58, 0.92],
    ['A4', 2, 2, 56, 0.96],
    // t. 3: plagalne westchnienie Fmaj7 -> Dm
    ['F4', 1, 1, 56, 0.96], ['C5', 1, 4, 60, 0.96],
    ['A4', 2, 2, 56, 0.96],
    // t. 4: E7 -> Am
    [['G#4', 'B4'], 2, [1, 3], 54, 0.96],
    [['A4', 'C5'], 2, [1, 3], 52, 0.96],
    // t. 5: rozpływające się arpeggio harfy
    ...tri('A4', 'C5', 'E5', 52, [1, 2, 4]),
    ...tri('A5', 'E5', 'C5', 50, [5, 3, 2]),
    ...tri('A4', 'C5', 'E5', 46, [1, 2, 4]),
    ...tri('C5', 'A4', 'E4', 44, [4, 2, 1]),
    // t. 6: cichy ciemny akord a-moll
    [['A4', 'C5', 'E5'], 4, [1, 2, 4], 46, 0.96],
  ],
  l: [
    ...harp4('Am', 58, true),
    ...harp4('Am', 54, false),
    ...harp2('Fmaj7', 54, false), ...harp2('Dm', 52, false),
    ...harp2('E7', 50, false), ...harp2('Am', 50, false),
    ...harp4('Am', 48, false),
    [['A2', 'E3', 'A3'], 4, [5, 2, 1], 46, 0.96],
  ],
});

// ── Rozbudowane echo i koda harfowa morendo dla T5 (8 taktów = 32 uderzenia) ─

const makeCodaT5 = (label) => ({
  label,
  r: [
    // t. 1: pp — szeptane echo oboju
    [['A4', 'C5', 'E5'], 2, [1, 2, 5], 68, 0.96],
    ['A4', 0.5, 1, 58, 0.94], ['B4', 0.5, 2, 60, 0.94],
    ['C5', 0.5, 3, 62, 0.94], ['D5', 0.5, 4, 62, 0.94],
    // t. 2: pojedyncze gasnące westchnienie
    [['C5', 'E5'], 1.5, [3, 5], 64, 0.95], ['C5', 0.5, 3, 56, 0.92],
    [['E4', 'A4'], 2, [1, 3], 54, 0.96],
    // t. 3: plagalne Fmaj7 -> Dm6
    [['F4', 'A4'], 1, [1, 2], 56, 0.96], [['A4', 'C5', 'E5'], 1, [1, 2, 5], 60, 0.96],
    [['F4', 'A4', 'D5'], 2, [1, 2, 5], 56, 0.96],
    // t. 4: Am/E -> E7 (ostatnie tchnienie dominanty)
    [['E4', 'A4', 'C5'], 1.5, [1, 2, 4], 54, 0.96], ['A4', 0.5, 2, 50, 0.94],
    [['E4', 'G#4', 'B4'], 1.5, [1, 2, 4], 52, 0.96], ['E5', 0.5, 5, 50, 0.94],
    // t. 5: kaskada księżycowej harfy w górę
    ...tri('A4', 'C5', 'E5', 52, [1, 2, 3]),
    ...tri('A5', 'C6', 'E6', 54, [1, 2, 4]),
    ...tri('A6', 'E6', 'C6', 50, [5, 3, 2]),
    ...tri('A5', 'E5', 'C5', 46, [4, 2, 1]),
    // t. 6: opadanie harfy w ciszę
    ...tri('A4', 'C5', 'E5', 46, [1, 2, 4]),
    ...tri('A5', 'E5', 'C5', 44, [5, 3, 2]),
    ...tri('A4', 'C5', 'A4', 42, [2, 4, 2]),
    ...tri('E4', 'A4', 'C5', 40, [1, 2, 4]),
    // t. 7: uroczyste plagalne zakończenie F/A -> Am
    [['A4', 'C5', 'F5'], 2, [1, 2, 5], 48, 0.96],
    [['A4', 'C5', 'E5'], 2, [1, 2, 4], 44, 0.96],
    // t. 8: finalny, mroczny, pełny akord a-moll morendo
    [['A4', 'C5', 'E5', 'A5'], 4, [1, 2, 3, 5], 42, 0.96],
  ],
  l: [
    ...harp4('Am', 58, true),
    ...harp4('Am', 54, false),
    ...harp2('Fmaj7', 54, true), ...harp2('Dm6', 52, false),
    ...harp2('Am/E', 50, false), ...harp2('E7', 48, false),
    ...harp4('Am', 48, true),
    ...harp4('Am', 44, false),
    [['A2', 'F3', 'A3'], 2, [5, 2, 1], 46, 0.96],
    [['A2', 'E3', 'A3'], 2, [5, 2, 1], 44, 0.96],
    [['A2', 'E3', 'A3'], 4, [5, 2, 1], 42, 0.96],
  ],
});

// ── Złożenie wszystkich 5 poziomów trudności ─────────────────────────────────

const t1 = assemble([
  makeA1('Temat A (Otwarcie)', 't1', 80),
  makeAFinalSimple('Temat A\' (Zakończenie)', 't1', 82),
]);

const t2 = assemble([
  makeIntroT2('Wstęp harfy'),
  makeA1('Temat A (Obój)', 't2', 84),
  makeBPart1('Epizod B (C-dur)', 't2', 86),
  makeAFinalSimple('Temat A\' i zakończenie', 't2', 86),
]);

const t3B = makeBPart1('Epizod B (Śpiewny C-dur)', 't3', 88);
const t3B2 = makeBPart2('t3', 90);
const t3 = assemble([
  makeIntroT34('Wstęp harfy', false),
  makeA1('Temat A1 (Solo oboju)', 't3', 84),
  makeA2ToB('Temat A2 (Odpowiedź)', 't3', 86),
  { label: t3B.label, r: [...t3B.r, ...t3B2.r], l: [...t3B.l, ...t3B2.l] },
  makeA1('Repryza A (Wzmocniona)', 't4', 88),
  makeClimaxCodaT3('Kulminacja i koda'),
]);

const t4B = makeBPart1('Epizod B (Śpiewny C-dur)', 't4', 88);
const t4B2 = makeBPart2('t4', 90);
const t4 = assemble([
  makeIntroT34('Wstęp harfy', true),
  makeA1('Temat A1 (Solo oboju)', 't4', 86),
  makeA2ToB('Temat A2 (Odpowiedź)', 't4', 88),
  { label: t4B.label, r: [...t4B.r, ...t4B2.r], l: [...t4B.l, ...t4B2.l] },
  makeHornSection('Temat waltorni (Faktura odwrócona)', false),
  makeDevelopment('Rozwinięcie dramatyczne', false),
  makeTutti('Kulminacja tutti (Oktawy)', false),
  makeCodaT4('Echo tematu i koda'),
]);

const t5B = makeBPart1('Epizod B (Śpiewny C-dur)', 't5', 90);
const t5B2 = makeBPart2('t5', 92);
const t5 = assemble([
  makeIntroT5('Wstęp harfy i smyczków'),
  makeA1('Temat A1 (Solo oboju)', 't5', 88),
  makeA2ToB('Temat A2 (Kontrapunkt)', 't5', 90),
  { label: t5B.label, r: [...t5B.r, ...t5B2.r], l: [...t5B.l, ...t5B2.l] },
  makeHornSection('Temat waltorni i wiolonczel', true),
  makeDevelopment('Rozwinięcie dramatyczne', true),
  makeStringendoT5('Stringendo na pedale dominanty'),
  makeTutti('Kulminacja tutti (Wielkie oktawy)', true),
  makeMaestosoT5('Maestoso (Finałowa kulminacja)'),
  makeCodaT5('Echo i koda harfowa (morendo)'),
]);

const BASE_META = {
  timeSignature: [4, 4],
  keySignature: 'a-moll',
};

export default {
  'jezioro-labedzie': {
    defaultTier: 2,
    tierBpms: { 1: 68, 2: 74, 3: 80, 4: 86, 5: 92 },
    tiers: {
      1: {
        ...BASE_META,
        bpm: 68,
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Spokojne opracowanie otwierającego tematu łabędzia — jednogłosowa melodia prawej ręki i pojedynczy, podtrzymany bas całonutowy w lewej.',
        ...t1,
      },
      2: {
        ...BASE_META,
        bpm: 74,
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Kluczowe sekcje (wstęp harfy, temat A, śpiewny epizod w C-dur i finałowy powrót tematu) z płynnym, ósemkowym akompaniamentem rozłożonym w lewej ręce.',
        ...t2,
      },
      3: {
        ...BASE_META,
        bpm: 80,
        scope: 'extended',
        scopeLabel: 'rozszerzony',
        description:
          'Rozszerzona forma z charakterystycznymi triolowymi falami harfy, pełnym 8-taktowym epizodem B (z napięciem D#dim7 → E7), wzmocnioną repryzą oraz wyciszoną kodą.',
        ...t3,
      },
      4: {
        ...BASE_META,
        bpm: 86,
        scope: 'full',
        scopeLabel: 'całość',
        description:
          'Pełna scena baletowa (nr 10, Moderato): dwuręczny wstęp harfy, solo oboju, epizod C-dur, temat waltorni w lewej ręce pod migoczącymi triolami, dramatyczne rozwinięcie, oktawowe tutti i poetycka koda.',
        ...t4,
      },
      5: {
        ...BASE_META,
        bpm: 92,
        scope: 'full',
        scopeLabel: 'całość · koncert',
        description:
          'Pełne wydanie koncertowe „Sceny” op. 20 nr 10: rozbudowany wstęp harfy i smyczków, kontrapunktyczny temat A, oktawowe waltornie i wiolonczele, rwące stringendo na pedale E7, wielkie 4-dźwiękowe tutti oktawowe, Maestoso do A6 oraz koda harfowa morendo.',
        ...t5,
      },
    },
  },
};
