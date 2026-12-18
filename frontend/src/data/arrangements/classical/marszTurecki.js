/**
 * Wolfgang Amadeus Mozart — Marsz Turecki (Rondo Alla Turca)
 * Sonata fortepianowa A-dur nr 11, KV 331 (1783), cz. III: Allegretto (2/4).
 *
 * 100% public-domain classical Urtext (128 taktów, zakres D2–E6, w całości wewnątrz
 * 61-klawiszowego Casio LK-280 C2–C7 / MIDI 36–96).
 *
 * Pięć stopniowanych poziomów (1–5):
 *   1 (Początkujący): fragment A–A' (a-moll, jedna linia melodyczna, pojedynczy bas)
 *   2 (Podstawowy):   fragment A–B–C (a-moll, C-dur, marsz A-dur, uproszczony akomp.)
 *   3 (Średni):       rozszerzony A–B–C–D–E–F (z pełnym epizodem fis-moll i A-dur)
 *   4 (Zaawansowany): całość — wszystkie 128 taktów (A–B–C–D–E–F–G–H–I–J) bez powtórek
 *   5 (Mistrzowski):  całość · koncert — pełna forma z repetycjami, przednutkami,
 *                     trylami, arpeggiowanym basem janczarskim i kodą ff
 */

// ── Compact Score Construction Helpers ───────────────────────────────────────

const R = (beats) => [null, beats];

const oct = (lo) => {
  const m = /^([A-G][#b]?)(-?\d)$/.exec(lo);
  return [lo, `${m[1]}${Number(m[2]) + 1}`];
};

const brokenOct = (lo, vel, gate = 0.8) => {
  const [a, b] = oct(lo);
  return [
    [a, 0.25, 1, vel - 6, gate],
    [b, 0.25, 5, vel, gate],
  ];
};

const seq = (notes, beats, fingers, vel, gate = 0.88) =>
  notes.map((n, i) => [n, beats, fingers[i] ?? 0, vel, gate]);

const seq16 = (notes, fingers, vel, gate = 0.9) => seq(notes, 0.25, fingers, vel, gate);

const seq8 = (notes, fingers, vel, gate = 0.65) => seq(notes, 0.5, fingers, vel, gate);

const barMarchLH = (bass, chord, vel, mode = 'full', bf = 5, cf = [2, 1]) => {
  if (mode === 't1') return [[bass, 2, bf, vel - 4, 0.82]];
  if (mode === 't2') return [[bass, 1, bf, vel, 0.72], [chord, 1, cf, vel - 8, 0.62]];
  if (mode === 'alt') {
    return [
      [bass, 0.5, bf, vel, 0.6],
      [chord, 0.5, cf, vel - 8, 0.52],
      [bass, 0.5, bf, vel - 2, 0.6],
      [chord, 0.5, cf, vel - 8, 0.52],
    ];
  }
  return [
    [bass, 0.5, bf, vel, 0.62],
    [chord, 0.5, cf, vel - 8, 0.52],
    [chord, 0.5, cf, vel - 10, 0.5],
    [chord, 0.5, cf, vel - 10, 0.5],
  ];
};

// Authentic Turkish Janissary chords (all span exactly 12 semitones, inside C2–C7)
const JAN_A = ['A2', 'C#3', 'E3', 'A3'];
const JAN_D = ['D2', 'F#2', 'A2', 'D3'];
const JAN_DS = ['D#2', 'F#2', 'A2', 'D#3'];
const JAN_E = ['E2', 'G#2', 'B2', 'E3'];

const janissaryLH = (chord4, halfBar, mode, vel) => {
  const [b, n2, n3, top] = chord4;
  if (mode === 't2') {
    return halfBar
      ? [[b, 1, 5, vel, 0.72]]
      : [[b, 1, 5, vel, 0.72], [top, 1, 1, vel - 10, 0.65]];
  }
  const tail = halfBar
    ? [[top, 0.5, 1, vel - 14, 0.55]]
    : [
        [top, 0.5, 1, vel - 14, 0.55],
        [top, 0.5, 1, vel - 12, 0.55],
        [top, 0.5, 1, vel - 14, 0.55],
      ];
  if (mode === 't3') {
    return [[[b, n3, top], 0.5, [5, 2, 1], vel, 0.65], ...tail];
  }
  if (mode === 't4') {
    return [[chord4, 0.5, [5, 4, 2, 1], vel, 0.65], ...tail];
  }
  // Tier 5: Mozart's 32nd-note rolled arpeggio sweep into the beat
  return [
    [b, 0.125, 5, vel, 1.5],
    [n2, 0.125, 4, vel - 4, 1.5],
    [n3, 0.125, 2, vel - 2, 1.5],
    [top, 0.125, 1, Math.min(120, vel + 4), 0.7],
    ...tail,
  ];
};

const alberti16 = (lo, hi, mid, groups, vel) => {
  const out = [];
  for (let i = 0; i < groups; i++) {
    out.push(
      [lo, 0.25, 5, vel + 4, 0.88],
      [hi, 0.25, 1, vel - 4, 0.85],
      [mid, 0.25, 3, vel - 2, 0.85],
      [hi, 0.25, 1, vel - 4, 0.85]
    );
  }
  return out;
};

const trackBeats = (events) => events.reduce((sum, ev) => sum + ev[1], 0);

const assemble = (segments) => {
  const right = [];
  const left = [];
  const sections = [];
  let beat = 0;
  for (const seg of segments) {
    if (seg.label) sections.push({ label: seg.label, beat });
    right.push(...seg.rh);
    left.push(...seg.lh);
    beat += trackBeats(seg.rh);
  }
  return { right, left, sections };
};

// ── Shared Theme A Opening (m. 0b–3 / m. 16b–19 / m. 64b–67 / m. 80b–83) ────

function buildAHeadRH(vel) {
  return [
    // m.0b pickup (1 beat)
    ...seq16(['B4', 'A4', 'G#4', 'A4'], [3, 2, 1, 2], vel),
    // m.1 (2 beats)
    ['C5', 0.5, 4, vel + 4, 0.7],
    R(0.5),
    ...seq16(['D5', 'C5', 'B4', 'C5'], [3, 2, 1, 2], vel),
    // m.2 (2 beats)
    ['E5', 0.5, 4, vel + 6, 0.7],
    R(0.5),
    ...seq16(['F5', 'E5', 'D#5', 'E5'], [3, 2, 1, 2], vel + 2),
    // m.3 (2 beats)
    ...seq16(['B5', 'A5', 'G#5', 'A5', 'B5', 'A5', 'G#5', 'A5'], [4, 3, 2, 3, 4, 3, 2, 3], vel + 4),
  ];
}

function buildAHeadLH(mode, vel) {
  const m3Mode = mode === 'full' ? 'alt' : mode;
  return [
    R(1),
    ...barMarchLH('A3', ['C4', 'E4'], vel, mode, 5, [3, 1]),
    ...barMarchLH('A3', ['C4', 'E4'], vel, mode, 5, [3, 1]),
    ...barMarchLH('A3', ['C4', 'E4'], vel + 2, m3Mode, 5, [3, 1]),
  ];
}

// ── Section A / G: Temat A, a-moll -> e-moll (m. 0b–8a, 16 beats) ───────────

function buildA({ tier = 4, vel = 84, lhVel = 70 } = {}) {
  const lhMode = tier === 1 ? 't1' : tier === 2 ? 't2' : 'full';
  const useThirds = tier >= 3;
  const useSlide = tier >= 5;

  const slideOrB5 = () =>
    useSlide
      ? [
          ['G5', 0.125, 2, vel, 0.85],
          ['A5', 0.125, 3, vel + 2, 0.85],
          ['B5', 0.25, 5, vel + 6, 0.65],
        ]
      : [['B5', 0.5, 5, vel + 4, 0.62]];

  const barEm = () =>
    useThirds
      ? [
          ...slideOrB5(),
          [['F#5', 'A5'], 0.5, [2, 4], vel, 0.58],
          [['E5', 'G5'], 0.5, [1, 3], vel - 2, 0.58],
          [['F#5', 'A5'], 0.5, [2, 4], vel, 0.58],
        ]
      : [
          ['B5', 0.5, 5, vel + 4, 0.62],
          ['A5', 0.5, 4, vel, 0.62],
          ['G5', 0.5, 3, vel - 2, 0.62],
          ['A5', 0.5, 4, vel, 0.62],
        ];

  const rh = [
    ...buildAHeadRH(vel),
    // m.4 (2 beats)
    ['C6', 1, 5, vel + 8, 0.78],
    ['A5', 0.5, 3, vel + 2, 0.6],
    ['C6', 0.5, 5, vel + 4, 0.6],
    // m.5–6 (4 beats)
    ...barEm(),
    ...barEm(),
    // m.7 (2 beats)
    ...slideOrB5(),
    ...(useThirds
      ? [
          [['F#5', 'A5'], 0.5, [2, 4], vel, 0.58],
          [['E5', 'G5'], 0.5, [1, 3], vel - 2, 0.58],
          [['D#5', 'F#5'], 0.5, [1, 3], vel + 2, 0.58],
        ]
      : [
          ['A5', 0.5, 4, vel, 0.62],
          ['G5', 0.5, 3, vel - 2, 0.62],
          ['F#5', 0.5, 2, vel + 2, 0.62],
        ]),
    // m.8a (1 beat)
    ['E5', 1, 2, vel + 2, 0.68],
  ];

  const lh = [
    ...buildAHeadLH(lhMode, lhVel),
    // m.4
    ...barMarchLH('A3', ['C4', 'E4'], lhVel + 2, lhMode, 5, [3, 1]),
    // m.5–6 (authentic hollow fifth Turkish drone E3 / B3-E4)
    ...barMarchLH('E3', ['B3', 'E4'], lhVel, lhMode, 5, [2, 1]),
    ...barMarchLH('E3', ['B3', 'E4'], lhVel, lhMode, 5, [2, 1]),
    // m.7
    ...(tier === 1
      ? [['E3', 1, 3, lhVel, 0.78], ['B2', 1, 5, lhVel, 0.78]]
      : tier === 2
        ? [['E3', 1, 3, lhVel, 0.72], ['B2', 1, 5, lhVel, 0.72]]
        : [
            ['E3', 0.5, 4, lhVel, 0.6],
            [['B3', 'E4'], 0.5, [2, 1], lhVel - 8, 0.52],
            ['B2', 0.5, 5, lhVel + 2, 0.6],
            ['B3', 0.5, 1, lhVel - 4, 0.55],
          ]),
    // m.8a
    ['E3', 1, 3, lhVel + 2, 0.68],
  ];

  return { rh, lh };
}

// ── Section B1: Epizod C-dur -> a-moll -> E (m. 8b–16a, 16 beats) ───────────

function buildB1({ tier = 4, vel = 88, lhVel = 74 } = {}) {
  const useThirds = tier >= 3;

  const phraseC = (withInnerVoice) =>
    useThirds
      ? [
          [['E5', 'G5'], 0.5, [3, 5], vel + 2, 0.58],
          [['E5', 'G5'], 0.5, [3, 5], vel + 2, 0.58],
          ...seq16(['A5', 'G5', 'F5', 'E5'], [5, 4, 3, 2], vel),
          ...(withInnerVoice
            ? [
                [['B4', 'D5'], 0.5, [2, 4], vel, 0.85],
                ['G4', 0.5, 1, vel - 8, 0.65],
              ]
            : [[['B4', 'D5'], 1, [2, 4], vel, 0.65]]),
        ]
      : [
          ['G5', 0.5, 4, vel + 2, 0.62],
          ['G5', 0.5, 4, vel + 2, 0.62],
          ...seq16(['A5', 'G5', 'F5', 'E5'], [5, 4, 3, 2], vel),
          ['D5', 1, 1, vel, 0.68],
        ];

  const phraseAm = (withInnerVoice) =>
    useThirds
      ? [
          [['C5', 'E5'], 0.5, [3, 5], vel + 2, 0.58],
          [['C5', 'E5'], 0.5, [3, 5], vel + 2, 0.58],
          ...seq16(['F5', 'E5', 'D5', 'C5'], [5, 4, 3, 2], vel),
          ...(withInnerVoice
            ? [
                [['G#4', 'B4'], 0.5, [2, 4], vel, 0.85],
                ['E4', 0.5, 1, vel - 8, 0.65],
              ]
            : [[['G#4', 'B4'], 1, [2, 4], vel, 0.65]]),
        ]
      : [
          ['E5', 0.5, 4, vel + 2, 0.62],
          ['E5', 0.5, 4, vel + 2, 0.62],
          ...seq16(['F5', 'E5', 'D5', 'C5'], [5, 4, 3, 2], vel),
          ['B4', 1, 1, vel, 0.68],
        ];

  const puC = () =>
    useThirds
      ? [[['C5', 'E5'], 0.5, [1, 3], vel, 0.58], [['D5', 'F5'], 0.5, [2, 4], vel + 2, 0.58]]
      : [['E5', 0.5, 2, vel, 0.62], ['F5', 0.5, 3, vel + 2, 0.62]];

  const puAm = () =>
    useThirds
      ? [[['A4', 'C5'], 0.5, [1, 3], vel, 0.58], [['B4', 'D5'], 0.5, [2, 4], vel + 2, 0.58]]
      : [['C5', 0.5, 2, vel, 0.62], ['D5', 0.5, 3, vel + 2, 0.62]];

  const rh = [
    ...puC(),
    ...phraseC(true),
    ...puC(),
    ...phraseC(false),
    ...puAm(),
    ...phraseAm(true),
    ...puAm(),
    ...phraseAm(false),
  ];

  const lhC = () =>
    tier === 2
      ? [['C3', 1, 5, lhVel, 0.72], ['E3', 1, 3, lhVel, 0.72]]
      : seq8(['C3', 'C4', 'E3', 'E4'], [5, 1, 5, 1], lhVel, 0.58);

  const lhAm = () =>
    tier === 2
      ? [['A2', 1, 5, lhVel, 0.72], ['C3', 1, 3, lhVel, 0.72]]
      : seq8(['A2', 'A3', 'C3', 'C4'], [5, 1, 5, 1], lhVel, 0.58);

  const lh = [
    R(1),
    ...lhC(),
    ['G3', 1, 2, lhVel, 0.68],
    R(1),
    ...lhC(),
    ['G3', 1, 2, lhVel, 0.68],
    R(1),
    ...lhAm(),
    ['E3', 1, 3, lhVel, 0.68],
    R(1),
    ...lhAm(),
    ['E3', 1, 3, lhVel + 2, 0.68],
  ];

  return { rh, lh };
}

// ── Section AEnd: Repryza A -> kadencja a-moll (m. 16b–24a, 16 or 17 beats) ─

function buildAEnd({ tier = 4, vel = 86, lhVel = 72, finalDur = 1 } = {}) {
  const lhMode = tier === 1 ? 't1' : tier === 2 ? 't2' : 'full';

  const trillB4 = () => {
    if (tier <= 2) return [['B4', 1, 2, vel + 2, 0.78]];
    if (tier === 3) return seq16(['B4', 'C5', 'A4', 'B4'], [2, 3, 1, 2], vel + 2, 0.88);
    if (tier === 4) return seq16(['C5', 'B4', 'A4', 'B4'], [3, 2, 1, 2], vel + 4, 0.88);
    // Tier 5: crisp 32nd-note classical trill + Nachschlag
    return seq(
      ['C5', 'B4', 'C5', 'B4', 'C5', 'B4', 'A4', 'B4'],
      0.125,
      [3, 2, 3, 2, 3, 2, 1, 2],
      vel + 4,
      0.92
    );
  };

  const rh = [
    ...buildAHeadRH(vel),
    // m.20 (sfp climax on C6)
    ['C6', 1, 5, Math.min(118, vel + 12), 0.78],
    ['A5', 0.5, 3, vel, 0.6],
    ['B5', 0.5, 4, vel + 2, 0.6],
    // m.21
    ...seq8(['C6', 'B5', 'A5', 'G#5'], [5, 4, 3, 2], vel, 0.6),
    // m.22
    ...seq8(['A5', 'E5', 'F5', 'D5'], [5, 2, 3, 1], vel, 0.6),
    // m.23
    ['C5', 1, 3, vel + 2, 0.8],
    ...trillB4(),
    // m.24a
    ['A4', finalDur, 1, vel + 4, finalDur > 1 ? 0.82 : 0.68],
  ];

  const lh = [
    ...buildAHeadLH(lhMode, lhVel),
    // m.20 (Mozart's dramatic augmented 6th: F3 / A3-D#4)
    ...(tier === 1
      ? [['F3', 2, 3, lhVel + 2, 0.82]]
      : barMarchLH('F3', ['A3', 'D#4'], lhVel + 6, lhMode, 5, [3, 1])),
    // m.21
    ...(tier <= 2
      ? [['E3', 1, 3, lhVel, 0.75], ['D3', 1, 4, lhVel, 0.75]]
      : [
          ['E3', 0.5, 5, lhVel, 0.6],
          [['A3', 'E4'], 0.5, [3, 1], lhVel - 6, 0.52],
          ['D3', 0.5, 5, lhVel, 0.6],
          [['F3', 'B3'], 0.5, [3, 1], lhVel - 6, 0.52],
        ]),
    // m.22
    ...(tier <= 2
      ? [['C3', 1, 4, lhVel, 0.75], ['D3', 1, 3, lhVel, 0.75]]
      : [
          ['C3', 0.5, 5, lhVel, 0.6],
          [['E3', 'A3'], 0.5, [3, 1], lhVel - 6, 0.52],
          ['D3', 0.5, 5, lhVel, 0.6],
          [['F3', 'B3'], 0.5, [3, 1], lhVel - 6, 0.52],
        ]),
    // m.23
    ...(tier === 1
      ? [['E3', 2, 2, lhVel + 2, 0.82]]
      : tier === 2
        ? [
            [['E3', 'A3'], 1, [4, 1], lhVel + 2, 0.72],
            [['E3', 'G#3'], 1, [4, 2], lhVel + 2, 0.72],
          ]
        : [
            [['E3', 'A3'], 0.5, [4, 1], lhVel + 2, 0.55],
            [['E3', 'A3'], 0.5, [4, 1], lhVel - 2, 0.55],
            [['E3', 'G#3'], 0.5, [4, 2], lhVel + 2, 0.55],
            [['E3', 'G#3'], 0.5, [4, 2], lhVel - 2, 0.55],
          ]),
    // m.24a
    [tier === 1 ? 'A2' : ['A2', 'A3'], finalDur, tier === 1 ? 5 : [5, 1], lhVel + 4, finalDur > 1 ? 0.82 : 0.68],
  ];

  return { rh, lh };
}

function buildB(opts) {
  const b1 = buildB1(opts);
  const aEnd = buildAEnd(opts);
  return { rh: [...b1.rh, ...aEnd.rh], lh: [...b1.lh, ...aEnd.lh] };
}

// ── Section C / F: Marsz janczarski, A-dur (m. 24b–32a, 16 or 17 beats) ─────

function buildC({ tier = 4, vel = 98, lhVel = 90, finalDur = 1 } = {}) {
  const lhMode = `t${tier}`;
  // Helper: single top note (T2), octaves on strong beats (T3), full octaves (T4–T5)
  const hit = (lo, dur, strong, fSingle, gate = 0.62) => {
    const [, hi] = oct(lo);
    if (tier === 2) return [hi, dur, fSingle, vel + (strong ? 4 : 0), gate];
    if (tier === 3 && !strong) return [hi, dur, fSingle, vel - 2, gate];
    return [oct(lo), dur, [1, 5], vel + (strong ? 6 : 0), gate];
  };

  const rh = [
    // m.24b pickup
    hit('A4', 0.5, false, 1),
    hit('B4', 0.5, false, 2),
    // m.25
    hit('C#5', 1, true, 3, 0.72),
    hit('A4', 0.5, false, 1),
    hit('B4', 0.5, false, 2),
    // m.26
    hit('C#5', 0.5, true, 3),
    hit('B4', 0.5, false, 2),
    hit('A4', 0.5, false, 1),
    hit('G#4', 0.5, false, 2),
    // m.27
    hit('F#4', 0.5, true, 1),
    hit('G#4', 0.5, false, 2),
    hit('A4', 0.5, false, 3),
    hit('B4', 0.5, false, 4),
    // m.28
    hit('G#4', 0.5, true, 3),
    hit('E4', 0.5, false, 1),
    hit('A4', 0.5, false, 2),
    hit('B4', 0.5, false, 3),
    // m.29
    hit('C#5', 1, true, 4, 0.72),
    hit('A4', 0.5, false, 1),
    hit('B4', 0.5, false, 2),
    // m.30
    hit('C#5', 0.5, true, 3),
    hit('B4', 0.5, false, 2),
    hit('A4', 0.5, false, 1),
    hit('G#4', 0.5, false, 2),
    // m.31
    hit('F#4', 0.5, true, 1),
    hit('B4', 0.5, false, 4),
    hit('G#4', 0.5, false, 2),
    hit('E4', 0.5, false, 1),
    // m.32a
    hit('A4', finalDur, true, 3, finalDur > 1 ? 0.85 : 0.7),
  ];

  const lh = [
    R(1),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_D, true, lhMode, lhVel),
    ...janissaryLH(JAN_DS, true, lhMode, lhVel + 2),
    ...janissaryLH(JAN_E, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_D, true, lhMode, lhVel),
    ...janissaryLH(JAN_E, true, lhMode, lhVel),
    ['A2', finalDur, 5, lhVel + 4, finalDur > 1 ? 0.85 : 0.7],
  ];

  return { rh, lh };
}

// ── Shared F# minor 16th-note Head (m. 32b–35 / m. 48b–51, 7 beats) ─────────
// Note: E# written as F and B# as C for uniform Casio LK-280 chromatic spelling.

function buildDHeadRH(vel) {
  return [
    // m.32b pickup
    ...seq16(['C#6', 'D6', 'C#6', 'B5'], [3, 4, 3, 2], vel),
    // m.33
    ...seq16(['A5', 'B5', 'A5', 'G#5', 'F#5', 'A5', 'G#5', 'F#5'], [1, 3, 2, 1, 2, 4, 3, 2], vel),
    // m.34
    ...seq16(['F5', 'F#5', 'G#5', 'F5', 'C#5', 'D#5', 'F5', 'C#5'], [1, 2, 3, 1, 2, 3, 4, 1], vel),
    // m.35
    ...seq16(['F#5', 'F5', 'F#5', 'G#5', 'A5', 'G#5', 'A5', 'B5'], [2, 1, 2, 3, 1, 2, 3, 4], vel),
  ];
}

function buildDHeadLH(lhVel) {
  return [
    R(1),
    ...barMarchLH('F#3', ['A3', 'C#4'], lhVel, 'full', 5, [3, 1]),
    ...barMarchLH('G#3', ['B3', 'C#4'], lhVel, 'full', 5, [2, 1]),
    ...barMarchLH('F#3', ['A3', 'C#4'], lhVel, 'full', 5, [3, 1]),
  ];
}

// ── Section D: Epizod fis-moll -> cis-moll (m. 32b–40a, 16 beats) ───────────

function buildD({ vel = 82, lhVel = 66 } = {}) {
  const rh = [
    ...buildDHeadRH(vel),
    // m.36
    ...seq16(['C#6', 'C6', 'C#6', 'C6', 'C#6', 'D6', 'C#6', 'B5'], [3, 2, 3, 2, 3, 4, 3, 2], vel + 2),
    // m.37
    ...seq16(['A5', 'B5', 'A5', 'G#5', 'F#5', 'A5', 'G#5', 'F#5'], [1, 3, 2, 1, 2, 4, 3, 2], vel),
    // m.38
    ...seq16(['E5', 'F#5', 'G#5', 'E5', 'C#5', 'D#5', 'E5', 'C#5'], [1, 2, 3, 1, 2, 3, 4, 1], vel),
    // m.39
    ...seq16(['D#5', 'E5', 'F#5', 'D#5', 'C5', 'C#5', 'D#5', 'C5'], [2, 3, 4, 2, 1, 2, 3, 1], vel),
    // m.40a
    ['C#5', 1, 2, vel + 2, 0.72],
  ];

  const lh = [
    ...buildDHeadLH(lhVel),
    // m.36 (E#3 = F3)
    ...barMarchLH('F3', ['G#3', 'C#4'], lhVel, 'full', 5, [3, 1]),
    // m.37
    ...barMarchLH('F#3', ['A3', 'C#4'], lhVel, 'full', 5, [3, 1]),
    // m.38
    ...barMarchLH('G#3', ['C#4', 'E4'], lhVel, 'full', 5, [3, 1]),
    // m.39
    ...barMarchLH('G#3', ['D#4', 'F#4'], lhVel, 'full', 5, [2, 1]),
    // m.40a
    [['C#4', 'E4'], 1, [3, 1], lhVel + 2, 0.72],
  ];

  return { rh, lh };
}

// ── Section E: Epizod A-dur i powrót fis-moll (m. 40b–56a, 32 beats) ────────

function buildE({ vel = 94, lhVel = 78 } = {}) {
  const scaleUp = () =>
    seq16(['A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'G#5', 'A5'], [1, 2, 3, 1, 2, 3, 4, 5], vel);
  const scaleDown = () =>
    seq16(['A5', 'G#5', 'F#5', 'E5', 'E5', 'D5', 'C#5', 'B4'], [5, 4, 3, 2, 4, 3, 2, 1], vel);
  const pickupE = () => seq16(['E5', 'D5', 'C#5', 'B4'], [5, 4, 3, 2], vel);
  const vp = vel - 12; // m.48b–56 returns to piano

  const rh = [
    // m.40b pickup (f)
    ...pickupE(),
    // m.41–43
    ...scaleUp(),
    ...scaleDown(),
    ...scaleUp(),
    // m.44
    ['A#5', 0.5, 4, vel + 4, 0.7],
    ['B5', 0.5, 5, vel + 4, 0.7],
    ...pickupE(),
    // m.45–46
    ...scaleUp(),
    ...scaleDown(),
    // m.47
    ...seq16(['C#5', 'E5', 'A4', 'C#5', 'B4', 'D5', 'G#4', 'B4'], [3, 5, 1, 3, 2, 4, 1, 2], vel),
    // m.48a (A4 cadence in A major)
    ['A4', 1, 1, vel + 4, 0.72],
    // m.48b–51 (p, return to F# minor)
    ...buildDHeadRH(vp),
    // m.52
    ...seq16(['C#6', 'C6', 'C#6', 'C6', 'C#6', 'C6', 'C#6', 'A#5'], [4, 3, 4, 3, 4, 3, 4, 2], vp + 2),
    // m.53
    ...seq16(['D6', 'C#6', 'D6', 'C#6', 'D6', 'C#6', 'D6', 'C#6'], [5, 4, 5, 4, 5, 4, 5, 4], vp + 4),
    // m.54
    ...seq16(['D6', 'C#6', 'B5', 'A5', 'G#5', 'A5', 'B5', 'G#5'], [5, 4, 3, 2, 1, 2, 3, 1], vp + 2),
    // m.55
    ...seq16(['A5', 'B5', 'C#6', 'F#5', 'F5', 'F#5', 'G#5', 'F5'], [2, 3, 5, 2, 1, 2, 3, 1], vp),
    // m.56a
    ['F#5', 1, 2, vp + 2, 0.72],
  ];

  const lhBarE42 = () => [
    ['B3', 0.5, 4, lhVel, 0.6],
    [['D4', 'E4'], 0.5, [2, 1], lhVel - 8, 0.52],
    ['G#3', 0.5, 5, lhVel, 0.6],
    [['D4', 'E4'], 0.5, [2, 1], lhVel - 8, 0.52],
  ];
  const lhp = lhVel - 12;

  const lh = [
    R(1),
    // m.41–43
    ...barMarchLH('A3', ['C#4', 'E4'], lhVel, 'full', 5, [3, 1]),
    ...lhBarE42(),
    ...barMarchLH('A3', ['C#4', 'E4'], lhVel, 'full', 5, [3, 1]),
    // m.44
    ...barMarchLH('E3', ['G#3', 'D4'], lhVel, 'full', 5, [3, 1]),
    // m.45–46
    ...barMarchLH('A3', ['C#4', 'E4'], lhVel, 'full', 5, [3, 1]),
    ...lhBarE42(),
    // m.47
    ...seq8(['A3', 'F#3', 'D3', 'E3'], [1, 2, 4, 3], lhVel, 0.65),
    // m.48a
    ['A2', 0.5, 5, lhVel + 2, 0.6],
    ['A3', 0.5, 1, lhVel, 0.6],
    // m.48b–51
    ...buildDHeadLH(lhp),
    // m.52 (chromatic descending inner voice G#3 -> G3 -> F#3)
    ['C#3', 0.5, 5, lhp + 2, 0.6],
    [['G#3', 'C#4'], 0.5, [2, 1], lhp - 4, 0.52],
    [['G3', 'C#4'], 0.5, [3, 1], lhp - 4, 0.52],
    [['F#3', 'C#4'], 0.5, [3, 1], lhp - 4, 0.52],
    // m.53–54
    ...barMarchLH('B2', ['F#3', 'B3'], lhp + 2, 'full', 5, [2, 1]),
    ...barMarchLH('B2', ['G#3', 'B3'], lhp + 2, 'full', 5, [2, 1]),
    // m.55
    ['C#3', 0.5, 5, lhp + 2, 0.6],
    [['F#3', 'A3'], 0.5, [2, 1], lhp - 6, 0.52],
    ['C#3', 0.5, 5, lhp + 2, 0.6],
    [['G#3', 'B3'], 0.5, [2, 1], lhp - 6, 0.52],
    // m.56a
    [['F#3', 'A3'], 1, [3, 1], lhp + 2, 0.72],
  ];

  return { rh, lh };
}

// ── Section I: Marsz A-dur — łamane oktawy (m. 88b–96a/97a, 16 beats) ───────

function buildI({ tier = 4, vel = 100, lhVel = 92, codaLead = false } = {}) {
  const lhMode = `t${tier}`;
  const bo = (lo) => brokenOct(lo, vel, 0.8);

  const rh = [
    // m.88b pickup
    ...bo('A4'),
    ...bo('B4'),
    // m.89
    ...bo('C#5'),
    R(0.5),
    ...bo('A4'),
    ...bo('B4'),
    // m.90
    ...bo('C#5'),
    ...bo('B4'),
    ...bo('A4'),
    ...bo('G#4'),
    // m.91
    ...bo('F#4'),
    ...bo('G#4'),
    ...bo('A4'),
    ...bo('B4'),
    // m.92
    ...bo('G#4'),
    ...bo('E4'),
    ...bo('A4'),
    ...bo('B4'),
    // m.93
    ...bo('C#5'),
    R(0.5),
    ...bo('A4'),
    ...bo('B4'),
    // m.94
    ...bo('C#5'),
    ...bo('B4'),
    ...bo('A4'),
    ...bo('G#4'),
    // m.95
    ...bo('F#4'),
    ...bo('B4'),
    ...bo('G#4'),
    ...bo('E4'),
    // m.96a (I1) or m.97a (I2)
    [oct('A4'), 1, [1, 5], vel + 4, 0.68],
  ];

  const lh = [
    R(1),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_D, true, lhMode, lhVel),
    ...janissaryLH(JAN_DS, true, lhMode, lhVel + 2),
    ...janissaryLH(JAN_E, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_D, true, lhMode, lhVel),
    ...janissaryLH(JAN_E, true, lhMode, lhVel),
    // m.97a launches directly into the rolled Janissary pulse of the Coda
    ...(codaLead ? janissaryLH(JAN_A, true, lhMode, lhVel + 2) : [['A2', 1, 5, lhVel + 2, 0.7]]),
  ];

  return { rh, lh };
}

// ── Section J: Koda, A-dur (m. 97b–128, split into J1 + J2 + J3 = 63 beats) ─

function codaFanfareBars(tier, vel, lhVel, variant) {
  const lhMode = `t${tier}`;
  const isT5 = tier >= 5;

  const rolledA = () =>
    isT5
      ? [
          ['C#5', 0.125, 1, vel - 4, 3.8],
          ['E5', 0.125, 2, vel - 2, 3.8],
          ['A5', 0.125, 4, vel, 3.8],
          ['C#6', 1.625, 5, Math.min(120, vel + 6), 0.88],
        ]
      : [[['C#5', 'E5', 'A5', 'C#6'], 2, [1, 2, 4, 5], vel + 4, 0.86]];

  const accChord = (grace, chord, fingers, dur, gate) =>
    isT5
      ? [
          [grace, 0.125, 5, vel, 0.72],
          [chord, dur - 0.125, fingers, Math.min(120, vel + 4), gate],
        ]
      : [[chord, dur, fingers, vel + 2, gate]];

  const rhHead = [
    ...rolledA(),
    ...rolledA(),
    ...seq16(['D6', 'C#6', 'B5', 'C#6', 'D6', 'C#6', 'B5', 'C#6'], [4, 3, 2, 3, 4, 3, 2, 3], vel),
    [['F#5', 'A5', 'D6'], 2, [1, 2, 5], vel + 4, 0.88],
  ];

  const rhTail =
    variant === 'first'
      ? [
          // m.102
          ...accChord('D6', ['E5', 'A5', 'C#6'], [1, 3, 4], 0.5, 0.58),
          ...accChord('D6', ['E5', 'A5', 'C#6'], [1, 3, 4], 0.5, 0.58),
          ...accChord('D6', ['E5', 'A5', 'C#6'], [1, 3, 4], 0.5, 0.58),
          ...accChord('D6', ['E5', 'A5', 'C#6'], [1, 3, 4], 0.5, 0.58),
          // m.103
          [['E5', 'G#5', 'B5'], 1.5, [1, 2, 4], vel + 2, 0.9],
          ['E6', 0.5, 5, Math.min(120, vel + 6), 0.82],
        ]
      : [
          // m.108 / m.121
          ...accChord('D6', ['E5', 'A5', 'C#6'], [1, 3, 4], 2, 0.88),
          // m.109 / m.122
          ...accChord('C#6', ['E5', 'G#5', 'B5'], [1, 2, 4], 0.5, 0.58),
          ...accChord('C#6', ['E5', 'G#5', 'B5'], [1, 2, 4], 0.5, 0.58),
          ...accChord('C#6', ['E5', 'G#5', 'B5'], [1, 2, 4], 0.5, 0.58),
          ...accChord('C#6', ['E5', 'G#5', 'B5'], [1, 2, 4], 0.5, 0.58),
        ];

  const lh = [
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_D, false, lhMode, lhVel),
    ...janissaryLH(JAN_A, false, lhMode, lhVel),
    ...janissaryLH(JAN_E, false, lhMode, lhVel),
  ];

  return { rh: [...rhHead, ...rhTail], lh };
}

function buildJ1({ tier = 4, vel = 100, lhVel = 92 } = {}) {
  const p1 = codaFanfareBars(tier, vel, lhVel, 'first');
  const p2 = codaFanfareBars(tier, vel, lhVel, 'second');
  return {
    rh: [
      // m.97b pickup (1 beat)
      [['C#5', 'C#6'], 0.75, [1, 5], vel + 4, 0.85],
      ['C#6', 0.25, 5, vel, 0.78],
      ...p1.rh,
      ...p2.rh,
    ],
    lh: [
      ['A3', 0.5, 1, lhVel - 12, 0.55],
      ['A3', 0.5, 1, lhVel - 14, 0.55],
      ...p1.lh,
      ...p2.lh,
    ],
  };
}

function buildJ2({ tier = 4, vel = 76, lhVel = 62 } = {}) {
  const isT5 = tier >= 5;
  const bellP = () =>
    isT5
      ? [
          ['E5', 0.125, 1, vel - 6, 2.2],
          ['A5', 0.125, 2, vel - 4, 2.2],
          ['C#6', 1.75, 4, vel + 2, 0.9],
        ]
      : [['C#6', 2, 4, vel, 0.9]];
  const accP = () =>
    isT5
      ? [['D6', 0.125, 5, vel + 2, 0.75], ['C#6', 0.375, 4, vel, 0.65]]
      : [['C#6', 0.5, 4, vel, 0.65]];

  const rh = [
    // m.110
    ['A5', 1, 2, vel, 0.82],
    ...(isT5
      ? [
          ['E5', 0.125, 1, vel - 6, 1.8],
          ['A5', 0.125, 2, vel - 4, 1.8],
          ['C#6', 0.5, 4, vel + 2, 0.85],
          ['C#6', 0.25, 4, vel - 2, 0.8],
        ]
      : [
          ['C#6', 0.75, 4, vel + 2, 0.85],
          ['C#6', 0.25, 4, vel - 2, 0.8],
        ]),
    // m.111–112
    ...bellP(),
    ...bellP(),
    // m.113
    ...seq16(['D6', 'C#6', 'B5', 'C#6', 'D6', 'C#6', 'B5', 'C#6'], [4, 3, 2, 3, 4, 3, 2, 3], vel),
    // m.114
    ['D6', 2, 5, vel + 2, 0.9],
    // m.115
    ...accP(),
    ...accP(),
    ...accP(),
    ...accP(),
    // m.116
    ['B5', 1.5, 3, vel, 0.9],
    ['E6', 0.5, 5, vel + 6, 0.85],
  ];

  const lh = [
    ...alberti16('A3', 'E4', 'C#4', 2, lhVel),
    ...alberti16('A3', 'E4', 'C#4', 2, lhVel),
    ...alberti16('A3', 'E4', 'C#4', 2, lhVel),
    ...alberti16('A3', 'E4', 'C#4', 2, lhVel),
    ...alberti16('A3', 'F#4', 'D4', 2, lhVel),
    ...alberti16('A3', 'E4', 'C#4', 2, lhVel),
    ...alberti16('E3', 'E4', 'G#3', 2, lhVel + 2),
  ];

  return { rh, lh };
}

function buildJ3({ tier = 4, vel = 104, lhVel = 96 } = {}) {
  const lhMode = `t${tier}`;
  const p2 = codaFanfareBars(tier, vel, lhVel, 'second');
  const fullA_RH = ['A4', 'C#5', 'E5', 'A5'];

  const rh = [
    ...p2.rh,
    // m.123
    [fullA_RH, 1.5, [1, 2, 3, 5], Math.min(120, vel + 8), 0.85],
    [oct('C#5'), 0.5, [1, 5], Math.min(120, vel + 6), 0.65],
    // m.124
    [oct('A4'), 1.5, [1, 5], Math.min(120, vel + 6), 0.85],
    [oct('E5'), 0.5, [1, 5], Math.min(120, vel + 8), 0.65],
    // m.125
    [oct('A4'), 1.5, [1, 5], Math.min(120, vel + 6), 0.85],
    [oct('C#5'), 0.5, [1, 5], Math.min(120, vel + 6), 0.65],
    // m.126
    [oct('A4'), 0.5, [1, 5], Math.min(120, vel + 6), 0.6],
    [oct('C#5'), 0.5, [1, 5], Math.min(120, vel + 6), 0.6],
    [oct('A4'), 0.5, [1, 5], Math.min(120, vel + 6), 0.6],
    [oct('E5'), 0.5, [1, 5], Math.min(120, vel + 8), 0.6],
    // m.127
    [oct('A4'), 1, [1, 5], Math.min(120, vel + 8), 0.62],
    [fullA_RH, 1, [1, 2, 3, 5], Math.min(120, vel + 10), 0.65],
    // m.128 (final resonant tonic chord)
    [fullA_RH, 2, [1, 2, 3, 5], Math.min(120, vel + 12), 0.82],
  ];

  const lh = [
    ...p2.lh,
    ...janissaryLH(JAN_A, false, lhMode, lhVel + 2),
    ...janissaryLH(JAN_A, false, lhMode, lhVel + 2),
    ...janissaryLH(JAN_A, false, lhMode, lhVel + 2),
    ...janissaryLH(JAN_A, true, lhMode, lhVel + 4),
    ...janissaryLH(JAN_A, true, lhMode, lhVel + 4),
    ['A2', 1, 5, Math.min(120, lhVel + 6), 0.62],
    [JAN_A, 1, [5, 4, 2, 1], Math.min(120, lhVel + 8), 0.65],
    [JAN_A, 2, [5, 4, 2, 1], Math.min(120, lhVel + 10), 0.82],
  ];

  return { rh, lh };
}

// ── Assemble Graded Tiers 1–5 ────────────────────────────────────────────────

const tier1 = assemble([
  { label: 'Temat A (a-moll)', ...buildA({ tier: 1, vel: 82, lhVel: 68 }) },
  { label: 'Temat A — kadencja (a-moll)', ...buildAEnd({ tier: 1, vel: 84, lhVel: 70, finalDur: 2 }) },
]);

const tier2 = assemble([
  { label: 'Temat A (a-moll)', ...buildA({ tier: 2, vel: 84, lhVel: 70 }) },
  { label: 'Sekcja C-dur i repryza A', ...buildB({ tier: 2, vel: 86, lhVel: 72 }) },
  { label: 'Marsz janczarski (A-dur)', ...buildC({ tier: 2, vel: 94, lhVel: 80, finalDur: 2 }) },
]);

const tier3 = assemble([
  { label: 'Temat A (a-moll)', ...buildA({ tier: 3, vel: 84, lhVel: 70 }) },
  { label: 'Sekcja C-dur i repryza A', ...buildB({ tier: 3, vel: 86, lhVel: 72 }) },
  { label: 'Marsz janczarski (A-dur)', ...buildC({ tier: 3, vel: 96, lhVel: 86 }) },
  { label: 'Epizod fis-moll', ...buildD({ vel: 82, lhVel: 66 }) },
  { label: 'Epizod A-dur i powrót fis-moll', ...buildE({ vel: 92, lhVel: 76 }) },
  { label: 'Powrót marsza A-dur', ...buildC({ tier: 3, vel: 98, lhVel: 88, finalDur: 2 }) },
]);

const tier4 = assemble([
  { label: 'Temat A (a-moll)', ...buildA({ tier: 4, vel: 84, lhVel: 70 }) },
  { label: 'Sekcja C-dur i repryza A', ...buildB({ tier: 4, vel: 88, lhVel: 74 }) },
  { label: 'Marsz janczarski (A-dur)', ...buildC({ tier: 4, vel: 98, lhVel: 90 }) },
  { label: 'Epizod fis-moll', ...buildD({ vel: 82, lhVel: 66 }) },
  { label: 'Epizod A-dur i powrót fis-moll', ...buildE({ vel: 94, lhVel: 78 }) },
  { label: 'Powrót marsza A-dur', ...buildC({ tier: 4, vel: 98, lhVel: 90 }) },
  { label: 'Repryza — Temat A (a-moll)', ...buildA({ tier: 4, vel: 82, lhVel: 68 }) },
  { label: 'Repryza — C-dur i a-moll', ...buildB({ tier: 4, vel: 88, lhVel: 74 }) },
  { label: 'Marsz A-dur (łamane oktawy)', ...buildI({ tier: 4, vel: 100, lhVel: 92, codaLead: true }) },
  { label: 'Koda — fanfara (A-dur)', ...buildJ1({ tier: 4, vel: 100, lhVel: 92 }) },
  { label: 'Koda — echo piano (Alberti)', ...buildJ2({ tier: 4, vel: 76, lhVel: 62 }) },
  { label: 'Finał (A-dur)', ...buildJ3({ tier: 4, vel: 104, lhVel: 96 }) },
]);

const tier5 = assemble([
  { label: 'Temat A (a-moll)', ...buildA({ tier: 5, vel: 84, lhVel: 70 }) },
  { ...buildA({ tier: 5, vel: 74, lhVel: 62 }) },
  { label: 'Sekcja C-dur i repryza A', ...buildB({ tier: 5, vel: 88, lhVel: 74 }) },
  { ...buildB({ tier: 5, vel: 92, lhVel: 76 }) },
  { label: 'Marsz janczarski (A-dur)', ...buildC({ tier: 5, vel: 100, lhVel: 92 }) },
  { ...buildC({ tier: 5, vel: 104, lhVel: 94 }) },
  { label: 'Epizod fis-moll', ...buildD({ vel: 84, lhVel: 68 }) },
  { ...buildD({ vel: 74, lhVel: 60 }) },
  { label: 'Epizod A-dur i powrót fis-moll', ...buildE({ vel: 96, lhVel: 80 }) },
  { ...buildE({ vel: 98, lhVel: 82 }) },
  { label: 'Powrót marsza A-dur', ...buildC({ tier: 5, vel: 102, lhVel: 94 }) },
  { ...buildC({ tier: 5, vel: 104, lhVel: 96 }) },
  { label: 'Repryza — Temat A (a-moll)', ...buildA({ tier: 5, vel: 80, lhVel: 66 }) },
  { label: 'Repryza — C-dur i a-moll', ...buildB({ tier: 5, vel: 90, lhVel: 76 }) },
  { label: 'Marsz A-dur (łamane oktawy)', ...buildI({ tier: 5, vel: 102, lhVel: 94, codaLead: false }) },
  { ...buildI({ tier: 5, vel: 104, lhVel: 96, codaLead: true }) },
  { label: 'Koda — fanfara (A-dur)', ...buildJ1({ tier: 5, vel: 102, lhVel: 94 }) },
  { label: 'Koda — echo piano (Alberti)', ...buildJ2({ tier: 5, vel: 76, lhVel: 62 }) },
  { label: 'Finał — fortissimo (A-dur)', ...buildJ3({ tier: 5, vel: 106, lhVel: 98 }) },
]);

export default {
  'marsz-turecki': {
    defaultTier: 2,
    tierBpms: { 1: 80, 2: 94, 3: 108, 4: 118, 5: 128 },
    tiers: {
      1: {
        bpm: 80,
        timeSignature: [2, 4],
        keySignature: 'a-moll',
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Spokojne wprowadzenie do słynnego tematu w a-moll wraz z kadencją końcową — pojedyncza linia prawej ręki i prosty bas na raz w każdym takcie.',
        ...tier1,
      },
      2: {
        bpm: 94,
        timeSignature: [2, 4],
        keySignature: 'a-moll',
        scope: 'fragment',
        scopeLabel: 'fragment',
        description:
          'Najbardziej rozpoznawalne części: temat a-moll, jasna sekcja C-dur, powrót tematu oraz triumfalny marsz A-dur w jednogłosie ze stabilnym akompaniamentem.',
        ...tier2,
      },
      3: {
        bpm: 108,
        timeSignature: [2, 4],
        keySignature: 'a-moll',
        scope: 'extended',
        scopeLabel: 'rozszerzony',
        description:
          'Rozszerzona forma z tercjami w prawej ręce, oktawami na mocnych częściach taktu, pełnym szesnastkowym epizodem w fis-moll i A-dur oraz powrotem marsza.',
        ...tier3,
      },
      4: {
        bpm: 118,
        timeSignature: [2, 4],
        keySignature: 'a-moll / A-dur',
        scope: 'full',
        scopeLabel: 'całość',
        description:
          'Pełne 128 taktów oryginału KV 331 (bez powtórek): pełne oktawy w marszu A-dur, epizody fis-moll i A-dur, repryza z łamanymi oktawami oraz kompletna koda z basem Albertiego.',
        ...tier4,
      },
      5: {
        bpm: 128,
        timeSignature: [2, 4],
        keySignature: 'a-moll / A-dur',
        scope: 'full',
        scopeLabel: 'całość · koncert',
        description:
          'Pełna wersja koncertowa (Urtext z klasycznymi repetycjami): podwójne przednutki, trzydziestodwójkowy tryl, arpeggiowane akordy janczarskie w lewej ręce, wirtuozowskie łamane oktawy i finałowa koda ff.',
        ...tier5,
      },
    },
  },
};
