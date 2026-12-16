/**
 * Pure playback-restart & visible-notes state rules shared by StudioView and FallingNotesStage.
 *
 * Prevents the "empty stage after Space on completion summary" bug:
 *  - Pressing Space (or Play) while the completion overlay is open, OR when playback has
 *    already reached the end of the song (`completedFired` or `songTime >= duration`),
 *    MUST rewind to the beginning (`sec: 0` / `songTime = -0.9`) and reset consumed notes.
 */

export const RESTART_LEAD_IN_SEC = -0.9;
export const DEFAULT_LOOKAHEAD_VISIBLE_SEC = 3.2;
export const SUMMARY_SPLIT_MIDI = 60; // Middle C (C4): left (<60) replays, right (>=60) advances

/**
 * Resolve hands-free piano-key action on the Session Completion Summary overlay:
 *  - Any key to the LEFT of Middle C (pitch < 60, C2–H3 / QWERTY Z–M) -> 'restart'
 *  - Middle C or any key to the RIGHT (pitch >= 60, C4–C7 / QWERTY Q–P) -> 'next_lesson' or 'next_song'
 */
export function resolveSummaryKeyAction({
  pitch,
  hasNextLesson = false,
  hasNextSong = false,
  splitMidi = SUMMARY_SPLIT_MIDI,
} = {}) {
  const midi = Number(pitch);
  if (!Number.isFinite(midi)) return 'restart';
  if (midi < splitMidi) return 'restart';
  if (hasNextLesson) return 'next_lesson';
  if (hasNextSong) return 'next_song';
  return 'restart';
}

/**
 * Determine whether pressing Play / Space should restart the song from 0:00 instead of
 * blindly resuming at/past the end of the timeline.
 */
export function shouldRestartFromBeginning({
  isCompletionOpen = false,
  currentTime = 0,
  duration = 0,
  hasActiveLoop = false,
  completedFired = false,
} = {}) {
  if (isCompletionOpen) return true;
  if (completedFired) return true;
  if (!hasActiveLoop && duration > 0 && currentTime >= duration - 0.25) return true;
  return false;
}

/**
 * Resolve what pressing Space (or clicking Play/Pause) should do in StudioView.
 */
export function resolveSpaceKeyAction({
  isCompletionOpen = false,
  isPlaying = false,
  currentTime = 0,
  duration = 0,
  hasActiveLoop = false,
  completedFired = false,
} = {}) {
  if (
    isCompletionOpen ||
    (!isPlaying &&
      shouldRestartFromBeginning({
        isCompletionOpen: false,
        currentTime,
        duration,
        hasActiveLoop,
        completedFired,
      }))
  ) {
    return {
      action: 'restart',
      nextIsPlaying: true,
      seekSec: 0,
      clearCompletion: true,
    };
  }

  return {
    action: 'toggle',
    nextIsPlaying: !isPlaying,
    seekSec: null,
    clearCompletion: false,
  };
}

/**
 * Engine-level defense-in-depth inside FallingNotesStage:
 * If playback starts while the engine is already marked completed or parked past song end,
 * rewind automatically so the user never stares at an empty stage with zero falling notes.
 */
export function needsEngineRewindOnPlay({
  songTime = 0,
  duration = 0,
  completedFired = false,
  hasLoop = false,
} = {}) {
  if (completedFired) return true;
  if (!hasLoop && duration > 0 && songTime >= duration - 0.08) return true;
  return false;
}

/**
 * Compute lead-in start time so the first note of the song is guaranteed to appear
 * inside the visible falling-notes window right away (even if a custom song has leading silence).
 */
export function computeRestartSongTime(notes = []) {
  if (!Array.isArray(notes) || notes.length === 0) return RESTART_LEAD_IN_SEC;
  const firstStart = Number(notes[0]?.start) || 0;
  // Normal songs start around 0..1.5s -> keep classic -0.9s lead-in countdown.
  // If a custom imported MIDI has long leading silence (> 2.2s), start right before its first note.
  if (firstStart > 2.2) {
    return Number((firstStart - 1.4).toFixed(3));
  }
  return RESTART_LEAD_IN_SEC;
}

/**
 * Reset mutable FallingNotesStage engine state cleanly for a fresh playthrough from the start.
 */
export function resetEngineForRestart(st, totalTarget = 0) {
  const startTime = computeRestartSongTime(st.notes);
  st.songTime = startTime;
  st.completedFired = false;
  st.waitClusterIndices = [];
  st.waitingNow = false;
  st.lastBeatIndex = -999;
  st.lastWaitKeyStr = '';
  if (st.autoPlayed && typeof st.autoPlayed.clear === 'function') {
    st.autoPlayed.clear();
  } else {
    st.autoPlayed = new Set();
  }
  st.noteState = new Array(st.notes?.length || 0).fill(0);
  st.stats = {
    hits: 0,
    perfect: 0,
    good: 0,
    missed: 0,
    wrong: 0,
    streak: 0,
    maxStreak: 0,
    totalTarget,
    score: 0,
    weightedHitSum: 0,
    comboWeightSum: 0,
    feverBonus: 0,
    feverTier: 0,
    feverLabel: '',
    multiplier: 1,
  };
  st.sparks = [];
  st.floatingLabels = [];
  st.mistakeEvents = [];
  st.loopPassStats = { hits: 0, missed: 0, wrong: 0 };
  return startTime;
}

/**
 * Determine whether pressing ANY piano key (Casio LK-280 MIDI, QWERTY, or on-screen key)
 * should immediately start a paused lesson hands-free without requiring Spacebar.
 */
export function shouldAutoStartLessonOnKey({
  hasActiveLesson = false,
  isPlaying = false,
  isCompletionOpen = false,
  mode = 'wait',
  currentTime = 0,
  elapsedSinceLoadedMs = 1000,
} = {}) {
  if (!hasActiveLesson) return false;
  if (isPlaying || isCompletionOpen) return false;
  if (mode === 'demo') return false;
  if (currentTime > 0.15) return false;
  if (elapsedSinceLoadedMs < 220) return false;
  return true;
}

/**
 * Count how many notes are currently visible in the falling-notes viewport above the keyboard.
 * Matches FallingNotesStage canvas culling bounds exactly.
 */
export function countVisibleFallingNotes(
  notes = [],
  songTime = 0,
  lookaheadVisibleSec = DEFAULT_LOOKAHEAD_VISIBLE_SEC
) {
  const maxVisTime = songTime + lookaheadVisibleSec + 0.2;
  let visible = 0;
  for (let i = 0; i < notes.length; i++) {
    const n = notes[i];
    const end = n.end ?? n.start + (n.duration || 0.3);
    if (end < songTime - 0.15) continue;
    if (n.start > maxVisTime) break;
    visible += 1;
  }
  return visible;
}
