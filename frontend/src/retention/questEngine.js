/**
 * Deterministic Daily Quests (Zeigarnik Effect + Endowed Progress) & Smooth Quadratic XP Leveling.
 *
 * References:
 *  - gami-fied/gami.fied & ActiDoo/gamification-engine (rule-driven quests & achievements)
 *  - TiltTek/progression (quadratic XP curves)
 *  - Zeigarnik (1927); Nunes & Drèze (2006) Endowed Progress Effect
 */

export const LEVEL_TITLES = [
  'Debiutant',
  'Odkrywca Klawiszy',
  'Młody Pianista',
  'Rytmiczny Adept',
  'Interpretator',
  'Solista',
  'Kameralista',
  'Koncertmistrz',
  'Wirtuoz',
  'Maestro Klawisza',
];

const TIER1_POOL = [
  { id: 'q_notes_80', metric: 'notesHit', target: 80, title: 'Rozgrzewka palców', desc: 'Zagraj 80 poprawnych nut (Studio lub Trener)', xp: 40, unit: 'nut' },
  { id: 'q_time_180', metric: 'todaySeconds', target: 180, title: '3 minuty muzyki', desc: 'Ćwicz aktywnie przez 3 minuty', xp: 40, unit: 's' },
  { id: 'q_notes_100', metric: 'notesHit', target: 100, title: 'Setka czystych dźwięków', desc: 'Traf 100 poprawnych klawiszy', xp: 45, unit: 'nut' },
];

const TIER2_POOL = [
  { id: 'q_combo_18', metric: 'bestComboToday', target: 18, title: 'Seria bez pomyłki', desc: 'Zdobądź serię co najmniej 18 trafień z rzędu', xp: 75, unit: '×' },
  { id: 'q_acc_88', metric: 'bestAccuracyToday', target: 88, title: 'Czyste wykonanie', desc: 'Ukończ utwór lub lekcję z trafnością ≥ 88%', xp: 75, unit: '%' },
  { id: 'q_score_650k', metric: 'bestScoreToday', target: 650000, title: 'Łowca ScoreV2', desc: 'Zdobądź min. 650 000 pkt ScoreV2 w utworze', xp: 80, unit: 'pkt' },
];

const TIER3_POOL = [
  { id: 'q_songs_2', metric: 'songsCompletedToday', target: 2, title: 'Dwa wykonania', desc: 'Ukończ 2 utwory lub lekcje w Studiu', xp: 100, unit: 'utw.' },
  { id: 'q_trainer_8', metric: 'trainerSolvedToday', target: 8, title: 'Trening pamięci i słuchu', desc: 'Rozwiąż 8 wyzwań w Trenerze FSRS lub Burzy', xp: 100, unit: 'wyzw.' },
  { id: 'q_daily_goal', metric: 'dailyGoalMet', target: 1, title: 'Twórca nawyku', desc: 'Zrealizuj 100% swojego dziennego mikro-celu', xp: 100, unit: '' },
];

function hashDateKey(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Deterministically generate 3 Daily Quests for a given 'YYYY-MM-DD' date key.
 */
export function generateDailyQuests(dateKey) {
  const seed = hashDateKey(String(dateKey || '2026-12-15'));
  const q1 = TIER1_POOL[seed % TIER1_POOL.length];
  const q2 = TIER2_POOL[Math.floor(seed / 7) % TIER2_POOL.length];
  const q3 = TIER3_POOL[Math.floor(seed / 31) % TIER3_POOL.length];

  return [q1, q2, q3].map((tpl, idx) => ({
    ...tpl,
    tier: idx + 1,
    progress: 0,
    completed: false,
    completedAt: null,
  }));
}

export function createDefaultQuestsState(dateKey) {
  return {
    dateKey,
    totalXp: 0,
    quests: generateDailyQuests(dateKey),
    dailyBonusClaimed: false,
    completedDaysCount: 0,
    metricsToday: {
      notesHit: 0,
      todaySeconds: 0,
      bestComboToday: 0,
      bestAccuracyToday: 0,
      bestScoreToday: 0,
      songsCompletedToday: 0,
      trainerSolvedToday: 0,
      dailyGoalMet: 0,
    },
  };
}

/**
 * Ensure state rolls over cleanly at midnight while preserving totalXp & completedDaysCount.
 */
export function normalizeQuestsForDate(state, dateKey) {
  if (!state || state.dateKey !== dateKey) {
    return {
      ...createDefaultQuestsState(dateKey),
      totalXp: Math.max(0, Number(state?.totalXp) || 0),
      completedDaysCount: Math.max(0, Number(state?.completedDaysCount) || 0),
    };
  }
  return state;
}

/**
 * Quadratic smooth XP required to advance from level L to L+1.
 */
export function xpForLevel(level) {
  const L = Math.max(1, Math.floor(level));
  return 120 + (L - 1) * 60 + (L - 1) * (L - 1) * 12;
}

/**
 * Compute current Level, title, progress bar %, and XP remaining to next level.
 */
export function getLevelInfo(totalXp = 0) {
  let xpLeft = Math.max(0, Math.floor(totalXp));
  let level = 1;
  while (xpLeft >= xpForLevel(level) && level < 99) {
    xpLeft -= xpForLevel(level);
    level += 1;
  }
  const needed = xpForLevel(level);
  const titleIdx = Math.min(LEVEL_TITLES.length - 1, Math.floor((level - 1) / 2));
  return {
    level,
    title: LEVEL_TITLES[titleIdx],
    currentLevelXp: xpLeft,
    nextLevelXp: needed,
    xpToNext: Math.max(0, needed - xpLeft),
    pct: Math.min(100, Math.round((xpLeft / Math.max(1, needed)) * 100)),
    totalXp: Math.max(0, Math.floor(totalXp)),
  };
}

/**
 * Apply incremental or absolute daily metrics to Daily Quests and award XP for newly finished quests.
 * Returns { state, newlyCompleted, allThreeJustFinished, xpGained }.
 */
export function applyQuestProgress(prevState, dateKey, delta = {}) {
  const base = normalizeQuestsForDate(prevState, dateKey);
  const m = { ...base.metricsToday };

  if (delta.addNotesHit) m.notesHit = (m.notesHit || 0) + delta.addNotesHit;
  if (delta.todaySeconds !== undefined) m.todaySeconds = Math.max(m.todaySeconds || 0, Math.floor(delta.todaySeconds));
  if (delta.combo !== undefined) m.bestComboToday = Math.max(m.bestComboToday || 0, delta.combo);
  if (delta.accuracy !== undefined) m.bestAccuracyToday = Math.max(m.bestAccuracyToday || 0, delta.accuracy);
  if (delta.score !== undefined) m.bestScoreToday = Math.max(m.bestScoreToday || 0, delta.score);
  if (delta.addSongsCompleted) m.songsCompletedToday = (m.songsCompletedToday || 0) + delta.addSongsCompleted;
  if (delta.addTrainerSolved) m.trainerSolvedToday = (m.trainerSolvedToday || 0) + delta.addTrainerSolved;
  if (delta.dailyGoalMet) m.dailyGoalMet = 1;

  let xpGained = Math.max(0, Number(delta.directXp) || 0);
  const newlyCompleted = [];

  const nextQuests = base.quests.map((q) => {
    const val = Math.max(0, Number(m[q.metric]) || 0);
    const clamped = Math.min(q.target, val);
    const nowDone = clamped >= q.target;
    if (nowDone && !q.completed) {
      xpGained += q.xp;
      newlyCompleted.push(q);
      return { ...q, progress: q.target, completed: true, completedAt: Date.now() };
    }
    return { ...q, progress: Math.max(q.progress || 0, clamped) };
  });

  const allDone = nextQuests.every((q) => q.completed);
  let dailyBonusClaimed = base.dailyBonusClaimed;
  let completedDaysCount = base.completedDaysCount || 0;
  let allThreeJustFinished = false;

  if (allDone && !dailyBonusClaimed) {
    dailyBonusClaimed = true;
    allThreeJustFinished = true;
    completedDaysCount += 1;
    xpGained += 100;
  }

  const nextState = {
    ...base,
    totalXp: (base.totalXp || 0) + xpGained,
    quests: nextQuests,
    dailyBonusClaimed,
    completedDaysCount,
    metricsToday: m,
  };

  return { state: nextState, newlyCompleted, allThreeJustFinished, xpGained };
}

/**
 * Find the single unfinished quest closest to completion (Zeigarnik Effect motivational hook).
 */
export function getZeigarnikHook(questsState) {
  const incomplete = (questsState?.quests || []).filter((q) => !q.completed);
  if (incomplete.length === 0) return null;

  incomplete.sort((a, b) => b.progress / Math.max(1, b.target) - a.progress / Math.max(1, a.target));
  const best = incomplete[0];
  const remaining = Math.max(1, best.target - best.progress);

  let remainingLabel = `${remaining} ${best.unit}`.trim();
  if (best.metric === 'todaySeconds') {
    remainingLabel = `${Math.ceil(remaining / 60)} min`;
  } else if (best.metric === 'bestScoreToday') {
    remainingLabel = `${best.target.toLocaleString('pl-PL')} pkt`;
  } else if (best.metric === 'dailyGoalMet') {
    remainingLabel = 'dokończenie dzisiejszego celu czasu';
  }

  return {
    quest: best,
    pct: Math.round((best.progress / Math.max(1, best.target)) * 100),
    message: `Misja „${best.title}”: brakuje jeszcze ${remainingLabel} (+${best.xp} XP)!`,
  };
}
