/**
 * Fryderyk Chopin — Walc a-moll, Op. posth., B. 150 (KK IVb/11, WN 63)
 * Tonacja: a-moll (z epizodem C w A-dur) · Metrum: 3/4 · Allegretto
 * Zakres: Casio LK-280 (61 klawiszy, C2–C7, MIDI 36–96)
 *
 * Forma kanoniczna (56 taktów + przedtakt):
 *   A (1–16: a1 1–8, a2 9–16) – B (17–24, arpeggio E-dur w t. 21) –
 *   A' (25–32) – C (33–40, A-dur) – A'' (41–48) – Koda (49–56)
 *
 * Poziomy 1–5:
 *   1 (Początkujący) — fragment: pierwsza fraza a1 (8 t.), uproszczona RH, pojedynczy bas
 *   2 (Podstawowy)   — fragment: A + uproszczone B + krótkie zakończenie (28 t.)
 *   3 (Średni)       — rozszerzony: A – B – A' – Koda (40 t.)
 *   4 (Zaawansowany) — całość: wszystkie 56 taktów kanonicznych (A – B – A' – C – A'' – Koda)
 *   5 (Mistrzowski)  — całość · koncert: 56 taktów z powtórzeniami A, B i C, ozdobnikami,
 *                      3-oktawowym arpeggiem E-dur oraz sekstami i pełnym akompaniamentem (88 t.)
 */

// ── Helpers ──────────────────────────────────────────────────────────────────

const r = (beats) => [null, beats];

function tuplet(notes, totalBeats, fingers = [], vels = 82, gate = 0.88) {
  const n = notes.length;
  const step = totalBeats / n;
  const out = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const dur = i === n - 1 ? Number((totalBeats - acc).toFixed(10)) : step;
    acc += dur;
    const vel = Array.isArray(vels) ? vels[i] : vels;
    const f = Array.isArray(fingers) ? (fingers[i] || 0) : 0;
    out.push([notes[i], dur, f, vel, gate]);
  }
  return out;
}

/** Chopinowski mordent górny (na miarę), suma = totalBeats. */
function mord(main, upper, totalBeats, fMain, fUpper, vel = 84, ornBeat = 0.16) {
  const tail = Number((totalBeats - 2 * ornBeat).toFixed(10));
  return [
    [main, ornBeat, fMain, vel, 0.9],
    [upper, ornBeat, fUpper, vel - 3, 0.9],
    [main, tail, fMain, vel - 1, 0.92],
  ];
}

/** Krótka przednutka (na miarę), suma = totalBeats. */
function grace(gr, main, totalBeats, fGr, fMain, vel = 86, grBeat = 0.16) {
  const tail = Number((totalBeats - grBeat).toFixed(10));
  return [
    [gr, grBeat, fGr, vel - 5, 0.9],
    [main, tail, fMain, vel, 0.92],
  ];
}

/** Takt walcowy: bas (miara 1, z delikatnym podtrzymaniem) + 2 akordy (miary 2 i 3). */
function wb(bass, ch2, f2, vb = 72, vc = 58, gb = 2.3, gc = 0.72, ch3 = ch2, f3 = f2) {
  const fb = Array.isArray(bass) ? [5, 1] : 5;
  return [
    [bass, 1, fb, vb, gb],
    [ch2, 1, f2, vc, gc],
    [ch3, 1, f3, Math.max(46, vc - 3), gc],
  ];
}

function sumBeats(events) {
  let total = 0;
  for (const ev of events) total += ev[1];
  return total;
}

function assemble(segments) {
  const right = [];
  const left = [];
  const sections = [];
  let beat = 0;
  for (const seg of segments) {
    if (seg.label) sections.push({ label: seg.label, beat: Number(beat.toFixed(4)) });
    right.push(...seg.right);
    left.push(...seg.left);
    beat += sumBeats(seg.right);
  }
  return { right, left, sections };
}

// ── Wspólny przedtakt (t. 0, 3 miary) ────────────────────────────────────────

const PICKUP_RH = [r(2), ['E4', 1, 1, 74, 0.92]];
const PICKUP_LH = [r(3)];

// ── Paleta akordów lewej ręki (wszystkie w C2–C7, rozpiętość ≤ 12 półtonów) ──

const C = {
  Am:   [['E3', 'A3', 'C4'], [5, 2, 1]],
  Am4:  [['E3', 'A3', 'C4', 'E4'], [5, 3, 2, 1]],
  Am2:  [['E3', 'A3'], [2, 1]],
  Dm:   [['F3', 'A3', 'D4'], [5, 3, 1]],
  Dm4:  [['D3', 'F3', 'A3', 'D4'], [5, 4, 2, 1]],
  Dm2:  [['F3', 'A3'], [3, 1]],
  G:    [['D3', 'G3', 'B3'], [5, 2, 1]],
  G7:   [['D3', 'F3', 'B3'], [5, 3, 1]],
  G74:  [['D3', 'F3', 'G3', 'B3'], [5, 3, 2, 1]],
  G2:   [['D3', 'B3'], [4, 1]],
  C:    [['E3', 'G3', 'C4'], [5, 3, 1]],
  C4:   [['C3', 'E3', 'G3', 'C4'], [5, 3, 2, 1]],
  C2:   [['E3', 'G3'], [3, 1]],
  F:    [['C3', 'F3', 'A3'], [5, 2, 1]],
  F4:   [['C3', 'F3', 'A3', 'C4'], [5, 3, 2, 1]],
  F2:   [['C3', 'A3'], [4, 1]],
  Dm6:  [['F3', 'A3', 'B3'], [4, 2, 1]],
  Dm64: [['D3', 'F3', 'A3', 'B3'], [5, 3, 2, 1]],
  Dm62: [['F3', 'B3'], [3, 1]],
  E:    [['E3', 'G#3', 'B3'], [5, 3, 1]],
  Eh:   [['G#3', 'B3', 'E4'], [5, 3, 1]],
  E7:   [['E3', 'G#3', 'D4'], [5, 3, 1]],
  E74:  [['E3', 'G#3', 'B3', 'D4'], [5, 4, 2, 1]],
  E2:   [['E3', 'G#3'], [3, 1]],
  A:    [['E3', 'A3', 'C#4'], [5, 2, 1]],
  A4:   [['E3', 'A3', 'C#4', 'E4'], [5, 3, 2, 1]],
  D:    [['F#3', 'A3', 'D4'], [5, 3, 1]],
  D4:   [['D3', 'F#3', 'A3', 'D4'], [5, 4, 2, 1]],
  Fsm:  [['F#3', 'A3', 'C#4'], [5, 3, 1]],
  B7a:  [['D#3', 'F#3', 'A3'], [5, 3, 1]],
  B7b:  [['D#3', 'A3', 'B3'], [5, 2, 1]],
  B74:  [['D#3', 'F#3', 'A3', 'B3'], [5, 3, 2, 1]],
};

// ── Lewa ręka: bloki 8-taktowe (24 miary) ────────────────────────────────────

function lhPeriod(style = 'std', cadence = 'half', climax = false) {
  const isFinalHalf = cadence === 'half';
  if (style === 'easy') {
    const endBar = isFinalHalf
      ? wb('E2', ...C.E2, 68, 54, 1.9, 0.72)
      : wb('A2', ...C.Am2, 68, 54, 1.9, 0.72);
    return [
      ...wb('A2', ...C.Am2, 70, 56, 1.9, 0.72),
      ...wb('D3', ...C.Dm2, 70, 56, 1.9, 0.72),
      ...wb('G2', ...C.G2, 70, 56, 1.9, 0.72),
      ...wb('C3', ...C.C2, 70, 56, 1.9, 0.72),
      ...wb('F2', ...C.F2, 68, 54, 1.9, 0.72),
      ...wb('D3', ...C.Dm62, 68, 54, 1.9, 0.72),
      ...wb('E2', ...C.E2, 70, 56, 1.9, 0.72),
      ...endBar,
    ];
  }
  if (style === 'concert') {
    const bA = climax ? ['A2', 'A3'] : 'A2';
    const bD = climax ? ['D2', 'D3'] : 'D3';
    const bG = climax ? ['G2', 'G3'] : 'G2';
    const bC = climax ? ['C2', 'C3'] : 'C3';
    const bF = climax ? ['F2', 'F3'] : 'F2';
    const bE = climax ? ['E2', 'E3'] : 'E2';
    const endBar = isFinalHalf
      ? wb(bE, ...C.E, 74, 58, 2.3, 0.72, ...C.E74)
      : wb(bA, ...C.Am4, 74, 58, 2.3, 0.72, ...C.Am);
    return [
      ...wb(bA, ...C.Am, 76, 60, 2.4, 0.72, ...C.Am4),
      ...wb(bD, ...C.Dm, 76, 60, 2.4, 0.72, ...C.Dm4),
      ...wb(bG, ...C.G, 76, 60, 2.4, 0.72, ...C.G74),
      ...wb(bC, ...C.C, 74, 58, 2.4, 0.72, ...C.C4),
      ...wb(bF, ...C.F, 74, 58, 2.4, 0.72, ...C.F4),
      ...wb('D3', ...C.Dm6, 74, 58, 2.4, 0.72, ...C.Dm64),
      ...wb(bE, ...C.Am, 78, 62, 2.4, 0.72, ...C.E74),
      ...endBar,
    ];
  }
  const endBar = isFinalHalf
    ? wb('E2', ...C.E, 70, 56, 2.2, 0.72, ...C.E7)
    : wb('A2', ...C.Am, 70, 56, 2.2, 0.72);
  return [
    ...wb('A2', ...C.Am, 72, 58, 2.3, 0.72),
    ...wb('D3', ...C.Dm, 72, 58, 2.3, 0.72),
    ...wb('G2', ...C.G, 72, 58, 2.3, 0.72, ...C.G7),
    ...wb('C3', ...C.C, 70, 56, 2.3, 0.72),
    ...wb('F2', ...C.F, 70, 56, 2.3, 0.72),
    ...wb('D3', ...C.Dm6, 70, 56, 2.3, 0.72),
    ...wb('E2', ...C.Am, 74, 60, 2.3, 0.72, ...C.E7),
    ...endBar,
  ];
}

function lhB(style = 'std', climax = false) {
  if (style === 'easy') {
    return [
      ...wb('E2', ...C.E2, 70, 56, 1.9, 0.72),
      ...wb('A2', ...C.Am2, 70, 56, 1.9, 0.72),
      ...wb('E2', ...C.E2, 70, 56, 1.9, 0.72),
      ...wb('A2', ...C.Am2, 70, 56, 1.9, 0.72),
      ...wb('E2', ...C.E2, 74, 58, 1.9, 0.72),
      ...wb('E2', ...C.E2, 72, 56, 1.9, 0.72),
      ...wb('D3', ...C.Dm62, 68, 54, 1.9, 0.72),
      ...wb('E2', ...C.E2, 70, 54, 1.9, 0.72),
    ];
  }
  const bE = climax ? ['E2', 'E3'] : 'E2';
  const bA = climax ? ['A2', 'A3'] : 'A2';
  return [
    ...wb(bE, ...C.E, 76, 62, 2.2, 0.70, ...(climax ? C.E74 : C.E7)),
    ...wb(bA, ...C.Am, 76, 62, 2.2, 0.70, ...(climax ? C.Am4 : C.Am)),
    ...wb(bE, ...(climax ? C.E74 : C.E7), 78, 62, 2.2, 0.70),
    ...wb(bA, ...C.Am, 76, 60, 2.2, 0.70),
    // t. 21: wsparcie pod 3-oktawowe arpeggio E-dur
    ...wb(['E2', 'E3'], ...C.Eh, 82, 64, 2.5, 0.72, ...C.E),
    ...wb(bE, ...(climax ? C.E74 : C.E7), 78, 62, 2.3, 0.70),
    ...wb('D3', ...(climax ? C.Dm64 : C.Dm6), 74, 58, 2.2, 0.72),
    ...wb('E2', ...C.E, 74, 58, 2.2, 0.72, ...C.E7),
  ];
}

function lhC(mode = 'toA', concert = false) {
  const bA = concert ? ['A2', 'A3'] : 'A2';
  const bD = concert ? ['D2', 'D3'] : 'D3';
  const bE = concert ? ['E2', 'E3'] : 'E2';
  const bFs = concert ? ['F#2', 'F#3'] : 'F#2';
  const bB = concert ? ['B2', 'B3'] : 'B2';
  const endBar = mode === 'repeat'
    ? wb(bA, ...(concert ? C.A4 : C.A), 78, 62, 2.3, 0.72)
    : wb('E2', ...(concert ? C.E74 : C.E7), 74, 58, 2.2, 0.72, ...C.E);
  return [
    ...wb(bA, ...C.A, 80, 64, 2.4, 0.72, ...(concert ? C.A4 : C.A)),
    ...wb(bD, ...C.D, 82, 64, 2.4, 0.72, ...(concert ? C.D4 : C.D)),
    ...wb(bE, ...(concert ? C.E74 : C.E7), 80, 62, 2.4, 0.72),
    ...wb(bA, ...C.A, 78, 62, 2.4, 0.72),
    ...wb(bFs, ...C.Fsm, 76, 60, 2.4, 0.72),
    // t. 38: dominanta wtrącona B7 -> E7
    ...wb(bB, ...C.B7a, 78, 62, 2.4, 0.72, ...(concert ? C.B74 : C.B7b)),
    ...wb(bE, ...C.E, 78, 62, 2.4, 0.72, ...(concert ? C.E74 : C.E7)),
    ...endBar,
  ];
}

// ── Prawa ręka: sekcje tematyczne ────────────────────────────────────────────

/** Tier 1: uproszczona, śpiewna pierwsza fraza a1 (mm. 1–8), zakończona w a-moll. */
const A1_T1_RH = [
  ['A4', 0.5, 2, 76, 0.92], ['B4', 0.5, 3, 78, 0.92], ['C5', 1, 4, 82, 0.90], ['C5', 1, 3, 78, 0.85],
  ['D5', 0.5, 2, 80, 0.92], ['E5', 0.5, 3, 82, 0.92], ['F5', 1, 4, 84, 0.90], ['F5', 1, 3, 80, 0.85],
  ['B4', 1, 1, 78, 0.90], ['D5', 0.5, 2, 80, 0.90], ['F5', 0.5, 4, 82, 0.90], ['G5', 0.5, 5, 84, 0.90], ['F5', 0.5, 4, 80, 0.90],
  ['E5', 2, 3, 78, 0.94], ['E4', 1, 1, 70, 0.92],
  ['A4', 0.5, 2, 76, 0.92], ['B4', 0.5, 3, 78, 0.92], ['C5', 1, 4, 80, 0.90], ['C5', 1, 3, 76, 0.85],
  ['B4', 1, 2, 76, 0.90], ['C5', 1, 3, 78, 0.90], ['D5', 1, 4, 80, 0.90],
  ['C5', 1, 3, 78, 0.90], ['B4', 1, 2, 76, 0.90], ['G#4', 1, 1, 74, 0.90],
  ['A4', 3, 2, 74, 0.96],
];

const A1_T1_LH = [
  ['A2', 3, 5, 68, 0.92],
  ['D3', 3, 3, 68, 0.92],
  ['G2', 3, 5, 68, 0.92],
  ['C3', 3, 4, 68, 0.92],
  ['F2', 3, 5, 66, 0.92],
  ['D3', 3, 3, 66, 0.92],
  ['E2', 3, 5, 68, 0.92],
  ['A2', 3, 5, 66, 0.96],
];

/** Temat a1 (mm. 1–8): wersja czysta lub z delikatną ornamentyką / dwudźwiękami. */
function rhA1(mode = 'plain') {
  const m1 = mode === 'concert'
    ? [['A4', 0.5, 1, 78, 0.92], ['B4', 0.5, 2, 80, 0.92], ...mord('C5', 'D5', 1, 3, 4, 86, 0.16), [['A4', 'C5'], 1, [1, 3], 82, 0.86]]
    : mode === 'orn'
      ? [['A4', 0.5, 2, 78, 0.92], ['B4', 0.5, 3, 80, 0.92], ...mord('C5', 'D5', 1, 4, 5, 86, 0.16), ['C5', 1, 3, 80, 0.85]]
      : [['A4', 0.5, 2, 78, 0.92], ['B4', 0.5, 3, 80, 0.92], ['C5', 1, 4, 84, 0.92], ['C5', 1, 3, 80, 0.85]];

  const m2 = mode === 'concert'
    ? [['D5', 0.5, 1, 82, 0.92], ['E5', 0.5, 2, 84, 0.92], ...mord('F5', 'G5', 1, 3, 4, 90, 0.16), [['D5', 'F5'], 1, [1, 3], 84, 0.86]]
    : mode === 'orn'
      ? [['D5', 0.5, 2, 82, 0.92], ['E5', 0.5, 3, 84, 0.92], ...mord('F5', 'G5', 1, 4, 5, 89, 0.16), ['F5', 1, 3, 83, 0.85]]
      : [['D5', 0.5, 2, 82, 0.92], ['E5', 0.5, 3, 84, 0.92], ['F5', 1, 4, 88, 0.92], ['F5', 1, 3, 83, 0.85]];

  const m3 = mode === 'concert'
    ? [['B4', 0.5, 1, 80, 0.92], ['C5', 0.5, 2, 82, 0.92], ['D5', 0.5, 1, 84, 0.92], ...grace('B5', 'A5', 0.5, 5, 4, 92, 0.14), ['G5', 0.5, 3, 87, 0.92], ['F5', 0.5, 2, 84, 0.92]]
    : [['B4', 0.5, 1, 80, 0.92], ['C5', 0.5, 2, 82, 0.92], ['D5', 0.5, 3, 84, 0.92], ['A5', 0.5, 5, 90, 0.92], ['G5', 0.5, 4, 86, 0.92], ['F5', 0.5, 3, 83, 0.92]];

  const m4 = mode === 'concert'
    ? [[['C5', 'E5'], 1.5, [1, 3], 82, 0.92], ['D#5', 0.25, 2, 78, 0.9], ['E5', 0.25, 3, 80, 0.9], ['E4', 1, 1, 72, 0.92]]
    : [['E5', 2, 2, 80, 0.94], ['E4', 1, 1, 72, 0.92]];

  const m5 = mode === 'concert'
    ? [['A4', 0.5, 1, 78, 0.92], ['B4', 0.5, 2, 80, 0.92], ...mord('C5', 'D5', 1, 3, 4, 85, 0.16), [['A4', 'C5'], 1, [1, 3], 80, 0.86]]
    : [['A4', 0.5, 2, 78, 0.92], ['B4', 0.5, 3, 80, 0.92], ['C5', 1, 4, 84, 0.92], ['C5', 1, 3, 79, 0.85]];

  const m6 = mode === 'concert'
    ? [['B4', 0.5, 1, 80, 0.92], ['C5', 0.5, 2, 82, 0.92], [['A4', 'D5'], 1, [1, 3], 86, 0.90], [['B4', 'F5'], 1, [1, 5], 88, 0.90]]
    : [['B4', 0.5, 1, 80, 0.92], ['C5', 0.5, 2, 82, 0.92], ['D5', 1, 3, 86, 0.92], ['F5', 1, 5, 88, 0.90]];

  const m7 = mode === 'concert'
    ? [['E5', 0.5, 5, 88, 0.92], ['D5', 0.5, 4, 84, 0.92], ['C5', 0.5, 3, 82, 0.92], ...mord('B4', 'C5', 0.5, 2, 3, 80, 0.14), ['A4', 0.5, 1, 77, 0.92], ['G#4', 0.5, 2, 76, 0.92]]
    : [['E5', 0.5, 5, 86, 0.92], ['D5', 0.5, 4, 83, 0.92], ['C5', 0.5, 3, 80, 0.92], ['B4', 0.5, 2, 78, 0.92], ['A4', 0.5, 1, 76, 0.92], ['G#4', 0.5, 2, 75, 0.92]];

  const m8 = [['B4', 2, 3, 78, 0.92], ['E4', 1, 1, 72, 0.92]];

  return [...m1, ...m2, ...m3, ...m4, ...m5, ...m6, ...m7, ...m8];
}

/** Temat a2 (mm. 9–16 / 25–32 / 41–48): odpowiedź z kadencją doskonałą w a-moll. */
function rhA2(mode = 'plain', endPickup = 'B4') {
  const m9 = mode === 'concert'
    ? [['A4', 0.5, 1, 80, 0.92], ['B4', 0.5, 2, 82, 0.92], ...mord('C5', 'D5', 1, 3, 4, 88, 0.16), [['A4', 'C5'], 1, [1, 3], 83, 0.86]]
    : mode === 'orn'
      ? [['A4', 0.5, 2, 79, 0.92], ['B4', 0.5, 3, 81, 0.92], ...mord('C5', 'D5', 1, 4, 5, 87, 0.16), ['C5', 1, 3, 81, 0.85]]
      : [['A4', 0.5, 2, 79, 0.92], ['B4', 0.5, 3, 81, 0.92], ['C5', 1, 4, 85, 0.92], ['C5', 1, 3, 80, 0.85]];

  const m10 = mode === 'concert'
    ? [['D5', 0.5, 1, 84, 0.92], ['E5', 0.5, 2, 86, 0.92], ...mord('F5', 'G5', 1, 3, 4, 92, 0.16), [['D5', 'F5'], 1, [1, 3], 86, 0.86]]
    : mode === 'orn'
      ? [['D5', 0.5, 2, 83, 0.92], ['E5', 0.5, 3, 85, 0.92], ...mord('F5', 'G5', 1, 4, 5, 90, 0.16), ['F5', 1, 3, 84, 0.85]]
      : [['D5', 0.5, 2, 83, 0.92], ['E5', 0.5, 3, 85, 0.92], ['F5', 1, 4, 89, 0.92], ['F5', 1, 3, 84, 0.85]];

  const m11 = [['B4', 0.5, 1, 81, 0.92], ['C5', 0.5, 2, 83, 0.92], ['D5', 0.5, 3, 85, 0.92], ['A5', 0.5, 5, 91, 0.92], ['G5', 0.5, 4, 87, 0.92], ['F5', 0.5, 3, 84, 0.92]];

  const m12 = mode === 'plain'
    ? [['E5', 2, 2, 81, 0.94], ['E4', 1, 1, 72, 0.92]]
    : [['E5', 1.5, 2, 83, 0.92], ['F5', 0.5, 3, 85, 0.92], ['E5', 0.5, 2, 82, 0.92], ['D5', 0.5, 1, 79, 0.92]];

  const m13 = mode === 'plain'
    ? [['A4', 0.5, 2, 79, 0.92], ['B4', 0.5, 3, 81, 0.92], ['C5', 1, 4, 85, 0.92], ['F5', 1, 5, 88, 0.90]]
    : mode === 'concert'
      ? [['C5', 0.5, 2, 82, 0.92], ['D5', 0.5, 3, 84, 0.92], ['E5', 0.5, 4, 87, 0.92], [['A4', 'F5'], 0.5, [1, 5], 90, 0.90], ['E5', 0.5, 4, 85, 0.92], ['D5', 0.5, 3, 82, 0.92]]
      : [['C5', 0.5, 2, 81, 0.92], ['D5', 0.5, 3, 83, 0.92], ['E5', 0.5, 4, 86, 0.92], ['F5', 0.5, 5, 89, 0.92], ['E5', 0.5, 4, 85, 0.92], ['D5', 0.5, 3, 82, 0.92]];

  const m14 = mode === 'plain'
    ? [['E5', 0.5, 4, 84, 0.92], ['D5', 0.5, 3, 81, 0.92], ['C5', 0.5, 2, 79, 0.92], ['B4', 0.5, 1, 77, 0.92], ['D5', 0.5, 3, 79, 0.92], ['C5', 0.5, 2, 78, 0.92]]
    : [['F5', 0.5, 5, 87, 0.92], ['E5', 0.5, 4, 84, 0.92], ['D5', 0.5, 3, 81, 0.92], ['C5', 0.5, 2, 79, 0.92], ['B4', 0.5, 1, 77, 0.92], ['D5', 0.5, 3, 80, 0.92]];

  const m15 = mode === 'plain'
    ? [['B4', 0.5, 2, 79, 0.92], ['A4', 0.5, 1, 77, 0.92], ['G#4', 0.5, 2, 76, 0.92], ['B4', 0.5, 4, 78, 0.92], ['D5', 0.5, 5, 79, 0.92], ['G#4', 0.5, 2, 75, 0.92]]
    : [['C5', 0.5, 3, 83, 0.92], ...mord('B4', 'C5', 0.5, 2, 3, 82, 0.14), ['A4', 0.5, 1, 78, 0.92], ['G#4', 0.5, 2, 77, 0.92], ['B4', 0.5, 4, 80, 0.92], ['G#4', 0.5, 2, 76, 0.92]];

  const fPick = endPickup === 'E5' ? 2 : 1;
  const m16 = mode === 'concert'
    ? [[['C4', 'E4', 'A4'], 2, [1, 2, 4], 80, 0.94], [endPickup, 1, fPick, 75, 0.92]]
    : [['A4', 2, 2, 78, 0.94], [endPickup, 1, fPick, 74, 0.92]];

  return [...m9, ...m10, ...m11, ...m12, ...m13, ...m14, ...m15, ...m16];
}

/** Epizod B (mm. 17–24): żywsza narracja E7–Am i słynne arpeggio E-dur w t. 21. */
function rhB(level = 'full', endPickup = 'E4') {
  const isRepeat = endPickup === 'B4';

  if (level === 'easy') {
    return [
      ['E5', 0.5, 1, 82, 0.92], ['F#5', 0.5, 2, 84, 0.92], ['G#5', 1, 3, 86, 0.88], ['B5', 1, 5, 84, 0.85],
      ['A5', 0.5, 3, 84, 0.92], ['B5', 0.5, 4, 86, 0.92], ['C6', 1, 5, 88, 0.88], ['E5', 1, 1, 78, 0.88],
      ['E5', 0.5, 1, 82, 0.92], ['F#5', 0.5, 2, 84, 0.92], ['G#5', 1, 3, 86, 0.88], ['B5', 1, 5, 86, 0.85],
      ['C6', 1, 5, 86, 0.90], ['A5', 1, 3, 82, 0.90], ['E5', 1, 1, 78, 0.90],
      // t. 21: uproszczone 2-oktawowe arpeggio E-dur (ósemki)
      ['E4', 0.5, 1, 80, 0.90], ['G#4', 0.5, 2, 82, 0.90], ['B4', 0.5, 3, 84, 0.90],
      ['E5', 0.5, 1, 86, 0.90], ['G#5', 0.5, 2, 88, 0.90], ['B5', 0.5, 4, 90, 0.90],
      ['E6', 1, 5, 88, 0.90], ['D6', 0.5, 4, 85, 0.90], ['C6', 0.5, 3, 82, 0.90], ['B5', 1, 2, 80, 0.90],
      ['A5', 1, 4, 80, 0.90], ['F5', 1, 2, 77, 0.90], ['D5', 1, 1, 74, 0.90],
      ['B4', 2, 2, 74, 0.92], ['E4', 1, 1, 70, 0.92],
    ];
  }

  if (level === 'mid') {
    return [
      ['E5', 0.5, 1, 84, 0.92], ['F#5', 0.5, 2, 86, 0.92], ['G#5', 1, 3, 88, 0.88], ['B5', 1, 5, 86, 0.85],
      ['A5', 0.5, 3, 86, 0.92], ['B5', 0.5, 4, 88, 0.92], ['C6', 1, 5, 90, 0.88], ['E5', 1, 1, 80, 0.88],
      ['E5', 0.5, 1, 84, 0.92], ['F#5', 0.5, 2, 86, 0.92], ['G#5', 1, 3, 88, 0.88], ['D6', 1, 5, 90, 0.86],
      ['C6', 0.5, 5, 88, 0.92], ['B5', 0.5, 4, 85, 0.92], ['A5', 0.5, 3, 82, 0.92], ['E5', 0.5, 2, 79, 0.92], ['C5', 0.5, 1, 76, 0.92], ['A4', 0.5, 2, 74, 0.92],
      // t. 21: 2-oktawowe arpeggio E-dur (triole)
      ...tuplet(['E4', 'G#4', 'B4'], 1, [1, 2, 3], [80, 82, 84], 0.90),
      ...tuplet(['E5', 'G#5', 'B5'], 1, [1, 2, 3], [86, 88, 90], 0.90),
      ['E6', 1, 5, 92, 0.88],
      ['D6', 0.5, 4, 88, 0.92], ['C6', 0.5, 3, 85, 0.92], ['B5', 0.5, 2, 82, 0.92], ['A5', 0.5, 1, 80, 0.92], ['G#5', 0.5, 2, 78, 0.92], ['E5', 0.5, 1, 76, 0.92],
      ['F5', 1, 4, 78, 0.90], ['D5', 1, 3, 75, 0.90], ['B4', 1, 2, 73, 0.90],
      ['E5', 0.5, 4, 78, 0.92], ['D5', 0.5, 3, 75, 0.92], ['B4', 1, 2, 74, 0.92], ['E4', 1, 1, 72, 0.92],
    ];
  }

  const isConcert = level === 'concert';
  const m17 = isConcert
    ? [['E5', 0.5, 1, 86, 0.92], ['F#5', 0.5, 2, 88, 0.92], ...grace('A5', 'G#5', 1, 4, 3, 92, 0.16), [['E5', 'B5'], 1, [1, 5], 90, 0.86]]
    : [['E5', 0.5, 1, 84, 0.92], ['F#5', 0.5, 2, 86, 0.92], ...grace('A5', 'G#5', 1, 4, 3, 90, 0.16), ['B5', 1, 5, 88, 0.85]];

  const m18 = isConcert
    ? [['A5', 0.5, 2, 88, 0.92], ['B5', 0.5, 3, 90, 0.92], ...grace('D6', 'C6', 1, 5, 4, 94, 0.16), [['C5', 'E5'], 1, [1, 3], 82, 0.72]]
    : [['A5', 0.5, 3, 88, 0.92], ['B5', 0.5, 4, 90, 0.92], ...grace('D6', 'C6', 1, 5, 4, 92, 0.16), ['E5', 1, 1, 80, 0.72]];

  const m19 = isConcert
    ? [['E5', 0.5, 1, 86, 0.92], ['F#5', 0.5, 2, 88, 0.92], ...mord('G#5', 'A5', 1, 3, 4, 92, 0.16), [['G#5', 'D6'], 1, [1, 5], 94, 0.86]]
    : [['E5', 0.5, 1, 84, 0.92], ['F#5', 0.5, 2, 86, 0.92], ...mord('G#5', 'A5', 1, 3, 4, 90, 0.16), ['D6', 1, 5, 92, 0.86]];

  const m20 = [['C6', 0.5, 5, 90, 0.92], ['B5', 0.5, 4, 86, 0.92], ['A5', 0.5, 3, 83, 0.92], ['E5', 0.5, 2, 80, 0.92], ['C5', 0.5, 1, 76, 0.92], ['A4', 0.5, 2, 74, 0.92]];

  // t. 21: kanoniczne 3-oktawowe arpeggio E-dur (triola + kwintola + rytm punktowany, maks. B6 = MIDI 95)
  const m21 = [
    ...tuplet(['E4', 'G#4', 'B4'], 1, [1, 2, 3], [82, 84, 86], 0.90),
    ...tuplet(['E5', 'G#5', 'B5', 'E6', 'G#6'], 1, [1, 2, 3, 1, 2], [87, 89, 91, 93, 95], 0.90),
    ['B6', 0.75, 4, isConcert ? 98 : 95, 0.86],
    ['A6', 0.25, 3, 90, 0.88],
  ];

  const m22 = isConcert
    ? [
        ...tuplet(['G#6', 'F#6', 'E6'], 1, [4, 3, 2], [92, 89, 86], 0.90),
        ...tuplet(['D6', 'C6', 'B5'], 1, [4, 3, 2], [84, 82, 80], 0.90),
        ['A5', 0.5, 1, 79, 0.90], ['B5', 0.5, 2, 80, 0.90],
      ]
    : [['G#6', 0.5, 4, 90, 0.92], ['F#6', 0.5, 3, 88, 0.92], ['E6', 0.5, 2, 86, 0.92], ['D6', 0.5, 4, 84, 0.92], ['C6', 0.5, 3, 82, 0.92], ['B5', 0.5, 2, 80, 0.92]];

  const m23 = [['A5', 0.5, 5, 84, 0.92], ['F5', 0.5, 4, 81, 0.92], ['D5', 0.5, 3, 79, 0.92], ['C5', 0.5, 2, 77, 0.92], ['B4', 0.5, 1, 75, 0.92], ['D5', 0.5, 3, 77, 0.92]];

  const m24 = isRepeat
    ? [['C5', 0.5, 4, 80, 0.92], ['B4', 0.5, 3, 77, 0.92], ['G#4', 1, 2, 75, 0.92], ['B4', 1, 1, 76, 0.92]]
    : [['E5', 0.5, 4, 80, 0.92], ['D5', 0.5, 3, 77, 0.92], ['B4', 1, 2, 75, 0.92], ['E4', 1, 1, 73, 0.92]];

  return [...m17, ...m18, ...m19, ...m20, ...m21, ...m22, ...m23, ...m24];
}

/** Epizod C (mm. 33–40): świetlisty kontrast w A-dur (z kulminacją F#6 i B7 -> E7). */
function rhC(mode = 'toA', concert = false) {
  const isRepeat = mode === 'repeat';

  const m33 = concert
    ? [['A5', 0.5, 2, 90, 0.92], ['B5', 0.5, 3, 92, 0.92], ...mord('C#6', 'D6', 1, 4, 5, 96, 0.16), [['C#5', 'A5'], 1, [1, 5], 90, 0.88]]
    : [['A5', 0.5, 3, 88, 0.92], ['B5', 0.5, 4, 90, 0.92], ...mord('C#6', 'D6', 1, 4, 5, 94, 0.16), ['A5', 1, 3, 88, 0.88]];

  const m34 = concert
    ? [['D6', 0.5, 2, 92, 0.92], ['E6', 0.5, 3, 94, 0.92], ...mord('F#6', 'G6', 1, 4, 5, 98, 0.16), [['F#5', 'D6'], 1, [1, 5], 91, 0.88]]
    : [['D6', 0.5, 3, 90, 0.92], ['E6', 0.5, 4, 92, 0.92], ...grace('G6', 'F#6', 1, 5, 4, 96, 0.16), ['D6', 1, 3, 89, 0.88]];

  const m35 = concert
    ? [[['G#5', 'E6'], 0.5, [1, 5], 94, 0.90], ['D6', 0.5, 4, 90, 0.92], ['C#6', 0.5, 3, 87, 0.92], ['B5', 0.5, 2, 85, 0.92], [['G#5', 'D6'], 0.5, [1, 5], 90, 0.90], [['E5', 'B5'], 0.5, [1, 5], 86, 0.90]]
    : [['E6', 0.5, 4, 92, 0.92], ['D6', 0.5, 3, 89, 0.92], ['C#6', 0.5, 2, 86, 0.92], ['B5', 0.5, 1, 84, 0.92], ['D6', 0.5, 4, 88, 0.92], ['B5', 0.5, 2, 84, 0.92]];

  const m36 = concert
    ? [[['E5', 'C#6'], 1.5, [1, 5], 90, 0.92], ['B5', 0.5, 4, 85, 0.92], [['C#5', 'A5'], 1, [1, 5], 84, 0.88]]
    : [['C#6', 1.5, 3, 88, 0.92], ['B5', 0.5, 2, 84, 0.92], ['A5', 1, 1, 82, 0.90]];

  const m37 = concert
    ? [['F#5', 0.5, 1, 84, 0.92], ['G#5', 0.5, 2, 86, 0.92], ['A5', 0.5, 3, 88, 0.92], [['F#5', 'C#6'], 0.5, [1, 5], 92, 0.90], ['B5', 0.5, 4, 88, 0.92], ['A5', 0.5, 3, 85, 0.92]]
    : [['F#5', 0.5, 1, 82, 0.92], ['G#5', 0.5, 2, 84, 0.92], ['A5', 0.5, 3, 86, 0.92], ['C#6', 0.5, 5, 90, 0.92], ['B5', 0.5, 4, 86, 0.92], ['A5', 0.5, 3, 84, 0.92]];

  const m38 = concert
    ? [[['D#5', 'B5'], 0.5, [1, 5], 90, 0.90], ['A5', 0.5, 4, 86, 0.92], ['F#5', 0.5, 2, 83, 0.92], ['D#5', 0.5, 1, 81, 0.92], ['F#5', 0.5, 2, 84, 0.92], [['D#5', 'A5'], 0.5, [1, 5], 88, 0.90]]
    : [['B5', 0.5, 5, 88, 0.92], ['A5', 0.5, 4, 85, 0.92], ['F#5', 0.5, 3, 82, 0.92], ['D#5', 0.5, 2, 80, 0.92], ['F#5', 0.5, 3, 83, 0.92], ['A5', 0.5, 5, 86, 0.92]];

  const m39 = concert
    ? [[['B4', 'G#5'], 1, [1, 4], 90, 0.92], ...tuplet(['B5', 'A5', 'G#5'], 1, [5, 4, 3], [88, 85, 82], 0.90), ['E5', 0.5, 1, 80, 0.92], ['G#5', 0.5, 3, 82, 0.92]]
    : [['G#5', 1, 3, 88, 0.92], ['B5', 0.5, 5, 86, 0.92], ['G#5', 0.5, 3, 83, 0.92], ['E5', 0.5, 1, 80, 0.92], ['G#5', 0.5, 3, 82, 0.92]];

  const m40 = isRepeat
    ? [['A5', 2, 4, 86, 0.94], ['E5', 1, 1, 80, 0.92]]
    : [['E5', 0.5, 5, 80, 0.92], ['D5', 0.5, 4, 76, 0.92], ['B4', 1, 2, 74, 0.92], ['E4', 1, 1, 71, 0.92]];

  return [...m33, ...m34, ...m35, ...m36, ...m37, ...m38, ...m39, ...m40];
}

/** Krótkie 4-taktowe zakończenie (odpowiednik mm. 53–56) dla Tier 2. */
const CODA_SHORT_RH = [
  ['A4', 0.5, 2, 74, 0.92], ['B4', 0.5, 3, 76, 0.92], ['C5', 1, 4, 78, 0.90], ['E5', 1, 5, 76, 0.90],
  ['D5', 1, 4, 74, 0.90], ['C5', 1, 3, 72, 0.90], ['B4', 1, 2, 70, 0.90],
  ['C5', 1, 3, 72, 0.90], ['B4', 1, 2, 70, 0.90], ['G#4', 1, 1, 66, 0.90],
  ['A4', 3, 2, 70, 0.96],
];

const CODA_SHORT_LH = [
  ...wb('F2', ...C.F2, 66, 52, 1.9, 0.72),
  ...wb('D3', ...C.Dm62, 66, 52, 1.9, 0.72),
  ...wb('E2', ...C.E2, 68, 52, 1.9, 0.72),
  [['A2', 'E3', 'A3'], 3, [5, 2, 1], 64, 0.96],
];

/** Pełna 8-taktowa Koda (mm. 49–56). */
function buildCoda(style = 'std') {
  const isConcert = style === 'concert';
  const rh = [
    ['A4', 0.5, 2, 78, 0.92], ['B4', 0.5, 3, 80, 0.92],
    ...(isConcert ? mord('C5', 'D5', 1, 4, 5, 83, 0.16) : [['C5', 1, 4, 82, 0.92]]),
    ['C5', 1, 3, 78, 0.85],
    ['D5', 0.5, 2, 80, 0.92], ['E5', 0.5, 3, 82, 0.92], ['F5', 1, 4, 84, 0.90], ['E5', 0.5, 3, 80, 0.92], ['D5', 0.5, 2, 78, 0.92],
    ['C5', 0.5, 2, 78, 0.92], ['B4', 0.5, 1, 76, 0.92], ['E5', 0.5, 4, 80, 0.92], ['D5', 0.5, 3, 77, 0.92], ['B4', 0.5, 2, 74, 0.92], ['G#4', 0.5, 1, 72, 0.92],
    ['A4', 2, 2, 76, 0.94], ['E4', 1, 1, 70, 0.92],
    ['A4', 0.5, 2, 74, 0.92], ['B4', 0.5, 3, 76, 0.92], ['C5', 1, 4, 78, 0.90],
    [isConcert ? ['C5', 'E5'] : 'E5', 1, isConcert ? [1, 3] : 5, 76, 0.90],
    ['D5', 0.5, 4, 74, 0.92], ['C5', 0.5, 3, 72, 0.92], ['B4', 0.5, 2, 70, 0.92], ['A4', 0.5, 1, 68, 0.92], ['C5', 0.5, 3, 70, 0.92], ['B4', 0.5, 2, 68, 0.92],
    ['C5', 0.5, 3, 72, 0.92],
    ...(isConcert ? mord('B4', 'C5', 0.5, 2, 3, 70, 0.14) : [['B4', 0.5, 2, 70, 0.92]]),
    ['A4', 0.5, 1, 68, 0.92], ['G#4', 0.5, 2, 66, 0.92], ['B4', 0.5, 4, 67, 0.92], ['G#4', 0.5, 2, 64, 0.92],
    // t. 56: końcowy akord toniczny a-moll
    ...(isConcert
      ? [r(0.4), ['A4', 0.2, 1, 64, 4.0], [['C5', 'E5', 'A5'], 2.4, [1, 2, 5], 68, 0.98]]
      : [[['C4', 'E4', 'A4'], 3, [1, 2, 5], 70, 0.98]]),
  ];

  const lh = [
    ...wb('A2', ...C.Am, 72, 58, 2.3, 0.72),
    ...wb('D3', ...C.Dm, 72, 58, 2.3, 0.72),
    ...wb('E2', ...C.Am, 74, 58, 2.3, 0.72, ...(isConcert ? C.E74 : C.E7)),
    ...wb('A2', ...C.Am, 70, 56, 2.3, 0.72),
    ...wb('F2', ...C.F, 68, 54, 2.3, 0.72),
    ...wb('D3', ...C.Dm6, 68, 54, 2.3, 0.72),
    ...wb('E2', ...C.Am, 70, 54, 2.3, 0.72, ...(isConcert ? C.E74 : C.E7)),
    ...(isConcert
      ? [['A2', 0.2, 5, 62, 4.0], ['E3', 0.2, 3, 58, 4.0], ['A3', 0.2, 2, 58, 4.0], [['C4', 'E4'], 2.4, [2, 1], 60, 0.98]]
      : [[['A2', 'E3', 'A3'], 3, [5, 2, 1], 64, 0.98]]),
  ];

  return { right: rh, left: lh };
}

// ── Złożenie 5 poziomów trudności ────────────────────────────────────────────

const tier1 = assemble([
  {
    label: 'Temat A (fragment)',
    right: [...PICKUP_RH, ...A1_T1_RH],
    left: [...PICKUP_LH, ...A1_T1_LH],
  },
]);

const tier2 = assemble([
  {
    label: 'Temat A',
    right: [...PICKUP_RH, ...rhA1('plain')],
    left: [...PICKUP_LH, ...lhPeriod('easy', 'half')],
  },
  {
    label: 'Temat A (odpowiedź)',
    right: rhA2('plain', 'B4'),
    left: lhPeriod('easy', 'pac'),
  },
  {
    label: 'Epizod B',
    right: rhB('easy', 'E4'),
    left: lhB('easy'),
  },
  {
    label: 'Zakończenie',
    right: CODA_SHORT_RH,
    left: CODA_SHORT_LH,
  },
]);

const tier3 = assemble([
  {
    label: 'Temat A',
    right: [...PICKUP_RH, ...rhA1('plain')],
    left: [...PICKUP_LH, ...lhPeriod('std', 'half')],
  },
  {
    label: 'Temat A (odpowiedź)',
    right: rhA2('plain', 'B4'),
    left: lhPeriod('std', 'pac'),
  },
  {
    label: 'Epizod B',
    right: rhB('mid', 'E4'),
    left: lhB('std'),
  },
  {
    label: "Powrót A'",
    right: rhA2('plain', 'E4'),
    left: lhPeriod('std', 'pac'),
  },
  {
    label: 'Koda',
    ...buildCoda('std'),
  },
]);

const tier4 = assemble([
  {
    label: 'Temat A',
    right: [...PICKUP_RH, ...rhA1('plain')],
    left: [...PICKUP_LH, ...lhPeriod('std', 'half')],
  },
  {
    label: 'Temat A (odpowiedź)',
    right: rhA2('orn', 'B4'),
    left: lhPeriod('std', 'pac'),
  },
  {
    label: 'Epizod B (arpeggio E-dur)',
    right: rhB('full', 'E4'),
    left: lhB('std'),
  },
  {
    label: "Powrót A'",
    right: rhA2('orn', 'E5'),
    left: lhPeriod('std', 'pac'),
  },
  {
    label: 'Epizod C (A-dur)',
    right: rhC('toA', false),
    left: lhC('toA', false),
  },
  {
    label: "Repryza A''",
    right: rhA2('orn', 'E4'),
    left: lhPeriod('std', 'pac'),
  },
  {
    label: 'Koda',
    ...buildCoda('std'),
  },
]);

const tier5 = assemble([
  {
    label: 'Temat A',
    right: [...PICKUP_RH, ...rhA1('plain'), ...rhA2('orn', 'E4')],
    left: [...PICKUP_LH, ...lhPeriod('std', 'half'), ...lhPeriod('std', 'pac')],
  },
  {
    label: 'Temat A (powtórzenie)',
    right: [...rhA1('concert'), ...rhA2('concert', 'B4')],
    left: [...lhPeriod('concert', 'half', true), ...lhPeriod('concert', 'pac', true)],
  },
  {
    label: 'Epizod B',
    right: rhB('full', 'B4'),
    left: lhB('std'),
  },
  {
    label: 'Epizod B (powtórzenie)',
    right: rhB('concert', 'E4'),
    left: lhB('concert', true),
  },
  {
    label: "Powrót A'",
    right: rhA2('orn', 'E5'),
    left: lhPeriod('concert', 'pac', false),
  },
  {
    label: 'Epizod C (A-dur)',
    right: rhC('repeat', false),
    left: lhC('repeat', false),
  },
  {
    label: 'Epizod C (powtórzenie)',
    right: rhC('toA', true),
    left: lhC('toA', true),
  },
  {
    label: "Repryza A''",
    right: rhA2('concert', 'E4'),
    left: lhPeriod('concert', 'pac', true),
  },
  {
    label: 'Koda',
    ...buildCoda('concert'),
  },
]);

export default {
  'chopin-waltz-am': {
    defaultTier: 2,
    tierBpms: { 1: 78, 2: 100, 3: 108, 4: 114, 5: 120 },
    tiers: {
      1: {
        bpm: 78,
        timeSignature: [3, 4],
        keySignature: 'a-moll',
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Spokojny fragment otwierający (pierwsze 8 taktów tematu A) — jednogłosowa melodia i pojedynczy bas na początek przygody z Chopinem.',
        ...tier1,
      },
      2: {
        bpm: 100,
        timeSignature: [3, 4],
        keySignature: 'a-moll',
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Główne sekcje A i uproszczony epizod B (z 2-oktawowym arpeggiem ósemkowym) oraz krótkie zakończenie z wygodnym akompaniamentem walcowym.',
        ...tier2,
      },
      3: {
        bpm: 108,
        timeSignature: [3, 4],
        keySignature: 'a-moll',
        scope: 'extended',
        scopeLabel: 'rozszerzony',
        description:
          'Rozszerzona forma A – B – A\' – Koda (40 taktów) z pełnymi trójdźwiękami walcowymi, kadencją 6/4 i triolowym arpeggiem E-dur.',
        ...tier3,
      },
      4: {
        bpm: 114,
        timeSignature: [3, 4],
        keySignature: 'a-moll',
        scope: 'full',
        scopeLabel: 'całość',
        description:
          'Pełny, kanoniczny 56-taktowy utwór (A – B – A\' – C w A-dur – A\'\' – Koda) z autentycznymi mordentami, przednutkami i 3-oktawowym arpeggiem E-dur (triola + kwintola).',
        ...tier4,
      },
      5: {
        bpm: 120,
        timeSignature: [3, 4],
        keySignature: 'a-moll',
        scope: 'full',
        scopeLabel: 'całość · koncert',
        description:
          'Pełna wersja koncertowa (56 taktów z klasycznymi powtórzeniami A, B i C — 88 taktów) wzbogacona o wariacyjną ornamentykę, seksty, tercje, oktawowy bas i arpeggiowany finał.',
        ...tier5,
      },
    },
  },
};
