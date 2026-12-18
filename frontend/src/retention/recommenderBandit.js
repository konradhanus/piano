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
    const diff = sc.lastTier || s.tier || s.difficulty || 1;
    const boost = sc.bestAccuracy >= 90 ? 0.5 : sc.bestAccuracy >= 78 ? 0.12 : -0.22;
    weightedSum += (diff + boost) * Math.min(4, sc.plays);
    weightTotal += Math.min(4, sc.plays);
  }
  const glickoDiff = Math.max(1, Math.min(5, 1 + (glickoRating - 900) / 300));
  if (weightTotal === 0) return Number(Math.min(2.2, glickoDiff).toFixed(2));
  const songDiff = weightedSum / weightTotal;
  return Number(Math.max(1, Math.min(5, songDiff * 0.72 + glickoDiff * 0.28)).toFixed(2));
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

const POST_SESSION_DIFF_LABELS = {
  1: 'Łatwy',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
  5: 'Mistrzowski',
};

/**
 * Curate the bottom horizontal carousel on the Session Completion screen.
 * Blends:
 *  - Joy / Frequent songs (favorites, frequently played, high practice time, rewatched reels)
 *  - Tailored Fresh Proposals (similar genre/era vibe, FSRS refresh, near-miss, flow-matched discovery)
 *
 * Returns `{ items, counts }` where each item is ready to render as a compact carousel card.
 */
export function buildPostSessionCarousel(
  songs = [],
  {
    activeSong = null,
    progress = {},
    fsrsCards = {},
    favorites = [],
    songPracticeSeconds = {},
    reelsSongStats = {},
    glickoRating = 1200,
    mode = 'mix', // 'mix' | 'favorites' | 'discover'
    limit = 14,
    nowMs = Date.now(),
  } = {}
) {
  if (!Array.isArray(songs) || songs.length === 0) {
    return { items: [], counts: { mix: 0, favorites: 0, discover: 0 } };
  }

  const activeId = activeSong?.id || null;
  const scores = progress?.songScores || {};
  const favSet = new Set(favorites || []);

  const toCard = (song, { reason, tone, pool, scoreVal = 0 }) => {
    const sc = scores[song.id] || null;
    const pracSec = Math.max(0, Math.floor(Number(songPracticeSeconds?.[song.id]) || 0));
    const diff = song.difficulty || 1;
    return {
      song,
      reason,
      tone,
      pool,
      score: Number(scoreVal.toFixed(2)),
      isFavorite: favSet.has(song.id),
      plays: sc?.plays || 0,
      practiceSec: pracSec,
      bestGrade: sc?.bestGrade || null,
      bestAccuracy: sc?.bestAccuracy ?? null,
      stars: sc?.stars || 0,
      difficultyLabel: POST_SESSION_DIFF_LABELS[diff] || 'Podstawowy',
    };
  };

  // 1. Joy & Frequently Played pool (favorites + high plays / practiced time / reels rewatches)
  const joyPool = [];
  for (const song of songs) {
    if (song.id === activeId) continue;
    const isFav = favSet.has(song.id);
    const sc = scores[song.id] || null;
    const plays = sc?.plays || 0;
    const pracSec = Math.max(0, Math.floor(Number(songPracticeSeconds?.[song.id]) || 0));
    const reelStat = reelsSongStats?.[song.id] || null;
    const rewatches = reelStat?.rewatches || 0;
    const likedInReels = Boolean(reelStat?.liked);

    if (!isFav && plays < 1 && pracSec < 30 && rewatches < 1 && !likedInReels) {
      continue;
    }

    const joyScore =
      (isFav ? 64 : 0) +
      Math.min(52, plays * 14) +
      Math.min(36, pracSec / 18) +
      Math.min(20, rewatches * 8) +
      (likedInReels ? 16 : 0) +
      ((sc?.bestAccuracy || 0) >= 88 ? 8 : 0);

    let reason = '↺ Ostatnio grany';
    let tone = 'steel';
    if (isFav && plays >= 2) {
      reason = '★ Ulubiony · często grany';
      tone = 'brass';
    } else if (isFav) {
      reason = '★ Ulubiony';
      tone = 'brass';
    } else if (plays >= 2 || pracSec >= 90) {
      reason = '↺ Często grany';
      tone = 'steel';
    } else if ((sc?.bestAccuracy || 0) >= 88) {
      reason = '♫ Lubisz grać';
      tone = 'sage';
    }

    joyPool.push(toCard(song, { reason, tone, pool: 'joy', scoreVal: joyScore }));
  }
  joyPool.sort((a, b) => b.score - a.score);

  // 2. Smart Proposals & Discovery pool (X-Algorithm ranker + vibe similarity to just-finished song)
  const ranked = rankRecommendedSongs(songs, {
    progress,
    fsrsCards,
    favorites,
    glickoRating,
    activeSongId: activeId,
    nowMs,
    limit: Math.max(28, limit * 2),
  });

  const activeGenre = activeSong?.genre || activeSong?.category || null;
  const activeDecade = activeSong?.decade || null;
  const activeArtist = activeSong?.artist || null;

  const proposalPool = [];
  const proposalSeen = new Set();

  // First harvest similar-vibe unplayed/different songs to the one user just enjoyed
  const similarVibe = [];
  if (activeSong) {
    for (const song of songs) {
      if (song.id === activeId) continue;
      const sc = scores[song.id] || null;
      const sameArtist = activeArtist && song.artist === activeArtist;
      const sameGenre = activeGenre && (song.genre === activeGenre || song.category === activeGenre);
      const sameDecade = activeDecade && song.decade === activeDecade;
      const diffDelta = Math.abs((song.difficulty || 1) - (activeSong.difficulty || 1));
      if (!sameArtist && !sameGenre && !sameDecade) continue;

      const vibeScore =
        (sameArtist ? 34 : 0) +
        (sameGenre ? 22 : 0) +
        (sameDecade ? 12 : 0) +
        (diffDelta <= 1 ? 14 : 0) +
        (!sc?.plays ? 12 : -8);
      similarVibe.push(
        toCard(song, {
          reason: sameArtist ? 'Ten sam wykonawca' : 'Podobny klimat',
          tone: 'steel',
          pool: 'proposal',
          scoreVal: vibeScore,
        })
      );
    }
    similarVibe.sort((a, b) => b.score - a.score);
  }

  for (const r of ranked) {
    if (proposalSeen.has(r.song.id)) continue;
    proposalSeen.add(r.song.id);

    let reason = 'Propozycja dla Ciebie';
    let tone = 'sage';
    if (r.badgeKind === 'critical' || r.badgeKind === 'rusting') {
      reason = 'Odśwież pamięć';
      tone = 'brass';
    } else if (r.badgeKind === 'nearmiss') {
      reason =
        r.sc?.bestAccuracy >= 88
          ? `O włos od S (${r.sc.bestAccuracy}%)`
          : r.sc?.bestAccuracy >= 78
          ? `Popraw wynik (${r.sc.bestAccuracy}%)`
          : 'Po 3 gwiazdki';
      tone = 'sage';
    } else if (
      activeGenre &&
      (r.song.genre === activeGenre || r.song.category === activeGenre) &&
      !r.sc?.plays
    ) {
      reason = 'Podobny klimat';
      tone = 'steel';
    } else if (r.badgeKind === 'new') {
      reason = 'Nowa propozycja';
      tone = 'sage';
    } else if (r.badgeKind === 'fav') {
      reason = '★ Ulubiony do odkrycia';
      tone = 'brass';
    } else {
      reason = 'Idealny poziom';
      tone = 'muted';
    }

    proposalPool.push(toCard(r.song, { reason, tone, pool: 'proposal', scoreVal: r.finalScore }));
  }

  // Splice top 2–3 similar vibe picks near front of proposals if not already there
  let insertedVibe = 0;
  for (const v of similarVibe) {
    if (insertedVibe >= 3) break;
    if (proposalSeen.has(v.song.id)) continue;
    proposalSeen.add(v.song.id);
    proposalPool.splice(Math.min(1 + insertedVibe * 2, proposalPool.length), 0, v);
    insertedVibe += 1;
  }

  // Strictly fresh discovery list (prefer unplayed or non-favorite varied songs)
  const discoverPool = proposalPool.filter((item) => !item.isFavorite || item.plays === 0);
  const finalDiscover = discoverPool.length >= 4 ? discoverPool : proposalPool;

  // Build balanced interleaved mix: shows BOTH joy/frequent songs AND fresh proposals immediately
  const mixList = [];
  const usedMix = new Set();
  let ji = 0;
  let pi = 0;

  const pushUnique = (item) => {
    if (!item || usedMix.has(item.song.id)) return false;
    usedMix.add(item.song.id);
    mixList.push(item);
    return true;
  };

  while (mixList.length < limit && (ji < joyPool.length || pi < proposalPool.length)) {
    // Pattern: 1 joy, 1 proposal, 1 joy, 2 proposals ... so first 4 visible cards balance 2 joy + 2 proposals
    const slot = mixList.length;
    const preferJoy = slot === 0 || slot === 2 || (slot > 3 && slot % 3 === 0);

    if (preferJoy && ji < joyPool.length) {
      while (ji < joyPool.length && !pushUnique(joyPool[ji++])) {
        // advance past duplicates
      }
    } else if (pi < proposalPool.length) {
      while (pi < proposalPool.length && !pushUnique(proposalPool[pi++])) {
        // advance past duplicates
      }
    } else if (ji < joyPool.length) {
      while (ji < joyPool.length && !pushUnique(joyPool[ji++])) {
        // advance past duplicates
      }
    }
  }

  let items = mixList.slice(0, limit);
  if (mode === 'favorites') {
    items = joyPool.slice(0, limit);
  } else if (mode === 'discover') {
    items = finalDiscover.slice(0, limit);
  }

  return {
    items,
    counts: {
      mix: Math.min(limit, mixList.length),
      favorites: joyPool.length,
      discover: Math.min(limit, finalDiscover.length),
    },
  };
}
