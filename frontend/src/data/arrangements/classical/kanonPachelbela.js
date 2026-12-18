/**
 * Johann Pachelbel — Kanon w D (Kanon i Gigue D-dur, PWC 37 / T. 337 — domena publiczna)
 *
 * Autentyczny, 5-poziomowy układ dla Piano Studio (Casio LK-280, C2–C7, MIDI 36–96).
 * Zapis zgodny z tradycją fortepianową (i bazową partyturą aplikacji): każdy akord
 * nieśmiertelnego basso ostinato (D – A – hm – f#m – G – D – G – A) trwa półnutę (2 miary),
 * a jeden pełny cykl 8 akordów obejmuje 4 takty 4/4 (16 miar).
 */

const TIME_SIGNATURE = [4, 4];
const KEY_SIGNATURE = 'D-dur';

/**
 * 8-akordowe basso ostinato Pachelbela: D – A – hm – f#m – G – D – G – A.
 * Każdy wpis określa autentyczną wysokość opadającego basu (r, f, o, t)
 * oraz głęboki wariant koncertowy (rLow..tLow) dla kulminacji (wszystko w C2–F#4).
 */
const GROUND = [
  { r: 'D3',  f: 'A3',  o: 'D4',  t: 'F#4', rLow: 'D2',  fLow: 'A2',  oLow: 'D3',  tLow: 'F#3' }, // 0: D
  { r: 'A2',  f: 'E3',  o: 'A3',  t: 'C#4', rLow: 'A2',  fLow: 'E3',  oLow: 'A3',  tLow: 'C#4' }, // 1: A
  { r: 'B2',  f: 'F#3', o: 'B3',  t: 'D4',  rLow: 'B2',  fLow: 'F#3', oLow: 'B3',  tLow: 'D4'  }, // 2: hm
  { r: 'F#2', f: 'C#3', o: 'F#3', t: 'A3',  rLow: 'F#2', fLow: 'C#3', oLow: 'F#3', tLow: 'A3'  }, // 3: f#m
  { r: 'G2',  f: 'D3',  o: 'G3',  t: 'B3',  rLow: 'G2',  fLow: 'D3',  oLow: 'G3',  tLow: 'B3'  }, // 4: G
  { r: 'D2',  f: 'A2',  o: 'D3',  t: 'F#3', rLow: 'D2',  fLow: 'A2',  oLow: 'D3',  tLow: 'F#3' }, // 5: D
  { r: 'G2',  f: 'D3',  o: 'G3',  t: 'B3',  rLow: 'G2',  fLow: 'D3',  oLow: 'G3',  tLow: 'B3'  }, // 6: G
  { r: 'A2',  f: 'E3',  o: 'A3',  t: 'C#4', rLow: 'A2',  fLow: 'E3',  oLow: 'A3',  tLow: 'C#4' }, // 7: A
];

const LH_HALF_FINGERS = [1, 4, 3, 5, 4, 5, 2, 1];
const LH_FIFTH_FINGERS = [
  [5, 1], [5, 2], [5, 1], [5, 2],
  [5, 1], [5, 1], [5, 1], [5, 1],
];

// Łagodny łuk dynamiczny dla 8 akordów cyklu
const CYCLE_ARC = [0, -2, -3, -4, -1, -3, 1, 3];

function clampVel(v) {
  return Math.max(40, Math.min(118, Math.round(v)));
}

function shiftOctave(note, delta) {
  if (!delta) return note;
  const m = /^([A-G][#b]?)(-?\d+)$/.exec(note);
  if (!m) return note;
  return `${m[1]}${Number(m[2]) + delta}`;
}

function pushUniform(target, items, dur, baseVel, gate = 0.90) {
  for (let i = 0; i < items.length; i++) {
    const [pitch, finger, vOff = 0, itemGate = gate] = items[i];
    target.push([pitch, dur, finger, clampVel(baseVel + vOff), itemGate]);
  }
}

function pushTyped(target, items, baseVel, defaultGate = 0.92) {
  for (let i = 0; i < items.length; i++) {
    const [pitch, dur, finger, vOff = 0, gate = defaultGate] = items[i];
    target.push([pitch, dur, finger, clampVel(baseVel + vOff), gate]);
  }
}

// ── Lewa ręka: warianty akompaniamentu (każdy dokładnie 16 miar) ────────────

/** Czyste basso ostinato w półnutach (autentyczna partia wiolonczeli, t. 1–2). */
function lhHalf(vel = 66, gate = 0.96) {
  return GROUND.map((c, i) => [
    c.r, 2, LH_HALF_FINGERS[i], clampVel(vel + CYCLE_ARC[i]), gate,
  ]);
}

/** Spokojny krok ćwierćnutowy prymy i kwinty (jak w bazowej partyturze). */
function lhFifth(vel = 70, gate = 0.92) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const [f1, f2] = LH_FIFTH_FINGERS[i];
    const v = vel + CYCLE_ARC[i];
    out.push(
      [c.r, 1, f1, clampVel(v), gate],
      [c.f, 1, f2, clampVel(v - 6), gate],
    );
  }
  return out;
}

/** Klasyczne rozłożenie 0.5 + 0.5 + 1 (pryma – kwinta – oktawa). */
function lhBrokenTriad(vel = 72, gate = 0.92) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const v = vel + CYCLE_ARC[i];
    out.push(
      [c.r, 0.5, 5, clampVel(v + 2), 1.4],
      [c.f, 0.5, 2, clampVel(v - 5), gate],
      [c.o, 1.0, 1, clampVel(v - 3), gate],
    );
  }
  return out;
}

/** Płynne ósemkowe arpeggio w obrębie oktawy (bezpieczne pod niską PR >= B3). */
function lhArp8(vel = 74, { closeD = false, gate = 0.92 } = {}) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const v = vel + CYCLE_ARC[i];
    if (i === 0 && closeD) {
      out.push(
        ['D3',  0.5, 5, clampVel(v + 2), 1.6],
        ['F#3', 0.5, 3, clampVel(v - 6), gate],
        ['A3',  0.5, 1, clampVel(v - 3), gate],
        ['F#3', 0.5, 3, clampVel(v - 7), gate],
      );
    } else {
      out.push(
        [c.r, 0.5, 5, clampVel(v + 2), 1.6],
        [c.f, 0.5, 2, clampVel(v - 6), gate],
        [c.o, 0.5, 1, clampVel(v - 3), gate],
        [c.f, 0.5, 2, clampVel(v - 7), gate],
      );
    }
  }
  return out;
}

/** Szerokie arpeggio do decymy (pryma – kwinta – oktawa – tercja) dla wysokiej PR. */
function lhArp8Open(vel = 76, useLow = false, gate = 0.92) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const r = useLow ? c.rLow : c.r;
    const f = useLow ? c.fLow : c.f;
    const o = useLow ? c.oLow : c.o;
    const t = useLow ? c.tLow : c.t;
    const v = vel + CYCLE_ARC[i];
    out.push(
      [r, 0.5, 5, clampVel(v + 3), 1.8],
      [f, 0.5, 3, clampVel(v - 5), gate],
      [o, 0.5, 2, clampVel(v - 2), gate],
      [t, 0.5, 1, clampVel(v - 4), gate],
    );
  }
  return out;
}

/** Napędzające ósemki z oktawowym basem (dla sekcji crescendo). */
function lhOctArp8(vel = 80, velRamp = 10) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const v = vel + Math.round((velRamp * i) / 7);
    out.push(
      [[c.rLow, c.oLow], 0.5, [5, 1], clampVel(v + 4), 1.7],
      [c.fLow, 0.5, 3, clampVel(v - 5), 0.90],
      [c.oLow, 0.5, 2, clampVel(v - 2), 0.90],
      [c.tLow, 0.5, 1, clampVel(v - 1), 0.90],
    );
  }
  return out;
}

/** Potężny akompaniament koncertowy z oktawą basową i pełnymi akordami (kulminacja I). */
function lhConcertDrive(vel = 88) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const v = vel + Math.round((6 * i) / 7);
    out.push(
      [[c.rLow, c.oLow], 0.5, [5, 1], clampVel(v + 6), 1.7],
      [c.fLow, 0.5, 3, clampVel(v - 4), 0.88],
      [[c.fLow, c.oLow, c.tLow], 0.5, [4, 2, 1], clampVel(v + 1), 0.88],
      [[c.fLow, c.oLow], 0.5, [3, 1], clampVel(v - 3), 0.88],
    );
  }
  return out;
}

/** Zamaszyste, wirtuozowskie arpeggio szesnastkowe z oktawą basową (kulminacja II). */
function lhOctArp16(vel = 92) {
  const out = [];
  for (let i = 0; i < GROUND.length; i++) {
    const c = GROUND[i];
    const v = vel + Math.round((6 * i) / 7);
    out.push(
      [[c.rLow, c.oLow], 0.25, [5, 1], clampVel(v + 6), 1.6],
      [c.fLow, 0.25, 3, clampVel(v - 6), 0.88],
      [c.oLow, 0.25, 2, clampVel(v - 4), 0.88],
      [c.tLow, 0.25, 1, clampVel(v - 1), 0.88],
      [c.oLow, 0.25, 2, clampVel(v - 5), 0.88],
      [c.fLow, 0.25, 3, clampVel(v - 6), 0.88],
      [c.tLow, 0.25, 1, clampVel(v - 2), 0.88],
      [c.oLow, 0.25, 2, clampVel(v - 4), 0.88],
    );
  }
  return out;
}

// ── Prawa ręka: autentyczne wariacje Pachelbela (każda dokładnie 16 miar) ───

/** Wariacja 1 (oryg. t. 3–4): ikoniczny temat główny w półnutach. */
function rhVar1Theme(vel = 80) {
  const out = [];
  pushUniform(out, [
    ['F#5', 5,  0], ['E5',  4, -2], ['D5',  3, -4], ['C#5', 2, -5],
    ['B4',  1, -6], ['A4',  2, -7], ['B4',  3, -3], ['C#5', 4,  1],
  ], 2, vel, 0.96);
  return out;
}

/** Wariacja 2 solo (oryg. t. 5–6, głos I): spokojna opadająca odpowiedź. */
function rhVar2Single(vel = 78) {
  const out = [];
  pushUniform(out, [
    ['D5',  5,  0], ['C#5', 4, -2], ['B4',  3, -3], ['A4',  2, -4],
    ['G4',  1, -5], ['F#4', 2, -6], ['G4',  3, -3], ['E4',  2, -4],
  ], 2, vel, 0.96);
  return out;
}

/** Wariacja 2 dwugłos (oryg. t. 5–6, głosy I + II): kanon w tercjach równoległych. */
function rhVar2Thirds(vel = 80) {
  const out = [];
  pushUniform(out, [
    [['D5',  'F#5'], [1, 3],  1],
    [['C#5', 'E5'],  [1, 3], -1],
    [['B4',  'D5'],  [1, 3], -2],
    [['A4',  'C#5'], [1, 3], -3],
    [['G4',  'B4'],  [1, 3], -4],
    [['F#4', 'A4'],  [1, 3], -5],
    [['G4',  'B4'],  [2, 4], -2],
    [['E4',  'C#5'], [1, 5],  2],
  ], 2, vel, 0.96);
  return out;
}

/** Wariacja 3 (oryg. t. 7–8): ćwierćnutowa linia głosu I (z opcją oktawy wyżej dla T2). */
function rhVar3Quarter1(vel = 82, octShift = 0) {
  const raw = [
    ['D4',  1,  0], ['F#4', 2,  2], ['A4',  4,  3], ['G4',  3, -1],
    ['F#4', 2,  0], ['D4',  1, -3], ['F#4', 3,  1], ['E4',  2, -2],
    ['D4',  2, -2], ['B3',  1, -5], ['D4',  2, -1], ['A4',  4,  3],
    ['G4',  3,  1], ['B4',  5,  4], ['A4',  4,  1], ['G4',  3, -1],
  ];
  const out = [];
  pushUniform(
    out,
    octShift ? raw.map(([n, f, v]) => [shiftOctave(n, octShift), f, v]) : raw,
    1,
    vel,
    0.92,
  );
  return out;
}

/** Wariacja 3 trzygłosowa (T5): połączenie głosu I i II w kontrapunktujących dwudźwiękach. */
function rhVar3Quarter1Canon(vel = 84) {
  const out = [];
  pushUniform(out, [
    [['D4', 'D5'], [1, 5], 2],        ['F#4', 2, -2],
    [['A4', 'C#5'], [3, 5], 3],       ['G4', 2, -2],
    [['F#4', 'B4'], [2, 5], 1],       ['D4', 1, -3],
    [['F#4', 'A4'], [2, 4], 0],       ['E4', 1, -3],
    [['D4', 'G4'], [2, 5], -1],       ['B3', 1, -5],
    [['D4', 'F#4'], [1, 3], 0],       ['A4', 5, 2],
    [['G4', 'B4'], [2, 4], 2],        [['B4', 'D5'], [3, 5], 4],
    [['E4', 'A4', 'C#5'], [1, 3, 5], 4], ['G4', 2, -1],
  ], 1, vel, 0.92);
  return out;
}

/** Wariacja 4 (oryg. t. 9–10): melodia ze skokiem oktawowym i barokowym opóźnieniem 4–3. */
function rhVar4Quarter2(vel = 83) {
  const out = [];
  pushTyped(out, [
    ['F#4', 1, 3,  0], ['D4',  1, 1, -3],
    ['E4',  1, 2, -1], ['C#5', 1, 4,  3],
    ['D5',  1, 1,  2], ['F#5', 1, 3,  4],
    ['A5',  1, 5,  6], ['A4',  1, 1, -2],
    ['B4',  1, 3,  0], ['G4',  1, 1, -3],
    ['A4',  1, 3,  1], ['F#4', 1, 2, -2],
    ['D4',  1, 1, -3], ['D5',  2, 4,  4, 0.96],
    ['C#5', 1, 3,  1],
  ], vel, 0.92);
  return out;
}

/** Wariacja 4 z kontrapunktem (T5): pełniejsze dwudźwięki i wyeksponowane opóźnienie 4–3. */
function rhVar4Quarter2Canon(vel = 85) {
  const out = [];
  pushUniform(out, [
    [['D4', 'F#4'], [1, 3], 1],       ['D4', 1, -3],
    [['E4', 'A4'], [1, 3], 0],        [['A4', 'C#5'], [2, 4], 3],
    [['F#4', 'D5'], [1, 4], 3],       [['B4', 'F#5'], [2, 5], 5],
    [['C#5', 'A5'], [1, 5], 6],       [['F#4', 'A4'], [1, 2], -2],
    [['D4', 'B4'], [1, 5], 1],        ['G4', 2, -3],
    [['D4', 'A4'], [1, 4], 1],        ['F#4', 2, -2],
    ['D4', 1, -3],                    [['G4', 'D5'], [2, 5], 3],
    [['E4', 'A4', 'D5'], [1, 2, 5], 5], [['E4', 'A4', 'C#5'], [1, 2, 4], 2],
  ], 1, vel, 0.92);
  return out;
}

/** Śpiewna wariacja ósemkowa dla poziomu podstawowego (zgodna z bazową partyturą). */
function rhVarCantabile8(vel = 82) {
  const out = [];
  pushTyped(out, [
    ['F#5', 1, 5,  2], ['D5',  0.5, 3, -4], ['F#5', 0.5, 5, -1],
    ['E5',  1, 4,  1], ['C#5', 0.5, 2, -4], ['E5',  0.5, 4, -1],
    ['D5',  1, 3,  0], ['B4',  0.5, 1, -5], ['D5',  0.5, 3, -2],
    ['C#5', 1, 3, -1], ['A4',  0.5, 1, -5], ['C#5', 0.5, 3, -2],
    ['B4',  1, 2, -2], ['G4',  0.5, 1, -6], ['B4',  0.5, 2, -3],
    ['A4',  1, 2, -3], ['F#4', 0.5, 1, -6], ['A4',  0.5, 2, -3],
    ['B4',  1, 2, -1], ['G4',  0.5, 1, -5], ['B4',  0.5, 2, -1],
    ['C#5', 1, 3,  2], ['E5',  1,   5,  4],
  ], vel, 0.92);
  return out;
}

/** Wariacja 5 (oryg. t. 11–12): słynna płynąca kaskada ósemkowa Pachelbela. */
function rhVar5Eighth1(vel = 85) {
  const out = [];
  pushUniform(out, [
    // D
    ['D5',  5,  3], ['C#5', 4, -2], ['D5',  5,  1], ['D4',  1, -4],
    // A
    ['C#4', 1, -2], ['A4',  5,  2], ['E4',  2, -3], ['F#4', 3, -2],
    // hm
    ['D4',  1, -1], ['D5',  5,  4], ['C#5', 4,  0], ['B4',  3, -1],
    // f#m
    ['C#5', 1,  1], ['F#5', 2,  3], ['A5',  4,  6], ['B5',  5,  7],
    // G
    ['G5',  3,  5], ['F#5', 2,  2], ['E5',  1,  0], ['G5',  4,  4],
    // D
    ['F#5', 3,  3], ['E5',  2,  0], ['D5',  1, -1], ['C#5', 3, -2],
    // G
    ['B4',  2, -2], ['A4',  1, -4], ['G4',  3, -5], ['F#4', 2, -5],
    // A
    ['E4',  1, -4], ['G4',  3, -1], ['F#4', 2, -3], ['E4',  1, -4],
  ], 0.5, vel, 0.90);
  return out;
}

/** Wariacja 6 (oryg. t. 13–14): odpowiedź gamowa i kontrapunkt w ósemkach. */
function rhVar6Eighth2(vel = 85) {
  const out = [];
  pushUniform(out, [
    // D
    ['D4',  1,  0], ['E4',  2, -2], ['F#4', 3,  0], ['G4',  4,  1],
    // A
    ['A4',  5,  3], ['E4',  1, -3], ['A4',  4,  2], ['G4',  3, -1],
    // hm
    ['F#4', 2,  1], ['B4',  5,  4], ['A4',  4,  1], ['G4',  3, -1],
    // f#m
    ['A4',  5,  3], ['G4',  4,  0], ['F#4', 3, -1], ['E4',  2, -3],
    // G
    ['D4',  2, -2], ['B3',  1, -5], ['B4',  3,  3], ['C#5', 4,  4],
    // D
    ['D5',  5,  5], ['C#5', 4,  2], ['B4',  3,  0], ['A4',  2, -2],
    // G
    ['G4',  1, -1], ['F#4', 2, -3], ['E4',  1, -4], ['B4',  5,  3],
    // A
    ['A4',  4,  2], ['B4',  5,  4], ['A4',  4,  1], ['G4',  3, -1],
  ], 0.5, vel, 0.90);
  return out;
}

/** Wariacja 7: barokowe arpeggia ósemkowe z ukrytą linią kanonu na mocnych częściach. */
function rhVar7ArpEighth(vel = 85) {
  const out = [];
  pushUniform(out, [
    ['F#4', 1,  2], ['F#5', 5,  4], ['D5',  3, -1], ['A4',  1, -4],
    ['E5',  5,  3], ['C#5', 3, -2], ['A4',  1, -4], ['C#5', 3, -2],
    ['D5',  5,  2], ['B4',  3, -2], ['F#4', 1, -5], ['B4',  3, -2],
    ['C#5', 4,  1], ['A4',  2, -3], ['F#4', 1, -5], ['A4',  2, -3],
    ['B4',  3,  1], ['D5',  4,  2], ['G5',  5,  5], ['D5',  3, -1],
    ['A4',  1,  0], ['D5',  3,  2], ['F#5', 5,  4], ['D5',  3, -1],
    ['B4',  1,  1], ['D5',  2,  3], ['G5',  4,  6], ['B5',  5,  7],
    ['A5',  5,  5], ['E5',  3,  1], ['C#5', 2, -1], ['E5',  3,  2],
  ], 0.5, vel, 0.92);
  return out;
}

/** Wariacja 8 (T5): lekki, skoczny bariolage w wysokim rejestrze (skrzypcowe echa). */
function rhVar8Bariolage(vel = 86) {
  const out = [];
  const gHi = 0.88;
  const gLo = 0.74;
  pushUniform(out, [
    ['F#5', 4,  4, gHi], ['A4',  1, -6, gLo], ['A5',  5,  6, gHi], ['F#5', 3, -2, gLo],
    ['E5',  3,  3, gHi], ['A4',  1, -6, gLo], ['A5',  5,  5, gHi], ['E5',  3, -2, gLo],
    ['D5',  2,  2, gHi], ['B4',  1, -6, gLo], ['F#5', 5,  4, gHi], ['D5',  3, -3, gLo],
    ['C#5', 3,  1, gHi], ['A4',  1, -6, gLo], ['F#5', 5,  4, gHi], ['C#5', 3, -3, gLo],
    ['B4',  2,  1, gHi], ['G4',  1, -6, gLo], ['G5',  5,  5, gHi], ['D5',  3, -2, gLo],
    ['F#5', 4,  3, gHi], ['A4',  1, -6, gLo], ['A5',  5,  6, gHi], ['F#5', 3, -2, gLo],
    ['G5',  3,  4, gHi], ['B4',  1, -5, gLo], ['B5',  5,  7, gHi], ['G5',  3, -1, gLo],
    ['E5',  2,  3, gHi], ['A4',  1, -5, gLo], ['A5',  5,  6, gHi], ['G5',  4,  1, gHi],
  ], 0.5, vel, 0.84);
  return out;
}

/** Wariacja 9 (T5): śpiewny dwugłos w tercjach i kwartach ósemkowych (głosy I + II). */
function rhVar9ThirdsEighth(vel = 88) {
  const out = [];
  pushUniform(out, [
    // D
    [['D5', 'F#5'], [2, 4],  3], [['C#5', 'E5'], [1, 3], -2],
    [['D5', 'F#5'], [2, 4],  1], [['F#5', 'A5'], [3, 5],  5],
    // A
    [['C#5', 'E5'], [2, 4],  2], [['A4', 'C#5'], [1, 3], -3],
    [['C#5', 'E5'], [2, 4],  1], [['E5', 'A5'],  [2, 5],  4],
    // hm
    [['B4', 'D5'],  [2, 4],  1], [['A4', 'C#5'], [1, 3], -3],
    [['B4', 'D5'],  [2, 4],  0], [['D5', 'F#5'], [3, 5],  4],
    // f#m
    [['A4', 'C#5'], [2, 4],  0], [['F#4', 'A4'], [1, 3], -4],
    [['A4', 'C#5'], [2, 4], -1], [['C#5', 'F#5'],[2, 5],  3],
    // G
    [['G4', 'B4'],  [1, 2],  0], [['B4', 'D5'],  [2, 3],  2],
    [['D5', 'G5'],  [3, 5],  5], [['B4', 'D5'],  [2, 3],  1],
    // D
    [['F#4', 'A4'], [1, 2],  0], [['A4', 'D5'],  [1, 4],  2],
    [['D5', 'F#5'], [3, 5],  5], [['A4', 'D5'],  [1, 4],  1],
    // G
    [['G4', 'B4'],  [1, 2],  1], [['B4', 'D5'],  [1, 3],  3],
    [['D5', 'G5'],  [2, 4],  6], [['G5', 'B5'],  [3, 5],  8],
    // A
    [['E5', 'A5'],  [2, 5],  6], [['C#5', 'E5'], [1, 3],  1],
    [['E5', 'G5'],  [2, 4],  4], [['C#5', 'E5'], [1, 3],  0],
  ], 0.5, vel, 0.90);
  return out;
}

/** Wariacja 10 (oryg. t. 23–24): słynny bieg szesnastkowy A5–F#5–G5 i wznoszące gamy. */
function rhVar10Sixteenth1(vel = 89) {
  const out = [];
  pushTyped(out, [
    // D
    ['A5',  0.5,  5,  5], ['F#5', 0.25, 3, -3], ['G5',  0.25, 4, -2],
    ['A5',  0.5,  5,  4], ['F#5', 0.25, 3, -3], ['G5',  0.25, 4, -2],
    // A
    ['A5',  0.25, 5,  4], ['A4',  0.25, 1, -4], ['B4',  0.25, 2, -2], ['C#5', 0.25, 3, -1],
    ['D5',  0.25, 1,  0], ['E5',  0.25, 2,  1], ['F#5', 0.25, 3,  2], ['G5',  0.25, 4,  3],
    // hm
    ['F#5', 0.5,  4,  4], ['D5',  0.25, 2, -3], ['E5',  0.25, 3, -2],
    ['F#5', 0.5,  4,  3], ['D5',  0.25, 2, -3], ['E5',  0.25, 3, -2],
    // f#m
    ['F#5', 0.25, 5,  3], ['F#4', 0.25, 1, -4], ['G4',  0.25, 2, -2], ['A4',  0.25, 3,  0],
    ['B4',  0.25, 4,  2], ['A4',  0.25, 3,  0], ['G4',  0.25, 2, -2], ['F#4', 0.25, 1, -3],
    // G
    ['G4',  0.5,  1,  2], ['B4',  0.25, 3, -2], ['A4',  0.25, 2, -3],
    ['G4',  0.5,  1,  1], ['F#4', 0.25, 2, -3], ['E4',  0.25, 1, -4],
    // D
    ['F#4', 0.25, 3,  1], ['E4',  0.25, 2, -3], ['D4',  0.25, 1, -4], ['E4',  0.25, 2, -3],
    ['F#4', 0.25, 3, -1], ['G4',  0.25, 1,  0], ['A4',  0.25, 2,  1], ['F#4', 0.25, 1, -2],
    // G
    ['G4',  0.5,  1,  2], ['B4',  0.25, 3, -1], ['A4',  0.25, 2, -2],
    ['B4',  0.5,  3,  3], ['G4',  0.25, 1, -2], ['B4',  0.25, 3,  1],
    // A
    ['A4',  0.25, 1,  2], ['B4',  0.25, 2,  2], ['C#5', 0.25, 3,  3], ['D5',  0.25, 1,  4],
    ['E5',  0.25, 2,  5], ['F#5', 0.25, 3,  6], ['G5',  0.25, 4,  7], ['E5',  0.25, 2,  4],
  ], vel, 0.86);
  return out;
}

/** Wariacja 11 (T5): nieprzerwana kaskada 64 szesnastek w łukach (dwa ukryte głosy kanonu). */
function rhVar11Sixteenth2(vel = 90) {
  const out = [];
  pushUniform(out, [
    // D
    ['F#5', 3,  4], ['D5',  1, -4], ['F#5', 2, -1], ['A5',  3,  2],
    ['D6',  5,  7], ['A5',  3,  1], ['F#5', 2, -2], ['D5',  1, -4],
    // A
    ['E5',  3,  3], ['C#5', 1, -4], ['E5',  2, -1], ['A5',  3,  2],
    ['C#6', 5,  6], ['A5',  3,  0], ['E5',  2, -2], ['C#5', 1, -4],
    // hm
    ['D5',  3,  2], ['B4',  1, -4], ['D5',  2, -1], ['F#5', 3,  2],
    ['B5',  5,  6], ['F#5', 3,  0], ['D5',  2, -3], ['B4',  1, -5],
    // f#m
    ['C#5', 3,  1], ['A4',  1, -5], ['C#5', 2, -2], ['F#5', 3,  1],
    ['A5',  5,  5], ['F#5', 3,  0], ['C#5', 2, -3], ['A4',  1, -5],
    // G
    ['B4',  3,  1], ['G4',  1, -5], ['B4',  2, -2], ['D5',  3,  1],
    ['G5',  5,  5], ['D5',  3,  0], ['B4',  2, -3], ['G4',  1, -5],
    // D
    ['A4',  3,  1], ['F#4', 1, -5], ['A4',  2, -2], ['D5',  3,  2],
    ['F#5', 5,  6], ['D5',  3,  1], ['A4',  2, -2], ['D5',  3,  0],
    // G
    ['B4',  1,  2], ['D5',  2,  3], ['G5',  4,  5], ['B5',  5,  8],
    ['G5',  4,  3], ['D5',  2,  0], ['B4',  1, -2], ['D5',  2,  1],
    // A
    ['C#5', 1,  3], ['E5',  2,  4], ['A5',  4,  6], ['C#6', 5,  9],
    ['A5',  4,  5], ['E5',  2,  2], ['G5',  3,  4], ['E5',  2,  1],
  ], 0.25, vel, 0.86);
  return out;
}

/** Wariacja 12 (T5): wirtuozowski bariolage szesnastkowy z tematem F#6–E6–D6 na szczycie. */
function rhVar12Sixteenth3(vel = 91) {
  const out = [];
  pushUniform(out, [
    // D (F#6 na szczycie)
    ['F#6', 5,  9], ['A5',  1, -8], ['D6',  3, -4], ['A5',  1, -8],
    ['F#6', 5,  6], ['A5',  1, -8], ['D6',  3, -4], ['A5',  1, -8],
    // A (E6 na szczycie)
    ['E6',  5,  8], ['A5',  1, -8], ['C#6', 3, -4], ['A5',  1, -8],
    ['E6',  5,  5], ['A5',  1, -8], ['C#6', 3, -4], ['A5',  1, -8],
    // hm (D6 na szczycie)
    ['D6',  5,  8], ['F#5', 1, -8], ['B5',  3, -4], ['F#5', 1, -8],
    ['D6',  5,  5], ['F#5', 1, -8], ['B5',  3, -4], ['F#5', 1, -8],
    // f#m (C#6 na szczycie)
    ['C#6', 5,  7], ['F#5', 1, -8], ['A5',  2, -4], ['F#5', 1, -8],
    ['C#6', 5,  4], ['F#5', 1, -8], ['A5',  2, -4], ['F#5', 1, -8],
    // G (B5 na szczycie)
    ['B5',  5,  7], ['D5',  1, -8], ['G5',  3, -4], ['D5',  1, -8],
    ['B5',  5,  4], ['D5',  1, -8], ['G5',  3, -4], ['D5',  1, -8],
    // D (A5 na szczycie)
    ['A5',  5,  6], ['D5',  1, -8], ['F#5', 3, -4], ['D5',  1, -8],
    ['A5',  5,  3], ['D5',  1, -8], ['F#5', 3, -4], ['D5',  1, -8],
    // G (wznoszący blask)
    ['B5',  4,  7], ['G5',  2, -6], ['D6',  5,  6], ['B5',  4, -3],
    ['G5',  2, -6], ['D5',  1, -8], ['B5',  4,  5], ['G5',  2, -5],
    // A (opadanie ku wyciszeniu)
    ['C#6', 3,  7], ['A5',  1, -5], ['E6',  5,  8], ['C#6', 3, -2],
    ['B5',  2, -3], ['A5',  1, -5], ['G5',  2, -6], ['E5',  1, -8],
  ], 0.25, vel, 0.84);
  return out;
}

/** Wariacja 13: liryczne intermezzo synkopowane i punktowane (kontrast mp). */
function rhVar13Syncopated(vel = 75, rich = false) {
  const out = [];
  const d1 = rich ? ['F#5', 'A5']  : 'A5';
  const f1 = rich ? [3, 5]         : 5;
  const d2 = rich ? ['C#5', 'E5']  : 'E5';
  const f2 = rich ? [1, 3]         : 3;
  const d3 = rich ? ['D5', 'F#5']  : 'F#5';
  const f3 = rich ? [2, 5]         : 5;
  const d4 = rich ? ['A4', 'C#5']  : 'C#5';
  const f4 = rich ? [1, 3]         : 3;
  const d5 = rich ? ['D5', 'G5']   : 'G5';
  const f5 = rich ? [2, 5]         : 5;
  const d6 = rich ? ['A4', 'D5']   : 'D5';
  const f6 = rich ? [1, 3]         : 2;
  const d7 = rich ? ['B4', 'D5']   : 'D5';
  const f7 = rich ? [1, 3]         : 3;
  const d8 = rich ? ['C#5', 'E5']  : 'E5';
  const f8 = rich ? [2, 4]         : 4;

  pushTyped(out, [
    ['F#5', 0.5, 4, -2], [d1, 1.0, f1,  4], ['F#5', 0.5, 4, -1],
    [d2,    1.0, f2, 2], ['C#5', 0.5, 1, -3], ['E5', 0.5, 3, -1],
    ['D5',  0.5, 2, -2], [d3, 1.0, f3,  3], ['D5',  0.5, 2, -2],
    [d4,    1.0, f4, 1], ['A4',  0.5, 1, -4], ['C#5', 0.5, 3, -2],
    ['B4',  0.5, 1, -2], [d5, 1.0, f5,  4], ['F#5', 0.25, 4, -1], ['E5', 0.25, 3, -2],
    [d6,    1.0, f6, 1], ['A4',  0.5, 1, -4], ['D5', 0.5, 2, -2],
    ['B4',  0.5, 1, -1], [d7, 1.0, f7,  3], ['B4',  0.5, 1, -2],
    ['C#5', 0.75, 2, 2], ['D5', 0.25, 3, 1], [d8, 0.5, f8, 3], ['C#5', 0.5, 2, 0],
  ], vel, 0.94);
  return out;
}

/** Wariacja 14 (T5): narastające crescendo w dwugłosie kanonicznym przed kulminacją. */
function rhVar14CrescendoCanon(vel = 88) {
  const out = [];
  pushTyped(out, [
    // D
    [['D5', 'F#5'], 0.5, [1, 3],  0], ['A5', 0.25, 5, 2], ['G5', 0.25, 4, 0],
    [['D5', 'F#5'], 0.5, [1, 3],  1], [['F#5', 'A5'], 0.5, [3, 5], 4],
    // A
    [['C#5', 'E5'], 0.5, [1, 3],  1], ['A5', 0.25, 5, 3], ['G5', 0.25, 4, 1],
    [['C#5', 'E5'], 0.5, [1, 3],  2], [['E5', 'A5'], 0.5, [2, 5], 5],
    // hm
    [['B4', 'D5'],  0.5, [1, 3],  2], ['F#5', 0.25, 5, 4], ['E5', 0.25, 4, 2],
    [['B4', 'D5'],  0.5, [1, 3],  3], [['D5', 'F#5'], 0.5, [3, 5], 6],
    // f#m
    [['A4', 'C#5'], 0.5, [1, 3],  3], ['F#5', 0.25, 5, 5], ['E5', 0.25, 4, 3],
    [['A4', 'C#5'], 0.5, [1, 3],  4], [['C#5', 'F#5'], 0.5, [2, 5], 7],
    // G
    [['B4', 'D5', 'G5'], 0.5, [1, 2, 5], 6], ['F#5', 0.25, 4, 4], ['E5', 0.25, 3, 3],
    [['B4', 'D5'], 0.5, [1, 3], 5], [['D5', 'G5'], 0.5, [2, 5], 8],
    // D
    [['A4', 'D5', 'F#5'], 0.5, [1, 3, 5], 7], ['E5', 0.25, 4, 5], ['D5', 0.25, 3, 4],
    [['A4', 'D5'], 0.5, [1, 3], 6], [['D5', 'F#5'], 0.5, [2, 5], 9],
    // G
    [['B4', 'D5', 'G5'], 0.5, [1, 2, 5], 9], [['D5', 'G5'], 0.5, [1, 4], 8],
    [['G5', 'B5'], 0.5, [2, 5], 11], ['A5', 0.25, 4, 9], ['G5', 0.25, 3, 8],
    // A
    [['C#5', 'E5', 'A5'], 0.5, [1, 2, 5], 11], ['B5', 0.25, 4, 10], ['C#6', 0.25, 5, 12],
    [['E5', 'A5', 'C#6'], 0.5, [1, 3, 5], 13], [['E5', 'G5', 'C#6'], 0.5, [1, 2, 5], 14],
  ], vel, 0.90);
  return out;
}

/** Wariacja 15: wielka kulminacja akordowa I (f, pełne trójdźwięki i czterodźwięki <= 12 st). */
function rhVar15ClimaxChords(vel = 98) {
  const out = [];
  pushTyped(out, [
    // D
    [['F#4', 'A4', 'D5', 'F#5'], 1.0, [1, 2, 4, 5],  3],
    [['A4', 'D5', 'F#5'],        0.5, [1, 3, 5],    -2],
    [['D5', 'F#5', 'A5'],        0.5, [1, 3, 5],     1],
    // A
    [['E4', 'A4', 'C#5', 'E5'],  1.0, [1, 2, 4, 5],  2],
    [['A4', 'C#5', 'E5'],        0.5, [1, 3, 5],    -2],
    [['C#5', 'E5', 'A5'],        0.5, [1, 2, 5],     1],
    // hm
    [['D4', 'F#4', 'B4', 'D5'],  1.0, [1, 2, 4, 5],  2],
    [['F#4', 'B4', 'D5'],        0.5, [1, 3, 5],    -2],
    [['B4', 'D5', 'F#5'],        0.5, [1, 2, 5],     1],
    // f#m
    [['C#4', 'F#4', 'A4', 'C#5'],1.0, [1, 2, 3, 5],  1],
    [['F#4', 'A4', 'C#5'],       0.5, [1, 2, 5],    -3],
    [['A4', 'C#5', 'F#5'],       0.5, [1, 2, 5],     1],
    // G
    [['G4', 'B4', 'D5', 'G5'],   1.0, [1, 2, 4, 5],  4],
    [['B4', 'D5', 'G5'],         0.5, [1, 3, 5],     0],
    [['D5', 'G5', 'B5'],         0.5, [1, 3, 5],     4],
    // D
    [['F#4', 'A4', 'D5', 'F#5'], 1.0, [1, 2, 4, 5],  4],
    [['A4', 'D5', 'F#5'],        0.5, [1, 3, 5],     0],
    [['D5', 'F#5', 'A5'],        0.5, [1, 3, 5],     4],
    // G
    [['G4', 'B4', 'D5', 'G5'],   1.0, [1, 2, 4, 5],  5],
    [['D5', 'G5', 'B5'],         0.5, [1, 3, 5],     3],
    [['G5', 'B5', 'D6'],         0.5, [1, 3, 5],     6],
    // A
    [['A4', 'C#5', 'E5', 'A5'],  1.0, [1, 2, 4, 5],  6],
    [['C#5', 'E5', 'A5'],        0.5, [1, 2, 5],     4],
    [['E5', 'A5', 'C#6'],        0.5, [1, 3, 5],     7],
  ], vel, 0.90);
  return out;
}

/** Wariacja 16 (T5): wielka kulminacja II — oktawy i pełne akordy (ff, szczyt A6). */
function rhVar16ClimaxOctaves(vel = 104) {
  const out = [];
  pushUniform(out, [
    // D (F#6)
    [['F#5', 'A5', 'D6', 'F#6'], [1, 2, 4, 5],  4], [['D5', 'F#5'], [1, 3], -6],
    [['F#5', 'A5', 'D6', 'F#6'], [1, 2, 4, 5],  2], [['A5', 'D6', 'F#6'], [1, 3, 5], 0],
    // A (E6)
    [['E5', 'A5', 'C#6', 'E6'],  [1, 2, 4, 5],  3], [['C#5', 'E5'], [1, 3], -6],
    [['E5', 'A5', 'C#6', 'E6'],  [1, 2, 4, 5],  1], [['A5', 'C#6', 'E6'], [1, 3, 5], -1],
    // hm (D6)
    [['D5', 'F#5', 'B5', 'D6'],  [1, 2, 4, 5],  3], [['B4', 'D5'], [1, 3], -6],
    [['D5', 'F#5', 'B5', 'D6'],  [1, 2, 4, 5],  1], [['F#5', 'B5', 'D6'], [1, 3, 5], -1],
    // f#m (C#6)
    [['C#5', 'F#5', 'A5', 'C#6'],[1, 2, 3, 5],  2], [['A4', 'C#5'], [1, 3], -7],
    [['C#5', 'F#5', 'A5', 'C#6'],[1, 2, 3, 5],  0], [['F#5', 'A5', 'C#6'], [1, 2, 5], -1],
    // G (G6)
    [['B4', 'D5', 'G5', 'B5'],   [1, 2, 4, 5],  3], [['D5', 'G5', 'B5'], [1, 3, 5], 0],
    [['G5', 'B5', 'D6', 'G6'],   [1, 2, 4, 5],  6], [['B5', 'D6', 'G6'], [1, 3, 5], 3],
    // D (F#6)
    [['A4', 'D5', 'F#5', 'A5'],  [1, 2, 3, 5],  3], [['D5', 'F#5', 'A5'], [1, 3, 5], 0],
    [['F#5', 'A5', 'D6', 'F#6'], [1, 2, 4, 5],  6], [['A5', 'D6', 'F#6'], [1, 3, 5], 3],
    // G (G6)
    [['B4', 'D5', 'G5', 'B5'],   [1, 2, 4, 5],  5], [['D5', 'G5', 'B5'], [1, 3, 5], 2],
    [['G5', 'B5', 'D6', 'G6'],   [1, 2, 4, 5],  8], [['B5', 'D6', 'G6'], [1, 3, 5], 5],
    // A (szczyt A6 -> A7)
    [['C#5', 'E5', 'A5', 'C#6'], [1, 2, 3, 5],  7], [['E5', 'A5', 'C#6'], [1, 3, 5], 4],
    [['A5', 'C#6', 'E6', 'A6'],  [1, 2, 4, 5], 10], [['A5', 'C#6', 'E6', 'G6'], [1, 2, 3, 5], 8],
  ], 0.5, vel, 0.88);
  return out;
}

/** Wariacja 17: cicha repryza — tercje kanonu z delikatnym wysokim echem (decrescendo). */
function rhVar17Reprise(vel = 72) {
  const out = [];
  pushUniform(out, [
    [['D5',  'F#5'], [1, 3],  0], ['F#6', 5, -12],
    [['C#5', 'E5'],  [1, 3], -1], ['E6',  5, -13],
    [['B4',  'D5'],  [1, 3], -2], ['D6',  5, -14],
    [['A4',  'C#5'], [1, 3], -3], ['C#6', 5, -15],
    [['G4',  'B4'],  [1, 3], -4], ['B5',  5, -16],
    [['F#4', 'A4'],  [1, 3], -5], ['A5',  5, -17],
    [['G4',  'B4'],  [2, 4], -6], ['B5',  5, -17],
    [['E4',  'C#5'], [1, 5], -5], ['C#6', 5, -16],
  ], 1, vel, 0.96);
  return out;
}

// ── Budowniczy cyklu i kody końcowe ─────────────────────────────────────────

function appendPair(right, left, rhEvents, lhEvents) {
  right.push(...rhEvents);
  left.push(...lhEvents);
}

/** 8-miarowa koda plagalna dla poziomu zaawansowanego (D – G/D – D). */
function pushCodaTier4(right, left) {
  right.push(
    [['D5', 'F#5'],       2, [1, 3],    68, 0.96],
    [['D5', 'G5', 'B5'],  2, [1, 3, 5], 64, 0.96],
    [['D5', 'F#5', 'A5'], 4, [1, 3, 5], 60, 0.96],
  );
  left.push(
    ['D2',  0.5, 5, 60, 1.6],
    ['A2',  0.5, 3, 54, 0.92],
    ['D3',  0.5, 2, 54, 0.92],
    ['F#3', 0.5, 1, 56, 0.92],
    ['D2',  0.5, 5, 58, 1.6],
    ['G2',  0.5, 3, 52, 0.92],
    ['B2',  0.5, 2, 52, 0.92],
    ['D3',  0.5, 1, 54, 0.92],
    [['D2', 'A2', 'D3'], 4, [5, 2, 1], 56, 0.96],
  );
}

/** 16-miarowa koda koncertowa (arpeggio, echo plagalne G/D, rozpisane ritardando, finał). */
function pushCodaTier5(right, left) {
  // Takt 1 (0–4): szerokie harfowe arpeggio D-dur nad zatrzymanym basem D2–D3
  right.push(
    ['D4',  0.5, 1, 58, 0.96],
    ['F#4', 0.5, 2, 60, 0.96],
    ['A4',  0.5, 3, 62, 0.96],
    ['D5',  0.5, 1, 64, 0.96],
    ['F#5', 0.5, 2, 66, 0.96],
    ['A5',  0.5, 3, 64, 0.96],
    ['D6',  1.0, 5, 62, 0.96],
  );
  left.push([['D2', 'D3'], 4, [5, 1], 62, 0.96]);

  // Takt 2 (4–8): świetliste echo plagalne G/D -> D nad pedałem D2
  right.push(
    [['D5', 'G5', 'B5'],  2, [1, 3, 5], 64, 0.96],
    [['D5', 'F#5', 'A5'], 2, [1, 3, 5], 58, 0.96],
  );
  left.push(
    ['D2',  0.5, 5, 58, 1.6],
    ['G2',  0.5, 3, 52, 0.92],
    ['B2',  0.5, 2, 52, 0.92],
    ['D3',  0.5, 1, 54, 0.92],
    ['D2',  0.5, 5, 56, 1.6],
    ['A2',  0.5, 3, 50, 0.92],
    ['D3',  0.5, 2, 50, 0.92],
    ['F#3', 0.5, 1, 52, 0.92],
  );

  // Takt 3 (8–12): rozpisane ritardando w wysokim rejestrze (dzwoneczki do A6)
  right.push(
    ['A5',  0.5, 1, 56, 0.96],
    ['D6',  0.5, 2, 54, 0.96],
    ['F#6', 1.0, 4, 52, 0.96],
    ['A6',  2.0, 5, 48, 0.96],
  );
  left.push(
    ['D3', 1.0, 5, 54, 0.96],
    ['A3', 1.0, 2, 50, 0.96],
    ['D4', 2.0, 1, 48, 0.96],
  );

  // Takt 4 (12–16): majestatyczny, wyciszony akord końcowy D-dur
  right.push([['D5', 'F#5', 'A5', 'D6'], 4, [1, 2, 3, 5], 58, 0.96]);
  left.push([['D2', 'A2', 'D3'], 4, [5, 2, 1], 54, 0.96]);
}

// ── Konstruktory poziomów 1–5 ───────────────────────────────────────────────

function buildTier1() {
  const right = [];
  const left = [];

  appendPair(right, left, rhVar1Theme(78), lhHalf(64));
  appendPair(right, left, rhVar2Single(76), lhHalf(62));
  right.push(['D4', 4, 1, 70, 0.96]);
  left.push(['D3', 4, 5, 62, 0.96]);

  return {
    bpm: 66,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Spokojne wprowadzenie dla początkujących: słynny temat główny w półnutach i jego łagodna opadająca odpowiedź przy pojedynczych, przejrzystych dźwiękach basu (jedna nuta na akord).',
    sections: [
      { label: 'Temat główny (półnuty)', beat: 0 },
      { label: 'Odpowiedź kanonu', beat: 16 },
      { label: 'Zakończenie', beat: 32 },
    ],
    right,
    left,
  };
}

function buildTier2() {
  const right = [];
  const left = [];

  appendPair(right, left, rhVar1Theme(80), lhFifth(68));
  appendPair(right, left, rhVar3Quarter1(82, 1), lhFifth(70));
  appendPair(right, left, rhVarCantabile8(83), lhBrokenTriad(72));
  right.push([['D5', 'F#5'], 4, [2, 4], 76, 0.96]);
  left.push([['D2', 'A2', 'D3'], 4, [5, 2, 1], 68, 0.96]);

  return {
    bpm: 70,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Najbardziej rozpoznawalne fragmenty kanonu: temat półnutowy, jasna wariacja ćwierćnutowa i śpiewna wariacja ósemkowa nad stabilnym akompaniamentem prymy, kwinty i rozłożonych trójdźwięków.',
    sections: [
      { label: 'Temat główny', beat: 0 },
      { label: 'Wariacja ćwierćnutowa', beat: 16 },
      { label: 'Wariacja ósemkowa', beat: 32 },
      { label: 'Kadencja końcowa', beat: 48 },
    ],
    right,
    left,
  };
}

function buildTier3() {
  const right = [];
  const left = [];

  appendPair(right, left, rhVar1Theme(79), lhFifth(68));
  appendPair(right, left, rhVar2Thirds(80), lhBrokenTriad(70));
  appendPair(right, left, rhVar3Quarter1(82, 0), lhBrokenTriad(72));
  appendPair(right, left, rhVar4Quarter2(83), lhArp8(73, { closeD: true }));
  appendPair(right, left, rhVar5Eighth1(85), lhArp8(75));
  appendPair(right, left, rhVar6Eighth2(85), lhArp8(75));
  right.push([['D5', 'F#5', 'A5'], 4, [1, 3, 5], 78, 0.96]);
  left.push([['D2', 'A2', 'D3'], 4, [5, 2, 1], 70, 0.96]);

  return {
    bpm: 76,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'extended',
    scopeLabel: 'rozszerzony',
    description:
      'Rozszerzona forma sześciu autentycznych wariacji Pachelbela: od tematu i kanonu w tercjach, przez obie wariacje ćwierćnutowe z opóźnieniem 4–3, aż po słynne kaskady ósemkowe nad płynnym arpeggiem.',
    sections: [
      { label: 'Temat główny (półnuty)', beat: 0 },
      { label: 'Kanon w tercjach (głosy I–II)', beat: 16 },
      { label: 'Wariacja ćwierćnutowa I', beat: 32 },
      { label: 'Wariacja ćwierćnutowa II', beat: 48 },
      { label: 'Wariacja ósemkowa I (kaskada)', beat: 64 },
      { label: 'Wariacja ósemkowa II (gamowa)', beat: 80 },
      { label: 'Kadencja końcowa', beat: 96 },
    ],
    right,
    left,
  };
}

function buildTier4() {
  const right = [];
  const left = [];

  appendPair(right, left, [[null, 16]], lhHalf(62));                       // 0: Wstęp
  appendPair(right, left, rhVar1Theme(78), lhFifth(66));                   // 16: Temat
  appendPair(right, left, rhVar2Thirds(80), lhBrokenTriad(70));            // 32: Tercje
  appendPair(right, left, rhVar3Quarter1(82, 0), lhBrokenTriad(72));       // 48: Ćwierćnuty I
  appendPair(right, left, rhVar4Quarter2(83), lhArp8(74, { closeD: true }));       // 64: Ćwierćnuty II
  appendPair(right, left, rhVar5Eighth1(85), lhArp8(75));                  // 80: Ósemki I
  appendPair(right, left, rhVar6Eighth2(85), lhArp8(75));                  // 96: Ósemki II
  appendPair(right, left, rhVar7ArpEighth(85), lhArp8(76));                // 112: Arpeggia
  appendPair(right, left, rhVar13Syncopated(76, false), lhBrokenTriad(68));// 128: Synkopy
  appendPair(right, left, rhVar10Sixteenth1(89), lhArp8Open(78, false));   // 144: Szesnastki
  appendPair(right, left, rhVar15ClimaxChords(96), lhConcertDrive(84));    // 160: Kulminacja
  appendPair(right, left, rhVar17Reprise(72), lhBrokenTriad(64));          // 176: Repryza
  pushCodaTier4(right, left);                                              // 192: Koda (8 miar)

  return {
    bpm: 82,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość',
    description:
      'Pełny łuk kanonu od samotnego basso ostinato wiolonczeli, przez klasyczne wariacje półnutowe, ćwierćnutowe, ósemkowe, arpeggiowe i synkopowane, aż po słynny bieg szesnastkowy, majestatyczną kulminację akordową, repryzę i kodę plagalną.',
    sections: [
      { label: 'Wstęp · Basso ostinato', beat: 0 },
      { label: 'Temat główny (głos I)', beat: 16 },
      { label: 'Kanon w tercjach (głosy I–II)', beat: 32 },
      { label: 'Wariacje ćwierćnutowe I–II', beat: 48 },
      { label: 'Wariacja ósemkowa I (kaskada)', beat: 80 },
      { label: 'Wariacja ósemkowa II (gamowa)', beat: 96 },
      { label: 'Wariacja arpeggiowa', beat: 112 },
      { label: 'Wariacja synkopowana', beat: 128 },
      { label: 'Kaskada szesnastkowa', beat: 144 },
      { label: 'Kulminacja akordowa', beat: 160 },
      { label: 'Repryza · Wyciszenie', beat: 176 },
      { label: 'Koda plagalna', beat: 192 },
    ],
    right,
    left,
  };
}

function buildTier5() {
  const right = [];
  const left = [];

  appendPair(right, left, [[null, 16]], lhHalf(60));                         // 0: Wstęp
  appendPair(right, left, rhVar1Theme(78), lhFifth(66));                     // 16: Temat
  appendPair(right, left, rhVar2Thirds(80), lhBrokenTriad(70));              // 32: Tercje
  appendPair(right, left, rhVar3Quarter1Canon(84), lhBrokenTriad(72));       // 48: Ćwierćnuty I (kanon)
  appendPair(right, left, rhVar4Quarter2Canon(85), lhArp8(74, { closeD: true })); // 64: Ćwierćnuty II (kanon)
  appendPair(right, left, rhVar5Eighth1(86), lhArp8(76));                    // 80: Ósemki I
  appendPair(right, left, rhVar6Eighth2(86), lhArp8(76));                    // 96: Ósemki II
  appendPair(right, left, rhVar7ArpEighth(86), lhArp8(77));                  // 112: Arpeggia
  appendPair(right, left, rhVar8Bariolage(87), lhArp8(77));                  // 128: Bariolage
  appendPair(right, left, rhVar9ThirdsEighth(88), lhArp8Open(78, true));     // 144: Tercje ósemkowe
  appendPair(right, left, rhVar10Sixteenth1(90), lhArp8Open(80, false));     // 160: Szesnastki I
  appendPair(right, left, rhVar11Sixteenth2(91), lhArp8Open(80, true));      // 176: Szesnastki II
  appendPair(right, left, rhVar12Sixteenth3(92), lhArp8Open(81, false));     // 192: Szesnastki III
  appendPair(right, left, rhVar13Syncopated(74, true), lhBrokenTriad(66));   // 208: Intermezzo
  appendPair(right, left, rhVar14CrescendoCanon(88), lhOctArp8(80, 10));     // 224: Crescendo
  appendPair(right, left, rhVar15ClimaxChords(98), lhConcertDrive(88));      // 240: Kulminacja I
  appendPair(right, left, rhVar16ClimaxOctaves(104), lhOctArp16(92));        // 256: Kulminacja II
  appendPair(right, left, rhVar17Reprise(70), lhBrokenTriad(62));            // 272: Repryza
  pushCodaTier5(right, left);                                                // 288: Koda (16 miar)

  return {
    bpm: 88,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość · koncert',
    description:
      'Pełne opracowanie koncertowe obejmujące 18 cykli wariacyjnych: od intymnego basso ostinato, przez dwu- i trzygłosowy kanon, bariolage, tercje ósemkowe i trzy wirtuozowskie kaskady szesnastkowe, po liryczne intermezzo synkopowane, monumentalną kulminację w akordach i oktawach z szesnastkowymi arpeggiami basu, repryzę oraz 4-taktową kodę koncertową.',
    sections: [
      { label: 'Wstęp · Basso ostinato', beat: 0 },
      { label: 'Temat główny (głos I)', beat: 16 },
      { label: 'Kanon w tercjach (głosy I–II)', beat: 32 },
      { label: 'Kanon trzygłosowy · Ćwierćnuty I–II', beat: 48 },
      { label: 'Wariacja ósemkowa I (słynna kaskada)', beat: 80 },
      { label: 'Wariacja ósemkowa II (gamowa)', beat: 96 },
      { label: 'Wariacja arpeggiowa', beat: 112 },
      { label: 'Wariacja dialogowa (bariolage)', beat: 128 },
      { label: 'Wariacja w tercjach ósemkowych', beat: 144 },
      { label: 'Wariacja szesnastkowa I (gamy)', beat: 160 },
      { label: 'Wariacja szesnastkowa II (łuki)', beat: 176 },
      { label: 'Wariacja szesnastkowa III (wysoki bariolage)', beat: 192 },
      { label: 'Intermezzo synkopowane', beat: 208 },
      { label: 'Crescendo · Dwugłos kanoniczny', beat: 224 },
      { label: 'Wielka kulminacja I · Akordy tutti', beat: 240 },
      { label: 'Wielka kulminacja II · Oktawy i blask', beat: 256 },
      { label: 'Repryza · Powrót tematu', beat: 272 },
      { label: 'Koda koncertowa', beat: 288 },
    ],
    right,
    left,
  };
}

export default {
  'kanon-pachelbela': {
    defaultTier: 2,
    tierBpms: {
      1: 66,
      2: 70,
      3: 76,
      4: 82,
      5: 88,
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
