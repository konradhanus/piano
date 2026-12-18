/**
 * Johann Sebastian Bach — Preludium C-dur, BWV 846
 * (Das Wohltemperierte Klavier, księga I, nr 1 — domena publiczna)
 *
 * Autentyczny, 5-poziomowy układ dla Piano Studio (Casio LK-280, C2–C7, MIDI 36–96).
 * Oparty wyłącznie na 35 oryginalnych taktach wydania Urtext (NBA/Henle, bez dodanego taktu Schwenckego).
 */

const TIME_SIGNATURE = [4, 4];
const KEY_SIGNATURE = 'C-dur';

/**
 * 32 kanoniczne takty figuracyjne BWV 846 (Urtext, t. 1–32).
 * Każda krotka: [v1, v2, v3, v4, v5, rhFingers, lhFingers, baseVel]
 *  - v1, v2: dwa zatrzymane głosy lewej ręki (bas i tenor)
 *  - v3, v4, v5: trzy głosy prawej ręki powtarzane w każdej połowie taktu
 */
const BARS_1_32 = [
  // Takty 1–4: Ekspozycja (C – Dm7/C – G7/B – C)
  ['C4',  'E4',  'G4',  'C5',  'E5',  [1, 3, 5], [5, 2], 74], // t. 1
  ['C4',  'D4',  'A4',  'D5',  'F5',  [1, 3, 5], [5, 2], 76], // t. 2
  ['B3',  'D4',  'G4',  'D5',  'F5',  [1, 3, 5], [5, 2], 75], // t. 3
  ['C4',  'E4',  'G4',  'C5',  'E5',  [1, 3, 5], [5, 2], 73], // t. 4

  // Takty 5–11: Modulacja do G-dur (Am/C – D7/C – G/B – Cmaj7/B – Am7 – D7 – G)
  ['C4',  'E4',  'A4',  'E5',  'A5',  [1, 3, 5], [5, 2], 79], // t. 5
  ['C4',  'D4',  'F#4', 'A4',  'D5',  [1, 2, 5], [5, 2], 77], // t. 6
  ['B3',  'D4',  'G4',  'D5',  'G5',  [1, 3, 5], [5, 2], 78], // t. 7
  ['B3',  'C4',  'E4',  'G4',  'C5',  [1, 2, 5], [5, 3], 74], // t. 8
  ['A3',  'C4',  'E4',  'G4',  'C5',  [1, 2, 5], [5, 2], 73], // t. 9
  ['D3',  'A3',  'D4',  'F#4', 'C5',  [1, 2, 5], [5, 1], 75], // t. 10
  ['G3',  'B3',  'D4',  'G4',  'B4',  [1, 3, 5], [5, 2], 71], // t. 11

  // Takty 12–15: Sekwencja chromatyczna (C#°7/G – Dm/F – B°7/F – C/E)
  ['G3',  'Bb3', 'E4',  'G4',  'C#5', [1, 2, 5], [5, 2], 73], // t. 12
  ['F3',  'A3',  'D4',  'A4',  'D5',  [1, 3, 5], [5, 2], 74], // t. 13
  ['F3',  'Ab3', 'D4',  'F4',  'B4',  [1, 2, 5], [5, 2], 72], // t. 14
  ['E3',  'G3',  'C4',  'G4',  'C5',  [1, 3, 5], [5, 2], 70], // t. 15

  // Takty 16–19: Powrót i kadencja w C-dur (Fmaj7/E – Dm7 – G7 – C)
  ['E3',  'F3',  'A3',  'C4',  'F4',  [1, 2, 5], [5, 3], 68], // t. 16
  ['D3',  'F3',  'A3',  'C4',  'F4',  [1, 2, 5], [5, 2], 70], // t. 17
  ['G2',  'D3',  'G3',  'B3',  'F4',  [1, 2, 5], [5, 1], 72], // t. 18
  ['C3',  'E3',  'G3',  'C4',  'E4',  [1, 3, 5], [5, 2], 68], // t. 19

  // Takty 20–23: Napięcie harmoniczne (C7 – Fmaj7 – F#°7 – B°7/Ab z opóźnieniem C4)
  ['C3',  'G3',  'Bb3', 'C4',  'E4',  [2, 3, 5], [5, 1], 75], // t. 20
  ['F2',  'F3',  'A3',  'C4',  'E4',  [1, 2, 4], [5, 1], 79], // t. 21
  ['F#2', 'C3',  'A3',  'C4',  'Eb4', [1, 2, 4], [5, 1], 83], // t. 22
  ['Ab2', 'F3',  'B3',  'C4',  'D4',  [1, 2, 3], [5, 1], 85], // t. 23

  // Takty 24–31: Nuta pedałowa dominanty G2
  ['G2',  'F3',  'G3',  'B3',  'D4',  [1, 2, 4], [5, 1], 79], // t. 24
  ['G2',  'E3',  'G3',  'C4',  'E4',  [1, 3, 5], [5, 1], 82], // t. 25
  ['G2',  'D3',  'G3',  'C4',  'F4',  [1, 3, 5], [5, 1], 85], // t. 26
  ['G2',  'D3',  'G3',  'B3',  'F4',  [1, 2, 5], [5, 1], 87], // t. 27
  ['G2',  'Eb3', 'A3',  'C4',  'F#4', [1, 2, 5], [5, 1], 90], // t. 28
  ['G2',  'E3',  'G3',  'C4',  'G4',  [1, 3, 5], [5, 1], 93], // t. 29
  ['G2',  'D3',  'G3',  'C4',  'F4',  [1, 3, 5], [5, 1], 87], // t. 30
  ['G2',  'D3',  'G3',  'B3',  'F4',  [1, 2, 5], [5, 1], 83], // t. 31

  // Takt 32: Początek nuty pedałowej toniki C2 (C7/C)
  ['C2',  'C3',  'G3',  'Bb3', 'E4',  [1, 2, 5], [5, 1], 81], // t. 32
];

/**
 * Takt 33 (Urtext, F/C -> Dm/C nad pedałem C2–C3): 14 szesnastek w prawej ręce.
 */
const BAR_33_RH = [
  ['F3', 1], ['A3', 2], ['C4', 3], ['F4', 5],
  ['C4', 3], ['A3', 2], ['C4', 3], ['A3', 2],
  ['F3', 1], ['A3', 3], ['F3', 2], ['D3', 1],
  ['F3', 2], ['D3', 1],
];

/**
 * Takt 34 (Urtext, G7/C nad pedałem C2–B2): 14 szesnastek w prawej ręce.
 */
const BAR_34_RH = [
  ['G4', 1], ['B4', 2], ['D5', 3], ['F5', 5],
  ['D5', 3], ['B4', 2], ['D5', 3], ['B4', 2],
  ['G4', 2], ['B4', 5], ['D4', 1], ['F4', 3],
  ['E4', 2], ['D4', 1],
];

/**
 * Oktawowe lub kwintowe zdwojenia koncertowego basu dla repryzy (t. 1–32),
 * wszystkie ściśle w zakresie C2–C4 (rozpiętość <= 12 półtonów, bez duplikacji v2).
 */
const CONCERT_BASS_VOICING = {
  C4:    [['C3', 'C4'],   [5, 1]],
  B3:    [['B2', 'B3'],   [5, 1]],
  A3:    [['A2', 'A3'],   [5, 1]],
  G3:    [['G2', 'G3'],   [5, 1]],
  F3:    [['F2', 'F3'],   [5, 1]],
  E3:    [['E2', 'E3'],   [5, 1]],
  D3:    [['D2', 'D3'],   [5, 1]],
  C3:    [['C2', 'C3'],   [5, 1]],
  Ab2:   [['Ab2', 'Ab3'], [5, 1]],
  G2:    [['G2', 'G3'],   [5, 1]],
  'F#2': [['F#2', 'F#3'], [5, 1]],
  F2:    [['F2', 'C3'],   [5, 2]],
  C2:    [['C2', 'G2'],   [5, 2]],
};

function clampVel(v) {
  return Math.max(44, Math.min(114, Math.round(v)));
}

/**
 * Poziom 1: ćwierćnutowe rozłożenie trójdźwięku w PR i pojedyncza cała nuta basu w LR (4 miary).
 */
function pushQuarterBar(right, left, bar, bassNote, bassFinger = 4) {
  const [, , v3, v4, v5, [f3, f4, f5], , vel] = bar;
  left.push([bassNote, 4, bassFinger, clampVel(vel - 4), 0.94]);
  right.push(
    [v3, 1, f3, clampVel(vel - 4), 0.92],
    [v4, 1, f4, clampVel(vel - 2), 0.92],
    [v5, 1, f5, clampVel(vel + 3), 0.95],
    [v4, 1, f4, clampVel(vel - 5), 0.90],
  );
}

/**
 * Poziom 2: jedna pełna fala Bacha w ósemkach na takt (4 miary, dwukrotnie spokojniejszy puls).
 */
function pushEighthBar(right, left, bar) {
  const [v1, v2, v3, v4, v5, [f3, f4, f5], [f1, f2], vel] = bar;
  left.push(
    [v1, 0.5, f1, clampVel(vel), 3.6],
    [v2, 3.5, f2, clampVel(vel - 5), 0.95],
  );
  right.push(
    [null, 1],
    [v3, 0.5, f3, clampVel(vel - 4), 0.98],
    [v4, 0.5, f4, clampVel(vel - 2), 0.98],
    [v5, 0.5, f5, clampVel(vel + 4), 1.08],
    [v3, 0.5, f3, clampVel(vel - 6), 0.98],
    [v4, 0.5, f4, clampVel(vel - 4), 0.98],
    [v5, 0.5, f5, clampVel(vel + 1), 1.05],
  );
}

/**
 * Autentyczny takt szesnastkowy Urtext (2 powtórzone połowy × 2 miary = 4 miary).
 */
function pushUrtextBar(right, left, bar, velShift = 0) {
  const [v1, v2, v3, v4, v5, [f3, f4, f5], [f1, f2], rawVel] = bar;
  const vel = rawVel + velShift;
  for (let half = 0; half < 2; half++) {
    const hShift = half === 0 ? 0 : -2;
    left.push(
      [v1, 0.25, f1, clampVel(vel + hShift), 4.0],
      [v2, 1.75, f2, clampVel(vel + hShift - 5), 0.96],
    );
    right.push(
      [null, 0.5],
      [v3, 0.25, f3, clampVel(vel + hShift - 4), 1.08],
      [v4, 0.25, f4, clampVel(vel + hShift - 2), 1.08],
      [v5, 0.25, f5, clampVel(vel + hShift + 4), 1.25],
      [v3, 0.25, f3, clampVel(vel + hShift - 6), 1.08],
      [v4, 0.25, f4, clampVel(vel + hShift - 4), 1.08],
      [v5, 0.25, f5, clampVel(vel + hShift + 1), 1.20],
    );
  }
}

/**
 * Koncertowy takt repryzy (Poziom 5):
 *  - LR: głębokie oktawowe/kwintowe zdwojenie basu v1 z podtrzymaniem harmonicznym
 *  - PR: tryb 'cantabile' (t. 1–11), 'dyad' (t. 12–23), 'grand' (t. 24–32)
 * Wszystkie dwudźwięki zbudowane wyłącznie z oryginalnych dźwięków Bacha (span <= 12 st).
 */
function pushConcertBar(right, left, bar, mode = 'cantabile', velShift = 6) {
  const [v1, v2, v3, v4, v5, [f3, f4, f5], [, f2], rawVel] = bar;
  const [bassChord, bassFingers] = CONCERT_BASS_VOICING[v1] || [[v1], [5]];
  const vel = rawVel + velShift;

  for (let half = 0; half < 2; half++) {
    const hShift = half === 0 ? 0 : -2;
    const v = vel + hShift;
    left.push(
      [bassChord, 0.25, bassFingers, clampVel(v + 3), 4.0],
      [v2, 1.75, f2, clampVel(v - 4), 0.96],
    );

    if (mode === 'grand') {
      right.push(
        [null, 0.5],
        [v3, 0.25, f3, clampVel(v - 3), 1.12],
        [v4, 0.25, f4, clampVel(v - 1), 1.12],
        [[v3, v5], 0.25, [f3, f5], clampVel(v + 7), 1.45],
        [v3, 0.25, f3, clampVel(v - 5), 1.12],
        [v4, 0.25, f4, clampVel(v - 3), 1.12],
        [[v4, v5], 0.25, [f4, f5], clampVel(v + 4), 1.35],
      );
    } else if (mode === 'dyad') {
      right.push(
        [null, 0.5],
        [v3, 0.25, f3, clampVel(v - 3), 1.10],
        [v4, 0.25, f4, clampVel(v - 1), 1.10],
        [[v3, v5], 0.25, [f3, f5], clampVel(v + 5), 1.40],
        [v3, 0.25, f3, clampVel(v - 5), 1.10],
        [v4, 0.25, f4, clampVel(v - 3), 1.10],
        [v5, 0.25, f5, clampVel(v + 2), 1.30],
      );
    } else {
      right.push(
        [null, 0.5],
        [v3, 0.25, f3, clampVel(v - 4), 1.12],
        [v4, 0.25, f4, clampVel(v - 2), 1.12],
        [v5, 0.25, f5, clampVel(v + 6), 1.55],
        [v3, 0.25, f3, clampVel(v - 6), 1.12],
        [v4, 0.25, f4, clampVel(v - 4), 1.12],
        [v5, 0.25, f5, clampVel(v + 3), 1.45],
      );
    }
  }
}

/**
 * Takt 33 (Urtext lub z koncertowym podtrzymaniem oktawy pedałowej na 3. miarę).
 */
function pushBar33(right, left, { concert = false, velShift = 0 } = {}) {
  const v = 83 + velShift;
  if (concert) {
    left.push(
      ['C2', 0.25, 5, clampVel(v + 4), 4.0],
      ['C3', 1.75, 1, clampVel(v - 2), 0.96],
      [['C2', 'C3'], 2.0, [5, 1], clampVel(v - 6), 0.96],
    );
  } else {
    left.push(
      ['C2', 0.25, 5, clampVel(v), 4.0],
      ['C3', 3.75, 1, clampVel(v - 5), 0.96],
    );
  }
  right.push([null, 0.5]);
  BAR_33_RH.forEach(([note, finger], idx) => {
    const arc = idx <= 3 ? idx * 2 : Math.max(-8, 6 - (idx - 3) * 1.3);
    right.push([note, 0.25, finger, clampVel(v - 2 + arc), idx === 3 ? 1.25 : 1.08]);
  });
}

/**
 * Takt 34 (Urtext lub z koncertowym podtrzymaniem C2–B2 na 3. miarę).
 */
function pushBar34(right, left, { concert = false, velShift = 0 } = {}) {
  const v = 87 + velShift;
  if (concert) {
    left.push(
      ['C2', 0.25, 5, clampVel(v + 4), 4.0],
      ['B2', 1.75, 1, clampVel(v - 1), 0.96],
      [['C2', 'B2'], 2.0, [5, 1], clampVel(v - 5), 0.96],
    );
  } else {
    left.push(
      ['C2', 0.25, 5, clampVel(v), 4.0],
      ['B2', 3.75, 1, clampVel(v - 4), 0.96],
    );
  }
  right.push([null, 0.5]);
  BAR_34_RH.forEach(([note, finger], idx) => {
    const arc = idx <= 3 ? idx * 2 : Math.max(-10, 6 - (idx - 3) * 1.5);
    right.push([note, 0.25, finger, clampVel(v - 1 + arc), idx === 3 ? 1.28 : 1.08]);
  });
}

/**
 * Takt 35 (finałowy akord C-dur, 4 miary).
 */
function pushBar35(right, left, { fullVoicing = false, vel = 78 } = {}) {
  if (fullVoicing) {
    left.push([['C2', 'G2', 'C3'], 4, [5, 2, 1], clampVel(vel + 4), 0.98]);
    right.push([['C4', 'E4', 'G4', 'C5'], 4, [1, 2, 3, 5], clampVel(vel + 2), 0.98]);
  } else {
    left.push([['C2', 'C3'], 4, [5, 1], clampVel(vel), 0.96]);
    right.push([['E4', 'G4', 'C5'], 4, [1, 2, 5], clampVel(vel), 0.96]);
  }
}

/**
 * 4-taktowa koda koncertowa (Poziom 5, 16 miar):
 * echo plagalne F/C -> arpeggio C-dur po czterech oktawach -> rozpisane ritardando -> akord końcowy.
 */
function pushConcertCoda(right, left) {
  // Koda t. 1: F/C nad pedałem C2–C3 (plagalne echo)
  left.push(
    [['C2', 'C3'], 0.25, [5, 1], 80, 4.0],
    ['F3', 1.75, 1, 70, 0.96],
    [['C2', 'C3'], 0.25, [5, 1], 75, 4.0],
    ['F3', 1.75, 1, 66, 0.96],
  );
  right.push(
    [null, 0.5],
    ['A4', 0.25, 1, 68, 1.12], ['C5', 0.25, 2, 70, 1.12], ['F5', 0.25, 4, 74, 1.18],
    ['A5', 0.25, 5, 76, 1.25], ['F5', 0.25, 4, 72, 1.12], ['C5', 0.25, 2, 68, 1.12],
    [null, 0.5],
    ['A4', 0.25, 1, 65, 1.12], ['C5', 0.25, 2, 67, 1.12], ['F5', 0.25, 4, 71, 1.18],
    ['C5', 0.25, 2, 67, 1.12], ['A4', 0.25, 1, 63, 1.12], ['F4', 0.25, 1, 60, 1.12],
  );

  // Koda t. 2: świetlista fala arpeggia C-dur aż do G6 i powrót
  left.push(
    [['C2', 'C3'], 0.25, [5, 1], 82, 4.0],
    ['E3', 1.75, 1, 70, 0.96],
    [['C2', 'G2'], 2.0, [5, 1], 72, 0.96],
  );
  right.push(
    [null, 0.5],
    ['G4', 0.25, 1, 68, 1.10], ['C5', 0.25, 2, 70, 1.10], ['E5', 0.25, 3, 73, 1.10],
    ['G5', 0.25, 1, 76, 1.12], ['C6', 0.25, 2, 79, 1.15], ['E6', 0.25, 3, 82, 1.18],
    ['G6', 0.25, 5, 84, 1.28], ['E6', 0.25, 3, 78, 1.15], ['C6', 0.25, 2, 74, 1.12],
    ['G5', 0.25, 1, 70, 1.10], ['E5', 0.25, 3, 66, 1.10], ['C5', 0.25, 2, 63, 1.10],
    ['G4', 0.25, 1, 60, 1.10], ['E4', 0.25, 1, 58, 1.10],
  );

  // Koda t. 3: rozpisane ritardando w spokojnych ósemkach (morendo)
  left.push(
    [['C2', 'C3'], 0.5, [5, 1], 74, 3.8],
    ['G3', 1.5, 1, 62, 0.96],
    [['C2', 'C3'], 2.0, [5, 1], 68, 0.96],
  );
  right.push(
    [null, 0.5],
    ['G4', 0.5, 1, 60, 1.12], ['C5', 0.5, 2, 63, 1.12], ['E5', 0.5, 4, 66, 1.16],
    ['G5', 0.5, 5, 68, 1.22], ['E5', 0.5, 4, 62, 1.12], ['C5', 0.5, 2, 58, 1.12],
    ['G4', 0.5, 1, 54, 1.12],
  );

  // Koda t. 4: uroczysty finałowy akord C-dur
  pushBar35(right, left, { fullVoicing: true, vel: 72 });
}

function buildTier1() {
  const right = [];
  const left = [];
  const bassLine = [
    ['C3', 4], ['C3', 4], ['B2', 5], ['C3', 4],
    ['C3', 4], ['C3', 4], ['B2', 5],
  ];
  for (let i = 0; i < 7; i++) {
    pushQuarterBar(right, left, BARS_1_32[i], bassLine[i][0], bassLine[i][1]);
  }
  // Takt 8: łagodne rozwiązanie na tonice C-dur
  left.push(['C3', 4, 4, 70, 0.96]);
  right.push(['C5', 4, 3, 72, 0.96]);

  return {
    bpm: 64,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Spokojne wprowadzenie do motywów z taktów 1–7: płynne ćwierćnuty w prawej ręce i pojedyncza, podtrzymana nuta basu w lewej, zwieńczone łagodną kadencją C-dur.',
    sections: [
      { label: 'Takty 1–4 · Temat główny', beat: 0 },
      { label: 'Takty 5–7 · Wzniesienie', beat: 16 },
      { label: 'Zakończenie', beat: 28 },
    ],
    right,
    left,
  };
}

function buildTier2() {
  const right = [];
  const left = [];
  for (let i = 0; i < 11; i++) {
    pushEighthBar(right, left, BARS_1_32[i]);
  }
  // Takt 12: powrotna dominanta G7/B (wg t. 3) i takt 13: rozwiązanie C-dur
  pushEighthBar(right, left, BARS_1_32[2]);
  left.push([['C3', 'C4'], 4, [5, 1], 74, 0.96]);
  right.push([['E4', 'G4', 'C5'], 4, [1, 2, 5], 76, 0.96]);

  return {
    bpm: 68,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Ikoniczne otwarcie (takty 1–11 z modulacją do G-dur) zapisane w równej, przyjaznej figuracji ósemkowej z autentycznym podziałem głosów między obie ręce i kadencją końcową.',
    sections: [
      { label: 'Takty 1–4 · Ekspozycja', beat: 0 },
      { label: 'Takty 5–8 · Rozwinięcie', beat: 16 },
      { label: 'Takty 9–11 · Modulacja do G-dur', beat: 32 },
      { label: 'Kadencja końcowa', beat: 44 },
    ],
    right,
    left,
  };
}

function buildTier3() {
  const right = [];
  const left = [];
  // Autentyczne takty 1–19 (do pełnej kadencji w C-dur) + akord końcowy
  for (let i = 0; i < 19; i++) {
    pushUrtextBar(right, left, BARS_1_32[i]);
  }
  left.push([['C3', 'C4'], 4, [5, 1], 75, 0.96]);
  right.push([['E4', 'G4', 'C5'], 4, [1, 2, 5], 76, 0.96]);

  return {
    bpm: 72,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'extended',
    scopeLabel: 'rozszerzony',
    description:
      'Rozszerzona forma w oryginalnej figuracji szesnastkowej (takty 1–19): ekspozycja, modulacja do G-dur, sekwencja akordów zmniejszonych i pełny powrót do C-dur.',
    sections: [
      { label: 'Ekspozycja (t. 1–4)', beat: 0 },
      { label: 'Modulacja do G-dur (t. 5–11)', beat: 16 },
      { label: 'Sekwencja chromatyczna (t. 12–15)', beat: 44 },
      { label: 'Powrót do C-dur (t. 16–19)', beat: 60 },
      { label: 'Zakończenie', beat: 76 },
    ],
    right,
    left,
  };
}

function buildTier4() {
  const right = [];
  const left = [];
  for (let i = 0; i < BARS_1_32.length; i++) {
    pushUrtextBar(right, left, BARS_1_32[i]);
  }
  pushBar33(right, left);
  pushBar34(right, left);
  pushBar35(right, left);

  return {
    bpm: 76,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość',
    description:
      'Kompletne, wierne wydanie Urtext — wszystkie 35 oryginalnych taktów BWV 846 z kulminacją na nucie pedałowej G, kaskadami szesnastkowymi w taktach 33–34 i finałowym akordem C-dur.',
    sections: [
      { label: 'Ekspozycja (t. 1–4)', beat: 0 },
      { label: 'Modulacja do G-dur (t. 5–11)', beat: 16 },
      { label: 'Sekwencja i powrót (t. 12–19)', beat: 44 },
      { label: 'Napięcie harmoniczne (t. 20–23)', beat: 76 },
      { label: 'Nuta pedałowa G (t. 24–31)', beat: 92 },
      { label: 'Nuta pedałowa C i finał (t. 32–35)', beat: 124 },
    ],
    right,
    left,
  };
}

function buildTier5() {
  const right = [];
  const left = [];

  // I wykonanie: wszystkie 35 oryginalnych taktów Urtext (delikatne, klarowne brzmienie)
  for (let i = 0; i < BARS_1_32.length; i++) {
    pushUrtextBar(right, left, BARS_1_32[i], -2);
  }
  pushBar33(right, left, { velShift: -1 });
  pushBar34(right, left, { velShift: -1 });
  pushBar35(right, left, { vel: 78 });

  // II wykonanie (repryza koncertowa): wszystkie 35 taktów z oktawowym basem i śpiewnymi dwudźwiękami
  for (let i = 0; i < BARS_1_32.length; i++) {
    const mode = i < 11 ? 'cantabile' : i < 23 ? 'dyad' : 'grand';
    pushConcertBar(right, left, BARS_1_32[i], mode, 7);
  }
  pushBar33(right, left, { concert: true, velShift: 7 });
  pushBar34(right, left, { concert: true, velShift: 8 });
  pushBar35(right, left, { fullVoicing: true, vel: 88 });

  // 4-taktowa koda koncertowa (echo plagalne F/C, arpeggio C-dur, rozpisane ritardando, finał)
  pushConcertCoda(right, left);

  return {
    bpm: 84,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość · koncert',
    description:
      'Pełna wersja koncertowa: wszystkie 35 oryginalnych taktów Urtext z pełną repryzą wzbogaconą o głęboki, oktawowy bas pedałowy i rezonujące dwudźwięki w kulminacji, zakończona 4-taktową kodą plagalną.',
    sections: [
      { label: 'Ekspozycja (t. 1–4)', beat: 0 },
      { label: 'Modulacja do G-dur (t. 5–11)', beat: 16 },
      { label: 'Sekwencja i powrót (t. 12–19)', beat: 44 },
      { label: 'Napięcie harmoniczne (t. 20–23)', beat: 76 },
      { label: 'Nuta pedałowa G (t. 24–31)', beat: 92 },
      { label: 'Finał I wykonania (t. 32–35)', beat: 124 },
      { label: 'Repryza koncertowa · Temat (t. 1–11)', beat: 140 },
      { label: 'Repryza · Sekwencja i napięcie (t. 12–23)', beat: 184 },
      { label: 'Repryza · Kulminacja pedałowa G (t. 24–31)', beat: 232 },
      { label: 'Repryza · Pedał C i rozwiązanie (t. 32–35)', beat: 264 },
      { label: 'Koda koncertowa', beat: 280 },
    ],
    right,
    left,
  };
}

export default {
  'bach-prelude-c': {
    defaultTier: 2,
    tierBpms: {
      1: 64,
      2: 68,
      3: 72,
      4: 76,
      5: 84,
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
