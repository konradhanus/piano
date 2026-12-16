/**
 * 10,000-Hour Piano Mastery Countdown + Habit Retention Tracker ("Licznik Mistrzowski").
 *
 * Counts down from 10,000 hours strictly while the user is actively playing, AND maintains:
 *  - Daily activity log (dailyHistory['YYYY-MM-DD'] -> seconds, notesHit, songsCompleted)
 *  - Configurable Daily Micro-Goal (5..30 min)
 *  - Consecutive-day Streak + Automatic Streak Freeze protection
 *  - Loop Habit Tracker Exponential Moving Average (EMA) Habit Strength (0..100%)
 *  - Endowed-Progress short-horizon Mini-Milestones (5m, 15m, 30m, 1h...)
 */

import { getTodayKey, loadMasteryData, saveMasteryData } from './storage.js';
import {
  MAX_STREAK_FREEZES,
  STREAK_FREEZE_EARN_EVERY_DAYS,
  applyAutomaticStreakFreeze,
  computeStreakSummary,
  getMicroMilestoneProgress,
} from '../retention/habitEngine.js';

export const MASTERY_GOAL_HOURS = 10000;
export const MASTERY_GOAL_SECONDS = MASTERY_GOAL_HOURS * 3600; // 36,000,000 s
export const ACTIVE_PLAY_IDLE_MS = 5000;
export const ACTIVE_WAIT_IDLE_MS = 7000;

/**
 * Pure active-playing gate for the 10,000-hour pianist countdown.
 * Counts strictly when the user is actively striking keys — NEVER while idle,
 * paused, browsing, listening to Demo/Odsłuch, or letting Rhythm scroll untouched.
 */
export function shouldMasteryCountNow({
  now = 0,
  lastNoteAt = 0,
  playbackActive = false,
  playbackMode = 'wait',
  documentHidden = false,
} = {}) {
  if (documentHidden) return false;
  if (playbackActive && playbackMode === 'demo') return false;
  if (!lastNoteAt || lastNoteAt <= 0) return false;

  const sinceNote = now - lastNoteAt;
  if (sinceNote < 0) return false;
  if (sinceNote <= ACTIVE_PLAY_IDLE_MS) return true;
  if (playbackActive && playbackMode === 'wait' && sinceNote <= ACTIVE_WAIT_IDLE_MS) {
    return true;
  }
  return false;
}

export const MASTERY_RANKS = [
  { minHours: 0, title: 'Początkujący', nextHours: 10 },
  { minHours: 10, title: 'Uczeń', nextHours: 50 },
  { minHours: 50, title: 'Adept', nextHours: 250 },
  { minHours: 250, title: 'Pianista', nextHours: 1000 },
  { minHours: 1000, title: 'Wirtuoz', nextHours: 3000 },
  { minHours: 3000, title: 'Koncertmistrz', nextHours: 10000 },
  { minHours: 10000, title: 'Mistrz Pianina', nextHours: null },
];

export function getMasteryRank(practicedSeconds) {
  const hours = practicedSeconds / 3600;
  let current = MASTERY_RANKS[0];
  for (const r of MASTERY_RANKS) {
    if (hours >= r.minHours) current = r;
  }
  return current;
}

function formatGroupedInt(n) {
  return String(Math.max(0, Math.floor(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Format remaining seconds as compact countdown: e.g. "9 999h 58m 42s" or "10 000h 00m 00s".
 */
export function formatMasteryCountdown(remainingSeconds) {
  const total = Math.max(0, Math.ceil(remainingSeconds));
  const hours = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return `${formatGroupedInt(hours)}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

/**
 * Format practiced seconds as human duration: e.g. "0h 14m 22s" or "125h 08m 03s".
 */
export function formatPracticedTime(practicedSeconds) {
  const total = Math.max(0, Math.floor(practicedSeconds));
  const hours = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return `${formatGroupedInt(hours)}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

class MasteryTracker {
  constructor() {
    const initial = loadMasteryData();
    this.practicedSeconds = initial.practicedSeconds;
    this.todayKey = initial.todayKey;
    this.todaySeconds = initial.todaySeconds;

    // Habit & Streak state (auto-applies Streak Freeze if user returned after a short gap)
    const evaluated = applyAutomaticStreakFreeze(initial, this.todayKey);
    this.dailyHistory = evaluated.state.dailyHistory;
    this.songPracticeSeconds =
      initial.songPracticeSeconds && typeof initial.songPracticeSeconds === 'object'
        ? { ...initial.songPracticeSeconds }
        : {};
    this.activeSongId = null;
    this.dailyGoalSec = evaluated.state.dailyGoalSec;
    this.streakFreezes = evaluated.state.streakFreezes;
    this.frozenDays = evaluated.state.frozenDays;
    this.longestStreak = evaluated.state.longestStreak;
    this.lastFreezeUsedDate = evaluated.state.lastFreezeUsedDate;
    this.earnedFreezeStreakMarks = evaluated.state.earnedFreezeStreakMarks;
    this.freezeJustTriggered = evaluated.freezeTriggered;
    this.freezeDaysSaved = evaluated.daysFrozen;

    this._ensureTodayEntry();
    if (evaluated.freezeTriggered) {
      this._persist();
    }

    this.lastNoteAt = 0;
    this.playbackActive = false;
    this.playbackMode = 'wait';
    this.isCounting = false;

    this._lastTickTs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this._lastSaveAt = this._lastTickTs;
    this._lastEmitWholeSec = -1;
    this.listeners = new Set();

    if (typeof window !== 'undefined') {
      setInterval(() => this._tick(), 500);
      window.addEventListener('beforeunload', () => this._persist());
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          this._persist();
        } else {
          this._lastTickTs = performance.now();
        }
      });
    }
  }

  _ensureTodayEntry() {
    if (!this.dailyHistory[this.todayKey]) {
      this.dailyHistory[this.todayKey] = {
        seconds: this.todaySeconds || 0,
        notesHit: 0,
        songsCompleted: 0,
      };
    } else {
      this.todaySeconds = Math.max(this.todaySeconds, Number(this.dailyHistory[this.todayKey].seconds) || 0);
      this.dailyHistory[this.todayKey].seconds = this.todaySeconds;
    }
  }

  onChange(fn) {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => {
      try {
        fn(snap);
      } catch {
        // ignore listener errors
      }
    });
  }

  _persist() {
    this._ensureTodayEntry();
    const summary = computeStreakSummary(this._habitState(), this.todayKey);
    if (summary.longestStreak > this.longestStreak) {
      this.longestStreak = summary.longestStreak;
    }
    this._checkEarnStreakFreeze(summary);

    saveMasteryData({
      practicedSeconds: this.practicedSeconds,
      todayKey: this.todayKey,
      todaySeconds: this.todaySeconds,
      dailyGoalSec: this.dailyGoalSec,
      dailyHistory: this.dailyHistory,
      songPracticeSeconds: this.songPracticeSeconds,
      streakFreezes: this.streakFreezes,
      frozenDays: this.frozenDays,
      longestStreak: this.longestStreak,
      lastFreezeUsedDate: this.lastFreezeUsedDate,
      earnedFreezeStreakMarks: this.earnedFreezeStreakMarks,
    });
  }

  _habitState() {
    return {
      dailyHistory: this.dailyHistory,
      dailyGoalSec: this.dailyGoalSec,
      streakFreezes: this.streakFreezes,
      frozenDays: this.frozenDays,
      longestStreak: this.longestStreak,
      lastFreezeUsedDate: this.lastFreezeUsedDate,
      earnedFreezeStreakMarks: this.earnedFreezeStreakMarks,
    };
  }

  _checkEarnStreakFreeze(summary) {
    if (
      summary.todayGoalMet &&
      summary.currentStreak > 0 &&
      summary.currentStreak % STREAK_FREEZE_EARN_EVERY_DAYS === 0
    ) {
      const mark = `${this.todayKey}:${summary.currentStreak}`;
      if (!this.earnedFreezeStreakMarks.includes(mark)) {
        this.earnedFreezeStreakMarks.push(mark);
        if (this.streakFreezes < MAX_STREAK_FREEZES) {
          this.streakFreezes += 1;
        }
      }
    }
  }

  /**
   * Call whenever the user physically plays a key (USB MIDI, on-screen piano, QWERTY, Trainer).
   */
  recordPlayActivity() {
    if (this.playbackActive && this.playbackMode === 'demo') return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const wasCounting = this.isCounting;
    this.lastNoteAt = now;
    this.isCounting = true;
    this._lastTickTs = now;
    if (!wasCounting) {
      this._emit();
    }
  }

  /**
   * Increment daily correct-note counter (for heatmap tooltips & Daily Quests).
   */
  recordNoteHit(count = 1) {
    this._ensureTodayEntry();
    this.dailyHistory[this.todayKey].notesHit = (this.dailyHistory[this.todayKey].notesHit || 0) + count;
  }

  /**
   * Increment daily completed-song counter and immediately pause active timer until next key press.
   */
  recordSongCompleted() {
    this._ensureTodayEntry();
    this.dailyHistory[this.todayKey].songsCompleted = (this.dailyHistory[this.todayKey].songsCompleted || 0) + 1;
    this.lastNoteAt = 0;
    this.isCounting = false;
    this._persist();
    this._emit();
  }

  /**
   * Change daily micro-goal duration in seconds (e.g. 300, 600, 900, 1200, 1800).
   */
  setDailyGoalSec(sec) {
    this.dailyGoalSec = Math.max(60, Math.min(7200, Math.round(Number(sec) || 300)));
    this._persist();
    this._emit();
  }

  /**
   * Grant a Streak Freeze token (e.g., from PRD Mystery Drop or Quest reward).
   */
  grantStreakFreeze(amount = 1) {
    const before = this.streakFreezes;
    this.streakFreezes = Math.min(MAX_STREAK_FREEZES, this.streakFreezes + amount);
    this._persist();
    this._emit();
    return this.streakFreezes > before;
  }

  /**
   * Update active Studio transport state. Pausing/stopping or entering Demo immediately freezes the clock.
   */
  setPlaybackState(active, mode = 'wait', songId = undefined) {
    const nextActive = Boolean(active);
    this.playbackActive = nextActive;
    this.playbackMode = mode;
    if (songId !== undefined) {
      this.activeSongId = songId || null;
    }
    if (!nextActive || mode === 'demo') {
      const wasCounting = this.isCounting;
      this.lastNoteAt = 0;
      this.isCounting = false;
      this._persist();
      if (wasCounting) {
        this._emit();
      }
    }
  }

  /**
   * Track which song is currently loaded in Studio so active playing seconds accumulate per song.
   */
  setActiveSong(songId) {
    this.activeSongId = songId || null;
  }

  getSongPracticeSeconds(songId) {
    if (!songId) return 0;
    return Math.max(0, Number(this.songPracticeSeconds[songId]) || 0);
  }

  reset() {
    this.practicedSeconds = 0;
    this.todayKey = getTodayKey();
    this.todaySeconds = 0;
    this.dailyHistory = { [this.todayKey]: { seconds: 0, notesHit: 0, songsCompleted: 0 } };
    this.songPracticeSeconds = {};
    this.frozenDays = [];
    this.longestStreak = 0;
    this.streakFreezes = 1;
    this.lastFreezeUsedDate = null;
    this.earnedFreezeStreakMarks = [];
    this.freezeJustTriggered = false;
    this.lastNoteAt = 0;
    this.isCounting = false;
    this._persist();
    this._emit();
  }

  _shouldCountNow(now) {
    const hidden =
      typeof document !== 'undefined' && document.visibilityState === 'hidden';
    return shouldMasteryCountNow({
      now,
      lastNoteAt: this.lastNoteAt,
      playbackActive: this.playbackActive,
      playbackMode: this.playbackMode,
      documentHidden: hidden,
    });
  }

  _tick() {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const dtSec = Math.min(2.0, Math.max(0, (now - this._lastTickTs) / 1000));
    this._lastTickTs = now;

    // Handle midnight rollover for today's stats & automatic Streak Freeze check
    const today = getTodayKey();
    if (today !== this.todayKey) {
      this.todayKey = today;
      this.todaySeconds = 0;
      const evaluated = applyAutomaticStreakFreeze(this._habitState(), today);
      this.streakFreezes = evaluated.state.streakFreezes;
      this.frozenDays = evaluated.state.frozenDays;
      this.lastFreezeUsedDate = evaluated.state.lastFreezeUsedDate;
      this._ensureTodayEntry();
      this._persist();
    }

    const activeNow = this._shouldCountNow(now);
    const stateChanged = activeNow !== this.isCounting;
    this.isCounting = activeNow;

    if (activeNow && dtSec > 0) {
      this.practicedSeconds = Math.min(MASTERY_GOAL_SECONDS, this.practicedSeconds + dtSec);
      this.todaySeconds += dtSec;
      this._ensureTodayEntry();
      this.dailyHistory[this.todayKey].seconds = this.todaySeconds;
      if (this.activeSongId) {
        this.songPracticeSeconds[this.activeSongId] =
          (Number(this.songPracticeSeconds[this.activeSongId]) || 0) + dtSec;
      }

      if (now - this._lastSaveAt >= 5000) {
        this._lastSaveAt = now;
        this._persist();
      }
    } else if (stateChanged) {
      this._persist();
    }

    const wholeSec = Math.floor(this.practicedSeconds);
    if (stateChanged || wholeSec !== this._lastEmitWholeSec) {
      this._lastEmitWholeSec = wholeSec;
      this._emit();
    }
  }

  getSnapshot() {
    const practiced = Math.min(MASTERY_GOAL_SECONDS, Math.max(0, this.practicedSeconds));
    const remaining = Math.max(0, MASTERY_GOAL_SECONDS - practiced);
    const percent = Math.min(100, (practiced / MASTERY_GOAL_SECONDS) * 100);
    const rank = getMasteryRank(practiced);
    const habit = computeStreakSummary(this._habitState(), this.todayKey);
    const micro = getMicroMilestoneProgress(practiced);

    return {
      practicedSeconds: practiced,
      remainingSeconds: remaining,
      todaySeconds: this.todaySeconds,
      todayNotesHit: this.dailyHistory[this.todayKey]?.notesHit || 0,
      todaySongsCompleted: this.dailyHistory[this.todayKey]?.songsCompleted || 0,
      goalHours: MASTERY_GOAL_HOURS,
      percent,
      rank,
      isCounting: this.isCounting,
      isMaster: remaining <= 0,
      habit,
      micro,
      dailyHistory: this.dailyHistory,
      songPracticeSeconds: { ...this.songPracticeSeconds },
      frozenDays: this.frozenDays,
      todayKey: this.todayKey,
      freezeJustTriggered: this.freezeJustTriggered,
      freezeDaysSaved: this.freezeDaysSaved,
    };
  }
}

export const masteryTracker = new MasteryTracker();
