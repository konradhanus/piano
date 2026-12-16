import test from 'node:test';
import assert from 'node:assert/strict';

import {
  COURSE_STAGES,
  COURSE_MODULES,
  ALL_LESSONS,
  getActiveLessonCue,
} from '../src/data/course.js';
import {
  shouldAutoStartLessonOnKey,
  countVisibleFallingNotes,
  computeRestartSongTime,
} from '../src/studio/playbackState.js';

test('Conservatory Academy covers 6 stages, 20 modules, and 80 complete lessons with backward-compatible IDs', () => {
  assert.equal(COURSE_STAGES.length, 6);
  assert.equal(COURSE_MODULES.length, 20);
  assert.equal(ALL_LESSONS.length, 80);

  // Preserve original 21 lesson IDs so existing learners never lose completion progress
  for (let m = 1; m <= 7; m++) {
    for (let k = 1; k <= 3; k++) {
      assert.ok(
        ALL_LESSONS.some((l) => l.id === `l-${m}-${k}`),
        `Backward-compatible lesson l-${m}-${k} must exist`
      );
    }
  }

  // Verify every stage has modules & progressive coverage across key conservatory pillars
  for (const stage of COURSE_STAGES) {
    const stageLessons = ALL_LESSONS.filter((l) => l.stageId === stage.id);
    assert.ok(stageLessons.length >= 12, `Stage ${stage.id} must have at least 12 lessons`);
  }

  const allTitlesAndRefs = ALL_LESSONS.map((l) => `${l.title} ${l.bookRef}`).join(' ').toLowerCase();
  for (const pillar of ['hanon', 'czerny', 'burgmüller', 'bach', 'mozart', 'chopin', 'satie', 'debussy', 'blues', 'mark levine', 'rootless', 'polirytmia']) {
    assert.ok(allTitlesAndRefs.includes(pillar), `Curriculum must cover conservatory pillar: ${pillar}`);
  }
});

test('Every single one of the 80 lessons compiles cleanly for Casio LK-280 (C2–C7) with timed coaching cues', () => {
  const seenIds = new Set();
  for (const lesson of ALL_LESSONS) {
    assert.ok(!seenIds.has(lesson.id), `Duplicate lesson ID: ${lesson.id}`);
    seenIds.add(lesson.id);

    assert.ok(lesson.title.length >= 8, `${lesson.id}: title too short`);
    assert.ok(Number.isInteger(lesson.moduleNumber) && lesson.moduleNumber >= 1, `${lesson.id}: missing moduleNumber`);
    assert.ok(lesson.stageShortLabel && lesson.stageShortLabel.length >= 4, `${lesson.id}: missing stageShortLabel`);
    assert.ok(lesson.startPrompt && lesson.startPrompt.length >= 12, `${lesson.id}: missing startPrompt`);
    assert.ok(lesson.handSetup && lesson.handSetup.length >= 10, `${lesson.id}: missing handSetup`);
    assert.ok(lesson.bookRef && lesson.bookRef.length >= 5, `${lesson.id}: missing bookRef`);
    assert.ok(Array.isArray(lesson.cues) && lesson.cues.length >= 2, `${lesson.id}: must have >= 2 timed cues`);

    const notes = lesson.exercise?.notes || [];
    assert.ok(notes.length >= 8, `${lesson.id}: too few playable notes (${notes.length})`);
    assert.ok(lesson.exercise.duration > 3, `${lesson.id}: exercise duration too short`);

    for (const n of notes) {
      assert.ok(
        Number.isInteger(n.pitch) && n.pitch >= 36 && n.pitch <= 96,
        `${lesson.id}: pitch ${n.pitch} outside Casio LK-280 C2–C7 (36..96)`
      );
      assert.ok(Number.isFinite(n.start) && Number.isFinite(n.duration) && n.duration > 0);
    }

    // Verify at least one note is visible immediately on restart
    const restartT = computeRestartSongTime(notes);
    assert.ok(
      countVisibleFallingNotes(notes, restartT) > 0,
      `${lesson.id}: must have visible notes after restart`
    );

    // Verify cue resolver returns a valid cue at start and mid-lesson
    const startCue = getActiveLessonCue(lesson, 0);
    const midCue = getActiveLessonCue(lesson, lesson.exercise.duration * 0.5);
    assert.ok(startCue && startCue.headline.length >= 8, `${lesson.id}: missing start cue`);
    assert.ok(midCue && midCue.headline.length >= 8, `${lesson.id}: missing mid cue`);
  }
});

test('Hands-free lesson start triggers on ANY piano key at lesson start and avoids false triggers', () => {
  // Valid hands-free start when lesson is loaded and paused at start
  assert.equal(
    shouldAutoStartLessonOnKey({
      hasActiveLesson: true,
      isPlaying: false,
      isCompletionOpen: false,
      mode: 'wait',
      currentTime: 0,
      elapsedSinceLoadedMs: 500,
    }),
    true
  );

  // Must NOT auto-start regular repertoire free-play (no activeLesson)
  assert.equal(
    shouldAutoStartLessonOnKey({
      hasActiveLesson: false,
      isPlaying: false,
      isCompletionOpen: false,
      mode: 'wait',
      currentTime: 0,
      elapsedSinceLoadedMs: 500,
    }),
    false
  );

  // Must NOT auto-start in Odsłuch (demo) mode, mid-lesson pause, completion screen, or within 220ms settle guard
  assert.equal(
    shouldAutoStartLessonOnKey({ hasActiveLesson: true, isPlaying: false, mode: 'demo', currentTime: 0, elapsedSinceLoadedMs: 500 }),
    false
  );
  assert.equal(
    shouldAutoStartLessonOnKey({ hasActiveLesson: true, isPlaying: false, mode: 'wait', currentTime: 4.5, elapsedSinceLoadedMs: 500 }),
    false
  );
  assert.equal(
    shouldAutoStartLessonOnKey({ hasActiveLesson: true, isPlaying: false, isCompletionOpen: true, mode: 'wait', currentTime: 0, elapsedSinceLoadedMs: 500 }),
    false
  );
  assert.equal(
    shouldAutoStartLessonOnKey({ hasActiveLesson: true, isPlaying: false, mode: 'wait', currentTime: 0, elapsedSinceLoadedMs: 100 }),
    false
  );
});
