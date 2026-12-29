import test from 'node:test';
import assert from 'node:assert/strict';

import { CURATED_SONGS } from '../src/data/songs.js';
import {
  DIFFICULTY_TIERS,
  getSongArrangement,
  getSongArrangementSummaries,
  hasArrangementBlueprint,
  makeArrangementKey,
} from '../src/data/arrangementEngine.js';
import {
  analyzeTierProgress,
  buildGlobalProgressSeries,
  buildPlayedSongsAnalytics,
  classifyTierStatus,
  computeEffectiveMastery,
  computePianistProfile,
  getArrangementScore,
  recommendTierForSong,
} from '../src/retention/skillAnalytics.js';
import {
  loadAttempts,
  loadFsrsCards,
  loadProgress,
  recordPracticeResult,
} from '../src/utils/storage.js';
import { countVisibleFallingNotes, computeRestartSongTime } from '../src/studio/playbackState.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };
}

test('Every single curated song (202) has a bespoke blueprint and 5 strictly graded playable tiers (1,010 arrangements)', () => {
  assert.equal(DIFFICULTY_TIERS.length, 5);
  assert.ok(CURATED_SONGS.length >= 202, `Expected >= 202 songs, got ${CURATED_SONGS.length}`);

  let totalArrangements = 0;
  for (const song of CURATED_SONGS) {
    assert.ok(hasArrangementBlueprint(song.id), `Missing bespoke blueprint for ${song.id}`);
    const summaries = getSongArrangementSummaries(song);
    assert.equal(summaries.length, 5, `${song.id} must have 5 tiers`);

    const compiled = [1, 2, 3, 4, 5].map((t) => getSongArrangement(song, t));
    totalArrangements += compiled.length;

    for (let i = 0; i < 5; i++) {
      const arr = compiled[i];
      const tier = i + 1;
      assert.equal(arr.tier, tier);
      assert.equal(arr.id, song.id, 'Arrangement must retain canonical song id for favorites & categories');
      assert.equal(arr.arrangementId, makeArrangementKey(song.id, tier));
      assert.ok(arr.notes.length >= 16, `${song.id} T${tier} too few notes: ${arr.notes.length}`);

      const rh = arr.notes.filter((n) => n.hand === 'right');
      const lh = arr.notes.filter((n) => n.hand === 'left');
      assert.ok(rh.length > 0 && lh.length > 0, `${song.id} T${tier} must have both hands`);

      const rhEnd = Math.max(...rh.map((n) => n.end));
      const lhEnd = Math.max(...lh.map((n) => n.end));
      assert.ok(
        Math.abs(rhEnd - lhEnd) <= 2.5,
        `${song.id} T${tier} unbalanced ends: RH=${rhEnd}s LH=${lhEnd}s`
      );

      for (const n of arr.notes) {
        assert.ok(
          Number.isInteger(n.pitch) && n.pitch >= 36 && n.pitch <= 96,
          `${song.id} T${tier} pitch out of C2–C7 range: ${n.pitch}`
        );
        assert.ok(Number.isFinite(n.start) && Number.isFinite(n.duration) && n.duration > 0);
      }

      const startT = computeRestartSongTime(arr.notes);
      assert.ok(countVisibleFallingNotes(arr.notes, startT) >= 1, `${song.id} T${tier} no visible notes on restart`);

      if (i > 0) {
        assert.ok(
          arr.notes.length > compiled[i - 1].notes.length,
          `${song.id} note count must strictly grow: T${tier - 1}=${compiled[i - 1].notes.length} -> T${tier}=${arr.notes.length}`
        );
        assert.ok(
          arr.bpm >= compiled[i - 1].bpm,
          `${song.id} BPM must not decrease: T${tier - 1}=${compiled[i - 1].bpm} -> T${tier}=${arr.bpm}`
        );
        assert.ok(
          arr.duration >= compiled[i - 1].duration - 2.0,
          `${song.id} duration shrank: T${tier - 1}=${compiled[i - 1].duration}s -> T${tier}=${arr.duration}s`
        );
      }
    }

    assert.equal(compiled[0].scope, 'fragment', `${song.id} T1 must be fragment`);
    assert.equal(compiled[3].scope, 'full', `${song.id} T4 must be full`);
    assert.equal(compiled[4].scope, 'full', `${song.id} T5 must be full`);
    assert.ok(compiled[3].duration >= 42, `${song.id} T4 too short (${compiled[3].duration}s)`);
    assert.ok(compiled[4].duration >= 55, `${song.id} T5 too short (${compiled[4].duration}s)`);
    assert.ok(
      compiled[4].notes.length >= compiled[0].notes.length * 3,
      `${song.id} T5 (${compiled[4].notes.length}) must be >= 3x T1 (${compiled[0].notes.length})`
    );
  }

  assert.ok(totalArrangements >= 1010);

  // Flagship check: Für Elise goes from short easy fragment to full long multi-section master rondo
  const elise = CURATED_SONGS.find((s) => s.id === 'fur-elise');
  const elise1 = getSongArrangement(elise, 1);
  const elise5 = getSongArrangement(elise, 5);
  assert.ok(elise5.duration >= 100, `Für Elise T5 should be full-length (>=100s), got ${elise5.duration}s`);
  assert.ok(elise5.notes.length >= 450, `Für Elise T5 should be rich (>=450 notes), got ${elise5.notes.length}`);
  assert.ok(elise5.sections.length >= 5, `Für Elise T5 should have full rondo sections, got ${elise5.sections.length}`);
  assert.ok(elise1.duration < elise5.duration * 0.45);
  assert.equal(
    CURATED_SONGS.find((s) => s.id === 'hes-a-pirate-easy').title,
    "He's a Pirate (Piraci z Karaibów)"
  );

  // Flagship rock check: Metallica - Enter Sandman in full across all 5 difficulty tiers
  const sandman = CURATED_SONGS.find((s) => s.id === 'metallica-enter-sandman');
  assert.ok(sandman, 'Metallica - Enter Sandman must exist in CURATED_SONGS');
  assert.equal(sandman.artist, 'Metallica');
  assert.equal(sandman.year, 1991);
  assert.equal(sandman.decade, 'Lata 90.');
  const sandmanTiers = [1, 2, 3, 4, 5].map((t) => getSongArrangement(sandman, t));
  assert.ok(sandmanTiers[3].duration >= 200, `Enter Sandman T4 should be full-length (>=200s), got ${sandmanTiers[3].duration}s`);
  assert.ok(sandmanTiers[4].duration >= 220, `Enter Sandman T5 should be full concert length (>=220s), got ${sandmanTiers[4].duration}s`);
  assert.ok(sandmanTiers[3].sections.length >= 14, `Enter Sandman T4 should have all 14 full-song sections, got ${sandmanTiers[3].sections.length}`);
  assert.ok(sandmanTiers[4].sections.length >= 14, `Enter Sandman T5 should have all 14 full-song sections, got ${sandmanTiers[4].sections.length}`);
  assert.equal(sandmanTiers[4].bpm, 123);
});

test('Per-tier storage records arrangementScores, attempt history, deltas & per-tier FSRS with legacy migration', () => {
  const prevStorage = globalThis.localStorage;
  globalThis.localStorage = createMemoryStorage();
  try {
    // Seed a legacy flat score for oda-do-radosci (before per-tier upgrade)
    globalThis.localStorage.setItem(
      'klawisz_progress_v1',
      JSON.stringify({
        completedLessons: {},
        songScores: {
          'oda-do-radosci': { bestAccuracy: 88, stars: 2, plays: 3, bestScore: 710000, bestGrade: 'A' },
        },
      })
    );

    const migratedProg = loadProgress();
    const migratedT1 = getArrangementScore(migratedProg, 'oda-do-radosci', 1, 1);
    assert.ok(migratedT1 && migratedT1.isLegacyMigrated);
    assert.equal(migratedT1.bestAccuracy, 88);
    assert.equal(getArrangementScore(migratedProg, 'oda-do-radosci', 5, 1), null);

    // Record 3 progressive attempts on fur-elise tier 2
    const t0 = Date.UTC(2026, 11, 10, 18, 0, 0);
    const r1 = recordPracticeResult(
      'fur-elise',
      null,
      { hits: 70, missed: 20, wrong: 10, totalTarget: 100, maxStreak: 22 },
      { tier: 2, scope: 'fragment', tempoScale: 0.9, mode: 'wait', nowMs: t0 }
    );
    assert.equal(r1.accuracyDeltaVsLast, null);
    assert.equal(r1.tier, 2);

    const r2 = recordPracticeResult(
      'fur-elise',
      null,
      { hits: 86, missed: 10, wrong: 4, totalTarget: 100, maxStreak: 42 },
      { tier: 2, scope: 'fragment', tempoScale: 1.0, mode: 'wait', nowMs: t0 + 86_400_000 }
    );
    assert.ok(r2.accuracyDeltaVsLast > 0, 'Second run should show positive delta');
    assert.equal(r2.isNewPb, true);

    const r3 = recordPracticeResult(
      'fur-elise',
      null,
      { hits: 97, missed: 1, wrong: 0, totalTarget: 98, maxStreak: 80 },
      { tier: 2, scope: 'fragment', tempoScale: 1.0, mode: 'rhythm', nowMs: t0 + 2 * 86_400_000 }
    );
    assert.ok(r3.accuracy >= 96);

    const prog = loadProgress();
    const attempts = loadAttempts();
    const fsrs = loadFsrsCards();
    assert.equal(attempts.length, 3);
    assert.equal(prog.lastTierBySong['fur-elise'], 2);
    assert.equal(prog.arrangementScores['fur-elise::t2'].plays, 3);
    assert.ok(fsrs['song:fur-elise::t2'], 'Per-tier FSRS card must be stored');
    assert.ok(fsrs['song:fur-elise'], 'Aggregate legacy FSRS card must stay synced');
    assert.equal(classifyTierStatus(prog.arrangementScores['fur-elise::t2']), 'mastered');

    // Tier analytics & level-up recommendation
    const analysis = analyzeTierProgress(attempts, 'fur-elise', 2, prog, 3, t0 + 2 * 86_400_000 + 3600_000);
    assert.equal(analysis.trend, 'improving');
    assert.equal(analysis.readiness.action, 'level_up');
    assert.equal(analysis.readiness.targetTier, 3);
    assert.ok(analysis.lastRunHint.includes('Ostatnio'));

    const elise = CURATED_SONGS.find((s) => s.id === 'fur-elise');
    const profile = computePianistProfile({
      songs: CURATED_SONGS,
      progress: prog,
      attempts,
      glickoRating: 1300,
      nowMs: t0 + 2 * 86_400_000 + 3600_000,
    });
    assert.ok(profile.skillTier >= 2.0 && profile.skillTier <= 5.0);
    assert.equal(profile.playedSongsCount, 2); // fur-elise + migrated oda-do-radosci

    const rec = recommendTierForSong(elise, {
      pianistProfile: profile,
      progress: prog,
      attempts,
      nowMs: t0 + 2 * 86_400_000 + 3600_000,
    });
    assert.equal(rec.tier, 3, 'Should recommend advancing to tier 3 after mastering tier 2');
    assert.equal(rec.kind, 'advance');

    // Global series & played songs analytics
    const global = buildGlobalProgressSeries(attempts, { tierFilter: 2, daysFilter: 7, nowMs: t0 + 3 * 86_400_000 });
    assert.equal(global.length, 3);
    const rows = buildPlayedSongsAnalytics(CURATED_SONGS, prog, attempts, profile, t0 + 3 * 86_400_000);
    assert.equal(rows.length, 2);
    assert.equal(rows[0].song.id, 'fur-elise');
    assert.equal(rows[0].sparkline.length, 3);
  } finally {
    if (prevStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = prevStorage;
  }
});

test('Tempo-adjusted effective mastery and declining-trend step-down recommendation work cleanly', () => {
  assert.ok(
    computeEffectiveMastery(88, 1.0) > computeEffectiveMastery(92, 0.6),
    '88% at full tempo should outrank 92% at 60% tempo'
  );

  const now = Date.UTC(2026, 11, 18, 12, 0, 0);
  const attempts = [
    { id: 'a1', songId: 'fur-elise', tier: 4, ts: now - 3 * 86_400_000, accuracy: 82, score: 620000, grade: 'B', tempoScale: 1.0 },
    { id: 'a2', songId: 'fur-elise', tier: 4, ts: now - 2 * 86_400_000, accuracy: 62, score: 340000, grade: 'C', tempoScale: 1.0 },
    { id: 'a3', songId: 'fur-elise', tier: 4, ts: now - 1 * 86_400_000, accuracy: 58, score: 290000, grade: 'C', tempoScale: 1.0 },
  ];
  const progress = {
    arrangementScores: {
      'fur-elise::t4': { songId: 'fur-elise', tier: 4, bestAccuracy: 82, bestGrade: 'B', bestScore: 620000, plays: 3, lastAccuracy: 58, lastGrade: 'C' },
    },
    lastTierBySong: { 'fur-elise': 4 },
    songScores: {},
  };

  const analysis = analyzeTierProgress(attempts, 'fur-elise', 4, progress, 3, now);
  assert.equal(analysis.trend, 'declining');
  assert.equal(analysis.readiness.action, 'step_down');
  assert.equal(analysis.readiness.targetTier, 3);

  const elise = CURATED_SONGS.find((s) => s.id === 'fur-elise');
  const rec = recommendTierForSong(elise, { pianistProfile: { skillTier: 3.0 }, progress, attempts, nowMs: now });
  assert.equal(rec.tier, 3);
  assert.equal(rec.kind, 'step_down');
});
