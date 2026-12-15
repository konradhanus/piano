/**
 * Habit Strength (Loop Habit Tracker Exponential Smoothing), Daily Streak + Streak Freeze,
 * Daily Micro-Goal Ring, Endowed-Progress Mini-Milestones, and 365-Day Activity Heatmap.
 *
 * References:
 *  - iSoron/uhabits Score.kt (https://github.com/iSoron/uhabits)
 *  - TiltTek/progression & Duolingo Streak Freeze patterns
 *  - glutanimate/review-heatmap & GitHub Contribution Graph
 */

export const DAILY_GOAL_PRESETS_MIN = [5, 10, 15, 20, 30];
export const DEFAULT_DAILY_GOAL_SEC = 300; // 5 minutes — ultra-low friction micro-goal
export const MAX_STREAK_FREEZES = 3;
export const STREAK_FREEZE_EARN_EVERY_DAYS = 5;

// Loop Habit Tracker exponential smoothing multiplier for daily frequency (f = 1):
// m = 0.5^(sqrt(1) / 13) ≈ 0.94808 -> 30d ≈ 80%, 60d ≈ 96%, 90d ≈ 99%
export const EMA_DAILY_MULTIPLIER = Math.pow(0.5, 1 / 13);

// Endowed-Progress & Goal-Gradient short-horizon milestones (first wins arrive in minutes, not 10,000h!)
export const MICRO_MILESTONES = [
  { id: 'm_5m', seconds: 5 * 60, label: '5 min', title: 'Pierwsza rozgrzewka' },
  { id: 'm_15m', seconds: 15 * 60, label: '15 min', title: 'Złapany rytm' },
  { id: 'm_30m', seconds: 30 * 60, label: '30 min', title: 'Pół godziny przy klawiaturze' },
  { id: 'm_1h', seconds: 3600, label: '1h', title: 'Pierwsza godzina' },
  { id: 'm_3h', seconds: 3 * 3600, label: '3h', title: 'Stały bywalec' },
  { id: 'm_5h', seconds: 5 * 3600, label: '5h', title: 'Pięć godzin muzyki' },
  { id: 'm_10h', seconds: 10 * 3600, label: '10h', title: 'Ranga: Uczeń' },
  { id: 'm_25h', seconds: 25 * 3600, label: '25h', title: 'Ćwierć setki' },
  { id: 'm_50h', seconds: 50 * 3600, label: '50h', title: 'Ranga: Adept' },
  { id: 'm_100h', seconds: 100 * 3600, label: '100h', title: 'Klub 100 godzin' },
];

/**
 * Format a local Date into timezone-safe 'YYYY-MM-DD'.
 */
export function toDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parse a 'YYYY-MM-DD' string into UTC-noon epoch ms (immune to DST jumps).
 */
export function parseDateKeyNoon(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

/**
 * Shift a 'YYYY-MM-DD' date key by deltaDays.
 */
export function addDays(dateKey, deltaDays) {
  const dt = new Date(parseDateKeyNoon(dateKey) + deltaDays * 86_400_000);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Whole calendar day difference: keyB - keyA.
 */
export function dayDiff(keyA, keyB) {
  return Math.round((parseDateKeyNoon(keyB) - parseDateKeyNoon(keyA)) / 86_400_000);
}

/**
 * Compute Loop Habit Tracker Exponential Moving Average (EMA) Habit Strength in [0, 100].
 * Skipped / frozen days preserve the previous score unchanged (matching Score.kt).
 */
export function computeHabitStrengthEMA(
  dailyHistory = {},
  frozenDays = [],
  dailyGoalSec = DEFAULT_DAILY_GOAL_SEC,
  todayKey = toDateKey()
) {
  const goal = Math.max(60, dailyGoalSec || DEFAULT_DAILY_GOAL_SEC);
  const frozenSet = new Set(frozenDays || []);
  const keys = Object.keys(dailyHistory || {}).filter((k) => k <= todayKey).sort();
  if (keys.length === 0) return 0;

  const startKey = keys[0];
  const totalDays = Math.min(730, Math.max(0, dayDiff(startKey, todayKey)));
  const clampedStart = addDays(todayKey, -totalDays);

  let score = 0;
  for (let i = 0; i <= totalDays; i++) {
    const k = addDays(clampedStart, i);
    const rec = dailyHistory[k];
    const sec = Math.max(0, Number(rec?.seconds) || 0);
    if (frozenSet.has(k) && sec < goal) {
      // Frozen day: preserve EMA without penalty
      continue;
    }
    const v = Math.min(1, sec / goal);
    // If today isn't over yet and user hasn't played yet today, don't penalize until midnight
    if (k === todayKey && v === 0 && totalDays > 0) {
      continue;
    }
    score = score * EMA_DAILY_MULTIPLIER + v * (1 - EMA_DAILY_MULTIPLIER);
  }

  return Math.round(Math.max(0, Math.min(100, score * 100)));
}

/**
 * Automatically consume Streak Freeze tokens when returning after a 1..N day gap,
 * preserving the user's consecutive-day streak without rage-quit resets.
 */
export function applyAutomaticStreakFreeze(habitState, todayKey = toDateKey()) {
  const state = {
    dailyHistory: { ...(habitState.dailyHistory || {}) },
    dailyGoalSec: Math.max(60, habitState.dailyGoalSec || DEFAULT_DAILY_GOAL_SEC),
    streakFreezes: Math.max(0, Math.min(MAX_STREAK_FREEZES, habitState.streakFreezes ?? 1)),
    frozenDays: Array.from(new Set(habitState.frozenDays || [])).sort(),
    longestStreak: Math.max(0, habitState.longestStreak || 0),
    earnedFreezeStreakMarks: Array.from(new Set(habitState.earnedFreezeStreakMarks || [])),
    lastFreezeUsedDate: habitState.lastFreezeUsedDate || null,
  };

  const goal = state.dailyGoalSec;
  const frozenSet = new Set(state.frozenDays);

  // Find the most recent day before today that met goal or was already frozen
  const qualifiedPastDays = Object.entries(state.dailyHistory)
    .filter(([k, v]) => k < todayKey && (Number(v?.seconds) || 0) >= goal)
    .map(([k]) => k)
    .concat(state.frozenDays.filter((k) => k < todayKey))
    .sort();

  if (qualifiedPastDays.length === 0) {
    return { state, freezeTriggered: false, daysFrozen: 0 };
  }

  const lastGoodDay = qualifiedPastDays[qualifiedPastDays.length - 1];
  const gap = dayDiff(lastGoodDay, todayKey) - 1; // missed full days strictly between lastGoodDay and today

  let freezeTriggered = false;
  let daysFrozen = 0;

  if (gap > 0 && state.streakFreezes >= gap) {
    const newFrozen = [];
    for (let i = 1; i <= gap; i++) {
      const missedKey = addDays(lastGoodDay, i);
      if (!frozenSet.has(missedKey)) {
        frozenSet.add(missedKey);
        newFrozen.push(missedKey);
      }
    }
    if (newFrozen.length > 0) {
      state.streakFreezes -= newFrozen.length;
      state.frozenDays = Array.from(frozenSet).sort();
      state.lastFreezeUsedDate = todayKey;
      freezeTriggered = true;
      daysFrozen = newFrozen.length;
    }
  }

  return { state, freezeTriggered, daysFrozen };
}

/**
 * Calculate live streak metrics (current streak, longest streak, today status, freezes earned).
 */
export function computeStreakSummary(habitState, todayKey = toDateKey()) {
  const goal = Math.max(60, habitState.dailyGoalSec || DEFAULT_DAILY_GOAL_SEC);
  const history = habitState.dailyHistory || {};
  const frozenSet = new Set(habitState.frozenDays || []);

  const isGoalMet = (k) => (Number(history[k]?.seconds) || 0) >= goal;
  const isProtected = (k) => isGoalMet(k) || frozenSet.has(k);

  const todaySec = Number(history[todayKey]?.seconds) || 0;
  const todayGoalMet = todaySec >= goal;

  // Walk backwards from today (if today met) or yesterday (grace window while today is still open)
  let currentStreak = 0;
  let cursor = todayGoalMet ? todayKey : addDays(todayKey, -1);

  for (let i = 0; i < 1500; i++) {
    if (isGoalMet(cursor)) {
      currentStreak += 1;
      cursor = addDays(cursor, -1);
    } else if (frozenSet.has(cursor)) {
      // Frozen day bridges the chain without incrementing completed days count
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }

  // Compute historical longest streak across all recorded days
  const allKeys = Array.from(new Set([...Object.keys(history), ...frozenSet])).sort();
  let longest = Math.max(habitState.longestStreak || 0, currentStreak);
  if (allKeys.length > 0) {
    let run = 0;
    let prev = null;
    for (const k of allKeys) {
      if (!isProtected(k)) {
        run = 0;
        prev = null;
        continue;
      }
      if (prev && dayDiff(prev, k) > 1) {
        run = 0;
      }
      if (isGoalMet(k)) run += 1;
      if (run > longest) longest = run;
      prev = k;
    }
  }

  const habitStrength = computeHabitStrengthEMA(history, habitState.frozenDays, goal, todayKey);
  const dailyGoalPct = Math.min(100, Math.round((todaySec / goal) * 100));
  const remainingTodaySec = Math.max(0, goal - todaySec);
  const streakAtRisk = !todayGoalMet && currentStreak > 0;

  return {
    currentStreak,
    longestStreak: longest,
    todaySeconds: todaySec,
    dailyGoalSec: goal,
    dailyGoalPct,
    todayGoalMet,
    remainingTodaySec,
    streakAtRisk,
    streakFreezes: habitState.streakFreezes ?? 1,
    maxFreezes: MAX_STREAK_FREEZES,
    habitStrength,
    lastFreezeUsedDate: habitState.lastFreezeUsedDate || null,
  };
}

/**
 * Build a 52-week (364-day) Monday-aligned activity heatmap grid for MasteryModal.
 */
export function buildHeatmapGrid(
  dailyHistory = {},
  frozenDays = [],
  dailyGoalSec = DEFAULT_DAILY_GOAL_SEC,
  todayKey = toDateKey(),
  weeksCount = 26
) {
  const goal = Math.max(60, dailyGoalSec || DEFAULT_DAILY_GOAL_SEC);
  const frozenSet = new Set(frozenDays || []);

  // Align grid end to the Sunday of the current week (Mon=0 .. Sun=6)
  const todayDt = new Date(parseDateKeyNoon(todayKey));
  const jsDay = todayDt.getUTCDay(); // 0=Sun..6=Sat
  const monIndex = (jsDay + 6) % 7; // 0=Mon..6=Sun
  const endOfWeekKey = addDays(todayKey, 6 - monIndex);
  const totalCells = weeksCount * 7;
  const startKey = addDays(endOfWeekKey, -(totalCells - 1));

  const weeks = [];
  let activeDays = 0;
  for (let w = 0; w < weeksCount; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const key = addDays(startKey, w * 7 + d);
      const isFuture = key > todayKey;
      const rec = dailyHistory[key] || { seconds: 0, notesHit: 0, songsCompleted: 0 };
      const sec = Math.max(0, Number(rec.seconds) || 0);
      const isFrozen = frozenSet.has(key) && sec < goal;

      let level = 0;
      if (!isFuture && sec > 0) {
        activeDays += 1;
        const ratio = sec / goal;
        if (ratio >= 2.0) level = 4;
        else if (ratio >= 1.0) level = 3;
        else if (ratio >= 0.45) level = 2;
        else level = 1;
      }

      days.push({
        dateKey: key,
        seconds: sec,
        notesHit: rec.notesHit || 0,
        songsCompleted: rec.songsCompleted || 0,
        level,
        isFrozen,
        isToday: key === todayKey,
        isFuture,
        goalMet: sec >= goal,
      });
    }
    weeks.push(days);
  }

  return { weeks, activeDays, startKey, todayKey };
}

/**
 * Find current & next short-horizon Endowed-Progress milestone for practicedSeconds.
 */
export function getMicroMilestoneProgress(practicedSeconds) {
  const sec = Math.max(0, practicedSeconds || 0);
  let reachedCount = 0;
  let next = null;
  for (const m of MICRO_MILESTONES) {
    if (sec >= m.seconds) {
      reachedCount += 1;
    } else if (!next) {
      next = m;
    }
  }
  const prevThreshold = reachedCount > 0 ? MICRO_MILESTONES[reachedCount - 1].seconds : 0;
  const pctToNext = next
    ? Math.min(100, Math.round(((sec - prevThreshold) / Math.max(1, next.seconds - prevThreshold)) * 100))
    : 100;
  return {
    reachedCount,
    totalCount: MICRO_MILESTONES.length,
    next,
    remainingSec: next ? Math.max(0, next.seconds - sec) : 0,
    pctToNext,
  };
}
