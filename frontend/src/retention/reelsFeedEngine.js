/**
 * TikTok Monolith + Instagram Reels Multi-Stage Infinite-Scroll Recommendation Engine.
 *
 * Implements a real 3-stage short-form discovery funnel tailored for Piano Studio:
 *  1. Real-Time Online Feature Updates (Monolith pattern):
 *     - Watch Time & Completion Rate (dwellMs / songDuration) — King of Signals
 *     - Rewatch / Loop count (+1.55 + loop bonus)
 *     - Fast Skip penalty (< 2.4s dwell -> negative implicit signal)
 *     - Explicit High-Intent signals: Save/Favorite (+2.3), Launch in Studio (+3.2), Not Interested (-2.6)
 *     - Expirable embeddings (21-day half-life exponential decay)
 *  2. Exploration vs. Exploitation (75% Exploitation / 25% Variable-Reward Exploration):
 *     - Every 4th slot injects a high-novelty Discovery / Wildcard song from under-explored genres/eras
 *     - If user lingers or replays an exploratory slot, live taste vector shifts immediately for next batch
 *  3. Post-Processing Diversity Constraints:
 *     - Sliding window prevents same artist within 4 cards and discourages back-to-back identical genres
 *     - Seamless infinite wrap across all 202+ songs without crashing or running dry
 */

import { getMemoryStatus } from './fsrsEngine.js';
import { estimateFlowDifficulty } from './recommenderBandit.js';

export const REELS_PROFILE_STORAGE_KEY = 'klawisz_reels_profile_v1';

const EMBEDDING_DECAY_DAYS = 21;
const MIN_AFFINITY = -6;
const MAX_AFFINITY = 16;

// Universal cold-start hooks so first 4–6 cards immediately hook new users before personal signals accumulate
const ICONIC_HOOK_IDS = new Set([
  'mancini-rozowa-pantera',
  'grechuta-dni-ktorych-nie-znamy',
  'jeden-osiem-l-jak-zapomniec',
  'zimmer-interstellar',
  'tiersen-comptine-amelia',
  'yiruma-river-flows-in-you',
  'williams-harry-potter',
  'williams-marsz-imperialny',
  'rota-ojciec-chrzestny',
  'queen-bohemian-rhapsody',
  'lennon-imagine',
  'cohen-hallelujah',
  'coldplay-clocks',
  'aha-take-on-me',
  'europe-final-countdown',
  'perfect-autobiografia',
  'lady-pank-zawsze-tam-gdzie-ty',
  'myslovitz-dlugosc-dzwieku',
  'sanah-szampan',
  'podsiadlo-malomiasteczkowy',
  'kortez-zostan',
  'fur-elise',
  'chopin-waltz-am',
  'hes-a-pirate-easy',
]);

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function getTempoBucket(bpm = 100) {
  if (bpm < 92) return 'slow';
  if (bpm <= 124) return 'medium';
  return 'upbeat';
}

export function createDefaultReelsProfile(nowMs = Date.now()) {
  return {
    genreAffinity: {},
    artistAffinity: {},
    decadeAffinity: {},
    tempoAffinity: { slow: 0, medium: 0, upbeat: 0 },
    difficultyAffinity: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    songStats: {},
    totalInteractions: 0,
    totalWatchMs: 0,
    lastUpdatedAt: nowMs,
  };
}

export function loadReelsProfile() {
  const fallback = createDefaultReelsProfile();
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(REELS_PROFILE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      genreAffinity: { ...(parsed?.genreAffinity || {}) },
      artistAffinity: { ...(parsed?.artistAffinity || {}) },
      decadeAffinity: { ...(parsed?.decadeAffinity || {}) },
      tempoAffinity: { ...fallback.tempoAffinity, ...(parsed?.tempoAffinity || {}) },
      difficultyAffinity: { ...fallback.difficultyAffinity, ...(parsed?.difficultyAffinity || {}) },
      songStats: { ...(parsed?.songStats || {}) },
    };
  } catch {
    return fallback;
  }
}

export function saveReelsProfile(profile) {
  if (typeof localStorage === 'undefined') return;
  try {
    // Cap songStats to 300 most recent entries to keep localStorage lightweight
    const rawStats = profile?.songStats || {};
    const keys = Object.keys(rawStats);
    let prunedStats = rawStats;
    if (keys.length > 300) {
      keys.sort((a, b) => (rawStats[b]?.lastSeenAt || 0) - (rawStats[a]?.lastSeenAt || 0));
      prunedStats = {};
      for (const k of keys.slice(0, 300)) prunedStats[k] = rawStats[k];
    }
    localStorage.setItem(
      REELS_PROFILE_STORAGE_KEY,
      JSON.stringify({ ...profile, songStats: prunedStats })
    );
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Monolith expirable embeddings: gently decay stale preferences over time so taste stays current.
 */
export function applyProfileDecay(profile, nowMs = Date.now()) {
  const base = profile?.genreAffinity ? profile : createDefaultReelsProfile(nowMs);
  const elapsedMs = Math.max(0, nowMs - (base.lastUpdatedAt || nowMs));
  const elapsedDays = elapsedMs / (24 * 3600 * 1000);
  if (elapsedDays < 0.25) return base;

  const factor = Math.exp(-elapsedDays / EMBEDDING_DECAY_DAYS);
  const decayMap = (obj) => {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      const next = Number((v * factor).toFixed(3));
      if (Math.abs(next) >= 0.02) out[k] = next;
    }
    return out;
  };

  return {
    ...base,
    genreAffinity: decayMap(base.genreAffinity),
    artistAffinity: decayMap(base.artistAffinity),
    decadeAffinity: decayMap(base.decadeAffinity),
    tempoAffinity: {
      slow: Number(((base.tempoAffinity?.slow || 0) * factor).toFixed(3)),
      medium: Number(((base.tempoAffinity?.medium || 0) * factor).toFixed(3)),
      upbeat: Number(((base.tempoAffinity?.upbeat || 0) * factor).toFixed(3)),
    },
    difficultyAffinity: {
      1: Number(((base.difficultyAffinity?.[1] || 0) * factor).toFixed(3)),
      2: Number(((base.difficultyAffinity?.[2] || 0) * factor).toFixed(3)),
      3: Number(((base.difficultyAffinity?.[3] || 0) * factor).toFixed(3)),
      4: Number(((base.difficultyAffinity?.[4] || 0) * factor).toFixed(3)),
    },
    lastUpdatedAt: nowMs,
  };
}

function addWeight(map, key, delta) {
  if (!key) return map;
  const prev = Number(map[key]) || 0;
  return { ...map, [key]: Number(clamp(prev + delta, MIN_AFFINITY, MAX_AFFINITY).toFixed(3)) };
}

/**
 * Real-Time Online Feature Update (TikTok Monolith / Reels streaming signal ingestion).
 *
 * Supported event types:
 *  - 'dwell': { dwellMs, durationMs, loops }
 *  - 'favorite': { added: boolean }
 *  - 'play_in_studio': {}
 *  - 'not_interested': {}
 */
export function recordReelSignal(prevProfile, song, event, nowMs = Date.now()) {
  if (!song || !song.id || !event?.type) return prevProfile || createDefaultReelsProfile(nowMs);
  const base = applyProfileDecay(prevProfile, nowMs);

  const genre = song.genre || song.category || 'Klasyka';
  const artist = song.artist || 'Nieznany';
  const decade = song.decade || 'Klasyka i tradycja';
  const tempo = getTempoBucket(song.bpm || 100);
  const diff = Math.max(1, Math.min(4, Number(song.difficulty) || 2));

  const prevSongStat = base.songStats[song.id] || {
    impressions: 0,
    totalDwellMs: 0,
    maxCompletion: 0,
    completions: 0,
    rewatches: 0,
    fastSkips: 0,
    lastSeenAt: 0,
    dismissedUntil: 0,
  };
  const nextSongStat = { ...prevSongStat, lastSeenAt: nowMs };

  let genreDelta = 0;
  let artistDelta = 0;
  let decadeDelta = 0;
  let tempoDelta = 0;
  let diffDelta = 0;
  let extraWatchMs = 0;

  if (event.type === 'dwell') {
    const dwellMs = Math.max(0, Number(event.dwellMs) || 0);
    const durationMs = Math.max(4000, Number(event.durationMs) || (song.duration || 20) * 1000);
    const loops = Math.max(0, Number(event.loops) || 0);
    const completion = Math.min(3.0, dwellMs / durationMs);

    nextSongStat.impressions += 1;
    nextSongStat.totalDwellMs += Math.round(dwellMs);
    nextSongStat.maxCompletion = Number(Math.max(nextSongStat.maxCompletion, Math.min(1, completion)).toFixed(3));
    extraWatchMs = Math.round(dwellMs);

    if (dwellMs < 2400 && completion < 0.16 && loops === 0) {
      // Fast Skip (negative implicit signal)
      nextSongStat.fastSkips += 1;
      genreDelta = -0.38;
      artistDelta = -0.52;
      decadeDelta = -0.25;
      tempoDelta = -0.18;
      diffDelta = -0.1;
    } else if (completion >= 0.9 || loops >= 1) {
      // Full Completion / Rewatch (King of Signals!)
      nextSongStat.completions += 1;
      nextSongStat.rewatches += loops;
      const rewatchBonus = Math.min(1.6, loops * 0.55);
      genreDelta = 1.45 + rewatchBonus;
      artistDelta = 1.7 + rewatchBonus;
      decadeDelta = 0.95 + rewatchBonus * 0.5;
      tempoDelta = 0.65;
      diffDelta = 0.45;
    } else if (completion >= 0.45 || dwellMs >= 8500) {
      // Engaged Watch
      genreDelta = 0.78;
      artistDelta = 0.9;
      decadeDelta = 0.52;
      tempoDelta = 0.36;
      diffDelta = 0.25;
    } else if (dwellMs >= 2400) {
      // Mild curiosity linger
      genreDelta = 0.18;
      artistDelta = 0.2;
      decadeDelta = 0.12;
      tempoDelta = 0.08;
    }
  } else if (event.type === 'favorite') {
    const mult = event.added ? 1 : -0.35;
    genreDelta = 2.2 * mult;
    artistDelta = 2.6 * mult;
    decadeDelta = 1.2 * mult;
    tempoDelta = 0.7 * mult;
    diffDelta = 0.4 * mult;
    if (event.added) nextSongStat.dismissedUntil = 0;
  } else if (event.type === 'play_in_studio') {
    // Highest-intent utility signal (piano equivalent of Instagram DM Share + Save)
    genreDelta = 3.0;
    artistDelta = 3.2;
    decadeDelta = 1.6;
    tempoDelta = 0.9;
    diffDelta = 0.8;
    nextSongStat.dismissedUntil = 0;
  } else if (event.type === 'not_interested') {
    genreDelta = -1.6;
    artistDelta = -2.4;
    decadeDelta = -0.8;
    tempoDelta = -0.4;
    nextSongStat.fastSkips += 2;
    nextSongStat.dismissedUntil = nowMs + 7 * 24 * 3600 * 1000;
  }

  return {
    ...base,
    genreAffinity: addWeight(base.genreAffinity, genre, genreDelta),
    artistAffinity: addWeight(base.artistAffinity, artist, artistDelta),
    decadeAffinity: addWeight(base.decadeAffinity, decade, decadeDelta),
    tempoAffinity: addWeight(base.tempoAffinity, tempo, tempoDelta),
    difficultyAffinity: addWeight(base.difficultyAffinity, String(diff), diffDelta),
    songStats: {
      ...base.songStats,
      [song.id]: nextSongStat,
    },
    totalInteractions: (base.totalInteractions || 0) + 1,
    totalWatchMs: (base.totalWatchMs || 0) + extraWatchMs,
    lastUpdatedAt: nowMs,
  };
}

/**
 * Blend persistent Reels profile with implicit library history (favorites, practiced songs, time spent)
 * so cold-start users immediately feel personalized recommendations.
 */
function buildEffectiveTaste(profile, songs, { favorites = [], songScores = {}, songPracticeSeconds = {} }) {
  const genre = { ...(profile?.genreAffinity || {}) };
  const artist = { ...(profile?.artistAffinity || {}) };
  const decade = { ...(profile?.decadeAffinity || {}) };
  const tempo = { ...(profile?.tempoAffinity || {}) };
  const diff = { ...(profile?.difficultyAffinity || {}) };

  const favSet = new Set(favorites || []);

  for (const s of songs) {
    const g = s.genre || s.category || 'Klasyka';
    const a = s.artist || '';
    const d = s.decade || 'Klasyka i tradycja';
    const t = getTempoBucket(s.bpm || 100);
    const sc = songScores[s.id];
    const sec = Number(songPracticeSeconds[s.id]) || 0;

    let boost = 0;
    if (favSet.has(s.id)) boost += 1.45;
    if (sc?.plays > 0) boost += Math.min(2.0, 0.55 * sc.plays);
    if (sec >= 30) boost += Math.min(1.8, sec / 180);

    if (boost > 0) {
      genre[g] = clamp((genre[g] || 0) + boost * 0.7, MIN_AFFINITY, MAX_AFFINITY);
      artist[a] = clamp((artist[a] || 0) + boost * 0.9, MIN_AFFINITY, MAX_AFFINITY);
      decade[d] = clamp((decade[d] || 0) + boost * 0.45, MIN_AFFINITY, MAX_AFFINITY);
      tempo[t] = clamp((tempo[t] || 0) + boost * 0.25, MIN_AFFINITY, MAX_AFFINITY);
      diff[String(s.difficulty || 2)] = clamp(
        (diff[String(s.difficulty || 2)] || 0) + boost * 0.2,
        MIN_AFFINITY,
        MAX_AFFINITY
      );
    }
  }

  return { genre, artist, decade, tempo, diff };
}

/**
 * Deterministic lightweight hash in [0, 1) for reproducible yet varied tie-breaking / exploration jitter.
 */
function jitter01(seedStr) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/**
 * Generate the next infinite-scroll batch of Reels cards using the 3-stage TikTok/Instagram funnel:
 *  - Stage 1: Multi-task relevance scoring (Taste Affinity + Flow + FSRS + Near-Miss + Favorites + Popularity Prior)
 *  - Stage 2: 75% Exploitation / 25% Exploration (Wildcard slot every 4th card, or 100% in 'discover' mode)
 *  - Stage 3: Post-processing diversity constraints (no repeated artist within 4 cards, genre freshness)
 */
export function generateReelsBatch(
  songs = [],
  {
    profile = null,
    progress = {},
    fsrsCards = {},
    favorites = [],
    songPracticeSeconds = {},
    glickoRating = 1200,
    feedMode = 'for_you', // 'for_you' | 'favorites' | 'discover'
    excludeIds = [],
    recentHistory = [], // last few { genre, artist, decade } already in feed
    startIndex = 0,
    batchSize = 8,
    nowMs = Date.now(),
    sessionSeed = 1,
  } = {}
) {
  if (!songs || songs.length === 0) return [];

  const activeProfile = applyProfileDecay(profile, nowMs);
  const songScores = progress?.songScores || {};
  const favSet = new Set(favorites || []);
  const targetDiff = estimateFlowDifficulty(songs, songScores, glickoRating);
  const taste = buildEffectiveTaste(activeProfile, songs, {
    favorites,
    songScores,
    songPracticeSeconds,
  });

  // Candidate pool: exclude already-queued IDs; if full catalog was exhausted, gracefully wrap keeping last 12 out
  let excluded = new Set(excludeIds);
  let pool = songs.filter((s) => !excluded.has(s.id));
  if (pool.length < Math.min(batchSize, songs.length)) {
    const recentTail = new Set(excludeIds.slice(-12));
    pool = songs.filter((s) => !recentTail.has(s.id));
    if (pool.length === 0) pool = [...songs];
  }

  // If user chose "Ulubione" feed and actually has favorites, prioritize them + close neighbors
  const hasFavs = favSet.size > 0;

  // Stage 1: Score every candidate song for both Exploitation and Exploration
  const scored = pool.map((song) => {
    const genre = song.genre || song.category || 'Klasyka';
    const artist = song.artist || '';
    const decade = song.decade || 'Klasyka i tradycja';
    const tempo = getTempoBucket(song.bpm || 100);
    const diff = song.difficulty || 2;

    const sc = songScores[song.id];
    const fsrsCard = fsrsCards[`song:${song.id}`];
    const mem = getMemoryStatus(fsrsCard, nowMs);
    const stat = activeProfile.songStats[song.id] || {};
    const practicedSec = Number(songPracticeSeconds[song.id]) || 0;
    const isFav = favSet.has(song.id);

    // 1. Two-Tower Taste Dot Product
    const gAff = taste.genre[genre] || 0;
    const aAff = taste.artist[artist] || 0;
    const dAff = taste.decade[decade] || 0;
    const tAff = taste.tempo[tempo] || 0;
    const dfAff = taste.difficultyAffinity?.[String(diff)] || taste.diff[String(diff)] || 0;
    const tasteScore =
      gAff * 4.4 + aAff * 3.8 + dAff * 2.2 + tAff * 1.4 + dfAff * 1.1;

    // 2. Skill Flow Fit (Glicko-2 + play history)
    const diffDist = Math.abs(diff - targetDiff);
    const flowFit = Math.max(0, 1 - diffDist / 2.2) * 16;

    // 3. FSRS Spaced-Repetition Urgency
    const fsrsUrgency =
      mem.retrievability !== null && mem.retrievability < 0.85
        ? (1 - mem.retrievability) * 26
        : 0;

    // 4. Zeigarnik Near-Miss / Invested-Time Hook
    let nearMiss = 0;
    if (sc && sc.plays > 0 && (sc.stars < 3 || sc.bestAccuracy < 94)) {
      nearMiss = 15;
    } else if (practicedSec > 20 && (!sc || sc.stars < 3)) {
      nearMiss = 11;
    }

    // 5. Favorites & Cold-Start Icon Prior
    const favBoost = isFav ? (feedMode === 'favorites' ? 36 : 12) : 0;
    const iconPrior = ICONIC_HOOK_IDS.has(song.id) ? 9.5 : 0;

    // 6. Recency Cooldown & Not-Interested / Fast-Skip Suppression
    let penalty = 0;
    if (stat.dismissedUntil && stat.dismissedUntil > nowMs) {
      penalty += 140;
    }
    if (stat.lastSeenAt) {
      const minsAgo = (nowMs - stat.lastSeenAt) / 60_000;
      if (minsAgo < 8) penalty += 48;
      else if (minsAgo < 60) penalty += 22;
      else if (minsAgo < 360) penalty += 8;
    }
    if (stat.fastSkips > 0) {
      penalty += Math.min(42, stat.fastSkips * 14);
    }

    const noise = jitter01(`${sessionSeed}:${startIndex}:${song.id}`) * 5.5;

    const exploitScore =
      tasteScore + flowFit + fsrsUrgency + nearMiss + favBoost + iconPrior + noise - penalty;

    // Exploration / Wildcard score: favors unheard songs, under-explored genres, iconic surprises, playable range
    const impressions = stat.impressions || 0;
    const noveltyBonus = impressions === 0 ? 22 : Math.max(0, 12 - impressions * 6);
    const underExploredGenre = gAff <= 0.3 ? 11 : 0;
    const notPracticedYet = !sc?.plays && practicedSec === 0 ? 10 : 0;
    const exploreNoise = jitter01(`exp:${sessionSeed}:${startIndex}:${song.id}`) * 14;
    const exploreScore =
      noveltyBonus + underExploredGenre + notPracticedYet + flowFit * 0.75 + iconPrior * 0.65 + exploreNoise - penalty;

    return {
      song,
      genre,
      artist,
      decade,
      mem,
      sc,
      isFav,
      practicedSec,
      exploitScore,
      exploreScore,
      tasteScore,
      fsrsUrgency,
      nearMiss,
    };
  });

  // Stage 2 & 3: Slot-by-slot greedy selection with 75/25 Exploitation/Exploration & Diversity Constraints
  const picked = [];
  const remaining = [...scored];
  const windowTrack = [...recentHistory.slice(-6)];

  for (let slot = 0; slot < batchSize && remaining.length > 0; slot++) {
    const globalSlot = startIndex + slot;
    const isExploreSlot =
      feedMode === 'discover' || (feedMode === 'for_you' && globalSlot > 0 && globalSlot % 4 === 3);

    let bestIdx = 0;
    let bestScore = -Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const c = remaining[i];
      let score = isExploreSlot ? c.exploreScore : c.exploitScore;

      // Diversity post-processing over sliding window
      const last1 = windowTrack[windowTrack.length - 1];
      const last4 = windowTrack.slice(-4);

      if (last4.some((h) => h.artist && h.artist === c.artist)) {
        score -= 58;
      }
      if (last1 && last1.genre === c.genre) {
        score -= 26;
      } else if (last4.filter((h) => h.genre === c.genre).length >= 2) {
        score -= 14;
      }
      if (last4.filter((h) => h.decade === c.decade).length >= 2) {
        score -= 9;
      }

      if (feedMode === 'favorites' && hasFavs && !c.isFav && c.tasteScore <= 0) {
        score -= 20;
      }

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const chosen = remaining.splice(bestIdx, 1)[0];
    windowTrack.push({
      genre: chosen.genre,
      artist: chosen.artist,
      decade: chosen.decade,
    });

    // Transparent, calm editorial reason caption
    let reason = `Dla Ciebie · ${chosen.genre}`;
    let slotKind = isExploreSlot ? 'explore' : 'exploit';

    if (isExploreSlot) {
      reason = `Odkrycie dla Ciebie · ${chosen.genre}`;
    } else if (chosen.fsrsUrgency >= 6) {
      reason = `Odśwież pamięć FSRS · ${chosen.mem.percent}%`;
    } else if (chosen.nearMiss >= 14) {
      reason = `O włos od 3★ · ${chosen.sc?.bestAccuracy || 80}%`;
    } else if (chosen.isFav) {
      reason = `Z Twoich ulubionych · ${chosen.decade}`;
    } else if (chosen.tasteScore >= 6) {
      reason = `W Twoim stylu · ${chosen.genre}`;
    } else if (ICONIC_HOOK_IDS.has(chosen.song.id)) {
      reason = `Kultowy klasyk · ${chosen.decade}`;
    }

    picked.push({
      feedKey: `${chosen.song.id}__${globalSlot}`,
      slotIndex: globalSlot,
      slotKind,
      reason,
      score: Number(bestScore.toFixed(2)),
      song: chosen.song,
    });
  }

  return picked;
}

/**
 * Summarize the user's live learned taste profile for transparent UI display.
 */
export function summarizeAlgorithmProfile(profile, songs = [], favorites = []) {
  const effective = buildEffectiveTaste(profile || createDefaultReelsProfile(), songs, { favorites });
  const topGenres = Object.entries(effective.genre)
    .filter(([, v]) => v > 0.25)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, weight]) => ({ name, weight: Number(weight.toFixed(1)) }));

  const topDecade =
    Object.entries(effective.decade)
      .filter(([, v]) => v > 0.2)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  return {
    topGenres,
    topDecade,
    totalInteractions: profile?.totalInteractions || 0,
    totalWatchSec: Math.round((profile?.totalWatchMs || 0) / 1000),
    explorationPct: 25,
  };
}
