/**
 * Persistent localStorage state for learner progress, song scores, imported MIDI songs,
 * and UI studio preferences.
 */

import {
  createFsrsCard,
  gradeFromPractice,
  reviewCard as fsrsReviewCard,
} from '../retention/fsrsEngine.js';
import { computeScoreV2, evaluateGrade } from '../retention/rhythmScoring.js';
import { createDefaultRewardsState } from '../retention/rewardEngine.js';
import { createDefaultGlickoState } from '../retention/glicko2Engine.js';
import { createDefaultQuestsState, normalizeQuestsForDate } from '../retention/questEngine.js';
import { createDefaultBanditState } from '../retention/recommenderBandit.js';

const PROGRESS_KEY = 'klawisz_progress_v1';
const ATTEMPTS_KEY = 'klawisz_attempts_v1';
const PREFS_KEY = 'klawisz_prefs_v2';
const LOCAL_MIDI_KEY = 'klawisz_local_midis_v1';
const FAVORITES_KEY = 'klawisz_favorites_v1';
const CUSTOM_CATEGORIES_KEY = 'klawisz_custom_categories_v1';
const MASTERY_KEY = 'klawisz_mastery_v1';
const FSRS_KEY = 'klawisz_fsrs_v1';
const REWARDS_KEY = 'klawisz_rewards_v1';
const GLICKO_KEY = 'klawisz_glicko_v1';
const QUESTS_KEY = 'klawisz_quests_v1';
const BANDIT_KEY = 'klawisz_bandit_v1';
const SONG_TONES_KEY = 'klawisz_song_tones_v1';
const CHEATER_MODE_KEY = 'klawisz_cheater_mode_v1';

const MAX_ATTEMPTS_GLOBAL = 1500;
const MAX_ATTEMPTS_PER_TIER = 60;

const DEFAULT_PROGRESS = {
  completedLessons: {},  // lessonId -> { bestAccuracy, stars, updatedAt }
  songScores: {},        // songId -> { bestAccuracy, maxStreak, stars, plays } (legacy + aggregate)
  arrangementScores: {}, // `${songId}::t${tier}` -> { songId, tier, bestAccuracy, lastAccuracy, ... }
  lastTierBySong: {},    // songId -> tier (1..5)
};

const DEFAULT_PREFS = {
  notation: 'pl',           // 'pl' (H/Fis) | 'intl' (B/F#) | 'solfege' (Do/Re)
  keyLabelMode: 'c_only',   // 'all' | 'c_only' | 'active' | 'qwerty'
  showFingers: true,
  keyRange: '61',           // '61' (Casio LK-280 C2-C7) | '88'
  accompanyOtherHand: false,
  metronomeOn: false,
  synthMuted: false,
  volume: 0.78,
  synthVoice: 'acoustic',
  stageTheme: 'ribbon',
};

export function loadProgress() {
  const empty = () => ({
    completedLessons: {},
    songScores: {},
    arrangementScores: {},
    lastTierBySong: {},
  });
  if (typeof localStorage === 'undefined') return empty();
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLessons: { ...(parsed?.completedLessons || {}) },
      songScores: { ...(parsed?.songScores || {}) },
      arrangementScores: { ...(parsed?.arrangementScores || {}) },
      lastTierBySong: { ...(parsed?.lastTierBySong || {}) },
    };
  } catch {
    return empty();
  }
}

export function saveProgress(progress) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function loadAttempts() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function pruneAttempts(list = []) {
  const sorted = (list || [])
    .filter((a) => a && typeof a.songId === 'string')
    .slice()
    .sort((a, b) => (a.ts || 0) - (b.ts || 0));
  // Keep at most MAX_ATTEMPTS_PER_TIER newest entries per (songId, tier)
  const counts = new Map();
  const keptRev = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const a = sorted[i];
    const key = `${a.songId}::t${a.tier || 2}`;
    const c = counts.get(key) || 0;
    if (c >= MAX_ATTEMPTS_PER_TIER) continue;
    counts.set(key, c + 1);
    keptRev.push(a);
    if (keptRev.length >= MAX_ATTEMPTS_GLOBAL) break;
  }
  return keptRev.reverse();
}

export function saveAttempts(list) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(pruneAttempts(list)));
  } catch {
    // ignore quota errors
  }
}

const GRADE_RANK = { C: 1, B: 2, A: 3, S: 4, SS: 5 };

export function recordPracticeResult(songId, lessonId, stats, options = {}) {
  const prog = loadProgress();
  const total = Math.max(1, stats.totalTarget || stats.hits + stats.missed);
  const tempoScale = Number(options.tempoScale ?? 1.0);
  const mode = options.mode || 'wait';
  const handMode = options.handMode || 'both';
  const tier = Math.max(1, Math.min(5, Math.round(Number(options.tier ?? 2) || 2)));
  const scope = options.scope || (tier <= 2 ? 'fragment' : tier === 3 ? 'extended' : 'full');

  const v2 = computeScoreV2({
    hits: stats.hits || 0,
    missed: stats.missed || 0,
    wrong: stats.wrong || 0,
    totalTarget: total,
    weightedHitSum: stats.weightedHitSum ?? null,
    comboWeightSum: stats.comboWeightSum ?? ((stats.maxStreak || 0) * ((stats.maxStreak || 0) + 1)) / 2,
    feverBonus: stats.feverBonus || 0,
    tempoScale,
  });
  const accuracy = v2.accuracyPct;
  const score = stats.score || v2.score;
  const gradeInfo = evaluateGrade({
    accuracyPct: accuracy,
    missed: stats.missed || 0,
    wrong: stats.wrong || 0,
    hits: stats.hits || 0,
    totalTarget: total,
  });
  const stars = accuracy >= 92 ? 3 : accuracy >= 75 ? 2 : 1;
  const nowMs = options.nowMs || Date.now();
  const arrKey = songId ? `${songId}::t${tier}` : null;

  let prevBestScore = 0;
  let isNewPb = false;
  let scoreDelta = 0;
  let prevTierAccuracy = null;
  let prevTierScore = null;
  let prevTierTempoPct = null;
  let recordedAttempt = null;
  let nextAttempts = loadAttempts();

  if (songId) {
    // 1. Update per-tier arrangementScores[`${songId}::t${tier}`]
    const prevArr = prog.arrangementScores[arrKey] || {
      songId,
      tier,
      scope,
      bestAccuracy: 0,
      bestScore: 0,
      bestGrade: 'C',
      bestTempoScale: 0,
      bestEffectiveScore: 0,
      maxStreak: 0,
      stars: 0,
      plays: 0,
      fullCombos: 0,
      firstPlayedAt: nowMs,
      masteredAt: null,
    };

    if (prevArr.plays > 0) {
      prevTierAccuracy = prevArr.lastAccuracy ?? prevArr.bestAccuracy;
      prevTierScore = prevArr.lastScore ?? prevArr.bestScore;
      prevTierTempoPct = Math.round((prevArr.lastTempoScale ?? 1.0) * 100);
    }

    const prevArrBest = prevArr.bestScore || 0;
    const isTierPb = score > prevArrBest && score > 0;
    const bestArrGrade =
      (GRADE_RANK[gradeInfo.grade] || 0) >= (GRADE_RANK[prevArr.bestGrade] || 0)
        ? gradeInfo.grade
        : prevArr.bestGrade;
    const masteredNow =
      (GRADE_RANK[gradeInfo.grade] || 0) >= 4 || (accuracy >= 94 && tempoScale >= 0.95);

    prog.arrangementScores[arrKey] = {
      ...prevArr,
      songId,
      tier,
      scope,
      bestAccuracy: Math.max(prevArr.bestAccuracy || 0, accuracy),
      bestScore: Math.max(prevArrBest, score),
      bestGrade: bestArrGrade,
      bestTempoScale: Math.max(prevArr.bestTempoScale || 0, tempoScale),
      bestEffectiveScore: Math.max(prevArr.bestEffectiveScore || 0, score),
      maxStreak: Math.max(prevArr.maxStreak || 0, stats.maxStreak || 0),
      stars: Math.max(prevArr.stars || 0, stars),
      plays: (prevArr.plays || 0) + 1,
      fullCombos: (prevArr.fullCombos || 0) + (gradeInfo.fullCombo ? 1 : 0),
      lastAccuracy: accuracy,
      lastScore: score,
      lastGrade: gradeInfo.grade,
      lastTempoScale: tempoScale,
      lastMode: mode,
      lastPlayedAt: nowMs,
      firstPlayedAt: prevArr.firstPlayedAt || nowMs,
      masteredAt: prevArr.masteredAt || (masteredNow ? nowMs : null),
    };
    prog.lastTierBySong[songId] = tier;

    // 2. Append granular attempt record for trend analytics & SVG charts (skip pure lesson drills)
    if (!lessonId) {
      recordedAttempt = {
        id: `att_${nowMs.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        songId,
        tier,
        scope,
        ts: nowMs,
        accuracy,
        score,
        grade: gradeInfo.grade,
        stars,
        maxStreak: stats.maxStreak || 0,
        hits: stats.hits || 0,
        missed: stats.missed || 0,
        wrong: stats.wrong || 0,
        tempoScale: Number(tempoScale.toFixed(2)),
        mode,
        handMode,
        durationSec: Math.round(Number(options.durationSec) || 0),
        weakSpotBar: options.weakSpotBar ?? null,
        fullCombo: Boolean(gradeInfo.fullCombo),
      };
      nextAttempts = pruneAttempts([...nextAttempts, recordedAttempt]);
      saveAttempts(nextAttempts);
    }

    // 3. Keep backward-compatible aggregate `songScores[songId]` in sync
    const prev = prog.songScores[songId] || {
      bestAccuracy: 0,
      maxStreak: 0,
      stars: 0,
      plays: 0,
      bestScore: 0,
      bestGrade: 'C',
      fullCombos: 0,
    };
    prevBestScore = prevArrBest;
    isNewPb = isTierPb;
    scoreDelta = prevArrBest > 0 ? score - prevArrBest : score;

    const bestGrade =
      (GRADE_RANK[gradeInfo.grade] || 0) >= (GRADE_RANK[prev.bestGrade] || 0)
        ? gradeInfo.grade
        : prev.bestGrade;

    prog.songScores[songId] = {
      bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
      maxStreak: Math.max(prev.maxStreak, stats.maxStreak || 0),
      stars: Math.max(prev.stars, stars),
      plays: (prev.plays || 0) + 1,
      bestScore: Math.max(prev.bestScore || 0, score),
      bestGrade,
      fullCombos: (prev.fullCombos || 0) + (gradeInfo.fullCombo ? 1 : 0),
      lastAccuracy: accuracy,
      lastScore: score,
      lastGrade: gradeInfo.grade,
      lastTier: tier,
      lastPlayedAt: nowMs,
    };
  }

  if (lessonId) {
    const prevL = prog.completedLessons[lessonId] || { bestAccuracy: 0, stars: 0, bestScore: 0 };
    prog.completedLessons[lessonId] = {
      bestAccuracy: Math.max(prevL.bestAccuracy, accuracy),
      stars: Math.max(prevL.stars, stars),
      bestScore: Math.max(prevL.bestScore || 0, score),
      bestGrade: gradeInfo.grade,
      updatedAt: nowMs,
    };
  }

  saveProgress(prog);

  // Update FSRS spaced-repetition memory stability for practiced (song, tier), aggregate song & lesson
  const fsrsGrade = gradeFromPractice({
    accuracy,
    tempoScale,
    mode,
  });
  let fsrsCards = loadFsrsCards();
  let songFsrsResult = null;
  if (songId) {
    const tierKey = `song:${arrKey}`;
    const resTier = fsrsReviewCard(fsrsCards[tierKey] || createFsrsCard(tierKey, 'song'), fsrsGrade, nowMs, {
      id: tierKey,
      kind: 'song',
    });
    const baseKey = `song:${songId}`;
    const resBase = fsrsReviewCard(fsrsCards[baseKey] || createFsrsCard(baseKey, 'song'), fsrsGrade, nowMs, {
      id: baseKey,
      kind: 'song',
    });
    fsrsCards = { ...fsrsCards, [tierKey]: resTier.card, [baseKey]: resBase.card };
    songFsrsResult = resTier;
  }
  if (lessonId) {
    const key = `lesson:${lessonId}`;
    const res = fsrsReviewCard(fsrsCards[key] || createFsrsCard(key, 'lesson'), fsrsGrade, nowMs, {
      id: key,
      kind: 'lesson',
    });
    fsrsCards = { ...fsrsCards, [key]: res.card };
  }
  if (songId || lessonId) {
    saveFsrsCards(fsrsCards);
  }

  return {
    progress: prog,
    attempt: recordedAttempt,
    attempts: nextAttempts,
    tier,
    scope,
    accuracy,
    stars,
    score,
    gradeInfo,
    isNewPb,
    prevBestScore,
    scoreDelta,
    prevTierAccuracy,
    prevTierScore,
    prevTierTempoPct,
    accuracyDeltaVsLast: prevTierAccuracy !== null ? accuracy - prevTierAccuracy : null,
    scoreDeltaVsLast: prevTierScore !== null ? score - prevTierScore : null,
    fsrsCards,
    songFsrsResult,
  };
}

export function loadFsrsCards() {
  try {
    const raw = localStorage.getItem(FSRS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveFsrsCards(cards) {
  try {
    localStorage.setItem(FSRS_KEY, JSON.stringify(cards || {}));
  } catch {
    // ignore
  }
}

export function recordFsrsReview(key, kind, grade, nowMs = Date.now()) {
  const cards = loadFsrsCards();
  const res = fsrsReviewCard(cards[key] || createFsrsCard(key, kind), grade, nowMs, {
    id: key,
    kind,
  });
  const next = { ...cards, [key]: res.card };
  saveFsrsCards(next);
  return { fsrsCards: next, result: res };
}

export function loadRewards() {
  const today = getTodayKey();
  const fallback = createDefaultRewardsState(today);
  try {
    const raw = localStorage.getItem(REWARDS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      unlockedVoices: Array.from(new Set(['acoustic', ...(parsed?.unlockedVoices || [])])),
      unlockedThemes: Array.from(new Set(['ribbon', ...(parsed?.unlockedThemes || [])])),
      unlockedBadges: Array.isArray(parsed?.unlockedBadges) ? Array.from(new Set(parsed.unlockedBadges)) : [],
      recentDrops: Array.isArray(parsed?.recentDrops) ? parsed.recentDrops : [],
    };
  } catch {
    return fallback;
  }
}

export function saveRewards(rewards) {
  try {
    localStorage.setItem(REWARDS_KEY, JSON.stringify(rewards));
  } catch {
    // ignore
  }
}

export function loadGlickoState() {
  const fallback = createDefaultGlickoState();
  try {
    const raw = localStorage.getItem(GLICKO_KEY);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export function saveGlickoState(glicko) {
  try {
    localStorage.setItem(GLICKO_KEY, JSON.stringify(glicko));
  } catch {
    // ignore
  }
}

export function loadQuestsState() {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(QUESTS_KEY);
    if (!raw) return createDefaultQuestsState(today);
    return normalizeQuestsForDate(JSON.parse(raw), today);
  } catch {
    return createDefaultQuestsState(today);
  }
}

export function saveQuestsState(questsState) {
  try {
    localStorage.setItem(QUESTS_KEY, JSON.stringify(questsState));
  } catch {
    // ignore
  }
}

export function loadBanditState() {
  const fallback = createDefaultBanditState();
  try {
    const raw = localStorage.getItem(BANDIT_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      arms: { ...fallback.arms, ...(parsed?.arms || {}) },
    };
  } catch {
    return fallback;
  }
}

export function saveBanditState(banditState) {
  try {
    localStorage.setItem(BANDIT_KEY, JSON.stringify(banditState));
  } catch {
    // ignore
  }
}

export function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : { ...DEFAULT_PREFS };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

export function loadLocalMidis() {
  try {
    const raw = localStorage.getItem(LOCAL_MIDI_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLocalMidis(list) {
  if (typeof localStorage === 'undefined') return;
  const trimmed = (list || []).slice(0, 15);
  // Gracefully shed oldest songs (or rawNotes on older songs) if localStorage quota is tight
  for (let count = trimmed.length; count >= 1; count--) {
    const candidate = trimmed.slice(0, count);
    try {
      localStorage.setItem(LOCAL_MIDI_KEY, JSON.stringify(candidate));
      return;
    } catch {
      // Retry without rawNotes on older entries before dropping them
      if (count > 1) {
        const compact = candidate.map((s, idx) => (idx === 0 ? s : { ...s, rawNotes: undefined }));
        try {
          localStorage.setItem(LOCAL_MIDI_KEY, JSON.stringify(compact));
          return;
        } catch {
          // continue trimming oldest
        }
      }
    }
  }
  // Last-resort: save newest song without rawNotes
  if (trimmed.length > 0) {
    try {
      const first = { ...trimmed[0], rawNotes: undefined };
      localStorage.setItem(LOCAL_MIDI_KEY, JSON.stringify([first]));
    } catch {
      // ignore
    }
  }
}

export function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // ignore
  }
}

export function loadCustomCategories() {
  try {
    const raw = localStorage.getItem(CUSTOM_CATEGORIES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((c) => c && typeof c.id === 'string' && typeof c.name === 'string')
      .map((c) => ({
        id: c.id,
        name: c.name,
        songIds: Array.isArray(c.songIds) ? Array.from(new Set(c.songIds)) : [],
      }));
  } catch {
    return [];
  }
}

export function saveCustomCategories(categories) {
  try {
    localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(categories));
  } catch {
    // ignore
  }
}

export function loadSongTones() {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(SONG_TONES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean = {};
    for (const [songId, toneId] of Object.entries(parsed)) {
      if (typeof songId === 'string' && typeof toneId === 'string' && toneId.trim()) {
        clean[songId] = toneId.trim();
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveSongTones(toneMap) {
  if (typeof localStorage === 'undefined') return;
  try {
    const clean = {};
    if (toneMap && typeof toneMap === 'object' && !Array.isArray(toneMap)) {
      for (const [songId, toneId] of Object.entries(toneMap)) {
        if (typeof songId === 'string' && typeof toneId === 'string' && toneId.trim()) {
          clean[songId] = toneId.trim();
        }
      }
    }
    localStorage.setItem(SONG_TONES_KEY, JSON.stringify(clean));
  } catch {
    // ignore quota errors
  }
}

export function loadCheaterMode() {
  if (typeof localStorage === 'undefined') return false;
  try {
    const raw = localStorage.getItem(CHEATER_MODE_KEY);
    if (!raw) return false;
    return JSON.parse(raw) === true;
  } catch {
    return false;
  }
}

export function saveCheaterMode(enabled) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(CHEATER_MODE_KEY, JSON.stringify(Boolean(enabled)));
  } catch {
    // ignore quota errors
  }
}

export function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadMasteryData() {
  const today = getTodayKey();
  const fallback = {
    practicedSeconds: 0,
    todayKey: today,
    todaySeconds: 0,
    dailyGoalSec: 300,
    dailyHistory: {},
    songPracticeSeconds: {},
    streakFreezes: 1,
    frozenDays: [],
    longestStreak: 0,
    lastFreezeUsedDate: null,
    earnedFreezeStreakMarks: [],
  };
  try {
    const raw = localStorage.getItem(MASTERY_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const practicedSeconds = Math.max(0, Number(parsed?.practicedSeconds) || 0);
    const sameDay = parsed?.todayKey === today;
    const todaySeconds = sameDay ? Math.max(0, Number(parsed?.todaySeconds) || 0) : 0;

    // Migrate legacy single-day mastery data smoothly into dailyHistory
    const dailyHistory =
      parsed?.dailyHistory && typeof parsed.dailyHistory === 'object' ? { ...parsed.dailyHistory } : {};
    if (parsed?.todayKey && Number(parsed?.todaySeconds) > 0 && !dailyHistory[parsed.todayKey]) {
      dailyHistory[parsed.todayKey] = {
        seconds: Math.max(0, Number(parsed.todaySeconds) || 0),
        notesHit: 0,
        songsCompleted: 0,
      };
    }

    return {
      practicedSeconds,
      todayKey: today,
      todaySeconds: dailyHistory[today]?.seconds ?? todaySeconds,
      dailyGoalSec: Math.max(60, Number(parsed?.dailyGoalSec) || 300),
      dailyHistory,
      songPracticeSeconds:
        parsed?.songPracticeSeconds && typeof parsed.songPracticeSeconds === 'object'
          ? { ...parsed.songPracticeSeconds }
          : {},
      streakFreezes: parsed?.streakFreezes !== undefined ? Math.max(0, Math.min(3, Number(parsed.streakFreezes))) : 1,
      frozenDays: Array.isArray(parsed?.frozenDays) ? parsed.frozenDays : [],
      longestStreak: Math.max(0, Number(parsed?.longestStreak) || 0),
      lastFreezeUsedDate: parsed?.lastFreezeUsedDate || null,
      earnedFreezeStreakMarks: Array.isArray(parsed?.earnedFreezeStreakMarks) ? parsed.earnedFreezeStreakMarks : [],
    };
  } catch {
    return fallback;
  }
}

export function saveMasteryData(data) {
  try {
    // Prune dailyHistory older than 400 days to keep localStorage fast and compact
    const rawHistory = data.dailyHistory || {};
    const keys = Object.keys(rawHistory).sort();
    const pruned = {};
    const keepKeys = keys.slice(-400);
    for (const k of keepKeys) pruned[k] = rawHistory[k];

    localStorage.setItem(
      MASTERY_KEY,
      JSON.stringify({
        practicedSeconds: Math.max(0, Number(data.practicedSeconds) || 0),
        todayKey: data.todayKey || getTodayKey(),
        todaySeconds: Math.max(0, Number(data.todaySeconds) || 0),
        dailyGoalSec: Math.max(60, Number(data.dailyGoalSec) || 300),
        dailyHistory: pruned,
        songPracticeSeconds:
          data.songPracticeSeconds && typeof data.songPracticeSeconds === 'object'
            ? data.songPracticeSeconds
            : {},
        streakFreezes: Math.max(0, Math.min(3, Number(data.streakFreezes ?? 1))),
        frozenDays: Array.isArray(data.frozenDays) ? data.frozenDays.slice(-120) : [],
        longestStreak: Math.max(0, Number(data.longestStreak) || 0),
        lastFreezeUsedDate: data.lastFreezeUsedDate || null,
        earnedFreezeStreakMarks: Array.isArray(data.earnedFreezeStreakMarks)
          ? data.earnedFreezeStreakMarks.slice(-40)
          : [],
      })
    );
  } catch {
    // ignore
  }
}
