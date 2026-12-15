/**
 * FSRS-4.5 / FSRS-5 DSR (Difficulty, Stability, Retrievability) Spaced Repetition Engine
 * with Duolingo Half-Life Regression (HLR) memory-decay indicators.
 *
 * References:
 *  - open-spaced-repetition/ts-fsrs (https://github.com/open-spaced-repetition/ts-fsrs)
 *  - duolingo/halflife-regression (https://github.com/duolingo/halflife-regression)
 *
 * Pure, deterministic, zero-dependency implementation designed for client-side piano learning:
 * tracks memory stability of songs, course lessons, individual piano keys, and chords.
 */

export const Rating = Object.freeze({
  Again: 1,
  Hard: 2,
  Good: 3,
  Easy: 4,
});

// Standard FSRS-4.5 default parameter vector (17 weights)
export const DEFAULT_FSRS_WEIGHTS = Object.freeze([
  0.4072, // w0: initial stability for Again
  1.1829, // w1: initial stability for Hard
  3.1262, // w2: initial stability for Good
  15.4722, // w3: initial stability for Easy
  7.2102, // w4: initial difficulty mean
  0.5316, // w5: initial difficulty grade slope
  1.0651, // w6: difficulty update step
  0.0234, // w7: difficulty mean reversion weight
  1.616, // w8: recall stability exponential gain
  0.1544, // w9: stability damping exponent
  1.0824, // w10: retrievability gain factor
  1.9813, // w11: lapse stability base
  0.0953, // w12: lapse difficulty exponent
  0.2975, // w13: lapse stability exponent
  2.2042, // w14: lapse retrievability exponent
  0.2407, // w15: hard review penalty multiplier
  2.9466, // w16: easy review bonus multiplier
]);

export const FSRS_DECAY = -0.5;
export const FSRS_FACTOR = 19 / 81; // Guarantees R(S, S) === 0.90 exactly
export const DEFAULT_REQUEST_RETENTION = 0.9;
const MS_PER_DAY = 86_400_000;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Create a brand-new FSRS memory card.
 */
export function createFsrsCard(id, kind = 'song') {
  return {
    id,
    kind, // 'song' | 'lesson' | 'note' | 'chord'
    state: 'new', // 'new' | 'learning' | 'review' | 'relearning'
    stability: 0,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    lastReview: null, // epoch ms
    due: null, // epoch ms
    lastGrade: null,
  };
}

/**
 * Compute current memory Retrievability R(t, S) in [0, 1] using FSRS power-law decay:
 *   R(t, S) = (1 + (19/81) * (t / S))^(-0.5)
 */
export function getRetrievability(card, nowMs = Date.now()) {
  if (!card || card.state === 'new' || !card.lastReview || !(card.stability > 0)) {
    return null;
  }
  const elapsedDays = Math.max(0, (nowMs - card.lastReview) / MS_PER_DAY);
  if (elapsedDays <= 0) return 1.0;
  const r = Math.pow(1 + (FSRS_FACTOR * elapsedDays) / card.stability, FSRS_DECAY);
  return clamp(r, 0.01, 1.0);
}

/**
 * Memory half-life in days (time until R drops to 50%, comparable to Duolingo HLR).
 */
export function getHalfLifeDays(card) {
  if (!card || !(card.stability > 0)) return 0;
  // Solve (1 + FACTOR * t / S)^(-0.5) = 0.5 -> 1 + FACTOR * t / S = 4 -> t = 3 * S / FACTOR
  return (3 * card.stability) / FSRS_FACTOR;
}

/**
 * Compute optimal next review interval in days for a target retention rate.
 */
export function nextIntervalDays(stability, requestRetention = DEFAULT_REQUEST_RETENTION) {
  const s = Math.max(0.1, stability);
  const r = clamp(requestRetention, 0.7, 0.98);
  const rawDays = (s / FSRS_FACTOR) * (Math.pow(r, 1 / FSRS_DECAY) - 1);
  return clamp(rawDays, 0.25, 365);
}

function initDifficulty(grade, w = DEFAULT_FSRS_WEIGHTS) {
  return clamp(w[4] - Math.exp(w[5] * (grade - 1)) + 1, 1.0, 10.0);
}

function initStability(grade, w = DEFAULT_FSRS_WEIGHTS) {
  return Math.max(0.1, w[clamp(grade, 1, 4) - 1]);
}

function nextDifficulty(d, grade, w = DEFAULT_FSRS_WEIGHTS) {
  const d0Easy = initDifficulty(Rating.Easy, w);
  const nextD = d - w[6] * (grade - 3);
  const meanReverted = w[7] * d0Easy + (1 - w[7]) * nextD;
  return clamp(meanReverted, 1.0, 10.0);
}

function nextRecallStability(d, s, r, grade, w = DEFAULT_FSRS_WEIGHTS) {
  const hardPenalty = grade === Rating.Hard ? w[15] : 1.0;
  const easyBonus = grade === Rating.Easy ? w[16] : 1.0;
  const inc =
    Math.exp(w[8]) *
    (11 - d) *
    Math.pow(Math.max(0.1, s), -w[9]) *
    (Math.exp(w[10] * (1 - r)) - 1) *
    hardPenalty *
    easyBonus;
  return Math.max(0.1, s * (1 + inc));
}

function nextForgetStability(d, s, r, w = DEFAULT_FSRS_WEIGHTS) {
  const lapseS =
    w[11] *
    Math.pow(d, -w[12]) *
    (Math.pow(Math.max(0.1, s) + 1, w[13]) - 1) *
    Math.exp(w[14] * (1 - r));
  return clamp(lapseS, 0.1, Math.max(0.1, s));
}

/**
 * Apply an FSRS review to a card and return the updated immutable card + scheduling metadata.
 */
export function reviewCard(prevCard, grade, nowMs = Date.now(), options = {}) {
  const w = options.weights || DEFAULT_FSRS_WEIGHTS;
  const targetR = options.requestRetention || DEFAULT_REQUEST_RETENTION;
  const g = clamp(Math.round(grade), Rating.Again, Rating.Easy);
  const card = prevCard ? { ...prevCard } : createFsrsCard(options.id || 'item', options.kind || 'song');

  let stability;
  let difficulty;
  let state;
  let lapses = card.lapses || 0;
  const reps = (card.reps || 0) + 1;

  if (card.state === 'new' || !card.lastReview || !(card.stability > 0)) {
    stability = initStability(g, w);
    difficulty = initDifficulty(g, w);
    state = g === Rating.Again ? 'learning' : 'review';
    if (g === Rating.Again) lapses += 1;
  } else {
    const r = getRetrievability(card, nowMs) ?? 0.9;
    difficulty = nextDifficulty(card.difficulty, g, w);
    if (g === Rating.Again) {
      stability = nextForgetStability(difficulty, card.stability, r, w);
      lapses += 1;
      state = 'relearning';
    } else {
      stability = nextRecallStability(difficulty, card.stability, r, g, w);
      state = 'review';
    }
  }

  const intervalDays = g === Rating.Again ? Math.min(0.5, nextIntervalDays(stability, targetR)) : nextIntervalDays(stability, targetR);
  const due = nowMs + Math.round(intervalDays * MS_PER_DAY);

  const updated = {
    ...card,
    state,
    stability: Number(stability.toFixed(3)),
    difficulty: Number(difficulty.toFixed(3)),
    reps,
    lapses,
    lastReview: nowMs,
    due,
    lastGrade: g,
  };

  return {
    card: updated,
    intervalDays: Number(intervalDays.toFixed(2)),
    retrievability: 1.0,
    halfLifeDays: Number(getHalfLifeDays(updated).toFixed(2)),
  };
}

/**
 * Map Studio song/lesson practice performance to an FSRS grade (1..4).
 */
export function gradeFromPractice({ accuracy = 0, tempoScale = 1.0, mode = 'wait' }) {
  if (accuracy < 65) return Rating.Again;
  if (accuracy < 83) return Rating.Hard;
  if (accuracy >= 95 && tempoScale >= 0.9 && mode !== 'demo') return Rating.Easy;
  return Rating.Good;
}

/**
 * Map Interactive Note/Chord Trainer outcome to an FSRS grade (1..4).
 */
export function gradeFromTrainer({ correct, usedHint = false, responseMs = 2000 }) {
  if (!correct) return Rating.Again;
  if (usedHint || responseMs > 4200) return Rating.Hard;
  if (responseMs < 1600) return Rating.Easy;
  return Rating.Good;
}

/**
 * Classify a card's current memory freshness for UI badges and "Rusting Songs" shelves.
 */
export function getMemoryStatus(card, nowMs = Date.now()) {
  if (!card || card.state === 'new' || !card.lastReview) {
    return { status: 'new', retrievability: null, percent: null, dueInDays: null, label: 'Nowy' };
  }
  const r = getRetrievability(card, nowMs);
  const pct = Math.round(r * 100);
  const dueInDays = card.due ? (card.due - nowMs) / MS_PER_DAY : 0;

  if (r < 0.68 || dueInDays < -2) {
    return { status: 'critical', retrievability: r, percent: pct, dueInDays, label: 'Pilna powtórka' };
  }
  if (r < 0.88 || dueInDays <= 0) {
    return { status: 'rusting', retrievability: r, percent: pct, dueInDays, label: 'Rdzewieje' };
  }
  return { status: 'fresh', retrievability: r, percent: pct, dueInDays, label: 'Świeży' };
}

/**
 * Return practiced songs that need refreshing (R < 0.88 or overdue), sorted by urgency.
 */
export function getRustingSongs(songs, fsrsCards = {}, nowMs = Date.now(), limit = 6) {
  const items = [];
  for (const song of songs || []) {
    const card = fsrsCards[`song:${song.id}`];
    if (!card || card.state === 'new') continue;
    const mem = getMemoryStatus(card, nowMs);
    if (mem.status === 'critical' || mem.status === 'rusting') {
      items.push({ song, card, mem });
    }
  }
  items.sort((a, b) => (a.mem.retrievability ?? 1) - (b.mem.retrievability ?? 1));
  return items.slice(0, limit);
}

/**
 * Select the highest-value next trainer item (note or chord) using FSRS spacing:
 *  1. Prioritize due/rusting cards (lowest retrievability first)
 *  2. Mix in unseen items so the user expands mastery organically
 *  3. Otherwise reinforce the lowest-stability / lowest-R seen item
 * Never picks the exact same item twice in a row when alternatives exist.
 */
export function selectNextTrainerItem(items, fsrsCards = {}, keyPrefix = 'note:', prevKey = null, nowMs = Date.now()) {
  if (!items || items.length === 0) return null;

  const candidates = items.map((item) => {
    const itemId = typeof item === 'object' ? item.symbol || item.id : String(item);
    const fullKey = `${keyPrefix}${itemId}`;
    const card = fsrsCards[fullKey];
    const mem = getMemoryStatus(card, nowMs);
    return { item, itemId, fullKey, card, mem };
  });

  const pool = candidates.length > 1 ? candidates.filter((c) => c.fullKey !== prevKey) : candidates;

  // 1. Overdue / rusting / lapsed items (highest retention impact)
  const urgent = pool
    .filter((c) => c.mem.status === 'critical' || c.mem.status === 'rusting' || c.card?.state === 'relearning' || c.card?.state === 'learning')
    .sort((a, b) => {
      const ra = a.mem.retrievability ?? 0;
      const rb = b.mem.retrievability ?? 0;
      return ra - rb;
    });

  if (urgent.length > 0) {
    return { ...urgent[0], reason: urgent[0].card?.lapses > 0 ? 'Powtórka po błędzie' : 'Powtórka FSRS' };
  }

  // 2. Introduce unseen material smoothly
  const unseen = pool.filter((c) => c.mem.status === 'new');
  if (unseen.length > 0) {
    return { ...unseen[0], reason: 'Nowy materiał' };
  }

  // 3. All fresh: pick the one closest to decaying (lowest retrievability, tie-break by lowest stability)
  pool.sort((a, b) => {
    const diffR = (a.mem.retrievability ?? 1) - (b.mem.retrievability ?? 1);
    if (Math.abs(diffR) > 0.01) return diffR;
    return (a.card?.stability ?? 0) - (b.card?.stability ?? 0);
  });
  return { ...pool[0], reason: 'Utrwalanie FSRS' };
}

/**
 * Count how many cards matching a given prefix are currently due or rusting.
 */
export function countDueCards(fsrsCards = {}, prefix = '', nowMs = Date.now()) {
  let count = 0;
  for (const [key, card] of Object.entries(fsrsCards)) {
    if (prefix && !key.startsWith(prefix)) continue;
    const mem = getMemoryStatus(card, nowMs);
    if (mem.status === 'critical' || mem.status === 'rusting') count += 1;
  }
  return count;
}
