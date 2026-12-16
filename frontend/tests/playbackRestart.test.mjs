import test from 'node:test';
import assert from 'node:assert/strict';

import { CURATED_SONGS } from '../src/data/songs.js';
import {
  RESTART_LEAD_IN_SEC,
  SUMMARY_SPLIT_MIDI,
  shouldRestartFromBeginning,
  resolveSpaceKeyAction,
  resolveSummaryKeyAction,
  needsEngineRewindOnPlay,
  computeRestartSongTime,
  resetEngineForRestart,
  countVisibleFallingNotes,
} from '../src/studio/playbackState.js';

test('Space on completion summary ALWAYS restarts from 0:00 instead of resuming past song end', () => {
  const decision = resolveSpaceKeyAction({
    isCompletionOpen: true,
    isPlaying: false,
    currentTime: 40.7,
    duration: 40.0,
    hasActiveLoop: false,
  });

  assert.equal(decision.action, 'restart');
  assert.equal(decision.nextIsPlaying, true);
  assert.equal(decision.seekSec, 0);
  assert.equal(decision.clearCompletion, true);
});

test('Space or Play after Demo-mode finish (summary closed, time at end) ALSO restarts from 0:00', () => {
  const decision = resolveSpaceKeyAction({
    isCompletionOpen: false,
    isPlaying: false,
    currentTime: 39.9,
    duration: 40.0,
    hasActiveLoop: false,
  });

  assert.equal(decision.action, 'restart');
  assert.equal(decision.seekSec, 0);
  assert.equal(decision.nextIsPlaying, true);
  assert.equal(
    shouldRestartFromBeginning({
      isCompletionOpen: false,
      currentTime: 10,
      duration: 40,
      completedFired: true,
    }),
    true
  );
});

test('Space mid-song toggles Play/Pause WITHOUT rewinding, including inside an active bar loop', () => {
  const pauseDecision = resolveSpaceKeyAction({
    isCompletionOpen: false,
    isPlaying: true,
    currentTime: 14.2,
    duration: 40.0,
    hasActiveLoop: false,
  });
  assert.equal(pauseDecision.action, 'toggle');
  assert.equal(pauseDecision.nextIsPlaying, false);
  assert.equal(pauseDecision.seekSec, null);

  const resumeDecision = resolveSpaceKeyAction({
    isCompletionOpen: false,
    isPlaying: false,
    currentTime: 14.2,
    duration: 40.0,
    hasActiveLoop: false,
  });
  assert.equal(resumeDecision.action, 'toggle');
  assert.equal(resumeDecision.nextIsPlaying, true);
  assert.equal(resumeDecision.seekSec, null);

  // Even near end of song, if a bar loop is active, Space toggles cleanly instead of resetting to 0
  const loopDecision = resolveSpaceKeyAction({
    isCompletionOpen: false,
    isPlaying: false,
    currentTime: 39.8,
    duration: 40.0,
    hasActiveLoop: true,
  });
  assert.equal(loopDecision.action, 'toggle');
  assert.equal(loopDecision.nextIsPlaying, true);
  assert.equal(loopDecision.seekSec, null);
});

test('Engine rewind safeguard detects completedFired or past-end songTime and resets all notes cleanly', () => {
  assert.equal(
    needsEngineRewindOnPlay({ songTime: 40.7, duration: 40, completedFired: true, hasLoop: false }),
    true
  );
  assert.equal(
    needsEngineRewindOnPlay({ songTime: 39.95, duration: 40, completedFired: false, hasLoop: false }),
    true
  );
  assert.equal(
    needsEngineRewindOnPlay({ songTime: 12.0, duration: 40, completedFired: false, hasLoop: false }),
    false
  );
  assert.equal(
    needsEngineRewindOnPlay({ songTime: 39.95, duration: 40, completedFired: false, hasLoop: true }),
    false
  );

  // Custom song with long 6-second intro silence still lands right before its first visible note
  const longIntroNotes = [{ pitch: 60, start: 6.0, end: 6.5, duration: 0.5, hand: 'right' }];
  const startT = computeRestartSongTime(longIntroNotes);
  assert.ok(startT > 4.0 && startT < 6.0, `Expected lead-in right before 6.0s, got ${startT}`);
  assert.ok(
    countVisibleFallingNotes(longIntroNotes, startT) >= 1,
    'First note of long-intro song must be immediately visible after restart'
  );
});

test('All 202 curated songs have visible falling notes immediately after post-completion restart', () => {
  assert.ok(CURATED_SONGS.length >= 200);

  for (const song of CURATED_SONGS) {
    const notes = (song.notes || []).map((n) => ({
      ...n,
      end: n.end ?? n.start + (n.duration || 0.3),
      duration: n.duration ?? Math.max(0.08, (n.end ?? n.start + 0.3) - n.start),
    }));
    notes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
    const duration = song.duration || notes.reduce((mx, n) => Math.max(mx, n.end), 0) || 1;

    // Simulate exact bug state: song finished, songTime > duration + 0.65, all notes consumed
    const engine = {
      notes,
      duration,
      songTime: duration + 0.7,
      completedFired: true,
      noteState: new Array(notes.length).fill(1),
      autoPlayed: new Set([0, 1, 2]),
      waitClusterIndices: [0],
      waitingNow: true,
      lastBeatIndex: 42,
      lastWaitKeyStr: '60:1',
      stats: { hits: notes.length, score: 900000 },
      mistakeEvents: [{ time: 2, pitch: 60 }],
      loopPassStats: { hits: 5, missed: 1, wrong: 0 },
      sparks: [{ pitch: 60 }],
      floatingLabels: [{ pitch: 60 }],
    };

    // Confirm before fix/rewind, 0 notes were visible at song end
    assert.equal(
      countVisibleFallingNotes(engine.notes, engine.songTime),
      0,
      `Expected 0 visible notes past end of ${song.id}`
    );
    assert.equal(
      needsEngineRewindOnPlay({
        songTime: engine.songTime,
        duration: engine.duration,
        completedFired: engine.completedFired,
        hasLoop: false,
      }),
      true
    );

    // Apply restart rewind
    const restartedAt = resetEngineForRestart(engine, notes.length);
    assert.equal(engine.completedFired, false, `${song.id}: completedFired must reset`);
    assert.equal(engine.autoPlayed.size, 0, `${song.id}: autoPlayed must clear`);
    assert.ok(
      engine.noteState.every((s) => s === 0),
      `${song.id}: all note states must reset to pending (0)`
    );
    assert.ok(
      restartedAt <= (notes[0]?.start || 0),
      `${song.id}: restarted songTime (${restartedAt}) must precede first note`
    );

    const visibleAfterRestart = countVisibleFallingNotes(engine.notes, engine.songTime);
    assert.ok(
      visibleAfterRestart > 0,
      `${song.id}: MUST have visible falling notes right after Space restart (got ${visibleAfterRestart} at t=${restartedAt}, firstNote=${notes[0]?.start}, leadIn=${RESTART_LEAD_IN_SEC})`
    );
  }
});

test('Completion summary keyboard split: LEFT of Middle C (<60) replays, RIGHT (>=60) starts next lesson or song', () => {
  assert.equal(SUMMARY_SPLIT_MIDI, 60);

  // Any key left of C4 (C2=36, C3=48, B3=59) ALWAYS replays
  for (const pitch of [36, 48, 55, 59]) {
    assert.equal(
      resolveSummaryKeyAction({ pitch, hasNextLesson: true, hasNextSong: true }),
      'restart',
      `Pitch ${pitch} (< 60) must replay`
    );
  }

  // Middle C (60) or any key right of C4 (61, 64, 72, 96) launches next lesson if in a lesson
  for (const pitch of [60, 61, 64, 72, 96]) {
    assert.equal(
      resolveSummaryKeyAction({ pitch, hasNextLesson: true, hasNextSong: true }),
      'next_lesson',
      `Pitch ${pitch} (>= 60) must advance to next lesson`
    );
  }

  // When playing a standalone repertoire song (no nextLesson), right half advances to next song
  assert.equal(
    resolveSummaryKeyAction({ pitch: 67, hasNextLesson: false, hasNextSong: true }),
    'next_song'
  );

  // Fallback when neither next lesson nor next song exists
  assert.equal(
    resolveSummaryKeyAction({ pitch: 67, hasNextLesson: false, hasNextSong: false }),
    'restart'
  );
});
