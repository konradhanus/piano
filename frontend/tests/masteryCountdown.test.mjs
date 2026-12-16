import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  MASTERY_GOAL_HOURS,
  MASTERY_GOAL_SECONDS,
  ACTIVE_PLAY_IDLE_MS,
  ACTIVE_WAIT_IDLE_MS,
  formatMasteryCountdown,
  shouldMasteryCountNow,
  masteryTracker,
} from '../src/utils/masteryTracker.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

test('10,000h countdown gate: counts STRICTLY while actively playing keys and freezes when not playing', () => {
  assert.equal(MASTERY_GOAL_HOURS, 10000);
  assert.equal(formatMasteryCountdown(MASTERY_GOAL_SECONDS), '10 000h 00m 00s');
  assert.equal(formatMasteryCountdown(MASTERY_GOAL_SECONDS - 1), '9 999h 59m 59s');

  // 1. Idle / never touched keys -> MUST NOT count
  assert.equal(
    shouldMasteryCountNow({ now: 10000, lastNoteAt: 0, playbackActive: false, playbackMode: 'wait' }),
    false
  );

  // 2. Rhythm playback running WITHOUT touching keys -> MUST NOT count
  assert.equal(
    shouldMasteryCountNow({ now: 10000, lastNoteAt: 0, playbackActive: true, playbackMode: 'rhythm' }),
    false
  );

  // 3. Odsłuch (Demo) playback -> MUST NOT count
  assert.equal(
    shouldMasteryCountNow({ now: 10000, lastNoteAt: 9500, playbackActive: true, playbackMode: 'demo' }),
    false
  );

  // 4. Hidden browser tab -> MUST NOT count
  assert.equal(
    shouldMasteryCountNow({
      now: 10000,
      lastNoteAt: 9500,
      playbackActive: true,
      playbackMode: 'wait',
      documentHidden: true,
    }),
    false
  );

  // 5. Actively striking keys -> MUST count within idle window
  assert.equal(
    shouldMasteryCountNow({
      now: 10000,
      lastNoteAt: 10000 - ACTIVE_PLAY_IDLE_MS + 100,
      playbackActive: false,
      playbackMode: 'wait',
    }),
    true
  );

  // 6. Hands off keyboard past idle threshold -> MUST freeze immediately
  assert.equal(
    shouldMasteryCountNow({
      now: 10000,
      lastNoteAt: 10000 - ACTIVE_PLAY_IDLE_MS - 1,
      playbackActive: true,
      playbackMode: 'rhythm',
    }),
    false
  );

  // 7. Wait mode reading grace -> counts up to ACTIVE_WAIT_IDLE_MS, then freezes
  assert.equal(
    shouldMasteryCountNow({
      now: 10000,
      lastNoteAt: 10000 - ACTIVE_WAIT_IDLE_MS + 100,
      playbackActive: true,
      playbackMode: 'wait',
    }),
    true
  );
  assert.equal(
    shouldMasteryCountNow({
      now: 10000,
      lastNoteAt: 10000 - ACTIVE_WAIT_IDLE_MS - 1,
      playbackActive: true,
      playbackMode: 'wait',
    }),
    false
  );
});

test('MasteryTracker immediately pauses countdown on Pause, Song Completion, and Demo mode', () => {
  masteryTracker.reset();
  assert.equal(masteryTracker.getSnapshot().isCounting, false);

  // Start actively playing
  masteryTracker.setPlaybackState(true, 'wait', 'oda-do-radosci');
  masteryTracker.recordPlayActivity();
  assert.equal(masteryTracker.getSnapshot().isCounting, true);

  // Pause -> must stop counting immediately
  masteryTracker.setPlaybackState(false, 'wait', 'oda-do-radosci');
  assert.equal(masteryTracker.getSnapshot().isCounting, false);

  // Resume playing, then complete song -> must stop counting immediately
  masteryTracker.setPlaybackState(true, 'rhythm', 'oda-do-radosci');
  masteryTracker.recordPlayActivity();
  assert.equal(masteryTracker.getSnapshot().isCounting, true);
  masteryTracker.recordSongCompleted();
  assert.equal(masteryTracker.getSnapshot().isCounting, false);

  // Entering Odsłuch (demo) -> must stay paused
  masteryTracker.setPlaybackState(true, 'demo', 'oda-do-radosci');
  masteryTracker.recordPlayActivity();
  assert.equal(masteryTracker.getSnapshot().isCounting, false);

  // Clean up
  masteryTracker.setPlaybackState(false, 'wait', null);
});

test('Permanent UI & Project Invariant: large 10,000h countdown stays permanently in top-right topbar', () => {
  const appSource = fs.readFileSync(path.join(REPO_ROOT, 'frontend/src/App.jsx'), 'utf8');
  assert.ok(
    appSource.includes('data-testid="mastery-countdown-topbar"'),
    'App.jsx MUST keep the permanent top-right 10,000h countdown (data-testid="mastery-countdown-topbar")'
  );
  assert.ok(
    appSource.includes('formatMasteryCountdown(mastery.remainingSeconds)'),
    'App.jsx MUST format remaining 10,000h mastery time live in the persistent topbar'
  );

  const rulePath = path.join(REPO_ROOT, '.agents/rules/mastery-countdown-invariant.md');
  assert.ok(
    fs.existsSync(rulePath),
    'Permanent project invariant rule .agents/rules/mastery-countdown-invariant.md MUST exist'
  );
});
