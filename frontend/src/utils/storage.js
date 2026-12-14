/**
 * Persistent localStorage state for learner progress, song scores, imported MIDI songs,
 * and UI studio preferences.
 */

const PROGRESS_KEY = 'klawisz_progress_v1';
const PREFS_KEY = 'klawisz_prefs_v2';
const LOCAL_MIDI_KEY = 'klawisz_local_midis_v1';
const FAVORITES_KEY = 'klawisz_favorites_v1';
const CUSTOM_CATEGORIES_KEY = 'klawisz_custom_categories_v1';
const MASTERY_KEY = 'klawisz_mastery_v1';

const DEFAULT_PROGRESS = {
  completedLessons: {}, // lessonId -> { bestAccuracy, stars, updatedAt }
  songScores: {},       // songId -> { bestAccuracy, maxStreak, stars, plays }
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
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : { ...DEFAULT_PROGRESS };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function recordPracticeResult(songId, lessonId, stats) {
  const prog = loadProgress();
  const total = Math.max(1, stats.totalTarget || stats.hits + stats.missed);
  const accuracy = Math.min(100, Math.round((stats.hits / Math.max(1, total + stats.wrong * 0.5)) * 100));
  const stars = accuracy >= 92 ? 3 : accuracy >= 75 ? 2 : 1;

  if (songId) {
    const prev = prog.songScores[songId] || { bestAccuracy: 0, maxStreak: 0, stars: 0, plays: 0 };
    prog.songScores[songId] = {
      bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
      maxStreak: Math.max(prev.maxStreak, stats.maxStreak || 0),
      stars: Math.max(prev.stars, stars),
      plays: (prev.plays || 0) + 1,
    };
  }

  if (lessonId) {
    const prevL = prog.completedLessons[lessonId] || { bestAccuracy: 0, stars: 0 };
    prog.completedLessons[lessonId] = {
      bestAccuracy: Math.max(prevL.bestAccuracy, accuracy),
      stars: Math.max(prevL.stars, stars),
      updatedAt: Date.now(),
    };
  }

  saveProgress(prog);
  return { progress: prog, accuracy, stars };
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
  try {
    localStorage.setItem(LOCAL_MIDI_KEY, JSON.stringify(list.slice(0, 15)));
  } catch {
    // ignore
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

export function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadMasteryData() {
  const today = getTodayKey();
  const fallback = { practicedSeconds: 0, todayKey: today, todaySeconds: 0 };
  try {
    const raw = localStorage.getItem(MASTERY_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const practicedSeconds = Math.max(0, Number(parsed?.practicedSeconds) || 0);
    const sameDay = parsed?.todayKey === today;
    const todaySeconds = sameDay ? Math.max(0, Number(parsed?.todaySeconds) || 0) : 0;
    return { practicedSeconds, todayKey: today, todaySeconds };
  } catch {
    return fallback;
  }
}

export function saveMasteryData(data) {
  try {
    localStorage.setItem(
      MASTERY_KEY,
      JSON.stringify({
        practicedSeconds: Math.max(0, Number(data.practicedSeconds) || 0),
        todayKey: data.todayKey || getTodayKey(),
        todaySeconds: Math.max(0, Number(data.todaySeconds) || 0),
      })
    );
  } catch {
    // ignore
  }
}
