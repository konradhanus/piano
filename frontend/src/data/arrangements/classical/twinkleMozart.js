/**
 * Wolfgang Amadeus Mozart — 12 Wariacji C-dur na temat „Ah! vous dirai-je, Maman”, KV 265 / 300e
 * („Gwiazdko, gwiazdko” / „Twinkle, Twinkle, Little Star”, ok. 1781–1785 — domena publiczna).
 *
 * Autentyczne, 5-poziomowe opracowanie dla Piano Studio (Casio LK-280, 61 klawiszy C2–C7, MIDI 36–96).
 * Zapis w metrum 4/4 (1 takt 4/4 = 2 takty oryginalnego 2/4 Mozarta; pełny okres A–B–A' = 48 miar).
 *
 * Pięć stopniowanych poziomów (1–5):
 *   1 (Początkujący): fragment — Temat (A–B–A') w wygodnym rejestrze C4–A4, prosty bas I–IV–V (88 BPM)
 *   2 (Podstawowy):   fragment — Temat z repetycją (A–A–B–A'), rejestr Mozarta C5–A5 i bas Albertiego (94 BPM)
 *   3 (Średni):       rozszerzony — Temat + Wariacja I (szesnastki w PR) + Wariacja III (triole w PR) (98 BPM)
 *   4 (Zaawansowany): całość — Temat + Var. I + Var. II + Var. III + Var. VIII (c-moll) + powrót A' i koda (102 BPM)
 *   5 (Mistrzowski):  całość · koncert — Temat (A–A–B–A') + Var. I + Var. II + Var. III + Var. V (synkopy)
 *                     + Var. VIII (c-moll) + Var. X (brillante, oktawy) + koda koncertowa do C7 (108 BPM)
 */

const TIME_SIGNATURE = [4, 4];
const KEY_SIGNATURE = 'C-dur';
const T = 1 / 3; // triola ósemkowa (3 nuty = 1 miara, 6 nut = 2 miary)

// ── Narzędzia konstrukcyjne ──────────────────────────────────────────────────

const R = (beats) => [null, beats];

const seq = (notes, beats, fingers, vel, gate = 0.88) =>
  notes.map((n, i) => [n, beats, fingers[i] ?? 0, vel, gate]);

const seq16 = (notes, fingers, vel, gate = 0.86) =>
  seq(notes, 0.25, fingers, vel, gate);

const seq8 = (notes, fingers, vel, gate = 0.84) =>
  seq(notes, 0.5, fingers, vel, gate);

/**
 * 6 triol ósemkowych (2 miary) z subtelnym akcentem na początku każdej trójki (dźwięk melodyczny).
 */
const trip6 = (notes, fingers, vel, gate = 0.9) =>
  notes.map((n, i) => [
    n,
    T,
    fingers[i] ?? 0,
    i === 0 || i === 3 ? vel + 7 : vel - 7,
    i === 0 || i === 3 ? Math.min(0.96, gate + 0.04) : gate,
  ]);

/**
 * Klasyczny bas Albertiego w ósemkach na 2 miary (4 × 0.5): dół–góra–środek–góra.
 */
const alberti2 = (lo, mid, hi, vel, fingers = [5, 1, 3, 1], gate = 0.82) => [
  [lo, 0.5, fingers[0], vel + 4, gate],
  [hi, 0.5, fingers[1], vel - 6, gate],
  [mid, 0.5, fingers[2], vel - 4, gate],
  [hi, 0.5, fingers[3], vel - 6, gate],
];

// ── Kanoniczne melodie Tematu (A = 16 miar, B = 16 miar) ─────────────────────

const THEME_A_C4_RH = [
  ['C4', 1, 1, 82, 0.86], ['C4', 1, 1, 80, 0.86],
  ['G4', 1, 4, 86, 0.86], ['G4', 1, 4, 84, 0.86],
  ['A4', 1, 5, 88, 0.88], ['A4', 1, 5, 85, 0.88],
  ['G4', 2, 4, 84, 0.9],
  ['F4', 1, 3, 83, 0.86], ['F4', 1, 3, 81, 0.86],
  ['E4', 1, 2, 82, 0.86], ['E4', 1, 2, 80, 0.86],
  ['D4', 1, 2, 80, 0.86], ['D4', 1, 2, 78, 0.86],
  ['C4', 2, 1, 82, 0.92],
];

const THEME_B_C4_RH = [
  ['G4', 1, 5, 86, 0.86], ['G4', 1, 5, 84, 0.86],
  ['F4', 1, 4, 84, 0.86], ['F4', 1, 4, 82, 0.86],
  ['E4', 1, 3, 82, 0.86], ['E4', 1, 3, 80, 0.86],
  ['D4', 2, 2, 80, 0.9],
  ['G4', 1, 5, 86, 0.86], ['G4', 1, 5, 84, 0.86],
  ['F4', 1, 4, 84, 0.86], ['F4', 1, 4, 82, 0.86],
  ['E4', 1, 3, 82, 0.86], ['E4', 1, 3, 80, 0.86],
  ['D4', 2, 2, 80, 0.9],
];

function makeThemeARH(vel = 84, { cadenceTurn = false } = {}) {
  const m7 = cadenceTurn
    ? [
        ['D5', 0.5, 2, vel, 0.88],
        ['E5', 0.5, 3, vel + 2, 0.88],
        ['F5', 0.5, 4, vel + 1, 0.88],
        ['D5', 0.5, 2, vel - 2, 0.86],
      ]
    : [
        ['D5', 1, 2, vel - 1, 0.8],
        ['D5', 1, 2, vel - 3, 0.8],
      ];
  return [
    ['C5', 1, 1, vel, 0.8], ['C5', 1, 1, vel - 2, 0.8],
    ['G5', 1, 4, vel + 4, 0.8], ['G5', 1, 4, vel + 2, 0.8],
    ['A5', 1, 5, vel + 6, 0.84], ['A5', 1, 5, vel + 3, 0.84],
    ['G5', 2, 4, vel + 1, 0.86],
    ['F5', 1, 3, vel + 2, 0.8], ['F5', 1, 3, vel, 0.8],
    ['E5', 1, 2, vel, 0.8], ['E5', 1, 2, vel - 2, 0.8],
    ...m7,
    ['C5', 2, 1, vel - 1, 0.88],
  ];
}

function makeThemeBRH(vel = 85, { graceEnd = false } = {}) {
  const m16 = graceEnd
    ? [
        ['E5', 0.5, 3, vel + 2, 0.88],
        ['D5', 0.5, 2, vel, 0.88],
        ['D5', 1, 2, vel - 2, 0.84],
      ]
    : [['D5', 2, 2, vel - 2, 0.84]];
  return [
    ['G5', 1, 5, vel + 4, 0.8], ['G5', 1, 5, vel + 2, 0.8],
    ['F5', 1, 4, vel + 2, 0.8], ['F5', 1, 4, vel, 0.8],
    ['E5', 1, 3, vel, 0.8], ['E5', 1, 3, vel - 2, 0.8],
    ['D5', 2, 2, vel - 2, 0.84],
    ['G5', 1, 5, vel + 5, 0.8], ['G5', 1, 5, vel + 3, 0.8],
    ['F5', 1, 4, vel + 3, 0.8], ['F5', 1, 4, vel + 1, 0.8],
    ['E5', 1, 3, vel + 1, 0.8], ['E5', 1, 3, vel - 1, 0.8],
    ...m16,
  ];
}

/**
 * Autentyczny bas Mozarta w równoległych decymach (C3–E3–F3–E3–D3–C3–F3/G3–C3).
 */
function makeMozartBassA(vel = 72, { richCadence = false, finalChord = false } = {}) {
  const m7 = richCadence
    ? [[['F3', 'A3'], 1, [3, 1], vel + 2, 0.84], [['G3', 'B3'], 1, [2, 1], vel + 3, 0.84]]
    : [['F3', 1, 2, vel, 0.82], ['G3', 1, 1, vel + 1, 0.82]];
  const m8 = finalChord
    ? [[['C3', 'E3', 'G3'], 2, [5, 3, 1], vel + 2, 0.9]]
    : richCadence
      ? [[['C3', 'G3'], 2, [5, 1], vel, 0.86]]
      : [['C3', 2, 5, vel, 0.86]];
  return [
    ['C3', 2, 5, vel, 0.84],
    ['E3', 2, 3, vel, 0.84],
    ['F3', 2, 2, vel + 2, 0.86],
    ['E3', 2, 3, vel, 0.84],
    ['D3', 2, 4, vel, 0.84],
    ['C3', 2, 5, vel - 1, 0.84],
    ...m7,
    ...m8,
  ];
}

function makeMozartBassB(vel = 72, { richCadence = false } = {}) {
  const m12 = richCadence
    ? [['G2', 1, 5, vel + 1, 0.8], [['B2', 'D3', 'G3'], 1, [4, 2, 1], vel - 2, 0.78]]
    : [['G2', 2, 5, vel, 0.82]];
  const m16 = richCadence
    ? [['G2', 1, 5, vel + 2, 0.8], [['B2', 'D3', 'F3'], 1, [4, 2, 1], vel, 0.8]]
    : [['G2', 1, 5, vel, 0.82], ['G3', 1, 1, vel - 2, 0.82]];
  return [
    ['E3', 2, 3, vel + 1, 0.84],
    ['D3', 2, 4, vel, 0.84],
    ['C3', 2, 5, vel - 1, 0.84],
    ...m12,
    ['E3', 2, 3, vel + 2, 0.84],
    ['D3', 2, 4, vel + 1, 0.84],
    ['C3', 2, 5, vel, 0.84],
    ...m16,
  ];
}

function makeAlbertiA(vel = 70, { finalChord = false } = {}) {
  return [
    ...alberti2('C3', 'E3', 'G3', vel),
    ...alberti2('E3', 'G3', 'C4', vel, [5, 1, 3, 1]),
    ...alberti2('F3', 'A3', 'C4', vel + 2, [5, 1, 3, 1]),
    ...alberti2('E3', 'G3', 'C4', vel, [5, 1, 3, 1]),
    ...alberti2('D3', 'F3', 'A3', vel, [5, 1, 3, 1]),
    ...alberti2('C3', 'E3', 'G3', vel - 1),
    ['F3', 0.5, 4, vel + 1, 0.82], ['A3', 0.5, 2, vel - 4, 0.82],
    ['G3', 0.5, 3, vel + 2, 0.82], ['B3', 0.5, 1, vel - 3, 0.82],
    ...(finalChord
      ? [[['C3', 'E3', 'G3'], 2, [5, 3, 1], vel + 3, 0.92]]
      : alberti2('C3', 'E3', 'G3', vel)),
  ];
}

function makeAlbertiB(vel = 70) {
  return [
    ...alberti2('E3', 'G3', 'C4', vel + 1),
    ...alberti2('D3', 'F3', 'A3', vel),
    ...alberti2('C3', 'E3', 'G3', vel - 1),
    ...alberti2('G2', 'B2', 'D3', vel),
    ...alberti2('E3', 'G3', 'C4', vel + 2),
    ...alberti2('B2', 'D3', 'G3', vel + 1, [5, 1, 3, 1]),
    ...alberti2('C3', 'E3', 'G3', vel),
    ['G2', 0.5, 5, vel + 1, 0.82], ['D3', 0.5, 2, vel - 4, 0.82],
    ['B2', 0.5, 4, vel - 2, 0.82], ['F3', 0.5, 1, vel - 1, 0.84],
  ];
}

// ── Wariacja I (C-dur, 48 miar): biegniki szesnastkowe w prawej ręce ─────────

function buildVar1A_RH(vel = 86, { isFinal = false } = {}) {
  const m8 = [
    ...seq16(['C5', 'E5', 'G5', 'E5'], [1, 2, 4, 2], vel - 1, 0.84),
    ['C5', 1, 1, vel + 1, isFinal ? 0.9 : 0.76],
  ];
  return [
    // m.1 (C): C5 – C5
    ...seq16(['C5', 'B4', 'C5', 'G4', 'C5', 'D5', 'E5', 'F5'], [3, 2, 3, 1, 2, 3, 1, 2], vel),
    // m.2 (C/E): G5 – G5 z chromatycznym przejściem G#5 -> A5
    ...seq16(['G5', 'F#5', 'G5', 'E5', 'G5', 'F#5', 'G5', 'G#5'], [3, 2, 3, 1, 3, 2, 1, 2], vel + 3),
    // m.3 (F): A5 – A5
    ...seq16(['A5', 'G#5', 'A5', 'F5', 'A5', 'C6', 'B5', 'A5'], [3, 2, 3, 1, 3, 5, 4, 3], vel + 5),
    // m.4 (C/E): G5
    ...seq16(['G5', 'F#5', 'G5', 'E5', 'C5', 'E5', 'G5', 'E5'], [4, 3, 4, 2, 1, 2, 4, 2], vel + 2),
    // m.5 (Dm): F5 – F5
    ...seq16(['F5', 'E5', 'F5', 'D5', 'F5', 'A5', 'G5', 'F5'], [3, 2, 3, 1, 3, 5, 4, 3], vel + 3),
    // m.6 (C): E5 – E5
    ...seq16(['E5', 'D#5', 'E5', 'C5', 'E5', 'G5', 'F5', 'E5'], [3, 2, 3, 1, 3, 5, 4, 3], vel + 1),
    // m.7 (Dm/F -> G7): D5 – D5
    ...seq16(['D5', 'C#5', 'D5', 'A4', 'D5', 'F5', 'E5', 'D5'], [3, 2, 3, 1, 2, 4, 3, 2], vel + 2),
    // m.8 (C): C5
    ...m8,
  ];
}

function buildVar1B_RH(vel = 88) {
  return [
    // m.9 (C/E): G5 – G5
    ...seq16(['G5', 'F#5', 'G5', 'E5', 'G5', 'A5', 'G5', 'E5'], [3, 2, 3, 1, 3, 4, 3, 1], vel + 2),
    // m.10 (Dm): F5 – F5
    ...seq16(['F5', 'E5', 'F5', 'D5', 'F5', 'G5', 'F5', 'D5'], [3, 2, 3, 1, 3, 4, 3, 1], vel + 1),
    // m.11 (C): E5 – E5
    ...seq16(['E5', 'D#5', 'E5', 'C5', 'E5', 'F5', 'E5', 'C5'], [3, 2, 3, 1, 3, 4, 3, 1], vel),
    // m.12 (G): półkadencja na D5
    ...seq16(['D5', 'B4', 'G4', 'B4'], [4, 2, 1, 2], vel - 1, 0.84),
    ['D5', 1, 3, vel, 0.78],
    // m.13 (C/E): G5 – G5 (wyższy łuk koncertowy)
    ...seq16(['G5', 'F#5', 'G5', 'C6', 'G5', 'F#5', 'G5', 'E5'], [2, 1, 2, 5, 3, 2, 3, 1], vel + 4),
    // m.14 (Dm): F5 – F5
    ...seq16(['F5', 'E5', 'F5', 'A5', 'F5', 'E5', 'F5', 'D5'], [2, 1, 2, 5, 3, 2, 3, 1], vel + 3),
    // m.15 (C): E5 – E5
    ...seq16(['E5', 'D#5', 'E5', 'G5', 'E5', 'D#5', 'E5', 'C5'], [2, 1, 2, 5, 3, 2, 3, 1], vel + 1),
    // m.16 (G7): iskrzące zejście dominantowe do A'
    ...seq16(['D5', 'C#5', 'D5', 'B4', 'G5', 'F5', 'E5', 'D5'], [3, 2, 3, 1, 5, 4, 3, 2], vel + 3),
  ];
}

function buildVar1({ rich = false, finalChord = true } = {}) {
  const rVel = rich ? 90 : 86;
  const lVel = rich ? 76 : 70;
  const right = [
    ...buildVar1A_RH(rVel),
    ...buildVar1B_RH(rVel + 1),
    ...buildVar1A_RH(rVel + 2, { isFinal: true }),
  ];
  const left = [
    ...makeMozartBassA(lVel, { richCadence: rich }),
    ...makeMozartBassB(lVel, { richCadence: rich }),
    ...makeMozartBassA(lVel + 2, { richCadence: rich, finalChord }),
  ];
  return { right, left };
}

// ── Wariacja II (C-dur, 48 miar): biegniki szesnastkowe w lewej ręce ─────────

function buildVar2A_LH(vel = 78, { isFinal = false } = {}) {
  const m8 = [
    ...seq16(['C3', 'E3', 'G3', 'E3'], [5, 3, 1, 3], vel - 1, 0.84),
    isFinal
      ? [['C3', 'G3'], 1, [5, 1], vel + 3, 0.88]
      : ['C3', 1, 5, vel + 1, 0.78],
  ];
  return [
    ...seq16(['C3', 'B2', 'C3', 'D3', 'C3', 'E3', 'G3', 'F3'], [3, 4, 3, 2, 4, 3, 1, 2], vel),
    ...seq16(['E3', 'D#3', 'E3', 'G3', 'C4', 'G3', 'E3', 'G3'], [3, 4, 3, 2, 1, 2, 4, 2], vel + 2),
    ...seq16(['F3', 'E3', 'F3', 'A3', 'C4', 'A3', 'G3', 'F3'], [4, 5, 4, 2, 1, 2, 3, 4], vel + 4),
    ...seq16(['E3', 'D#3', 'E3', 'G3', 'C4', 'G3', 'F3', 'E3'], [3, 4, 3, 2, 1, 2, 3, 4], vel + 1),
    ...seq16(['D3', 'C#3', 'D3', 'F3', 'A3', 'F3', 'E3', 'D3'], [4, 5, 4, 2, 1, 2, 3, 4], vel + 2),
    ...seq16(['C3', 'B2', 'C3', 'E3', 'G3', 'E3', 'D3', 'E3'], [4, 5, 4, 2, 1, 2, 3, 2], vel),
    ...seq16(['F3', 'E3', 'F3', 'A3', 'G3', 'F3', 'E3', 'D3'], [3, 4, 3, 1, 2, 3, 1, 2], vel + 2),
    ...m8,
  ];
}

function buildVar2B_LH(vel = 79) {
  return [
    ...seq16(['E3', 'D#3', 'E3', 'G3', 'C4', 'G3', 'F3', 'E3'], [3, 4, 3, 2, 1, 2, 3, 4], vel + 2),
    ...seq16(['D3', 'C#3', 'D3', 'F3', 'A3', 'F3', 'E3', 'D3'], [4, 5, 4, 2, 1, 2, 3, 4], vel + 1),
    ...seq16(['C3', 'B2', 'C3', 'E3', 'G3', 'C3', 'B2', 'A2'], [3, 4, 3, 2, 1, 3, 4, 5], vel),
    ...seq16(['G2', 'B2', 'D3', 'B2'], [5, 3, 1, 3], vel - 1, 0.84),
    ['G2', 1, 5, vel + 1, 0.78],
    ...seq16(['E3', 'D#3', 'E3', 'G3', 'C4', 'G3', 'E3', 'C3'], [3, 4, 3, 2, 1, 2, 3, 5], vel + 3),
    ...seq16(['B2', 'A2', 'B2', 'D3', 'F3', 'D3', 'B2', 'D3'], [4, 5, 4, 2, 1, 2, 4, 2], vel + 2),
    ...seq16(['C3', 'B2', 'C3', 'E3', 'G3', 'C3', 'B2', 'A2'], [3, 4, 3, 2, 1, 3, 4, 5], vel + 1),
    ...seq16(['G2', 'A2', 'B2', 'C3', 'D3', 'E3', 'F3', 'D3'], [5, 4, 3, 2, 1, 3, 2, 4], vel + 3),
  ];
}

function buildVar2A_RH(vel = 88, { rich = false, isFinal = false } = {}) {
  const m7 = isFinal
    ? [
        [['A4', 'D5'], 0.5, [1, 4], vel + 1, 0.84],
        [['B4', 'E5'], 0.5, [2, 5], vel + 3, 0.84],
        [['F4', 'B4', 'D5'], 1, [1, 3, 5], vel + 2, 0.82],
      ]
    : [
        [['A4', 'D5'], 1, [1, 4], vel, 0.78],
        [rich ? ['F4', 'B4', 'D5'] : ['B4', 'D5'], 1, rich ? [1, 3, 5] : [2, 4], vel + 1, 0.78],
      ];
  const m8 = [
    [rich || isFinal ? ['E4', 'G4', 'C5'] : ['E4', 'C5'], 2, rich || isFinal ? [1, 2, 5] : [1, 5], vel + 1, 0.88],
  ];
  return [
    [rich ? ['E4', 'G4', 'C5'] : ['E4', 'C5'], 1, rich ? [1, 2, 5] : [1, 5], vel, 0.76],
    [['G4', 'C5'], 1, [2, 5], vel - 2, 0.76],
    [['C5', 'G5'], 1, [1, 5], vel + 4, 0.76],
    [['E5', 'G5'], 1, [3, 5], vel + 2, 0.76],
    [rich ? ['C5', 'F5', 'A5'] : ['C5', 'A5'], 1, rich ? [1, 3, 5] : [1, 5], vel + 6, 0.8],
    [['F5', 'A5'], 1, [3, 5], vel + 3, 0.8],
    [['C5', 'E5', 'G5'], 2, [1, 3, 5], vel + 2, 0.84],
    [['A4', 'F5'], 1, [1, 5], vel + 2, 0.78],
    [['D5', 'F5'], 1, [3, 5], vel, 0.78],
    [['G4', 'E5'], 1, [1, 5], vel, 0.78],
    [['C5', 'E5'], 1, [3, 5], vel - 2, 0.78],
    ...m7,
    ...m8,
  ];
}

function buildVar2B_RH(vel = 89, { rich = false } = {}) {
  return [
    [['C5', 'G5'], 1, [1, 5], vel + 3, 0.76], [['E5', 'G5'], 1, [3, 5], vel + 1, 0.76],
    [['A4', 'F5'], 1, [1, 5], vel + 1, 0.76], [['D5', 'F5'], 1, [3, 5], vel - 1, 0.76],
    [['G4', 'E5'], 1, [1, 5], vel, 0.76], [['C5', 'E5'], 1, [3, 5], vel - 2, 0.76],
    [rich ? ['G4', 'B4', 'D5'] : ['B4', 'D5'], 2, rich ? [1, 3, 5] : [2, 4], vel - 1, 0.82],
    [rich ? ['C5', 'E5', 'G5'] : ['C5', 'G5'], 1, rich ? [1, 3, 5] : [1, 5], vel + 5, 0.76],
    [['E5', 'G5'], 1, [3, 5], vel + 3, 0.76],
    [['G4', 'F5'], 1, [1, 5], vel + 4, 0.76],
    [['B4', 'D5', 'F5'], 1, [1, 3, 5], vel + 2, 0.76],
    [['G4', 'E5'], 1, [1, 5], vel + 2, 0.76],
    [['C5', 'E5'], 1, [3, 5], vel, 0.76],
    [['F4', 'B4', 'D5'], 2, [1, 3, 5], vel + 2, 0.84],
  ];
}

function buildVar2({ rich = false } = {}) {
  const rVel = rich ? 91 : 87;
  const lVel = rich ? 80 : 76;
  return {
    right: [
      ...buildVar2A_RH(rVel, { rich }),
      ...buildVar2B_RH(rVel + 1, { rich }),
      ...buildVar2A_RH(rVel + 2, { rich, isFinal: true }),
    ],
    left: [
      ...buildVar2A_LH(lVel),
      ...buildVar2B_LH(lVel + 1),
      ...buildVar2A_LH(lVel + 2, { isFinal: true }),
    ],
  };
}

// ── Wariacja III (C-dur, 48 miar): śpiewne triole ósemkowe w prawej ręce ─────

function buildVar3A_RH(vel = 85, { isFinal = false } = {}) {
  return [
    ...trip6(['C5', 'G4', 'E4', 'C5', 'E5', 'C5'], [5, 3, 1, 3, 5, 2], vel),
    ...trip6(['G5', 'E5', 'C5', 'G5', 'C6', 'G5'], [4, 2, 1, 3, 5, 3], vel + 3),
    ...trip6(['A5', 'F5', 'C5', 'A5', 'C6', 'A5'], [4, 2, 1, 3, 5, 3], vel + 5),
    ...trip6(['G5', 'E5', 'C5', 'E5', 'G5', 'E5'], [5, 3, 1, 2, 4, 2], vel + 2),
    ...trip6(['F5', 'D5', 'A4', 'F5', 'A5', 'F5'], [4, 2, 1, 3, 5, 3], vel + 3),
    ...trip6(['E5', 'C5', 'G4', 'E5', 'G5', 'E5'], [4, 2, 1, 3, 5, 3], vel + 1),
    ...trip6(['D5', 'F5', 'A5', 'G5', 'F5', 'D5'], [1, 2, 5, 4, 3, 2], vel + 3),
    ['C5', T, 1, vel + 5, 0.92], ['G5', T, 5, vel - 5, 0.88], ['E5', T, 3, vel - 6, 0.88],
    [isFinal ? ['C5', 'E5', 'G5', 'C6'] : 'C5', 1, isFinal ? [1, 2, 3, 5] : 1, vel + 2, isFinal ? 0.92 : 0.82],
  ];
}

function buildVar3B_RH(vel = 86) {
  return [
    ...trip6(['G5', 'E5', 'C5', 'G5', 'E5', 'C5'], [5, 3, 1, 5, 3, 1], vel + 3),
    ...trip6(['F5', 'D5', 'A4', 'F5', 'D5', 'A4'], [5, 3, 1, 5, 3, 1], vel + 1),
    ...trip6(['E5', 'C5', 'G4', 'E5', 'C5', 'G4'], [5, 3, 1, 5, 3, 1], vel),
    ['D5', T, 5, vel + 2, 0.9], ['B4', T, 3, vel - 6, 0.86], ['G4', T, 1, vel - 7, 0.86],
    ['D5', 1, 4, vel, 0.8],
    ...trip6(['G5', 'C6', 'E5', 'G5', 'E5', 'C5'], [3, 5, 2, 4, 2, 1], vel + 4),
    ...trip6(['F5', 'A5', 'D5', 'F5', 'D5', 'A4'], [3, 5, 2, 4, 2, 1], vel + 3),
    ...trip6(['E5', 'G5', 'C5', 'E5', 'C5', 'G4'], [3, 5, 2, 4, 2, 1], vel + 1),
    ...trip6(['D5', 'F5', 'B5', 'G5', 'F5', 'D5'], [1, 2, 5, 4, 3, 2], vel + 3),
  ];
}

function buildVar3A_LH(vel = 72, { light = false, isFinal = false } = {}) {
  const c = (lo, top, lf, tf) =>
    light
      ? [[lo, 1, lf, vel + 2, 0.72], [top[top.length - 1], 1, 1, vel - 6, 0.64]]
      : [[lo, 1, lf, vel + 2, 0.72], [top, 1, tf, vel - 6, 0.64]];
  return [
    ...c('C3', ['E3', 'G3'], 5, [3, 1]),
    ...c('E3', ['G3', 'C4'], 4, [2, 1]),
    ...c('F3', ['A3', 'C4'], 4, [2, 1]),
    ...c('E3', ['G3', 'C4'], 4, [2, 1]),
    ...c('D3', ['F3', 'A3'], 5, [3, 1]),
    ...c('C3', ['E3', 'G3'], 5, [3, 1]),
    [light ? 'F3' : ['F3', 'A3'], 1, light ? 2 : [3, 1], vel + 2, 0.78],
    [light ? 'G3' : ['G3', 'B3'], 1, light ? 1 : [2, 1], vel + 3, 0.78],
    ...(isFinal
      ? [[['C3', 'E3', 'G3'], 2, [5, 3, 1], vel + 3, 0.92]]
      : c('C3', ['E3', 'G3'], 5, [3, 1])),
  ];
}

function buildVar3B_LH(vel = 73, { light = false } = {}) {
  const c = (lo, top, lf, tf) =>
    light
      ? [[lo, 1, lf, vel + 2, 0.72], [top[top.length - 1], 1, 1, vel - 6, 0.64]]
      : [[lo, 1, lf, vel + 2, 0.72], [top, 1, tf, vel - 6, 0.64]];
  return [
    ...c('E3', ['G3', 'C4'], 4, [2, 1]),
    ...c('D3', ['F3', 'A3'], 5, [3, 1]),
    ...c('C3', ['E3', 'G3'], 5, [3, 1]),
    ...c('G2', ['B2', 'D3', 'G3'], 5, [4, 2, 1]),
    ...c('E3', ['G3', 'C4'], 4, [2, 1]),
    ...c('D3', ['F3', 'A3'], 5, [3, 1]),
    ...c('C3', ['E3', 'G3'], 5, [3, 1]),
    ...c('G2', ['B2', 'F3'], 5, [3, 1]),
  ];
}

function buildVar3({ light = false, rich = false } = {}) {
  const rVel = rich ? 88 : 84;
  const lVel = rich ? 74 : 70;
  return {
    right: [
      ...buildVar3A_RH(rVel),
      ...buildVar3B_RH(rVel + 1),
      ...buildVar3A_RH(rVel + 2, { isFinal: true }),
    ],
    left: [
      ...buildVar3A_LH(lVel, { light }),
      ...buildVar3B_LH(lVel + 1, { light }),
      ...buildVar3A_LH(lVel + 2, { light, isFinal: true }),
    ],
  };
}

// ── Wariacja V (C-dur, 48 miar): dowcipny dialog synkopowany obu rąk ─────────

function buildVar5A_RH(vel = 88, { full = false } = {}) {
  const st = 0.56;
  return [
    // m.1 (C): synkopowane odpowiedzi
    R(0.5), [full ? ['E4', 'G4', 'C5'] : ['E4', 'C5'], 0.5, full ? [1, 2, 5] : [1, 5], vel, st],
    R(0.5), [['G4', 'C5'], 0.5, [2, 5], vel - 2, st],
    // m.2 (C/E)
    R(0.5), [['C5', 'G5'], 0.5, [1, 5], vel + 4, st],
    R(0.5), [['E5', 'G5'], 0.5, [3, 5], vel + 2, st],
    // m.3 (F)
    R(0.5), [full ? ['C5', 'F5', 'A5'] : ['C5', 'A5'], 0.5, full ? [1, 3, 5] : [1, 5], vel + 6, st],
    R(0.5), [['F5', 'A5'], 0.5, [3, 5], vel + 3, st],
    // m.4 (C/E): zalotny figuratywny ornament
    R(0.5), [['E5', 'G5'], 0.5, [3, 5], vel + 3, 0.72],
    ...seq16(['F5', 'E5', 'D5', 'E5'], [4, 3, 2, 3], vel - 2, 0.84),
    // m.5 (Dm)
    R(0.5), [['A4', 'F5'], 0.5, [1, 5], vel + 2, st],
    R(0.5), [['D5', 'F5'], 0.5, [3, 5], vel, st],
    // m.6 (C)
    R(0.5), [['G4', 'E5'], 0.5, [1, 5], vel, st],
    R(0.5), [['C5', 'E5'], 0.5, [3, 5], vel - 2, st],
    // m.7 (Dm/F -> G7): figlarny zwrot szesnastkowy
    R(0.5), [['A4', 'D5'], 0.5, [1, 4], vel + 2, 0.68],
    ...seq16(['F5', 'E5', 'D5', 'B4'], [5, 4, 3, 1], vel + 3, 0.84),
    // m.8 (C): wspólna kropka
    [['E4', 'C5'], 0.5, [1, 5], vel + 3, 0.62],
    R(0.5),
    [full ? ['C5', 'E5', 'G5', 'C6'] : ['E4', 'G4', 'C5'], 1, full ? [1, 2, 3, 5] : [1, 2, 5], vel + 4, 0.78],
  ];
}

function buildVar5A_LH(vel = 78, { full = false } = {}) {
  const st = 0.58;
  return [
    ['C3', 0.5, 5, vel + 3, st], R(0.5), [['E3', 'G3'], 0.5, [3, 1], vel - 4, st], R(0.5),
    ['E3', 0.5, 4, vel + 3, st], R(0.5), [['G3', 'C4'], 0.5, [2, 1], vel - 4, st], R(0.5),
    ['F3', 0.5, 4, vel + 4, st], R(0.5), [['A3', 'C4'], 0.5, [2, 1], vel - 3, st], R(0.5),
    ['E3', 0.5, 4, vel + 2, st], R(0.5), [['G3', 'C4'], 1, [2, 1], vel - 2, 0.76],
    ['D3', 0.5, 5, vel + 2, st], R(0.5), [['F3', 'A3'], 0.5, [3, 1], vel - 4, st], R(0.5),
    ['C3', 0.5, 5, vel + 1, st], R(0.5), [['E3', 'G3'], 0.5, [3, 1], vel - 5, st], R(0.5),
    [['F3', 'A3'], 0.5, [3, 1], vel + 3, st], R(0.5), [['G3', 'B3'], 0.5, [2, 1], vel + 4, st], R(0.5),
    ['C3', 0.5, 5, vel + 4, 0.62], [['E3', 'G3'], 0.5, [3, 1], vel - 2, 0.62],
    [full ? ['C3', 'G3', 'C4'] : ['C3', 'G3'], 1, full ? [5, 2, 1] : [5, 1], vel + 4, 0.8],
  ];
}

function buildVar5B_RH(vel = 88) {
  const st = 0.56;
  return [
    // m.9–12: lekki dialog staccato
    R(0.5), [['C5', 'G5'], 0.5, [1, 5], vel + 3, st], R(0.5), [['E5', 'G5'], 0.5, [3, 5], vel + 1, st],
    R(0.5), [['A4', 'F5'], 0.5, [1, 5], vel + 1, st], R(0.5), [['D5', 'F5'], 0.5, [3, 5], vel - 1, st],
    R(0.5), [['G4', 'E5'], 0.5, [1, 5], vel, st], R(0.5), [['C5', 'E5'], 0.5, [3, 5], vel - 2, st],
    [['B4', 'D5'], 0.5, [2, 4], vel + 2, 0.62], R(0.5), [['G4', 'B4', 'D5'], 1, [1, 3, 5], vel + 1, 0.78],
    // m.13–15: piano subito z chromatycznymi westchnieniami opadającymi
    R(0.5), ['G5', 0.5, 5, vel - 6, 0.7], ['G5', 0.5, 5, vel - 4, 0.88], ['F#5', 0.5, 4, vel - 8, 0.88],
    R(0.5), ['F5', 0.5, 4, vel - 4, 0.7], ['F5', 0.5, 4, vel - 2, 0.88], ['E5', 0.5, 3, vel - 6, 0.88],
    R(0.5), ['E5', 0.5, 3, vel - 2, 0.7], ['E5', 0.5, 3, vel, 0.88], ['Eb5', 0.5, 2, vel - 4, 0.88],
    // m.16 (G7): błyskotliwe zejście chromatyczne
    ...seq16(['D5', 'C#5', 'D5', 'B4', 'G5', 'F#5', 'F5', 'D5'], [2, 1, 2, 1, 5, 4, 3, 2], vel + 4, 0.84),
  ];
}

function buildVar5B_LH(vel = 78) {
  const st = 0.58;
  return [
    ['E3', 0.5, 4, vel + 2, st], R(0.5), [['G3', 'C4'], 0.5, [2, 1], vel - 4, st], R(0.5),
    ['D3', 0.5, 5, vel + 1, st], R(0.5), [['F3', 'A3'], 0.5, [3, 1], vel - 4, st], R(0.5),
    ['C3', 0.5, 5, vel, st], R(0.5), [['E3', 'G3'], 0.5, [3, 1], vel - 5, st], R(0.5),
    ['G2', 0.5, 5, vel + 2, 0.65], ['D3', 0.5, 3, vel - 2, 0.65], ['G3', 0.5, 1, vel, 0.78],
    ['F#3', 0.25, 2, vel - 4, 0.84], ['F3', 0.25, 3, vel - 2, 0.84],
    ['E3', 0.5, 4, vel - 4, st], R(0.5), [['G3', 'C4'], 0.5, [2, 1], vel - 8, st], R(0.5),
    ['B2', 0.5, 5, vel - 2, st], R(0.5), [['D3', 'G3'], 0.5, [3, 1], vel - 6, st], R(0.5),
    ['C3', 0.5, 4, vel, st], R(0.5), [['E3', 'G3'], 0.5, [2, 1], vel - 4, st], R(0.5),
    ['G2', 0.5, 5, vel + 4, 0.66], R(0.5), [['B2', 'D3', 'F3'], 1, [4, 2, 1], vel + 3, 0.82],
  ];
}

function buildVar5() {
  return {
    right: [...buildVar5A_RH(88), ...buildVar5B_RH(89), ...buildVar5A_RH(92, { full: true })],
    left: [...buildVar5A_LH(78), ...buildVar5B_LH(79), ...buildVar5A_LH(82, { full: true })],
  };
}

// ── Wariacja VIII (c-moll — Minore, 48 miar): dramatyczny kontrapunkt ────────

function buildVar8A_RH(vel = 78, { isFinal = false } = {}) {
  return [
    // m.1 (Cm): skupione wejście
    [['Eb4', 'C5'], 1, [1, 5], vel, 0.92], [['G4', 'C5'], 1, [2, 5], vel - 2, 0.92],
    // m.2 (Cm/Eb): ekspresyjne opóźnienie chromatyczne F#5 -> G5
    [['C5', 'G5'], 0.75, [1, 5], vel + 4, 0.92], ['F#5', 0.25, 4, vel - 2, 0.9],
    [['Eb5', 'G5'], 1, [2, 5], vel + 2, 0.92],
    // m.3 (Fm): bolesne Ab5
    [['C5', 'Ab5'], 1, [1, 5], vel + 7, 0.94], [['F5', 'Ab5'], 1, [3, 5], vel + 4, 0.94],
    // m.4 (Cm/Eb): mozartowskie opóźnienie Ab5 -> G5
    [['Eb5', 'Ab5'], 0.5, [2, 5], vel + 3, 0.94], [['Eb5', 'G5'], 1, [2, 4], vel, 0.94],
    ['Eb5', 0.5, 2, vel - 4, 0.9],
    // m.5 (D°6 / Fm6)
    [['Ab4', 'F5'], 1, [1, 5], vel + 4, 0.92], [['D5', 'F5'], 1, [3, 5], vel + 2, 0.92],
    // m.6 (Cm): opóźnienie F5 -> Eb5
    [['G4', 'F5'], 0.5, [1, 5], vel + 2, 0.94], [['G4', 'Eb5'], 1, [1, 4], vel - 1, 0.94],
    ['C5', 0.5, 2, vel - 4, 0.9],
    // m.7 (ii°65 -> V7): dramatyczna kadencja c-moll
    [['Ab4', 'D5'], 0.5, [1, 3], vel + 4, 0.9], ['F5', 0.5, 5, vel + 5, 0.9],
    [['G4', 'B4', 'D5'], 0.5, [1, 2, 3], vel + 6, 0.9],
    ['F5', 0.25, 5, vel + 2, 0.88], ['D5', 0.25, 3, vel, 0.88],
    // m.8 (Cm): ciche rozwiązanie
    isFinal
      ? [['Eb4', 'G4', 'C5'], 2, [1, 2, 5], vel - 4, 0.96]
      : [['Eb4', 'G4', 'C5'], 1.5, [1, 2, 5], vel - 1, 0.92],
    ...(isFinal ? [] : [R(0.5)]),
  ];
}

function buildVar8A_LH(vel = 68, { concert = false, isFinal = false } = {}) {
  const m1 = concert
    ? [[['C2', 'C3'], 1, [5, 1], vel + 4, 0.92], ['G3', 0.5, 2, vel - 4, 0.9], ['Eb3', 0.5, 3, vel - 4, 0.9]]
    : [['C3', 1, 5, vel + 2, 0.92], ['G3', 0.5, 1, vel - 4, 0.9], ['D3', 0.5, 4, vel - 3, 0.9]];
  const m8 = isFinal
    ? [[concert ? ['C2', 'G2', 'C3'] : ['C3', 'G3'], 2, concert ? [5, 2, 1] : [5, 1], vel - 2, 0.96]]
    : seq8(['C3', 'G3', 'Eb3', 'C3'], [5, 1, 3, 5], vel - 2, 0.9);
  return [
    ...m1,
    ...seq8(['Eb3', 'G3', 'C4', 'E3'], [5, 3, 1, 4], vel + 1, 0.92),
    ...seq8(['F3', 'Ab3', 'C4', 'D3'], [4, 2, 1, 5], vel + 3, 0.92),
    ...seq8(['Eb3', 'G3', 'C4', 'Eb3'], [5, 3, 1, 4], vel + 1, 0.92),
    ...seq8(['D3', 'F3', 'Ab3', 'B2'], [4, 2, 1, 5], vel + 2, 0.92),
    ...seq8(['C3', 'Eb3', 'G3', 'Eb3'], [5, 3, 1, 3], vel, 0.92),
    ...seq8(['F3', 'D3', 'G2', 'G3'], [2, 3, 5, 1], vel + 4, 0.9),
    ...m8,
  ];
}

function buildVar8B_RH(vel = 80) {
  return [
    // m.9 (Cm/Eb)
    [['C5', 'G5'], 0.5, [1, 4], vel + 3, 0.92], ['Ab5', 0.5, 5, vel + 4, 0.92],
    [['Eb5', 'G5'], 0.5, [2, 4], vel + 2, 0.92], ['F5', 0.5, 3, vel, 0.92],
    // m.10 (G7/D)
    [['B4', 'F5'], 1, [1, 5], vel + 3, 0.92], [['D5', 'F5'], 1, [3, 5], vel + 1, 0.92],
    // m.11 (Cm)
    [['G4', 'Eb5'], 0.5, [1, 4], vel + 1, 0.92], ['F5', 0.5, 5, vel + 2, 0.92],
    [['C5', 'Eb5'], 0.5, [2, 4], vel, 0.92], ['C5', 0.5, 2, vel - 3, 0.9],
    // m.12 (G): dramatyczne westchnienie Eb5 -> D5
    [['G4', 'Eb5'], 0.5, [1, 5], vel + 4, 0.94], [['G4', 'B4', 'D5'], 1.5, [1, 2, 4], vel + 1, 0.92],
    // m.13 (Eb-dur — jasny promień III stopnia)
    [['Bb4', 'G5'], 0.5, [1, 4], vel + 5, 0.94], ['Ab5', 0.5, 5, vel + 6, 0.94],
    [['Eb5', 'G5'], 0.5, [2, 4], vel + 4, 0.94], ['Bb5', 0.5, 5, vel + 6, 0.94],
    // m.14 (Fm / Ab — powrót w cień)
    [['Ab4', 'F5'], 0.5, [1, 4], vel + 6, 0.94], ['G5', 0.5, 5, vel + 7, 0.94],
    [['C5', 'F5'], 0.5, [2, 4], vel + 5, 0.94], ['Ab5', 0.5, 5, vel + 7, 0.94],
    // m.15 (Cm/G -> F#°7 — kulminacja napięcia)
    [['G4', 'Eb5'], 1, [1, 4], vel + 9, 0.94], [['A4', 'C5', 'Eb5'], 1, [1, 3, 5], vel + 11, 0.94],
    // m.16 (G -> G7 — opadająca kaskada do A')
    [['G4', 'B4', 'D5'], 1, [1, 2, 3], vel + 8, 0.9],
    ...seq16(['F5', 'Eb5', 'D5', 'B4'], [5, 4, 3, 1], vel + 3, 0.88),
  ];
}

function buildVar8B_LH(vel = 70, { concert = false } = {}) {
  const m15 = concert
    ? [[['G2', 'G3'], 0.5, [5, 1], vel + 7, 0.92], ['C3', 0.5, 4, vel + 3, 0.9],
       [['F#2', 'F#3'], 0.5, [5, 1], vel + 9, 0.92], ['C3', 0.5, 4, vel + 4, 0.9]]
    : seq8(['G2', 'C3', 'F#2', 'C3'], [5, 2, 5, 2], vel + 5, 0.92);
  return [
    ...seq8(['Eb3', 'G3', 'C4', 'Eb3'], [5, 3, 1, 4], vel + 1, 0.92),
    ...seq8(['D3', 'G3', 'B3', 'G3'], [5, 2, 1, 2], vel + 2, 0.92),
    ...seq8(['C3', 'Eb3', 'G3', 'C3'], [5, 3, 1, 5], vel, 0.92),
    ...seq8(['G2', 'D3', 'G3', 'F3'], [5, 3, 1, 2], vel + 3, 0.92),
    ...seq8(['Eb3', 'G3', 'Bb3', 'Eb3'], [5, 3, 1, 4], vel + 2, 0.92),
    ...seq8(['Ab2', 'C3', 'F3', 'Ab2'], [5, 3, 1, 5], vel + 4, 0.92),
    ...m15,
    [concert ? ['G2', 'G3'] : 'G2', 0.5, concert ? [5, 1] : 5, vel + 8, 0.88],
    ['G3', 0.5, 1, vel + 4, 0.88],
    [['B2', 'D3', 'F3'], 1, [4, 2, 1], vel + 5, 0.88],
  ];
}

function buildVar8({ concert = false } = {}) {
  const rVel = concert ? 80 : 77;
  const lVel = concert ? 70 : 67;
  return {
    right: [
      ...buildVar8A_RH(rVel),
      ...buildVar8B_RH(rVel + 2),
      ...buildVar8A_RH(rVel - 2, { isFinal: true }),
    ],
    left: [
      ...buildVar8A_LH(lVel, { concert }),
      ...buildVar8B_LH(lVel + 2, { concert }),
      ...buildVar8A_LH(lVel - 2, { concert, isFinal: true }),
    ],
  };
}

// ── Wariacja X (C-dur, 48 miar): brillante — oktawy, arpeggia i kontrasty fp ─

function buildVar10A_RH(vel = 104, { isFinal = false } = {}) {
  const m7 = isFinal
    ? [
        [['D5', 'D6'], 0.5, [1, 5], vel + 4, 0.82],
        ...seq16(['F6', 'E6', 'D6', 'E6', 'D6', 'B5'], [5, 4, 3, 4, 3, 1], vel - 2, 0.86),
      ]
    : [
        [['D5', 'D6'], 0.5, [1, 5], vel + 4, 0.82],
        ...seq16(['A5', 'F5', 'D5', 'F5', 'B5', 'D6'], [3, 2, 1, 2, 4, 5], vel - 4, 0.86),
      ];
  return [
    // m.1 (C)
    [['C5', 'C6'], 0.5, [1, 5], vel + 2, 0.8],
    ...seq16(['G5', 'E5', 'C5', 'E5', 'G5', 'E5'], [3, 2, 1, 2, 3, 2], vel - 10, 0.84),
    // m.2 (C/E)
    [['G5', 'G6'], 0.5, [1, 5], vel + 4, 0.8],
    ...seq16(['E6', 'C6', 'G5', 'C6', 'E6', 'G6'], [4, 2, 1, 2, 4, 5], vel - 8, 0.84),
    // m.3 (F)
    [['A5', 'A6'], 0.5, [1, 5], vel + 7, 0.82],
    ...seq16(['F6', 'C6', 'A5', 'C6', 'F6', 'A6'], [4, 2, 1, 2, 4, 5], vel - 6, 0.84),
    // m.4 (C/E)
    [['G5', 'G6'], 0.5, [1, 5], vel + 5, 0.82],
    ...seq16(['E6', 'C6', 'G5', 'A5', 'G5', 'E5'], [4, 2, 1, 3, 2, 1], vel - 10, 0.84),
    // m.5 (Dm)
    [['F5', 'F6'], 0.5, [1, 5], vel + 2, 0.8],
    ...seq16(['D6', 'A5', 'F5', 'A5', 'D6', 'F6'], [4, 2, 1, 2, 4, 5], vel - 8, 0.84),
    // m.6 (C)
    [['E5', 'E6'], 0.5, [1, 5], vel, 0.8],
    ...seq16(['C6', 'G5', 'E5', 'G5', 'C6', 'E6'], [4, 2, 1, 2, 4, 5], vel - 10, 0.84),
    // m.7 (Dm/F -> G7)
    ...m7,
    // m.8 (C)
    [['C5', 'C6'], 0.5, [1, 5], vel + 4, 0.78],
    ['G5', 0.25, 3, vel - 10, 0.82], ['E5', 0.25, 2, vel - 12, 0.82],
    [['C5', 'E5', 'G5', 'C6'], 1, [1, 2, 3, 5], vel + 6, 0.86],
  ];
}

function buildVar10A_LH(vel = 96) {
  return [
    [['C2', 'C3'], 0.5, [5, 1], vel + 4, 0.76], ['G3', 0.5, 2, vel - 14, 0.72],
    ['E3', 0.5, 3, vel - 12, 0.72], ['G3', 0.5, 2, vel - 14, 0.72],
    [['E2', 'E3'], 0.5, [5, 1], vel + 3, 0.76], ['C4', 0.5, 1, vel - 14, 0.72],
    ['G3', 0.5, 3, vel - 12, 0.72], ['C4', 0.5, 1, vel - 14, 0.72],
    [['F2', 'F3'], 0.5, [5, 1], vel + 6, 0.76], ['C4', 0.5, 1, vel - 12, 0.72],
    ['A3', 0.5, 2, vel - 10, 0.72], ['C4', 0.5, 1, vel - 12, 0.72],
    [['E2', 'E3'], 0.5, [5, 1], vel + 3, 0.76], ['G3', 0.5, 3, vel - 14, 0.72],
    ['C4', 0.5, 1, vel - 12, 0.72], ['G3', 0.5, 3, vel - 14, 0.72],
    [['D2', 'D3'], 0.5, [5, 1], vel + 2, 0.76], ['A3', 0.5, 2, vel - 14, 0.72],
    ['F3', 0.5, 3, vel - 12, 0.72], ['A3', 0.5, 2, vel - 14, 0.72],
    [['C2', 'C3'], 0.5, [5, 1], vel + 1, 0.76], ['G3', 0.5, 2, vel - 14, 0.72],
    ['E3', 0.5, 3, vel - 12, 0.72], ['G3', 0.5, 2, vel - 14, 0.72],
    [['F2', 'F3'], 0.5, [5, 1], vel + 5, 0.78], ['A3', 0.5, 2, vel - 10, 0.74],
    [['G2', 'G3'], 0.5, [5, 1], vel + 7, 0.78], [['B3', 'D4', 'F4'], 0.5, [4, 2, 1], vel - 4, 0.76],
    [['C2', 'C3'], 0.5, [5, 1], vel + 6, 0.78],
    ['E3', 0.25, 3, vel - 10, 0.8], ['G3', 0.25, 2, vel - 8, 0.8],
    [['C3', 'E3', 'G3', 'C4'], 1, [5, 3, 2, 1], vel + 6, 0.86],
  ];
}

function buildVar10B_RH() {
  return [
    // m.9–11: piano leggiero (błyskotliwe arpeggia)
    ...seq16(['G5', 'E5', 'C5', 'E5', 'G5', 'C6', 'E6', 'C6'], [4, 2, 1, 2, 1, 2, 5, 3], 82, 0.82),
    ...seq16(['F5', 'D5', 'A4', 'D5', 'F5', 'A5', 'D6', 'A5'], [4, 2, 1, 2, 1, 2, 5, 3], 80, 0.82),
    ...seq16(['E5', 'C5', 'G4', 'C5', 'E5', 'G5', 'C6', 'G5'], [4, 2, 1, 2, 1, 2, 5, 3], 78, 0.82),
    // m.12 (G): forte subito
    [['D5', 'D6'], 0.5, [1, 5], 106, 0.78],
    ['B5', 0.25, 4, 90, 0.82], ['G5', 0.25, 2, 88, 0.82],
    [['G5', 'B5', 'D6'], 1, [1, 3, 5], 108, 0.84],
    // m.13–15: forte — lśniące oktawy i rozłożone akordy
    [['G5', 'G6'], 0.5, [1, 5], 108, 0.8],
    ...seq16(['E6', 'C6', 'G5', 'C6', 'E6', 'G6'], [4, 2, 1, 2, 4, 5], 96, 0.84),
    [['F5', 'F6'], 0.5, [1, 5], 110, 0.8],
    ...seq16(['D6', 'B5', 'F5', 'B5', 'D6', 'F6'], [4, 2, 1, 2, 4, 5], 98, 0.84),
    [['E5', 'E6'], 0.5, [1, 5], 108, 0.8],
    ...seq16(['C6', 'G5', 'E5', 'G5', 'C6', 'E6'], [4, 2, 1, 2, 4, 5], 98, 0.84),
    // m.16 (G7): zstępująca gama dominantowa do A'
    ...seq16(['D6', 'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5'], [5, 4, 3, 1, 4, 3, 2, 1], 106, 0.86),
  ];
}

function buildVar10B_LH() {
  return [
    ...seq8(['E3', 'C4', 'G3', 'C4'], [5, 1, 3, 1], 68, 0.7),
    ...seq8(['D3', 'A3', 'F3', 'A3'], [5, 1, 3, 1], 66, 0.7),
    ...seq8(['C3', 'G3', 'E3', 'G3'], [5, 1, 3, 1], 64, 0.7),
    [['G2', 'G3'], 0.5, [5, 1], 100, 0.78],
    ['D4', 0.25, 1, 84, 0.8], ['B3', 0.25, 2, 82, 0.8],
    [['G2', 'D3', 'G3'], 1, [5, 2, 1], 102, 0.84],
    [['E2', 'E3'], 0.5, [5, 1], 100, 0.76], ['G3', 0.25, 3, 84, 0.8], ['C4', 0.25, 1, 86, 0.8],
    ['G3', 0.5, 3, 82, 0.72], ['C4', 0.5, 1, 84, 0.72],
    [['B2', 'B3'], 0.5, [5, 1], 102, 0.76], ['D4', 0.25, 2, 86, 0.8], ['F4', 0.25, 1, 88, 0.8],
    ['D4', 0.5, 2, 84, 0.72], ['F4', 0.5, 1, 86, 0.72],
    [['C2', 'C3'], 0.5, [5, 1], 100, 0.76], ['E3', 0.25, 3, 84, 0.8], ['G3', 0.25, 2, 86, 0.8],
    ['C4', 0.5, 1, 84, 0.72], ['G3', 0.5, 2, 82, 0.72],
    [['G2', 'G3'], 0.5, [5, 1], 104, 0.78], ['B3', 0.5, 2, 90, 0.76],
    [['G2', 'B2', 'D3', 'F3'], 1, [5, 4, 3, 1], 102, 0.86],
  ];
}

function buildVar10() {
  return {
    right: [
      ...buildVar10A_RH(104),
      ...buildVar10B_RH(),
      ...buildVar10A_RH(108, { isFinal: true }),
    ],
    left: [
      ...buildVar10A_LH(96),
      ...buildVar10B_LH(),
      ...buildVar10A_LH(100),
    ],
  };
}

// ── Kody (T4: 24 miary z powrotem A'; T5: 16 miar — koda koncertowa do C7) ───

function buildTier4Coda() {
  return {
    right: [
      ...makeThemeARH(84, { cadenceTurn: true }),
      // c.1 (F — echo plagalne)
      [['C5', 'A5'], 1, [1, 5], 88, 0.88], [['F5', 'A5'], 1, [3, 5], 85, 0.88],
      // c.2 (C/G -> G7)
      [['C5', 'G5'], 0.5, [1, 5], 86, 0.88], ['E5', 0.5, 3, 82, 0.86],
      [['B4', 'D5', 'F5'], 1, [1, 3, 5], 88, 0.88],
      // c.3 (C — wznoszące arpeggio)
      ...seq8(['C5', 'E5', 'G5', 'C6'], [1, 2, 3, 5], 90, 0.9),
      // c.4 (C — finałowy akord)
      [['C5', 'E5', 'G5', 'C6'], 2, [1, 2, 3, 5], 94, 0.96],
    ],
    left: [
      ...makeAlbertiA(70, { finalChord: true }),
      ...seq8(['F2', 'C3', 'F3', 'A3'], [5, 3, 2, 1], 74, 0.88),
      ...seq8(['G2', 'C3', 'G2', 'B2'], [5, 2, 5, 3], 76, 0.88),
      ...seq8(['C3', 'E3', 'G3', 'C4'], [5, 3, 2, 1], 78, 0.9),
      [['C2', 'G2', 'C3'], 2, [5, 2, 1], 88, 0.96],
    ],
  };
}

function buildConcertCoda() {
  return {
    right: [
      // c.1 (F — uroczyste ff)
      [['F5', 'A5', 'C6', 'F6'], 0.5, [1, 2, 3, 5], 112, 0.82],
      ...seq16(['C6', 'A5', 'F5', 'A5', 'C6', 'F6'], [3, 2, 1, 2, 3, 5], 100, 0.86),
      // c.2 (C/G — akord kwartsekstowy)
      [['E5', 'G5', 'C6', 'E6'], 0.5, [1, 2, 3, 5], 112, 0.82],
      ...seq16(['C6', 'G5', 'E5', 'G5', 'C6', 'E6'], [3, 2, 1, 2, 3, 5], 100, 0.86),
      // c.3 (G7 — klasyczny tryl kadencyjny z przednutką końcową)
      ...seq16(['E6', 'D6', 'E6', 'D6', 'E6', 'D6', 'C6', 'D6'], [4, 3, 4, 3, 4, 3, 2, 3], 104, 0.86),
      // c.4 (C — początek dwuoktawowej gamy do C7)
      [['C5', 'E5', 'G5', 'C6'], 0.5, [1, 2, 3, 5], 112, 0.8],
      ...seq16(['C5', 'D5', 'E5', 'F5', 'G5', 'A5'], [1, 2, 3, 1, 2, 3], 100, 0.86),
      // c.5 (C — wznosząca gama na szczyt klawiatury)
      ...seq16(['B5', 'C6', 'D6', 'E6', 'F6', 'G6', 'A6', 'B6'], [4, 1, 2, 3, 1, 2, 3, 4], 108, 0.88),
      // c.6 (C — szczyt C7 i błyskotliwa kaskada arpeggio)
      ...seq16(['C7', 'G6', 'E6', 'C6', 'G5', 'E5', 'C5', 'G5'], [5, 3, 2, 1, 4, 2, 1, 3], 112, 0.86),
      // c.7 (C -> G7 — zdecydowane akordy kadencyjne)
      [['C5', 'E5', 'G5', 'C6'], 0.5, [1, 2, 3, 5], 114, 0.62], R(0.5),
      [['B4', 'D5', 'F5', 'G5'], 0.5, [1, 2, 4, 5], 112, 0.62], R(0.5),
      // c.8 (C — triumfalny finał ff)
      [['C5', 'E5', 'G5', 'C6'], 2, [1, 2, 3, 5], 116, 0.96],
    ],
    left: [
      [['F2', 'F3'], 0.5, [5, 1], 106, 0.78], ['A3', 0.5, 2, 90, 0.76],
      [['F2', 'C3', 'F3'], 1, [5, 2, 1], 104, 0.84],
      [['G2', 'G3'], 0.5, [5, 1], 106, 0.78], ['C4', 0.5, 1, 90, 0.76],
      [['G2', 'C3', 'E3', 'G3'], 1, [5, 3, 2, 1], 104, 0.84],
      [['G2', 'G3'], 0.5, [5, 1], 104, 0.76], [['B3', 'D4', 'F4'], 0.5, [4, 2, 1], 92, 0.74],
      [['G2', 'G3'], 0.5, [5, 1], 106, 0.76], [['B3', 'D4', 'F4'], 0.5, [4, 2, 1], 94, 0.74],
      [['C2', 'C3'], 0.5, [5, 1], 106, 0.78],
      ['E3', 0.5, 3, 90, 0.78], ['G3', 0.5, 2, 92, 0.78], ['C4', 0.5, 1, 94, 0.78],
      [['C2', 'C3'], 0.5, [5, 1], 106, 0.78],
      ['G3', 0.5, 2, 92, 0.76], ['E3', 0.5, 3, 90, 0.76], ['G3', 0.5, 2, 94, 0.76],
      [['C2', 'G2', 'C3'], 1, [5, 2, 1], 108, 0.86],
      [['E3', 'G3', 'C4'], 1, [4, 2, 1], 104, 0.86],
      [['C2', 'G2', 'C3'], 0.5, [5, 2, 1], 112, 0.62], R(0.5),
      [['G2', 'B2', 'D3', 'G3'], 0.5, [5, 4, 3, 1], 110, 0.62], R(0.5),
      [['C2', 'G2', 'C3'], 2, [5, 2, 1], 114, 0.96],
    ],
  };
}

// ── Budowanie 5 poziomów trudności ───────────────────────────────────────────

function appendParts(parts) {
  const right = [];
  const left = [];
  for (const p of parts) {
    right.push(...p.right);
    left.push(...p.left);
  }
  return { right, left };
}

function buildTier1() {
  // Prosty, w pełni konsonansowy bas (tylko 3 dźwięki: C3, F3, G2 — funkcje I, IV, V)
  const lhA = [
    ['C3', 4, 3, 70, 0.9],
    ['F3', 2, 1, 70, 0.88], ['C3', 2, 3, 68, 0.88],
    ['F3', 2, 1, 70, 0.88], ['C3', 2, 3, 68, 0.88],
    ['G2', 2, 5, 70, 0.88], ['C3', 2, 3, 72, 0.92],
  ];
  const lhB = [
    ['C3', 2, 3, 70, 0.88], ['F3', 2, 1, 70, 0.88],
    ['C3', 2, 3, 68, 0.88], ['G2', 2, 5, 70, 0.88],
    ['C3', 2, 3, 70, 0.88], ['F3', 2, 1, 70, 0.88],
    ['C3', 2, 3, 68, 0.88], ['G2', 2, 5, 70, 0.88],
  ];
  return {
    bpm: 88,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Słynny temat Mozarta (A–B–A\') w wygodnym rejestrze C4–A4 — jednogłosowa melodia i bardzo spokojny bas oparty na zaledwie trzech dźwiękach (C3, F3, G2).',
    sections: [
      { label: 'Temat · Część A', beat: 0 },
      { label: 'Temat · Część B', beat: 16 },
      { label: 'Temat · Powrót A', beat: 32 },
    ],
    right: [...THEME_A_C4_RH, ...THEME_B_C4_RH, ...THEME_A_C4_RH],
    left: [...lhA, ...lhB, ...lhA],
  };
}

function buildTier2() {
  return {
    bpm: 94,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Temat z repetycją pierwszej części (A–A–B–A\') w oryginalnym rejestrze Mozarta (C5–A5): czysty bas w decymach przechodzi w płynny, klasyczny akompaniament Albertiego.',
    sections: [
      { label: 'Temat · Część A', beat: 0 },
      { label: 'Temat · Powtórka A (Alberti)', beat: 16 },
      { label: 'Temat · Część B', beat: 32 },
      { label: 'Temat · Powrót A', beat: 48 },
    ],
    right: [
      ...makeThemeARH(83),
      ...makeThemeARH(85, { cadenceTurn: true }),
      ...makeThemeBRH(85, { graceEnd: true }),
      ...makeThemeARH(86, { cadenceTurn: true }),
    ],
    left: [
      ...makeMozartBassA(71),
      ...makeAlbertiA(69),
      ...makeAlbertiB(69),
      ...makeAlbertiA(71, { finalChord: true }),
    ],
  };
}

function buildThemeStandard(vel = 84) {
  return {
    right: [
      ...makeThemeARH(vel),
      ...makeThemeBRH(vel + 1, { graceEnd: true }),
      ...makeThemeARH(vel + 1, { cadenceTurn: true }),
    ],
    left: [
      ...makeMozartBassA(72),
      ...makeMozartBassB(72, { richCadence: true }),
      ...makeMozartBassA(73, { richCadence: true, finalChord: true }),
    ],
  };
}

function buildTier3() {
  const { right, left } = appendParts([
    buildThemeStandard(84),
    buildVar1({ rich: false }),
    buildVar3({ light: true }),
  ]);
  return {
    bpm: 98,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'extended',
    scopeLabel: 'rozszerzony',
    description:
      'Rozszerzony cykl wariacji KV 265: klasyczny Temat z dwugłosowym basem Mozarta, błyskotliwa Wariacja I w szesnastkach prawej ręki oraz śpiewna Wariacja III w triolach.',
    sections: [
      { label: 'Temat (C-dur)', beat: 0 },
      { label: 'Wariacja I · Szesnastki w PR', beat: 48 },
      { label: 'Wariacja III · Triole w PR', beat: 96 },
    ],
    right,
    left,
  };
}

function buildTier4() {
  const { right, left } = appendParts([
    buildThemeStandard(84),
    buildVar1({ rich: false }),
    buildVar2({ rich: false }),
    buildVar3({ light: false }),
    buildVar8({ concert: false }),
    buildTier4Coda(),
  ]);
  return {
    bpm: 102,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość',
    description:
      'Pełny cykl koncertowy dla zaawansowanych: Temat, Wariacje I–III (szesnastki w PR i LR oraz triole), poruszająca Wariacja VIII w c-moll i świetlisty powrót tematu z kodą.',
    sections: [
      { label: 'Temat (C-dur)', beat: 0 },
      { label: 'Wariacja I · Szesnastki w PR', beat: 48 },
      { label: 'Wariacja II · Szesnastki w LR', beat: 96 },
      { label: 'Wariacja III · Triole w PR', beat: 144 },
      { label: 'Wariacja VIII · c-moll (Minore)', beat: 192 },
      { label: 'Powrót tematu i koda (C-dur)', beat: 240 },
    ],
    right,
    left,
  };
}

function buildTier5() {
  const themeConcert = {
    right: [
      ...makeThemeARH(82),
      ...makeThemeARH(86, { cadenceTurn: true }),
      ...makeThemeBRH(86, { graceEnd: true }),
      ...makeThemeARH(87, { cadenceTurn: true }),
    ],
    left: [
      ...makeMozartBassA(70),
      ...makeAlbertiA(70),
      ...makeMozartBassB(73, { richCadence: true }),
      ...makeMozartBassA(74, { richCadence: true, finalChord: true }),
    ],
  };

  const { right, left } = appendParts([
    themeConcert,
    buildVar1({ rich: true }),
    buildVar2({ rich: true }),
    buildVar3({ rich: true }),
    buildVar5(),
    buildVar8({ concert: true }),
    buildVar10(),
    buildConcertCoda(),
  ]);

  return {
    bpm: 108,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość · koncert',
    description:
      'Pełna wersja koncertowa KV 265: Temat z repetycją (A–A–B–A\') oraz sześć autentycznych wariacji (I, II, III, synkopowana V, dramatyczna VIII c-moll i wirtuozowska X w oktawach) z kodą i gamą do C7.',
    sections: [
      { label: 'Temat · A–A–B–A\'', beat: 0 },
      { label: 'Wariacja I · Szesnastki w PR', beat: 64 },
      { label: 'Wariacja II · Szesnastki w LR', beat: 112 },
      { label: 'Wariacja III · Triole śpiewne', beat: 160 },
      { label: 'Wariacja V · Dialog synkopowany', beat: 208 },
      { label: 'Wariacja VIII · c-moll (Minore)', beat: 256 },
      { label: 'Wariacja X · Brillante (oktawy)', beat: 304 },
      { label: 'Koda koncertowa', beat: 352 },
    ],
    right,
    left,
  };
}

export default {
  'twinkle-mozart': {
    defaultTier: 2,
    tierBpms: {
      1: 88,
      2: 94,
      3: 98,
      4: 102,
      5: 108,
    },
    tiers: {
      1: buildTier1(),
      2: buildTier2(),
      3: buildTier3(),
      4: buildTier4(),
      5: buildTier5(),
    },
  },
};
