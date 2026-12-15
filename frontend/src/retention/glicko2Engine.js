/**
 * Exact Mark Glickman Glicko-2 Rating Algorithm + Lichess Puzzle Storm / Puzzle Streak Engine.
 *
 * References:
 *  - Mark E. Glickman (2012/2022), "Example of the Glicko-2 system"
 *  - lichess-org/lila PuzzleStreak.scala (https://github.com/lichess-org/lila)
 *  - animafps/glicko2.ts & mmai/glicko2js (https://github.com/animafps/glicko2.ts)
 */

const GLICKO2_SCALE = 173.7178;
const DEFAULT_TAU = 0.5;
const CONVERGENCE_EPS = 1e-6;

export function createDefaultGlickoState() {
  return {
    rating: 1200,
    rd: 220,
    volatility: 0.06,
    matches: 0,
    peakRating: 1200,
    stormBest: 0,
    streakBest: 0,
    lastDelta: 0,
  };
}

function g(phi) {
  return 1 / Math.sqrt(1 + (3 * phi * phi) / (Math.PI * Math.PI));
}

function expectedScore(mu, muJ, phiJ) {
  return 1 / (1 + Math.exp(-g(phiJ) * (mu - muJ)));
}

/**
 * Exact Mark Glickman Glicko-2 rating update for a player against one or more rated challenges.
 * @param {{ rating: number, rd: number, volatility: number }} player
 * @param {Array<{ rating: number, rd: number, score: number }>} matches score in [0, 1]
 * @param {number} tau system volatility constraint (default 0.5)
 */
export function updateGlicko2(player, matches = [], tau = DEFAULT_TAU) {
  const r = Number(player?.rating) || 1500;
  const rd = Math.max(30, Number(player?.rd) || 200);
  const sigma = Math.max(0.01, Number(player?.volatility) || 0.06);

  const mu = (r - 1500) / GLICKO2_SCALE;
  const phi = rd / GLICKO2_SCALE;

  if (!matches || matches.length === 0) {
    const phiStar = Math.sqrt(phi * phi + sigma * sigma);
    return {
      rating: r,
      rd: Math.min(350, phiStar * GLICKO2_SCALE),
      volatility: sigma,
      delta: 0,
    };
  }

  let invV = 0;
  let deltaSum = 0;

  for (const m of matches) {
    const muJ = (m.rating - 1500) / GLICKO2_SCALE;
    const phiJ = Math.max(30, m.rd || 80) / GLICKO2_SCALE;
    const gJ = g(phiJ);
    const eJ = expectedScore(mu, muJ, phiJ);
    invV += gJ * gJ * eJ * (1 - eJ);
    deltaSum += gJ * (m.score - eJ);
  }

  const v = 1 / Math.max(1e-9, invV);
  const delta = v * deltaSum;

  // Step 5: Determine new volatility sigma' via Illinois algorithm
  const a = Math.log(sigma * sigma);
  const f = (x) => {
    const ex = Math.exp(x);
    const num = ex * (delta * delta - phi * phi - v - ex);
    const den = 2 * Math.pow(phi * phi + v + ex, 2);
    return num / den - (x - a) / (tau * tau);
  };

  let A = a;
  let B;
  if (delta * delta > phi * phi + v) {
    B = Math.log(delta * delta - phi * phi - v);
  } else {
    let k = 1;
    while (f(a - k * tau) < 0 && k < 50) {
      k += 1;
    }
    B = a - k * tau;
  }

  let fA = f(A);
  let fB = f(B);
  let guard = 0;
  while (Math.abs(B - A) > CONVERGENCE_EPS && guard < 100) {
    guard += 1;
    const C = A + ((A - B) * fA) / (fB - fA);
    const fC = f(C);
    if (fC * fB <= 0) {
      A = B;
      fA = fB;
    } else {
      fA = fA * 0.5;
    }
    B = C;
    fB = fC;
  }

  const sigmaPrime = Math.exp(A / 2);
  const phiStar = Math.sqrt(phi * phi + sigmaPrime * sigmaPrime);
  const phiPrime = 1 / Math.sqrt(1 / (phiStar * phiStar) + 1 / v);
  const muPrime = mu + phiPrime * phiPrime * deltaSum;

  const nextRating = Math.max(600, Math.min(2800, GLICKO2_SCALE * muPrime + 1500));
  const nextRd = Math.max(35, Math.min(350, GLICKO2_SCALE * phiPrime));

  return {
    rating: Number(nextRating.toFixed(2)),
    rd: Number(nextRd.toFixed(2)),
    volatility: Number(sigmaPrime.toFixed(6)),
    delta: Math.round(nextRating - r),
  };
}

/**
 * Progressive Piano Challenge Bank (all notes inside F3..C5 MIDI 53..72 so playable on BOTH
 * physical Casio LK-280 and the clickable mini keyboard!).
 * Modeled after Lichess PuzzleStreak.scala rating buckets (950 -> 2000).
 */
export const PIANO_CHALLENGES = [
  // Bucket 1: Single white keys C4..C5 (920..1020)
  { id: 'n_60', kind: 'note', rating: 920, rd: 65, title: 'C4', notes: [60], hint: 'Środkowe C' },
  { id: 'n_62', kind: 'note', rating: 940, rd: 65, title: 'D4', notes: [62], hint: 'Między dwoma czarnymi' },
  { id: 'n_64', kind: 'note', rating: 950, rd: 65, title: 'E4', notes: [64], hint: 'Na prawo od 2 czarnych' },
  { id: 'n_65', kind: 'note', rating: 960, rd: 65, title: 'F4', notes: [65], hint: 'Na lewo od 3 czarnych' },
  { id: 'n_67', kind: 'note', rating: 970, rd: 65, title: 'G4', notes: [67], hint: 'Pierwsza luka w 3 czarnych' },
  { id: 'n_69', kind: 'note', rating: 990, rd: 65, title: 'A4', notes: [69], hint: 'Kamerton 440 Hz' },
  { id: 'n_71', kind: 'note', rating: 1010, rd: 65, title: 'H4', notes: [71], hint: 'Na prawo od 3 czarnych' },
  { id: 'n_72', kind: 'note', rating: 1020, rd: 65, title: 'C5', notes: [72], hint: 'Wyższe C' },

  // Bucket 2: Bass keys & black keys (1060..1190)
  { id: 'n_53', kind: 'note', rating: 1060, rd: 70, title: 'F3', notes: [53], hint: 'Niskie F (lewa ręka)' },
  { id: 'n_55', kind: 'note', rating: 1080, rd: 70, title: 'G3', notes: [55], hint: 'Niskie G (lewa ręka)' },
  { id: 'n_57', kind: 'note', rating: 1100, rd: 70, title: 'A3', notes: [57], hint: 'Niskie A (lewa ręka)' },
  { id: 'n_61', kind: 'note', rating: 1120, rd: 70, title: 'Cis4 / C#4', notes: [61], hint: 'Czarny klawisz nad C4' },
  { id: 'n_63', kind: 'note', rating: 1140, rd: 70, title: 'Dis4 / D#4', notes: [63], hint: 'Czarny klawisz nad D4' },
  { id: 'n_66', kind: 'note', rating: 1150, rd: 70, title: 'Fis4 / F#4', notes: [66], hint: 'Pierwszy z grupy 3 czarnych' },
  { id: 'n_68', kind: 'note', rating: 1170, rd: 70, title: 'Gis4 / G#4', notes: [68], hint: 'Środkowy z grupy 3 czarnych' },
  { id: 'n_70', kind: 'note', rating: 1190, rd: 70, title: 'B4 / Bb4', notes: [70], hint: 'Ostatni z grupy 3 czarnych' },

  // Bucket 3: Core diatonic triads (1240..1380)
  { id: 'ch_C', kind: 'chord', rating: 1240, rd: 75, title: 'C-dur (C)', notes: [60, 64, 67], hint: 'C4 + E4 + G4' },
  { id: 'ch_Am', kind: 'chord', rating: 1270, rd: 75, title: 'a-moll (Am)', notes: [57, 60, 64], hint: 'A3 + C4 + E4' },
  { id: 'ch_F', kind: 'chord', rating: 1300, rd: 75, title: 'F-dur (F)', notes: [53, 57, 60], hint: 'F3 + A3 + C4' },
  { id: 'ch_G', kind: 'chord', rating: 1320, rd: 75, title: 'G-dur (G)', notes: [55, 59, 62], hint: 'G3 + H3 + D4' },
  { id: 'ch_Dm', kind: 'chord', rating: 1350, rd: 75, title: 'd-moll (Dm)', notes: [62, 65, 69], hint: 'D4 + F4 + A4' },
  { id: 'ch_Em', kind: 'chord', rating: 1380, rd: 75, title: 'e-moll (Em)', notes: [64, 67, 71], hint: 'E4 + G4 + H4' },

  // Bucket 4: Sharp & flat triads (1440..1600)
  { id: 'ch_D', kind: 'chord', rating: 1440, rd: 80, title: 'D-dur (D)', notes: [62, 66, 69], hint: 'D4 + Fis4 + A4' },
  { id: 'ch_A', kind: 'chord', rating: 1480, rd: 80, title: 'A-dur (A)', notes: [57, 61, 64], hint: 'A3 + Cis4 + E4' },
  { id: 'ch_E', kind: 'chord', rating: 1520, rd: 80, title: 'E-dur (E)', notes: [64, 68, 71], hint: 'E4 + Gis4 + H4' },
  { id: 'ch_Bm', kind: 'chord', rating: 1560, rd: 80, title: 'h-moll (Bm)', notes: [59, 62, 66], hint: 'H3 + D4 + Fis4' },
  { id: 'ch_Bb', kind: 'chord', rating: 1600, rd: 80, title: 'B-dur (Bb)', notes: [58, 62, 65], hint: 'B3 + D4 + F4' },

  // Bucket 5: Inversions & 7th chords (1660..1820)
  { id: 'ch_C_inv1', kind: 'chord', rating: 1660, rd: 85, title: 'C-dur (I przewrót C/E)', notes: [64, 67, 72], hint: 'E4 + G4 + C5' },
  { id: 'ch_G7', kind: 'chord', rating: 1700, rd: 85, title: 'G7 (septymowy)', notes: [55, 59, 62, 65], hint: 'G3 + H3 + D4 + F4' },
  { id: 'ch_Cmaj7', kind: 'chord', rating: 1740, rd: 85, title: 'Cmaj7', notes: [60, 64, 67, 71], hint: 'C4 + E4 + G4 + H4' },
  { id: 'ch_Am7', kind: 'chord', rating: 1780, rd: 85, title: 'Am7', notes: [57, 60, 64, 67], hint: 'A3 + C4 + E4 + G4' },
  { id: 'ch_Dm7', kind: 'chord', rating: 1820, rd: 85, title: 'Dm7', notes: [62, 65, 69, 72], hint: 'D4 + F4 + A4 + C5' },

  // Bucket 6: Jazz, diminished, augmented & sus4 (1880..2040)
  { id: 'ch_Fmaj7', kind: 'chord', rating: 1880, rd: 90, title: 'Fmaj7', notes: [53, 57, 60, 64], hint: 'F3 + A3 + C4 + E4' },
  { id: 'ch_D7', kind: 'chord', rating: 1920, rd: 90, title: 'D7', notes: [62, 66, 69, 72], hint: 'D4 + Fis4 + A4 + C5' },
  { id: 'ch_Gsus4', kind: 'chord', rating: 1960, rd: 90, title: 'Gsus4', notes: [55, 60, 62], hint: 'G3 + C4 + D4' },
  { id: 'ch_Cdim', kind: 'chord', rating: 2000, rd: 90, title: 'Cdim (zmniejszony)', notes: [60, 63, 66], hint: 'C4 + Dis4 + Fis4' },
  { id: 'ch_Caug', kind: 'chord', rating: 2040, rd: 90, title: 'Caug (zwiększony)', notes: [60, 64, 68], hint: 'C4 + E4 + Gis4' },
];

// Progressive rating targets inspired by Lichess PuzzleStreak.scala buckets
export const STORM_RATING_LADDER = [
  950, 980, 1020, 1080, 1140, 1200, 1260, 1320, 1380, 1450, 1520, 1600, 1680, 1760, 1840, 1920, 2000,
];

/**
 * Pick the challenge closest to a target Glicko-2 rating (for Lichess-style Storm / Streak ladder).
 */
export function pickChallengeForRating(targetRating, prevId = null, rng = Math.random) {
  const pool = PIANO_CHALLENGES.filter((c) => c.id !== prevId);
  const scored = pool.map((c) => ({
    challenge: c,
    dist: Math.abs(c.rating - targetRating) + rng() * 55,
  }));
  scored.sort((a, b) => a.dist - b.dist);
  const top = scored.slice(0, Math.min(3, scored.length));
  return top[Math.floor(rng() * top.length)].challenge;
}

/**
 * Get target rating for step index (0, 1, 2...) in Piano Storm or Piano Streak.
 */
export function getLadderTargetRating(stepIndex) {
  const idx = Math.max(0, Math.min(STORM_RATING_LADDER.length - 1, Math.floor(stepIndex / 2)));
  return STORM_RATING_LADDER[idx];
}

/**
 * Human-readable pianist Glicko-2 tier title.
 */
export function getGlickoTier(rating = 1200) {
  if (rating >= 1900) return { title: 'Arcymistrz Akordów', color: '#ffd166' };
  if (rating >= 1650) return { title: 'Wirtuoz Harmonii', color: '#e2b47c' };
  if (rating >= 1400) return { title: 'Pianista Koncertowy', color: '#78c996' };
  if (rating >= 1150) return { title: 'Adept Klawiatury', color: '#72b5c4' };
  return { title: 'Odkrywca Klawiszy', color: '#a8b3c7' };
}
