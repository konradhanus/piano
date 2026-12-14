/**
 * 10,000-Hour Piano Mastery Countdown Tracker ("Licznik Mistrzowski").
 *
 * Counts down from 10,000 hours (36,000,000 seconds) strictly while the user is actively
 * playing (USB MIDI keyboard, on-screen piano, QWERTY keys, Course Trainer, or active Rhythm play).
 * Automatically pauses when idle or in Demo listening mode, and persists cleanly to localStorage.
 */

import { getTodayKey, loadMasteryData, saveMasteryData } from './storage.js';

export const MASTERY_GOAL_HOURS = 10000;
export const MASTERY_GOAL_SECONDS = MASTERY_GOAL_HOURS * 3600; // 36,000,000 s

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
    saveMasteryData({
      practicedSeconds: this.practicedSeconds,
      todayKey: this.todayKey,
      todaySeconds: this.todaySeconds,
    });
  }

  /**
   * Call whenever the user physically plays a key (USB MIDI, on-screen piano, QWERTY, Trainer).
   */
  recordPlayActivity() {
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
   * Update active Studio transport state so Rhythm play counts smoothly and Demo never counts.
   */
  setPlaybackState(active, mode = 'wait') {
    this.playbackActive = Boolean(active);
    this.playbackMode = mode;
    if (!active) {
      this._persist();
    }
  }

  reset() {
    this.practicedSeconds = 0;
    this.todayKey = getTodayKey();
    this.todaySeconds = 0;
    this.lastNoteAt = 0;
    this.isCounting = false;
    this._persist();
    this._emit();
  }

  _shouldCountNow(now) {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      return false;
    }
    const sinceNote = this.lastNoteAt > 0 ? now - this.lastNoteAt : Infinity;
    // Active playing from any keyboard/mouse/MIDI note (6s phrase window)
    if (sinceNote <= 6000) return true;
    // Rhythm mode active play-along
    if (this.playbackActive && this.playbackMode === 'rhythm') return true;
    // Wait mode: allow up to 10s between presses while reading a challenging chord
    if (this.playbackActive && this.playbackMode === 'wait' && sinceNote <= 10000) return true;
    return false;
  }

  _tick() {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const dtSec = Math.min(2.0, Math.max(0, (now - this._lastTickTs) / 1000));
    this._lastTickTs = now;

    // Handle midnight rollover for today's stats
    const today = getTodayKey();
    if (today !== this.todayKey) {
      this.todayKey = today;
      this.todaySeconds = 0;
    }

    const activeNow = this._shouldCountNow(now);
    const stateChanged = activeNow !== this.isCounting;
    this.isCounting = activeNow;

    if (activeNow && dtSec > 0) {
      this.practicedSeconds = Math.min(MASTERY_GOAL_SECONDS, this.practicedSeconds + dtSec);
      this.todaySeconds += dtSec;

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
    return {
      practicedSeconds: practiced,
      remainingSeconds: remaining,
      todaySeconds: this.todaySeconds,
      goalHours: MASTERY_GOAL_HOURS,
      percent,
      rank,
      isCounting: this.isCounting,
      isMaster: remaining <= 0,
    };
  }
}

export const masteryTracker = new MasteryTracker();
