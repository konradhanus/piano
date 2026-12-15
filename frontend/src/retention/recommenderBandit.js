/**
 * Smart "Next Up" Song Recommender (X-Algorithm Weighted Scoring + Category Diversity Penalty)
 * + Duolingo "Sleeping, Recovering Bandit" Re-Engagement Trigger Optimizer (KDD 2020).
 *
 * References:
 *  - twitter/the-algorithm & xai-org/x-algorithm (https://github.com/xai-org/x-algorithm)
 *  - jakemaz66/RecoveringSleepingBandit — Yancey & Settles, KDD 2020
 *  - davccavalcante/bayesdecide (Bayesian Multi-Armed Bandit)
 */

import { getMemoryStatus, getRustingSongs } from './fsrsEngine.js';
import { getZeigarnikHook } from './questEngine.js';

const RECOVERY_TAU_MS = 12 * 3600 * 1000; // 12h recovery half-window to prevent banner fatigue

/**
 * Estimate player's current comfort difficulty tier (1..4) from song history and Glicko-2 rating.
 */
export function estimateFlowDifficulty(songs = [], songScores = {}, glickoRating = 1200) {
  let weightedSum = 0;
  let weightTotal = 0;
  for (const s of songs) {
    const sc = songScores[s.id];
    if (!sc || !sc.plays) continue;
    const diff = s.difficulty || 1;
    const boost = sc.bestAccuracy >= 90 ? 0.45 : sc.bestAccuracy >= 78 ? 0.1 : -0.2;
    weightedSum += (diff + boost) * Math.min(4, sc.plays);
    weightTotal += Math.min(4, sc.plays);
  }
  const glickoDiff = Math.max(1, Math.min(4, 1 + (glickoRating - 950) / 340));
  if (weightTotal === 0) return Number(Math.min(2.2, glickoDiff).toFixed(2));
  const songDiff = weightedSum / weightTotal;
  return Number(Math.max(1, Math.min(4, songDiff * 0.7 + glickoDiff * 0.3)).toFixed(2));
}

/**
 * Rank top-K recommended songs using multi-signal weighted scoring (X-Algorithm pattern)
 * plus greedy Category Diversity Penalty so suggestions feel fresh and varied.
 */
export function rankRecommendedSongs(
  songs = [],
  {
    progress = {},
    fsrsCards = {},
    favorites = [],
    glickoRating = 1200,
    activeSongId = null,
    nowMs = Date.now(),
    limit = 3,
  } = {}
) {
  if (!songs || songs.length === 0) return [];
  const scores = progress?.songScores || {};
  const favSet = new Set(favorites || []);
  const targetDiff = estimateFlowDifficulty(songs, scores, glickoRating);

  const candidates = [];
  for (const song of songs) {
    if (song.id === activeSongId) continue;

    const sc = scores[song.id];
    const fsrsCard = fsrsCards[`song:${song.id}`];
    const mem = getMemoryStatus(fsrsCard, nowMs);
    const diff = song.difficulty || 1;

    // 1. FSRS Rusting signal (0..1)
    const fsrsUrgency = mem.retrievability !== null ? Math.max(0, 1 - mem.retrievability) : 0;

    // 2. Near-Miss signal (played before, close to 3★ or S rank)
    let nearMiss = 0;
    if (sc && sc.plays > 0) {
      if (sc.bestAccuracy >= 78 && sc.bestAccuracy < 95) nearMiss = 1.0;
      else if (sc.stars > 0 && sc.stars < 3) nearMiss = 0.72;
    }

    // 3. Flow Difficulty Fit (peaks right at targetDiff or slightly above)
    const diffDist = Math.abs(diff - targetDiff);
    const flowFit = Math.max(0, 1 - diffDist / 2.2);

    // 4. Favorites & Novelty signals
    const favBoost = favSet.has(song.id) ? 1 : 0;
    const novelty = !sc || !sc.plays ? 1 : 0;

    // 5. Recency Penalty (prevent spamming recently played song)
    let recencyPenalty = 0;
    if (sc?.lastPlayedAt) {
      const minsAgo = (nowMs - sc.lastPlayedAt) / 60_000;
      if (minsAgo < 30) recencyPenalty = 38;
      else if (minsAgo < 240) recencyPenalty = 18;
    }

    const rawScore =
      45 * fsrsUrgency +
      34 * nearMiss +
      24 * flowFit +
      14 * favBoost +
      12 * novelty -
      recencyPenalty;

    // Explainable user-facing reason tag
    let reason = 'Idealny poziom Flow';
    let badgeKind = 'flow';
    if (mem.status === 'critical' || mem.status === 'rusting') {
      reason = `Pamięć ${mem.percent}% — odśwież FSRS`;
      badgeKind = mem.status;
    } else if (nearMiss >= 0.9) {
      reason = `O włos od rangi S (${sc.bestAccuracy}%)`;
      badgeKind = 'nearmiss';
    } else if (nearMiss > 0) {
      reason = `Do zdobycia 3★ (masz ${sc.stars}/3)`;
      badgeKind = 'nearmiss';
    } else if (favBoost && novelty) {
      reason = 'Ulubiony — jeszcze niegrany';
      badgeKind = 'fav';
    } else if (novelty) {
      reason = 'Nowość dopasowana do Ciebie';
      badgeKind = 'new';
    }

    candidates.push({
      song,
      baseScore: Number(rawScore.toFixed(2)),
      reason,
      badgeKind,
      mem,
      sc,
    });
  }

  // Greedy selection with Category Diversity Penalty (-18 per already-picked category)
  const picked = [];
  const usedCats = new Map();
  const remaining = [...candidates];

  while (picked.length < limit && remaining.length > 0) {
    let bestIdx = 0;
    let bestAdj = -Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const c = remaining[i];
      const catCount = usedCats.get(c.song.category || 'Inne') || 0;
      const adjScore = c.baseScore - catCount * 18;
      if (adjScore > bestAdj) {
        bestAdj = adjScore;
        bestIdx = i;
      }
    }

    const chosen = remaining.splice(bestIdx, 1)[0];
    picked.push({ ...chosen, finalScore: Number(bestAdj.toFixed(2)) });
    const cat = chosen.song.category || 'Inne';
    usedCats.set(cat, (usedCats.get(cat) || 0) + 1);
  }

  return picked;
}

// --- Duolingo "Sleeping, Recovering Bandit" Re-Engagement Optimizer ---

export const BANDIT_ARMS = [
  'streak_risk',
  'fsrs_rust',
  'zeigarnik_quest',
  'near_miss_song',
  'storm_challenge',
  'daily_micro_goal',
];

export function createDefaultBanditState() {
  const arms = {};
  for (const id of BANDIT_ARMS) {
    arms[id] = { alpha: 1.5, beta: 1.5, lastShownAt: 0, shows: 0, clicks: 0 };
  }
  return { arms, totalShows: 0, notificationsEnabled: false };
}

/**
 * Compute Recovering UCB score for a bandit arm:
 *   score = (mean + exploration) * recoveryFactor(elapsed)
 * Recently shown arms are suppressed exponentially until they recover over ~12h.
 */
export function computeRecoveringArmScore(arm, totalShows = 0, nowMs = Date.now()) {
  const a = Math.max(0.5, arm?.alpha || 1.5);
  const b = Math.max(0.5, arm?.beta || 1.5);
  const mean = a / (a + b);
  const exploration = 0.28 * Math.sqrt(Math.log(totalShows + 2) / (a + b));

  let recovery = 1.0;
  if (arm?.lastShownAt > 0) {
    const elapsed = Math.max(0, nowMs - arm.lastShownAt);
    recovery = 1 - 0.85 * Math.exp(-elapsed / RECOVERY_TAU_MS);
  }

  return (mean + exploration) * recovery;
}

/**
 * Select the single highest-scoring "awake" (contextually eligible) re-engagement trigger.
 */
export function selectRecoveringBanditTrigger(
  banditState,
  { songs = [], progress = {}, fsrsCards = {}, mastery = {}, questsState = null, glicko = {} },
  nowMs = Date.now()
) {
  const state = banditState?.arms ? banditState : createDefaultBanditState();
  const habit = mastery?.habit || {};
  const rusting = getRustingSongs(songs, fsrsCards, nowMs, 1);
  const zeigarnik = getZeigarnikHook(questsState);
  const ranked = rankRecommendedSongs(songs, { progress, fsrsCards, glickoRating: glicko?.rating || 1200, nowMs, limit: 2 });
  const nearMissCand = ranked.find((r) => r.badgeKind === 'nearmiss');

  const eligible = [];

  if (habit.streakAtRisk && habit.currentStreak > 0) {
    const mins = Math.max(1, Math.ceil((habit.remainingTodaySec || 60) / 60));
    eligible.push({
      armId: 'streak_risk',
      tag: 'Ochrona serii',
      text: `Twój ${habit.currentStreak}-dniowy streak wygasa o północy! Zagraj jeszcze ${mins} min, żeby go uratować.`,
      ctaLabel: 'Graj teraz',
      action: { type: 'studio' },
    });
  }

  if (rusting.length > 0) {
    const top = rusting[0];
    eligible.push({
      armId: 'fsrs_rust',
      tag: 'Pamięć FSRS',
      text: `Utwór „${top.song.title}” spadł do ${top.mem.percent}% pamięci mięśniowej — odśwież go teraz, żeby nie wyparował z palców!`,
      ctaLabel: 'Odśwież utwór',
      action: { type: 'play_song', song: top.song },
    });
  }

  if (zeigarnik) {
    eligible.push({
      armId: 'zeigarnik_quest',
      tag: 'Misja dnia',
      text: zeigarnik.message,
      ctaLabel: 'Dokończ misję',
      action: { type: zeigarnik.quest.metric === 'trainerSolvedToday' ? 'course' : 'studio' },
    });
  }

  if (nearMissCand) {
    eligible.push({
      armId: 'near_miss_song',
      tag: 'O włos od rekordu',
      text: `W „${nearMissCand.song.title}” masz już ${nearMissCand.sc?.bestAccuracy || 80}% — dziś wpadną 3 gwiazdki i ranga S!`,
      ctaLabel: 'Pobij wynik',
      action: { type: 'play_song', song: nearMissCand.song },
    });
  }

  if (!habit.todayGoalMet) {
    const mins = Math.max(1, Math.ceil((habit.remainingTodaySec || 300) / 60));
    eligible.push({
      armId: 'daily_micro_goal',
      tag: 'Mikro-cel dnia',
      text: `Tylko ${mins} min aktywnej gry dzieli Cię od zaliczenia dzisiejszego celu i utrzymania siły nawyku.`,
      ctaLabel: 'Zacznij rozgrzewkę',
      action: { type: 'studio' },
    });
  }

  eligible.push({
    armId: 'storm_challenge',
    tag: 'Burza Akordów',
    text: `Szybkie 2 minuty Burzy Akordów (Twój ranking Glicko-2: ${Math.round(glicko?.rating || 1200)} ELO) na rozgrzanie palców?`,
    ctaLabel: 'Uruchom Burzę',
    action: { type: 'course' },
  });

  let best = eligible[0];
  let bestScore = -Infinity;
  for (const item of eligible) {
    const arm = state.arms[item.armId] || { alpha: 1.5, beta: 1.5, lastShownAt: 0 };
    const score = computeRecoveringArmScore(arm, state.totalShows || 0, nowMs);
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return { ...best, score: Number(bestScore.toFixed(4)) };
}

/**
 * Record user interaction (shown / clicked / dismissed) into the Recovering Bandit state.
 */
export function recordBanditFeedback(prevState, armId, outcome = 'shown', nowMs = Date.now()) {
  const base = prevState?.arms ? prevState : createDefaultBanditState();
  const prevArm = base.arms[armId] || { alpha: 1.5, beta: 1.5, lastShownAt: 0, shows: 0, clicks: 0 };
  const nextArm = { ...prevArm };

  if (outcome === 'shown') {
    nextArm.lastShownAt = nowMs;
    nextArm.shows = (nextArm.shows || 0) + 1;
  } else if (outcome === 'clicked') {
    nextArm.alpha = Number((nextArm.alpha + 1.0).toFixed(3));
    nextArm.clicks = (nextArm.clicks || 0) + 1;
    nextArm.lastShownAt = nowMs;
  } else if (outcome === 'dismissed') {
    nextArm.beta = Number((nextArm.beta + 0.6).toFixed(3));
    nextArm.lastShownAt = nowMs;
  }

  return {
    ...base,
    totalShows: (base.totalShows || 0) + (outcome === 'shown' ? 1 : 0),
    arms: { ...base.arms, [armId]: nextArm },
  };
}
