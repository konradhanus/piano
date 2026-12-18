/**
 * Christian Petzold (przyp. J.S. Bach) — Menuet G-dur, BWV Anh. 114
 * wraz z Menuetem g-moll, BWV Anh. 115 jako Trio i Da Capo al fine
 * (Notatnik Anny Magdaleny Bach, 1725 — domena publiczna, wg wyd. Bach-Gesellschaft / Urtext).
 *
 * Autentyczny, 5-poziomowy układ dla Piano Studio (Casio LK-280, C2–C7, MIDI 36–96):
 *   T1 (Początkujący): BWV Anh. 114 — część A (t. 1–16), uproszczony bas (1 nuta/takt)
 *   T2 (Podstawowy):   BWV Anh. 114 — pełny menuet A–B (t. 1–32, bez repetycji), ułatwiona LR
 *   T3 (Średni):       BWV Anh. 114 — A–A–B (48 t.), autentyczny kontrapunkt Urtext
 *   T4 (Zaawansowany): BWV Anh. 114 (A–B) + Trio g-moll BWV Anh. 115 (A–B) + Da Capo (A–B),
 *                      96 taktów z oryginalnymi ozdobnikami Urtext
 *   T5 (Mistrzowski):  Pełna forma koncertowa (160 taktów):
 *                      BWV Anh. 114 ||: A :||: B :|| + Trio BWV Anh. 115 ||: A :||: B :|| + Da Capo (A''–B''),
 *                      zdobione barokowe repetycje (agréments), tryle kadencyjne i oktawowy bas
 */

const TIME_SIGNATURE = [3, 4];
const KEY_SIGNATURE = 'G-dur';

// Artykulacja barokowa: płynne legato w ósemkach, lekko oddzielone ćwierćnuty
const LEG = 0.90;
const DET = 0.64;
const PORT = 0.78;
const HOLD = 0.94;
const ORN = 0.86;

function clampVel(v) {
  return Math.max(42, Math.min(112, Math.round(v)));
}

/**
 * Zwraca kopię tablicy zdarzeń z przesuniętą dynamiką (bez mutowania wzorca).
 */
function dyn(events, shift = 0) {
  if (!shift) return events.map((ev) => (Array.isArray(ev[0]) ? [[...ev[0]], ...ev.slice(1)] : [...ev]));
  return events.map((ev) => {
    const [target, beats, finger = 0, vel, gate] = ev;
    const copy = Array.isArray(target) ? [...target] : target;
    if (copy === null || copy === undefined) return [null, beats];
    const baseVel = typeof vel === 'number' ? vel : 82;
    const out = [copy, beats, Array.isArray(finger) ? [...finger] : finger, clampVel(baseVel + shift)];
    if (gate !== undefined) out.push(gate);
    return out;
  });
}

/**
 * Łączy wiele fragmentów (płaska tablica zdarzeń).
 */
function seq(...parts) {
  const out = [];
  for (const part of parts) {
    for (const ev of part) out.push(ev);
  }
  return out;
}

/**
 * Klasyczny mordent / pralltriller barokowy na ćwierćnucie (1 miara = 0.25 + 0.25 + 0.5).
 */
function mord(main, aux, fMain, fAux, vel) {
  return [
    [main, 0.25, fMain, vel, ORN],
    [aux, 0.25, fAux, clampVel(vel - 6), ORN],
    [main, 0.5, fMain, clampVel(vel - 3), LEG],
  ];
}

/**
 * Czteroszesnastkowy tryl kadencyjny (1 miara = 4 × 0.25).
 */
function trill(upper, main, fUpper, fMain, vel) {
  return [
    [upper, 0.25, fUpper, clampVel(vel - 2), ORN],
    [main, 0.25, fMain, clampVel(vel - 5), ORN],
    [upper, 0.25, fUpper, clampVel(vel - 1), ORN],
    [main, 0.25, fMain, vel, ORN],
  ];
}

// ============================================================================
//  BWV Anh. 114 — MENUET G-DUR (32 takty, 3/4)
// ============================================================================

/**
 * Prawa ręka BWV Anh. 114, część A (t. 1–16, 48 miar).
 * mode: 'plain' | 'urtext' | 'ornament' | 'concert'
 */
function m114_A_RH(mode = 'plain', shift = 0) {
  const isUrtext = mode !== 'plain';
  const isOrn = mode === 'ornament' || mode === 'concert';
  const isCon = mode === 'concert';

  const phrase1 = (velBoost) => {
    const v = (base) => clampVel(base + velBoost);
    return seq(
      // t. 1 (G)
      isCon
        ? [[['B4', 'D5'], 0.25, [3, 5], v(92), ORN], ['E5', 0.25, 4, v(84), ORN], ['D5', 0.5, 3, v(86), PORT]]
        : isOrn
          ? mord('D5', 'E5', 4, 5, v(86))
          : [['D5', 1, 5, v(86), PORT]],
      [
        ['G4', 0.5, 1, v(76), LEG], ['A4', 0.5, 2, v(78), LEG],
        ['B4', 0.5, 3, v(80), LEG], ['C5', 0.5, 4, v(82), LEG],
      ],
      // t. 2 (G/B)
      isCon
        ? [[['B4', 'D5'], 0.25, [3, 5], v(90), ORN], ['C5', 0.25, 4, v(82), ORN], ['D5', 0.5, 5, v(84), PORT], ['G4', 0.5, 1, v(76), LEG], ['B4', 0.5, 3, v(78), LEG], ['G4', 1, 1, v(76), DET]]
        : isOrn
          ? [...mord('D5', 'C5', 5, 4, v(85)), ['G4', 0.5, 1, v(74), LEG], ['B4', 0.5, 3, v(76), LEG], ['G4', 1, 1, v(74), DET]]
          : [['D5', 1, 5, v(84), PORT], ['G4', 1, 1, v(74), DET], ['G4', 1, 1, v(74), DET]],
      // t. 3 (C)
      isCon
        ? [[['C5', 'E5'], 0.25, [2, 4], v(94), ORN], ['F#5', 0.25, 5, v(86), ORN], ['E5', 0.5, 4, v(88), PORT]]
        : isOrn
          ? mord('E5', 'F#5', 3, 4, v(88))
          : [['E5', 1, 3, v(88), PORT]],
      [
        ['C5', 0.5, 1, v(78), LEG], ['D5', 0.5, 2, v(80), LEG],
        ['E5', 0.5, 3, v(83), LEG], ['F#5', 0.5, 4, v(85), LEG],
      ],
      // t. 4 (G/B)
      isCon
        ? [[['B4', 'D5', 'G5'], 0.5, [1, 2, 5], v(96), PORT], ['F#5', 0.25, 4, v(84), ORN], ['G5', 0.25, 5, v(86), ORN], ['D5', 0.5, 3, v(80), LEG], ['B4', 0.5, 2, v(78), LEG], ['G4', 1, 1, v(76), DET]]
        : isOrn
          ? [...mord('G5', 'F#5', 5, 4, v(89)), ['D5', 0.5, 3, v(78), LEG], ['B4', 0.5, 2, v(76), LEG], ['G4', 1, 1, v(74), DET]]
          : [['G5', 1, 5, v(90), PORT], ['G4', 1, 1, v(75), DET], ['G4', 1, 1, v(75), DET]],
      // t. 5 (Am) — Urtext: mordent na C5
      isCon
        ? [[['A4', 'C5'], 0.25, [2, 4], v(90), ORN], ['B4', 0.25, 3, v(82), ORN], [['A4', 'C5'], 0.5, [2, 4], v(85), PORT]]
        : isUrtext
          ? mord('C5', 'B4', 4, 3, v(86))
          : [['C5', 1, 4, v(85), PORT]],
      [
        ['D5', 0.5, 5, v(83), LEG], ['C5', 0.5, 4, v(80), LEG],
        ['B4', 0.5, 3, v(78), LEG], ['A4', 0.5, 2, v(76), LEG],
      ],
      // t. 6 (G)
      isCon
        ? [[['G4', 'B4'], 0.25, [1, 3], v(88), ORN], ['A4', 0.25, 2, v(80), ORN], [['G4', 'B4'], 0.5, [1, 3], v(83), PORT]]
        : isOrn
          ? mord('B4', 'A4', 3, 2, v(84))
          : [['B4', 1, 3, v(83), PORT]],
      [
        ['C5', 0.5, 4, v(81), LEG], ['B4', 0.5, 3, v(78), LEG],
        ['A4', 0.5, 2, v(76), LEG], ['G4', 0.5, 1, v(74), LEG],
      ],
    );
  };

  return dyn(
    seq(
      phrase1(0),
      // t. 7 (D – G/B – G)
      isOrn
        ? [
            ['F#4', 1, 2, 82, PORT],
            ['G4', 0.25, 3, 76, ORN], ['A4', 0.25, 4, 78, ORN],
            ['B4', 0.25, 5, 80, ORN], ['A4', 0.25, 4, 78, ORN],
            ['B4', 0.5, 5, 81, LEG], ['G4', 0.5, 2, 76, LEG],
          ]
        : [
            ['F#4', 1, 2, 81, PORT], ['G4', 0.5, 3, 77, LEG], ['A4', 0.5, 4, 79, LEG],
            ['B4', 0.5, 5, 81, LEG], ['G4', 0.5, 2, 76, LEG],
          ],
      // t. 8 (D, półkadencja) — Urtext: przednutka B4 przed A4
      isOrn
        ? [['B4', 0.5, 4, 82, LEG], ['A4', 0.25, 3, 78, ORN], ['B4', 0.25, 4, 80, ORN], ['A4', 2, 3, 80, HOLD]]
        : isUrtext
          ? [['B4', 0.5, 4, 81, LEG], ['A4', 2.5, 3, 79, HOLD]]
          : [['A4', 3, 3, 80, HOLD]],

      phrase1(3),
      // t. 15 (Am/C – D)
      isCon
        ? [
            [['E4', 'A4'], 0.25, [1, 3], 88, ORN], ['B4', 0.25, 4, 82, ORN], ['A4', 0.5, 3, 84, LEG],
            ['B4', 0.5, 4, 83, LEG], ['A4', 0.5, 3, 81, LEG],
            ...trill('G4', 'F#4', 3, 2, 83),
          ]
        : isOrn
          ? [
              ...mord('A4', 'B4', 3, 4, 85),
              ['B4', 0.5, 4, 82, LEG], ['A4', 0.5, 3, 80, LEG],
              ...trill('G4', 'F#4', 3, 2, 82),
            ]
          : [
              ['A4', 1, 2, 84, PORT], ['B4', 0.5, 3, 82, LEG], ['A4', 0.5, 2, 80, LEG],
              ['G4', 0.5, 1, 78, LEG], ['F#4', 0.5, 2, 79, LEG],
            ],
      // t. 16 (G, kadencja)
      isCon || isOrn
        ? [[['B3', 'D4', 'G4'], 3, [1, 2, 5], isCon ? 90 : 85, HOLD]]
        : [['G4', 3, 3, 83, HOLD]],
    ),
    shift,
  );
}

/**
 * Prawa ręka BWV Anh. 114, część B (t. 17–32, 48 miar).
 * mode: 'plain' | 'urtext' | 'ornament' | 'concert'
 */
function m114_B_RH(mode = 'plain', shift = 0, singleEnd = false) {
  const isUrtext = mode !== 'plain';
  const isOrn = mode === 'ornament' || mode === 'concert';
  const isCon = mode === 'concert';

  return dyn(
    seq(
      // t. 17 (G)
      isCon
        ? [[['D5', 'G5', 'B5'], 0.25, [1, 3, 5], 94, ORN], ['A5', 0.25, 4, 84, ORN], ['B5', 0.5, 5, 88, PORT]]
        : isOrn
          ? mord('B5', 'A5', 5, 4, 90)
          : [['B5', 1, 5, 89, PORT]],
      [
        ['G5', 0.5, 3, 82, LEG], ['A5', 0.5, 4, 84, LEG],
        ['B5', 0.5, 5, 86, LEG], ['G5', 0.5, 3, 82, LEG],
      ],
      // t. 18 (D/F#)
      isCon
        ? [[['D5', 'F#5', 'A5'], 0.25, [1, 3, 5], 92, ORN], ['G5', 0.25, 4, 83, ORN], ['A5', 0.5, 5, 86, PORT]]
        : isOrn
          ? mord('A5', 'G5', 5, 4, 88)
          : [['A5', 1, 5, 87, PORT]],
      [
        ['D5', 0.5, 1, 79, LEG], ['E5', 0.5, 2, 81, LEG],
        ['F#5', 0.5, 3, 83, LEG], ['D5', 0.5, 1, 79, LEG],
      ],
      // t. 19 (Em)
      isCon
        ? [[['E5', 'G5'], 0.25, [2, 4], 90, ORN], ['F#5', 0.25, 3, 81, ORN], ['G5', 0.5, 4, 84, PORT]]
        : isOrn
          ? mord('G5', 'F#5', 4, 3, 86)
          : [['G5', 1, 4, 85, PORT]],
      [
        ['E5', 0.5, 2, 78, LEG], ['F#5', 0.5, 3, 80, LEG],
        ['G5', 0.5, 4, 82, LEG], ['D5', 0.5, 1, 78, LEG],
      ],
      // t. 20 (A)
      isCon
        ? [
            [['E4', 'A4', 'D5'], 0.25, [1, 3, 5], 88, ORN], ['C#5', 0.25, 4, 82, ORN],
            ['B4', 0.25, 3, 80, ORN], [['E4', 'C#5'], 0.25, [1, 4], 84, PORT],
            ['B4', 0.5, 3, 79, LEG], ['C#5', 0.5, 4, 81, LEG], [['E4', 'A4'], 1, [1, 3], 80, DET],
          ]
        : isOrn
          ? [
              ['D5', 0.25, 4, 85, ORN], ['C#5', 0.25, 3, 81, ORN],
              ['B4', 0.25, 2, 79, ORN], ['C#5', 0.25, 3, 82, PORT],
              ['B4', 0.5, 2, 78, LEG], ['C#5', 0.5, 3, 80, LEG], ['A4', 1, 1, 78, DET],
            ]
          : [['C#5', 1, 3, 84, PORT], ['B4', 0.5, 2, 78, LEG], ['C#5', 0.5, 3, 80, LEG], ['A4', 1, 1, 77, DET]],
      // t. 21 (A -> wznosząca gama)
      [
        ['A4', 0.5, 1, 76, LEG], ['B4', 0.5, 2, 78, LEG], ['C#5', 0.5, 3, 80, LEG],
        ['D5', 0.5, 1, 82, LEG], ['E5', 0.5, 2, 84, LEG], ['F#5', 0.5, 3, 86, LEG],
      ],
      // t. 22 (Em/B – D – A/C#)
      isCon
        ? [
            [['B4', 'G5'], 0.25, [1, 4], 92, ORN], ['A5', 0.25, 5, 84, ORN], [['B4', 'G5'], 0.5, [1, 4], 88, PORT],
            [['A4', 'F#5'], 1, [1, 4], 87, PORT],
            [['A4', 'E5'], 0.25, [1, 4], 86, ORN], ['D5', 0.25, 3, 80, ORN], [['A4', 'E5'], 0.5, [1, 4], 84, PORT],
          ]
        : isOrn
          ? [
              ...mord('G5', 'A5', 4, 5, 89),
              ['F#5', 1, 3, 86, PORT],
              ...mord('E5', 'D5', 3, 2, 84),
            ]
          : [['G5', 1, 4, 88, PORT], ['F#5', 1, 3, 85, PORT], ['E5', 1, 2, 83, PORT]],
      // t. 23 (D – D/F# – A)
      isCon
        ? [
            [['A4', 'D5', 'F#5'], 1, [1, 3, 5], 91, PORT],
            [['F#4', 'A4'], 1, [1, 2], 82, DET],
            ...trill('D5', 'C#5', 4, 3, 86),
          ]
        : isOrn
          ? [['F#5', 1, 5, 87, PORT], ['A4', 1, 1, 79, DET], ...trill('D5', 'C#5', 4, 3, 84)]
          : [['F#5', 1, 5, 86, PORT], ['A4', 1, 1, 78, DET], ['C#5', 1, 3, 82, PORT]],
      // t. 24 (D, kadencja)
      isCon || isOrn
        ? [[['F#4', 'A4', 'D5'], 3, [1, 2, 5], isCon ? 91 : 86, HOLD]]
        : [['D5', 3, 4, 84, HOLD]],
      // t. 25 (G/B)
      isCon
        ? [[['G4', 'B4', 'D5'], 0.25, [1, 3, 5], 88, ORN], ['E5', 0.25, 5, 81, ORN], ['D5', 0.5, 4, 84, PORT], ['G4', 0.5, 1, 76, LEG], ['F#4', 0.5, 2, 74, LEG], ['G4', 0.5, 1, 76, LEG], ['B4', 0.5, 3, 78, LEG]]
        : isOrn
          ? [...mord('D5', 'E5', 4, 5, 85), ['G4', 0.5, 1, 75, LEG], ['F#4', 0.5, 2, 73, LEG], ['G4', 0.5, 1, 75, LEG], ['B4', 0.5, 3, 77, LEG]]
          : [['D5', 1, 5, 84, PORT], ['G4', 0.5, 1, 75, LEG], ['F#4', 0.5, 2, 73, LEG], ['G4', 1, 1, 76, DET]],
      // t. 26 (C)
      isCon
        ? [[['G4', 'C5', 'E5'], 0.25, [1, 3, 5], 90, ORN], ['F#5', 0.25, 5, 83, ORN], ['E5', 0.5, 4, 86, PORT], ['G4', 0.5, 1, 77, LEG], ['F#4', 0.5, 2, 75, LEG], ['G4', 0.5, 1, 77, LEG], ['C5', 0.5, 3, 80, LEG]]
        : isOrn
          ? [...mord('E5', 'F#5', 4, 5, 87), ['G4', 0.5, 1, 76, LEG], ['F#4', 0.5, 2, 74, LEG], ['G4', 0.5, 1, 76, LEG], ['C5', 0.5, 3, 79, LEG]]
          : [['E5', 1, 5, 86, PORT], ['G4', 0.5, 1, 76, LEG], ['F#4', 0.5, 2, 74, LEG], ['G4', 1, 1, 77, DET]],
      // t. 27 (G/B – Am – G)
      isCon
        ? [
            [['G4', 'D5'], 0.25, [1, 5], 90, ORN], ['E5', 0.25, 5, 82, ORN], [['G4', 'D5'], 0.5, [1, 4], 86, PORT],
            [['E4', 'C5'], 1, [1, 4], 84, PORT],
            [['G4', 'B4'], 0.25, [1, 3], 83, ORN], ['C5', 0.25, 4, 79, ORN], [['G4', 'B4'], 0.5, [1, 3], 81, PORT],
          ]
        : isOrn
          ? [...mord('D5', 'E5', 4, 5, 87), ['C5', 1, 4, 83, PORT], ...mord('B4', 'C5', 3, 4, 81)]
          : [['D5', 1, 5, 86, PORT], ['C5', 1, 4, 83, PORT], ['B4', 1, 3, 80, PORT]],
      // t. 28 (D)
      isOrn
        ? [
            ['A4', 0.5, 2, 80, LEG], ['G4', 0.5, 1, 77, LEG],
            ['F#4', 0.5, 2, 76, LEG], ['G4', 0.5, 1, 78, LEG],
            ...mord('A4', 'B4', 2, 3, 81),
          ]
        : [
            ['A4', 0.5, 2, 80, LEG], ['G4', 0.5, 1, 77, LEG],
            ['F#4', 0.5, 2, 76, LEG], ['G4', 0.5, 1, 78, LEG], ['A4', 1, 3, 80, DET],
          ],
      // t. 29 (D -> D/F#, wznosząca gama)
      [
        ['D4', 0.5, 1, 74, LEG], ['E4', 0.5, 2, 76, LEG], ['F#4', 0.5, 3, 78, LEG],
        ['G4', 0.5, 1, 80, LEG], ['A4', 0.5, 2, 82, LEG], ['B4', 0.5, 3, 84, LEG],
      ],
      // t. 30 (C/E – G – D/F#) — Urtext: pralltriller na B4
      isCon
        ? [[['G4', 'C5'], 1, [2, 5], 88, PORT], ...mord('B4', 'C5', 3, 4, 85), [['D4', 'A4'], 1, [1, 3], 84, PORT]]
        : isUrtext
          ? [['C5', 1, 4, 86, PORT], ...mord('B4', 'C5', 3, 4, 83), ['A4', 1, 2, 82, PORT]]
          : [['C5', 1, 4, 86, PORT], ['B4', 1, 3, 83, PORT], ['A4', 1, 2, 81, PORT]],
      // t. 31 (G – G/B – D)
      isCon
        ? [
            [['G4', 'B4'], 0.5, [2, 4], 89, LEG], ['D5', 0.5, 5, 86, LEG],
            [['D4', 'G4'], 1, [1, 3], 85, PORT],
            ...trill('G4', 'F#4', 3, 2, 87),
          ]
        : isOrn
          ? [['B4', 0.5, 3, 86, LEG], ['D5', 0.5, 5, 84, LEG], ['G4', 1, 1, 82, PORT], ...trill('G4', 'F#4', 3, 2, 84)]
          : [['B4', 0.5, 3, 85, LEG], ['D5', 0.5, 5, 83, LEG], ['G4', 1, 1, 81, PORT], ['F#4', 1, 2, 82, PORT]],
      // t. 32 (G, finał) — Urtext: trójdźwięk <B3 D4 G4>
      singleEnd
        ? [['G4', 3, 3, 84, HOLD]]
        : [[['B3', 'D4', 'G4'], 3, [1, 2, 5], isCon ? 94 : 87, 0.96]],
    ),
    shift,
  );
}

/**
 * Lewa ręka BWV Anh. 114, część A (t. 1–16, 48 miar) — autentyczny Urtext Bach-Gesellschaft.
 * bassMode: 'urtext' | 'octave' | 'grand'
 */
function m114_A_LH(bassMode = 'urtext', shift = 0) {
  const isOct = bassMode === 'octave' || bassMode === 'grand';
  const isGrand = bassMode === 'grand';

  return dyn(
    [
      // t. 1: <G3 B3 D4>2 A3:4
      isGrand ? [['G2', 'D3', 'G3'], 2, [5, 2, 1], 80, HOLD] : [['G3', 'B3', 'D4'], 2, [5, 3, 1], 74, HOLD],
      ['A3', 1, 4, 70, PORT],
      // t. 2: B3:2.
      [isOct ? ['B2', 'B3'] : 'B3', 3, isOct ? [5, 1] : 3, 72, HOLD],
      // t. 3: C4:2.
      [isOct ? ['C3', 'C4'] : 'C4', 3, isOct ? [5, 1] : 2, 74, HOLD],
      // t. 4: B3:2.
      [isOct ? ['B2', 'B3'] : 'B3', 3, isOct ? [5, 1] : 3, 72, HOLD],
      // t. 5: A3:2.
      [isOct ? ['A2', 'A3'] : 'A3', 3, isOct ? [5, 1] : 4, 72, HOLD],
      // t. 6: G3:2.
      [isOct ? ['G2', 'G3'] : 'G3', 3, isOct ? [5, 1] : 5, 71, HOLD],
      // t. 7: D4 B3 G3
      [isGrand ? ['D3', 'D4'] : 'D4', 1, isGrand ? [5, 1] : 1, 74, PORT],
      ['B3', 1, 2, 70, PORT], ['G3', 1, 4, 70, PORT],
      // t. 8: D4 D3:8 C4 B3 A3
      ['D4', 1, 1, 74, PORT], ['D3', 0.5, 5, 68, LEG], ['C4', 0.5, 1, 70, LEG],
      ['B3', 0.5, 2, 69, LEG], ['A3', 0.5, 3, 68, LEG],
      // t. 9: B3:2 A3:4
      [isOct ? ['B2', 'B3'] : 'B3', 2, isOct ? [5, 1] : 2, 75, HOLD],
      ['A3', 1, 3, 70, PORT],
      // t. 10: G3 B3 G3
      [isGrand ? ['G2', 'G3'] : 'G3', 1, isGrand ? [5, 1] : 4, 74, PORT],
      ['B3', 1, 2, 70, PORT], ['G3', 1, 4, 70, PORT],
      // t. 11: C4:2.
      [isOct ? ['C3', 'C4'] : 'C4', 3, isOct ? [5, 1] : 1, 75, HOLD],
      // t. 12: B3 C4:8 B3 A3 G3
      [isGrand ? ['B2', 'B3'] : 'B3', 1, isGrand ? [5, 1] : 2, 75, PORT],
      ['C4', 0.5, 1, 71, LEG], ['B3', 0.5, 2, 70, LEG], ['A3', 0.5, 3, 69, LEG], ['G3', 0.5, 4, 68, LEG],
      // t. 13: A3:2 F#3:4
      [isOct ? ['A2', 'A3'] : 'A3', 2, isOct ? [5, 1] : 3, 73, HOLD],
      ['F#3', 1, 5, 70, PORT],
      // t. 14: G3:2 B3:4
      [isOct ? ['G2', 'G3'] : 'G3', 2, isOct ? [5, 1] : 4, 73, HOLD],
      ['B3', 1, 2, 71, PORT],
      // t. 15: C4 D4 D3
      [isGrand ? ['C3', 'C4'] : 'C4', 1, isGrand ? [5, 1] : 2, 75, PORT],
      ['D4', 1, 1, 75, PORT], ['D3', 1, 5, 76, PORT],
      // t. 16: G3:2 G2:4
      [isGrand ? ['G2', 'D3', 'G3'] : isOct ? ['G2', 'G3'] : 'G3', 2, isGrand ? [5, 2, 1] : isOct ? [5, 1] : 1, 78, HOLD],
      ['G2', 1, 5, 74, DET],
    ],
    shift,
  );
}

/**
 * Lewa ręka BWV Anh. 114, część B (t. 17–32, 48 miar) — autentyczny Urtext Bach-Gesellschaft.
 * bassMode: 'urtext' | 'octave' | 'grand'
 */
function m114_B_LH(bassMode = 'urtext', shift = 0, finalChord = false) {
  const isOct = bassMode === 'octave' || bassMode === 'grand';
  const isGrand = bassMode === 'grand';

  return dyn(
    seq(
      [
        // t. 17: G3:2.
        [isOct ? ['G2', 'G3'] : 'G3', 3, isOct ? [5, 1] : 1, 75, HOLD],
        // t. 18: F#3:2.
        [isOct ? ['F#2', 'F#3'] : 'F#3', 3, isOct ? [5, 1] : 2, 74, HOLD],
        // t. 19: E3 G3 E3
        [isOct ? ['E2', 'E3'] : 'E3', 1, isOct ? [5, 1] : 3, 74, PORT],
        ['G3', 1, 1, 70, PORT], ['E3', 1, 3, 70, PORT],
        // t. 20: A3:2 A2:4
        [isGrand ? ['A2', 'E3', 'A3'] : isOct ? ['A2', 'A3'] : 'A3', 2, isGrand ? [5, 2, 1] : isOct ? [5, 1] : 1, 75, HOLD],
        ['A2', 1, 5, 70, DET],
        // t. 21: A3:2.
        [isOct ? ['A2', 'A3'] : 'A3', 3, isOct ? [5, 1] : 2, 74, HOLD],
        // t. 22: B3 D4 C#4
        [isGrand ? ['B2', 'B3'] : 'B3', 1, isGrand ? [5, 1] : 3, 74, PORT],
        [isGrand ? ['D3', 'D4'] : 'D4', 1, isGrand ? [5, 1] : 1, 74, PORT],
        [isGrand ? ['C#3', 'C#4'] : 'C#4', 1, isGrand ? [5, 1] : 2, 73, PORT],
        // t. 23: D4 F#3 A3
        [isGrand ? ['D3', 'D4'] : 'D4', 1, isGrand ? [5, 1] : 1, 75, PORT],
        ['F#3', 1, 4, 71, PORT],
        [isGrand ? ['A2', 'A3'] : 'A3', 1, isGrand ? [5, 1] : 2, 74, PORT],
        // t. 24: D4 D3 C4
        [isOct ? ['D3', 'D4'] : 'D4', 1, isOct ? [5, 1] : 1, 76, PORT],
        ['D3', 1, 5, 72, PORT], ['C4', 1, 1, 72, PORT],
      ],
      // t. 25: dwugłos B3 + D4
      isOct
        ? [[isGrand ? ['B2', 'B3'] : 'B3', 1, isGrand ? [5, 1] : 3, 74, PORT], [['B3', 'D4'], 1, [3, 1], 70, PORT], [['B3', 'D4'], 1, [3, 1], 69, PORT]]
        : [['B3', 1, 3, 73, PORT], [['B3', 'D4'], 2, [3, 1], 70, HOLD]],
      // t. 26: dwugłos C4 + E4
      isOct
        ? [[isGrand ? ['C3', 'C4'] : 'C4', 1, isGrand ? [5, 1] : 3, 74, PORT], [['C4', 'E4'], 1, [3, 1], 71, PORT], [['C4', 'E4'], 1, [3, 1], 70, PORT]]
        : [['C4', 1, 3, 73, PORT], [['C4', 'E4'], 2, [3, 1], 70, HOLD]],
      [
        // t. 27: B3 A3 G3
        [isGrand ? ['B2', 'B3'] : 'B3', 1, isGrand ? [5, 1] : 2, 75, PORT],
        [isGrand ? ['A2', 'A3'] : 'A3', 1, isGrand ? [5, 1] : 3, 73, PORT],
        [isGrand ? ['G2', 'G3'] : 'G3', 1, isGrand ? [5, 1] : 4, 72, PORT],
        // t. 28: D4:2 r4
        [isOct ? ['D3', 'D4'] : 'D4', 2, isOct ? [5, 1] : 1, 74, PORT],
        [null, 1],
        // t. 29: D3:2 <D3 F#3>:4
        [isGrand ? ['D2', 'D3'] : 'D3', 2, isGrand ? [5, 1] : 5, 74, HOLD],
        [['D3', 'F#3'], 1, [5, 3], 71, PORT],
        // t. 30: E3 G3 F#3
        [isGrand ? ['E2', 'E3'] : 'E3', 1, isGrand ? [5, 1] : 4, 75, PORT],
        [isGrand ? ['G2', 'G3'] : 'G3', 1, isGrand ? [5, 1] : 2, 74, PORT],
        [isGrand ? ['F#2', 'F#3'] : 'F#3', 1, isGrand ? [5, 1] : 3, 74, PORT],
        // t. 31: G3 B2 D3
        [isOct ? ['G2', 'G3'] : 'G3', 1, isOct ? [5, 1] : 2, 76, PORT],
        ['B2', 1, 5, 73, PORT],
        [isGrand ? ['D2', 'D3'] : 'D3', 1, isGrand ? [5, 1] : 4, 78, PORT],
      ],
      // t. 32: G3 D3 G2 (lub pełny finałowy akord koncertowy w Da Capo)
      finalChord
        ? [[['G2', 'D3', 'G3'], 3, [5, 2, 1], 88, 0.96]]
        : [[isOct ? ['G2', 'G3'] : 'G3', 1, isOct ? [5, 1] : 1, 79, PORT], ['D3', 1, 2, 75, PORT], ['G2', 1, 5, 78, DET]],
    ),
    shift,
  );
}

// ============================================================================
//  BWV Anh. 115 — MENUET G-MOLL (TRIO, 32 takty, 3/4)
// ============================================================================

/**
 * Prawa ręka BWV Anh. 115, część A (t. 1–16, 48 miar).
 * mode: 'urtext' | 'ornament'
 */
function m115_A_RH(mode = 'urtext', shift = 0) {
  const isOrn = mode === 'ornament';

  return dyn(
    seq(
      // t. 1: Bb5 A5 G5
      isOrn
        ? [...mord('Bb5', 'A5', 5, 4, 83), ['A5', 1, 4, 80, PORT], ['G5', 1, 3, 78, PORT]]
        : [['Bb5', 1, 5, 83, PORT], ['A5', 1, 4, 80, PORT], ['G5', 1, 3, 78, PORT]],
      // t. 2: A5 D5 D5 (F-natural zgodnie z basem F3 -> Dm/F)
      isOrn
        ? [...mord('A5', 'G5', 5, 4, 82), ['D5', 0.5, 1, 73, LEG], ['F5', 0.5, 3, 75, LEG], ['D5', 1, 1, 73, DET]]
        : [['A5', 1, 5, 82, PORT], ['D5', 1, 1, 73, DET], ['D5', 1, 1, 73, DET]],
      // t. 3: G5 G4:8 A4 Bb4 C5
      [
        ['G5', 1, 5, 81, PORT], ['G4', 0.5, 1, 72, LEG], ['A4', 0.5, 2, 74, LEG],
        ['Bb4', 0.5, 3, 76, LEG], ['C5', 0.5, 4, 78, LEG],
      ],
      // t. 4: D5:2.
      isOrn
        ? [['D5', 0.25, 5, 80, ORN], ['C5', 0.25, 4, 75, ORN], ['D5', 2.5, 5, 79, HOLD]]
        : [['D5', 3, 5, 79, HOLD]],
      // t. 5: Eb5 F5:8 Eb5 D5 C5
      isOrn ? mord('Eb5', 'D5', 4, 3, 83) : [['Eb5', 1, 4, 82, PORT]],
      [
        ['F5', 0.5, 5, 80, LEG], ['Eb5', 0.5, 4, 78, LEG],
        ['D5', 0.5, 3, 76, LEG], ['C5', 0.5, 2, 74, LEG],
      ],
      // t. 6: D5 Eb5:8 D5 C5 Bb4
      isOrn ? mord('D5', 'C5', 4, 3, 81) : [['D5', 1, 4, 80, PORT]],
      [
        ['Eb5', 0.5, 5, 78, LEG], ['D5', 0.5, 4, 76, LEG],
        ['C5', 0.5, 3, 74, LEG], ['Bb4', 0.5, 2, 72, LEG],
      ],
      // t. 7: C5 D5:8 C5 Bb4 C5
      [
        ['C5', 1, 3, 79, PORT], ['D5', 0.5, 4, 77, LEG], ['C5', 0.5, 3, 75, LEG],
        ['Bb4', 0.5, 2, 73, LEG], ['C5', 0.5, 3, 75, LEG],
      ],
      // t. 8: A4:2. (Urtext: pralltriller)
      isOrn
        ? [['Bb4', 0.5, 2, 79, LEG], ['A4', 0.25, 1, 75, ORN], ['Bb4', 0.25, 2, 77, ORN], ['A4', 2, 1, 76, HOLD]]
        : [['Bb4', 0.5, 2, 78, LEG], ['A4', 2.5, 1, 76, HOLD]],
      // t. 9: Bb5 A5(prall) G5
      [['Bb5', 1, 5, 84, PORT], ...mord('A5', 'Bb5', 4, 5, 81), ['G5', 1, 3, 79, PORT]],
      // t. 10: A5 D5 D5
      isOrn
        ? [...mord('A5', 'G5', 5, 4, 83), ['D5', 0.5, 1, 74, LEG], ['F5', 0.5, 3, 76, LEG], ['D5', 1, 1, 74, DET]]
        : [['A5', 1, 5, 82, PORT], ['D5', 1, 1, 74, DET], ['D5', 1, 1, 74, DET]],
      // t. 11: G5 G4:8 A4 Bb4 C5
      [
        ['G5', 1, 5, 82, PORT], ['G4', 0.5, 1, 73, LEG], ['A4', 0.5, 2, 75, LEG],
        ['Bb4', 0.5, 3, 77, LEG], ['C5', 0.5, 4, 79, LEG],
      ],
      // t. 12: D5:2.
      [['D5', 3, 5, 80, HOLD]],
      // t. 13: F5(mordent) G5:8 F5 Eb5 D5 (przejście do B-dur)
      mord('F5', 'E5', 4, 3, 84),
      [
        ['G5', 0.5, 5, 82, LEG], ['F5', 0.5, 4, 80, LEG],
        ['Eb5', 0.5, 3, 78, LEG], ['D5', 0.5, 2, 76, LEG],
      ],
      // t. 14: Eb5 F5:8 Eb5 D5 C5
      isOrn ? mord('Eb5', 'D5', 4, 3, 83) : [['Eb5', 1, 4, 82, PORT]],
      [
        ['F5', 0.5, 5, 80, LEG], ['Eb5', 0.5, 4, 78, LEG],
        ['D5', 0.5, 3, 76, LEG], ['C5', 0.5, 2, 74, LEG],
      ],
      // t. 15: D5 G5 C5(prall)
      [['D5', 1, 3, 82, PORT], ['G5', 1, 5, 84, PORT], ...trill('D5', 'C5', 3, 2, 81)],
      // t. 16: <D4 F4 Bb4>:2. (kadencja w B-dur)
      [[['D4', 'F4', 'Bb4'], 3, [1, 2, 5], 83, HOLD]],
    ),
    shift,
  );
}

/**
 * Prawa ręka BWV Anh. 115, część B (t. 17–32, 48 miar).
 * mode: 'urtext' | 'ornament'
 */
function m115_B_RH(mode = 'urtext', shift = 0) {
  const isOrn = mode === 'ornament';

  return dyn(
    seq(
      // t. 17: D5 Bb4:8 C5 D5 E5
      isOrn ? mord('D5', 'C5', 4, 3, 83) : [['D5', 1, 4, 82, PORT]],
      [
        ['Bb4', 0.5, 2, 76, LEG], ['C5', 0.5, 1, 78, LEG],
        ['D5', 0.5, 2, 80, LEG], ['E5', 0.5, 3, 82, LEG],
      ],
      // t. 18: F5 G5 A5
      isOrn
        ? [...mord('F5', 'E5', 2, 1, 83), ['G5', 1, 3, 84, PORT], ['A5', 1, 4, 85, PORT]]
        : [['F5', 1, 1, 83, PORT], ['G5', 1, 2, 84, PORT], ['A5', 1, 3, 85, PORT]],
      // t. 19: Bb5 G5:8 A5 Bb5 G5
      isOrn ? mord('Bb5', 'A5', 4, 3, 86) : [['Bb5', 1, 4, 86, PORT]],
      [
        ['G5', 0.5, 2, 79, LEG], ['A5', 0.5, 3, 81, LEG],
        ['Bb5', 0.5, 4, 83, LEG], ['G5', 0.5, 2, 79, LEG],
      ],
      // t. 20: A5 G5:8 A5 F5
      isOrn
        ? [['Bb5', 0.25, 5, 84, ORN], ['A5', 0.75, 4, 82, PORT], ['G5', 0.5, 3, 77, LEG], ['A5', 0.5, 4, 79, LEG], ['F5', 1, 1, 77, DET]]
        : [['A5', 1, 4, 83, PORT], ['G5', 0.5, 3, 77, LEG], ['A5', 0.5, 4, 79, LEG], ['F5', 1, 1, 76, DET]],
      // t. 21: F4:8 G4 A4 Bb4 C5 D5
      [
        ['F4', 0.5, 1, 73, LEG], ['G4', 0.5, 2, 75, LEG], ['A4', 0.5, 3, 77, LEG],
        ['Bb4', 0.5, 4, 79, LEG], ['C5', 0.5, 1, 81, LEG], ['D5', 0.5, 2, 83, LEG],
      ],
      // t. 22: Eb5 D5(mordent) C5
      [['Eb5', 1, 3, 84, PORT], ...mord('D5', 'C5', 3, 2, 82), ['C5', 1, 1, 80, PORT]],
      // t. 23: F5 Bb4 A4
      isOrn
        ? [['F5', 1, 5, 84, PORT], ['Bb4', 1, 2, 78, DET], ...trill('Bb4', 'A4', 2, 1, 80)]
        : [['F5', 1, 5, 83, PORT], ['Bb4', 1, 2, 77, DET], ['A4', 1, 1, 79, PORT]],
      // t. 24: Bb4:2.
      [['Bb4', 3, 2, 80, HOLD]],
      // t. 25: G4 D5:8 C5 D5 (zwrot nad G/B)
      isOrn
        ? [['G4', 1, 1, 78, PORT], ['D5', 0.25, 4, 80, ORN], ['C5', 0.25, 3, 78, ORN], ['B4', 0.25, 2, 77, ORN], ['C5', 0.25, 3, 78, ORN], ['D5', 1, 4, 80, DET]]
        : [['G4', 1, 1, 78, PORT], ['D5', 0.5, 4, 80, LEG], ['C5', 0.5, 3, 78, LEG], ['D5', 1, 4, 79, DET]],
      // t. 26: G4 Eb5:8 D5 Eb5 (zwrot nad Cm)
      isOrn
        ? [['G4', 1, 1, 79, PORT], ['Eb5', 0.25, 4, 81, ORN], ['D5', 0.25, 3, 79, ORN], ['C5', 0.25, 2, 78, ORN], ['D5', 0.25, 3, 79, ORN], ['Eb5', 1, 4, 81, DET]]
        : [['G4', 1, 1, 79, PORT], ['Eb5', 0.5, 5, 81, LEG], ['D5', 0.5, 4, 79, LEG], ['Eb5', 1, 5, 80, DET]],
      // t. 27: G4:8 D5 F#4 C5 G4 Bb4
      [
        ['G4', 0.5, 1, 78, LEG], ['D5', 0.5, 5, 82, LEG],
        ['F#4', 0.5, 2, 77, LEG], ['C5', 0.5, 5, 81, LEG],
        ['G4', 0.5, 1, 76, LEG], ['Bb4', 0.5, 3, 79, LEG],
      ],
      // t. 28: A4:2 r4
      [['A4', 2, 2, 79, PORT], [null, 1]],
      // t. 29: D4:8 E4 F#4 G4 A4 Bb4 (g-moll melodyczna w górę)
      [
        ['D4', 0.5, 1, 73, LEG], ['E4', 0.5, 2, 75, LEG], ['F#4', 0.5, 3, 77, LEG],
        ['G4', 0.5, 1, 79, LEG], ['A4', 0.5, 2, 81, LEG], ['Bb4', 0.5, 3, 83, LEG],
      ],
      // t. 30: C5 Bb4 A4
      isOrn
        ? [['C5', 1, 4, 84, PORT], ...mord('Bb4', 'C5', 3, 4, 81), ['A4', 1, 2, 80, PORT]]
        : [['C5', 1, 4, 83, PORT], ['Bb4', 1, 3, 80, PORT], ['A4', 1, 2, 79, PORT]],
      // t. 31: Bb4(prall):8 C5:16 D5:16 G4 F#4
      isOrn
        ? [
            ['C5', 0.25, 4, 82, ORN], ['Bb4', 0.25, 3, 79, ORN],
            ['C5', 0.25, 4, 81, ORN], ['D5', 0.25, 5, 83, ORN],
            ['G4', 1, 1, 79, PORT],
            ...trill('G4', 'F#4', 3, 2, 82),
          ]
        : [
            ['C5', 0.25, 4, 81, ORN], ['Bb4', 0.25, 3, 78, ORN],
            ['C5', 0.25, 4, 80, ORN], ['D5', 0.25, 5, 82, ORN],
            ['G4', 1, 1, 78, PORT], ['F#4', 1, 2, 79, PORT],
          ],
      // t. 32: <Bb3 D4 G4>:2. (zamknięcie w g-moll)
      [[['Bb3', 'D4', 'G4'], 3, [1, 2, 5], 83, HOLD]],
    ),
    shift,
  );
}

/**
 * Lewa ręka BWV Anh. 115, część A (t. 1–16, 48 miar) — Urtext Bach-Gesellschaft.
 */
function m115_A_LH(withOctaves = false, shift = 0) {
  return dyn(
    [
      // t. 1–3: opadający bas lamentowy G3 – F3 – Eb3
      [withOctaves ? ['G2', 'G3'] : 'G3', 3, withOctaves ? [5, 1] : 1, 71, HOLD],
      [withOctaves ? ['F2', 'F3'] : 'F3', 3, withOctaves ? [5, 1] : 2, 70, HOLD],
      [withOctaves ? ['Eb2', 'Eb3'] : 'Eb3', 3, withOctaves ? [5, 1] : 3, 69, HOLD],
      // t. 4: D3 D4:8 C4 Bb3 A3
      ['D3', 1, 5, 72, PORT], ['D4', 0.5, 1, 68, LEG], ['C4', 0.5, 2, 67, LEG],
      ['Bb3', 0.5, 3, 66, LEG], ['A3', 0.5, 4, 65, LEG],
      // t. 5: <G3 Bb3>:2 A3:4
      [['G3', 'Bb3'], 2, [4, 2], 71, HOLD], ['A3', 1, 3, 67, PORT],
      // t. 6: Bb3:2 G3:4
      ['Bb3', 2, 2, 70, HOLD], ['G3', 1, 4, 67, PORT],
      // t. 7: A3 F#3 G3
      ['A3', 1, 3, 70, PORT], ['F#3', 1, 4, 69, PORT], ['G3', 1, 3, 68, PORT],
      // t. 8: D3 D4:8 C4 Bb3 A3
      ['D3', 1, 5, 72, PORT], ['D4', 0.5, 1, 68, LEG], ['C4', 0.5, 2, 67, LEG],
      ['Bb3', 0.5, 3, 66, LEG], ['A3', 0.5, 4, 65, LEG],
      // t. 9–11: G3 – F3 – Eb3
      [withOctaves ? ['G2', 'G3'] : 'G3', 3, withOctaves ? [5, 1] : 1, 72, HOLD],
      [withOctaves ? ['F2', 'F3'] : 'F3', 3, withOctaves ? [5, 1] : 2, 71, HOLD],
      [withOctaves ? ['Eb2', 'Eb3'] : 'Eb3', 3, withOctaves ? [5, 1] : 3, 70, HOLD],
      // t. 12: D3 D4:8 C4 B3 A3 (z H-naturalnym!)
      ['D3', 1, 5, 72, PORT], ['D4', 0.5, 1, 68, LEG], ['C4', 0.5, 2, 67, LEG],
      ['B3', 0.5, 3, 67, LEG], ['A3', 0.5, 4, 66, LEG],
      // t. 13: <B3 D4>:2 G3:4
      [['B3', 'D4'], 2, [3, 1], 72, HOLD], ['G3', 1, 5, 69, PORT],
      // t. 14: C4 A3 F3
      ['C4', 1, 1, 71, PORT], ['A3', 1, 2, 69, PORT], ['F3', 1, 4, 69, PORT],
      // t. 15: Bb3 Eb3 <F3 A3>
      ['Bb3', 1, 1, 71, PORT], ['Eb3', 1, 4, 70, PORT], [['F3', 'A3'], 1, [3, 1], 72, PORT],
      // t. 16: Bb3:4 Bb2:2
      [withOctaves ? ['Bb2', 'Bb3'] : 'Bb3', 1, withOctaves ? [5, 1] : 1, 74, PORT],
      ['Bb2', 2, 5, 72, HOLD],
    ],
    shift,
  );
}

/**
 * Lewa ręka BWV Anh. 115, część B (t. 17–32, 48 miar) — Urtext Bach-Gesellschaft.
 */
function m115_B_LH(withOctaves = false, shift = 0) {
  return dyn(
    [
      // t. 17: Bb3:2.
      [withOctaves ? ['Bb2', 'Bb3'] : 'Bb3', 3, withOctaves ? [5, 1] : 1, 72, HOLD],
      // t. 18: A3 G3 F3
      ['A3', 1, 2, 70, PORT], ['G3', 1, 3, 69, PORT], ['F3', 1, 4, 69, PORT],
      // t. 19: G3 E3 C3
      ['G3', 1, 1, 71, PORT], ['E3', 1, 2, 69, PORT], ['C3', 1, 4, 70, PORT],
      // t. 20: F3:2 r4
      [withOctaves ? ['F2', 'F3'] : 'F3', 2, withOctaves ? [5, 1] : 2, 72, PORT],
      [null, 1],
      // t. 21: A3 G3 F3
      ['A3', 1, 1, 70, PORT], ['G3', 1, 2, 69, PORT], ['F3', 1, 3, 69, PORT],
      // t. 22: G3 F3 Eb3
      ['G3', 1, 2, 70, PORT], ['F3', 1, 3, 69, PORT], ['Eb3', 1, 4, 69, PORT],
      // t. 23: D3 Eb3 F3
      ['D3', 1, 5, 70, PORT], ['Eb3', 1, 4, 70, PORT], ['F3', 1, 3, 72, PORT],
      // t. 24: Bb2 D4 C4
      ['Bb2', 1, 5, 73, PORT], ['D4', 1, 1, 70, PORT], ['C4', 1, 2, 70, PORT],
      // t. 25: <B3 D4>:2.
      [['B3', 'D4'], 3, [3, 1], 72, HOLD],
      // t. 26: C4:2.
      [withOctaves ? ['C3', 'C4'] : 'C4', 3, withOctaves ? [5, 1] : 2, 72, HOLD],
      // t. 27: Bb3 A3 G3
      ['Bb3', 1, 2, 71, PORT], ['A3', 1, 3, 70, PORT], ['G3', 1, 4, 70, PORT],
      // t. 28: D4 A3:8 G3 F#3 E3
      ['D4', 1, 1, 72, PORT], ['A3', 0.5, 2, 68, LEG], ['G3', 0.5, 3, 67, LEG],
      ['F#3', 0.5, 4, 67, LEG], ['E3', 0.5, 5, 66, LEG],
      // t. 29: D3:2 r4
      [withOctaves ? ['D2', 'D3'] : 'D3', 2, withOctaves ? [5, 1] : 4, 72, PORT],
      [null, 1],
      // t. 30: Eb3 D3 C3
      ['Eb3', 1, 3, 71, PORT], ['D3', 1, 4, 70, PORT], ['C3', 1, 5, 70, PORT],
      // t. 31: Bb2 C3 D3
      ['Bb2', 1, 5, 71, PORT], ['C3', 1, 4, 72, PORT], [withOctaves ? ['D2', 'D3'] : 'D3', 1, withOctaves ? [5, 1] : 3, 74, PORT],
      // t. 32: G3:4 G2:2
      [withOctaves ? ['G2', 'G3'] : 'G3', 1, withOctaves ? [5, 1] : 1, 76, PORT],
      ['G2', 2, 5, 74, HOLD],
    ],
    shift,
  );
}

// ============================================================================
//  UPROSZCZONE BASY DLA POZIOMÓW 1 I 2
// ============================================================================

/**
 * Poziom 1: pojedyncza długa nuta basowa na każdy takt części A (t. 1–16, 48 miar).
 */
const T1_LH = [
  ['G3', 3, 3, 68, HOLD], ['B3', 3, 1, 66, HOLD], ['C4', 3, 1, 68, HOLD], ['B3', 3, 1, 66, HOLD],
  ['A3', 3, 2, 66, HOLD], ['G3', 3, 3, 66, HOLD], ['D3', 3, 5, 68, HOLD], ['D3', 3, 5, 68, HOLD],
  ['G3', 3, 3, 68, HOLD], ['B3', 3, 1, 66, HOLD], ['C4', 3, 1, 68, HOLD], ['B3', 3, 1, 66, HOLD],
  ['A3', 3, 2, 66, HOLD], ['G3', 3, 3, 66, HOLD], ['D3', 3, 5, 69, HOLD], ['G2', 3, 5, 72, HOLD],
];

/**
 * Poziom 2: klasyczny, ułatwiony bas dla pełnego BWV Anh. 114 (t. 1–32, 96 miar).
 */
const T2_LH = [
  // t. 1–8 (zgodny z klasycznym układem szkolnym)
  [['G3', 'B3'], 2, [3, 1], 72, HOLD], ['A3', 1, 2, 68, PORT],
  ['B3', 3, 1, 68, HOLD], ['C4', 3, 1, 70, HOLD], ['B3', 3, 1, 68, HOLD],
  ['A3', 3, 2, 68, HOLD], ['G3', 3, 3, 68, HOLD],
  ['D3', 1, 5, 70, PORT], ['B3', 1, 1, 67, PORT], ['G3', 1, 3, 67, PORT],
  ['D3', 1, 2, 70, PORT], ['C3', 0.5, 3, 66, LEG], ['B2', 0.5, 4, 65, LEG], ['A2', 1, 5, 66, PORT],
  // t. 9–16
  [['G3', 'B3'], 2, [3, 1], 72, HOLD], ['A3', 1, 2, 68, PORT],
  ['B3', 3, 1, 68, HOLD], ['C4', 3, 1, 70, HOLD], ['B3', 3, 1, 68, HOLD],
  ['A3', 3, 2, 68, HOLD], ['G3', 3, 3, 68, HOLD],
  ['D3', 2, 4, 71, HOLD], ['D2', 1, 5, 70, PORT],
  ['G2', 3, 5, 74, HOLD],
  // t. 17–24
  ['G3', 3, 1, 71, HOLD], ['F#3', 3, 2, 70, HOLD],
  ['E3', 3, 3, 69, HOLD], ['A3', 2, 1, 70, HOLD], ['A2', 1, 5, 67, DET],
  ['A3', 3, 2, 70, HOLD],
  ['B3', 1, 3, 70, PORT], ['D4', 1, 1, 70, PORT], ['C#4', 1, 2, 69, PORT],
  ['D4', 1, 1, 71, PORT], ['F#3', 1, 4, 68, PORT], ['A3', 1, 2, 69, PORT],
  ['D4', 2, 1, 72, HOLD], ['C4', 1, 1, 69, PORT],
  // t. 25–32
  ['B3', 3, 2, 70, HOLD], ['C4', 3, 1, 71, HOLD],
  ['B3', 1, 2, 71, PORT], ['A3', 1, 3, 69, PORT], ['G3', 1, 4, 68, PORT],
  ['D4', 2, 1, 70, PORT], [null, 1],
  ['D3', 3, 5, 70, HOLD],
  ['E3', 1, 4, 71, PORT], ['G3', 1, 2, 70, PORT], ['F#3', 1, 3, 70, PORT],
  ['G3', 1, 2, 72, PORT], ['B2', 1, 5, 70, PORT], ['D3', 1, 4, 73, PORT],
  ['G2', 3, 5, 76, HOLD],
];

// ============================================================================
//  KONSTRUKTORY POZIOMÓW 1–5
// ============================================================================

function buildTier1() {
  return {
    bpm: 88,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Łagodne wprowadzenie do najsłynniejszego tematu BWV Anh. 114 (t. 1–16) — pojedyncza linia prawej ręki i jedna spokojna, wytrzymana nuta basowa w każdym takcie.',
    sections: [
      { label: 'Część A1 (t. 1–8)', beat: 0 },
      { label: 'Część A2 (t. 9–16)', beat: 24 },
    ],
    right: m114_A_RH('plain', -6),
    left: T1_LH,
  };
}

function buildTier2() {
  return {
    bpm: 106,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'fragment',
    scopeLabel: 'fragment',
    description:
      'Cały kultowy temat Menuetu G-dur (części A i B, t. 1–32 bez repetycji) w wygodnym układzie szkolnym z przejrzystym, melodyjnym basem lewej ręki.',
    sections: [
      { label: 'Część A1 (t. 1–8)', beat: 0 },
      { label: 'Część A2 (t. 9–16)', beat: 24 },
      { label: 'Część B1 (t. 17–24)', beat: 48 },
      { label: 'Część B2 (t. 25–32)', beat: 72 },
    ],
    right: seq(m114_A_RH('plain', -2), m114_B_RH('plain', -2, true)),
    left: T2_LH,
  };
}

function buildTier3() {
  return {
    bpm: 112,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'extended',
    scopeLabel: 'rozszerzony',
    description:
      'Rozszerzona forma A–A–B (48 taktów) oparta na oryginalnym zapisie Urtext — autentyczny kontrapunkt lewej ręki z pochodem ósemkowym w t. 8 i 12 oraz dwugłosami w t. 25–26.',
    sections: [
      { label: 'Część A (t. 1–16)', beat: 0 },
      { label: 'Część A · repetycja (t. 1–16)', beat: 48 },
      { label: 'Część B1 (t. 17–24)', beat: 96 },
      { label: 'Część B2 (t. 25–32)', beat: 120 },
    ],
    right: seq(m114_A_RH('plain', 0), m114_A_RH('urtext', -3), m114_B_RH('plain', 1)),
    left: seq(m114_A_LH('urtext', 0), m114_A_LH('urtext', -3), m114_B_LH('urtext', 1)),
  };
}

function buildTier4() {
  return {
    bpm: 120,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość',
    description:
      'Pełny dyptyk Urtext (96 taktów): Menuet G-dur BWV Anh. 114, kontrastujące Trio g-moll BWV Anh. 115 oraz powrót Da Capo al fine z oryginalnymi mordentami, przednutkami i pralltrillerami.',
    sections: [
      { label: 'Menuet G-dur · A (t. 1–16)', beat: 0 },
      { label: 'Menuet G-dur · B (t. 17–32)', beat: 48 },
      { label: 'Trio g-moll · A (BWV Anh. 115)', beat: 96 },
      { label: 'Trio g-moll · B (BWV Anh. 115)', beat: 144 },
      { label: 'Da Capo · Menuet A (t. 1–16)', beat: 192 },
      { label: 'Da Capo · Menuet B (t. 17–32)', beat: 240 },
    ],
    right: seq(
      m114_A_RH('urtext', 0),
      m114_B_RH('urtext', 1),
      m115_A_RH('urtext', -3),
      m115_B_RH('urtext', -2),
      m114_A_RH('urtext', 3),
      m114_B_RH('urtext', 4),
    ),
    left: seq(
      m114_A_LH('urtext', 0),
      m114_B_LH('urtext', 1),
      m115_A_LH(false, -3),
      m115_B_LH(false, -2),
      m114_A_LH('urtext', 3),
      m114_B_LH('urtext', 4),
    ),
  };
}

function buildTier5() {
  return {
    bpm: 132,
    timeSignature: TIME_SIGNATURE,
    keySignature: KEY_SIGNATURE,
    scope: 'full',
    scopeLabel: 'całość · koncert',
    description:
      'Pełna wersja koncertowa ze wszystkimi repetycjami (160 taktów): BWV Anh. 114 ||: A :||: B :||, Trio g-moll BWV Anh. 115 ||: A :||: B :|| oraz uroczyste Da Capo wzbogacone o barokowe agréments, tryle kadencyjne, pełniejsze współbrzmienia i oktawowy bas.',
    sections: [
      { label: 'Menuet G-dur · A (Urtext)', beat: 0 },
      { label: "Menuet G-dur · A' (zdobiona repetycja)", beat: 48 },
      { label: 'Menuet G-dur · B (Urtext)', beat: 96 },
      { label: "Menuet G-dur · B' (zdobiona repetycja)", beat: 144 },
      { label: 'Trio g-moll · A (BWV Anh. 115)', beat: 192 },
      { label: "Trio g-moll · A' (zdobiona repetycja)", beat: 240 },
      { label: 'Trio g-moll · B (BWV Anh. 115)', beat: 288 },
      { label: "Trio g-moll · B' (zdobiona repetycja)", beat: 336 },
      { label: "Da Capo · Menuet A'' (koncert)", beat: 384 },
      { label: "Da Capo · Menuet B'' (finał)", beat: 432 },
    ],
    right: seq(
      m114_A_RH('urtext', 0),
      m114_A_RH('ornament', 2),
      m114_B_RH('urtext', 1),
      m114_B_RH('ornament', 3),
      m115_A_RH('urtext', -5),
      m115_A_RH('ornament', -1),
      m115_B_RH('urtext', -4),
      m115_B_RH('ornament', 0),
      m114_A_RH('concert', 4),
      m114_B_RH('concert', 6),
    ),
    left: seq(
      m114_A_LH('urtext', 0),
      m114_A_LH('octave', 2),
      m114_B_LH('urtext', 1),
      m114_B_LH('octave', 3),
      m115_A_LH(false, -5),
      m115_A_LH(true, -1),
      m115_B_LH(false, -4),
      m115_B_LH(true, 0),
      m114_A_LH('grand', 5),
      m114_B_LH('grand', 6, true),
    ),
  };
}

export default {
  'menuet-g-bach': {
    defaultTier: 2,
    tierBpms: {
      1: 88,
      2: 106,
      3: 112,
      4: 120,
      5: 132,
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
