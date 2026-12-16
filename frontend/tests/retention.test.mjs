import test from 'node:test';
import assert from 'node:assert/strict';

import {
  Rating,
  createFsrsCard,
  getRetrievability,
  getHalfLifeDays,
  reviewCard,
  gradeFromPractice,
  gradeFromTrainer,
  getMemoryStatus,
  getRustingSongs,
  selectNextTrainerItem,
} from '../src/retention/fsrsEngine.js';

const DAY_MS = 86_400_000;

test('01 FSRS: Retrievability R(0, S)=1 and R(S, S)=0.90 exactly', () => {
  const t0 = Date.UTC(2026, 11, 1);
  const res = reviewCard(createFsrsCard('song:oda', 'song'), Rating.Good, t0);
  const card = res.card;
  assert.equal(getRetrievability(card, t0), 1.0);

  const rAtS = getRetrievability(card, t0 + card.stability * DAY_MS);
  assert.ok(Math.abs(rAtS - 0.9) < 0.002, `Expected ~0.90, got ${rAtS}`);

  const hl = getHalfLifeDays(card);
  const rAtHL = getRetrievability(card, t0 + hl * DAY_MS);
  assert.ok(Math.abs(rAtHL - 0.5) < 0.002, `Expected ~0.50 at half-life, got ${rAtHL}`);
});

test('01 FSRS: Good/Easy grow stability while Again reduces stability and raises difficulty', () => {
  const t0 = Date.UTC(2026, 11, 1);
  const first = reviewCard(createFsrsCard('song:eliza', 'song'), Rating.Good, t0);
  const second = reviewCard(first.card, Rating.Good, t0 + 3 * DAY_MS);
  assert.ok(second.card.stability > first.card.stability, 'Stability must grow on successful recall');

  const lapsed = reviewCard(second.card, Rating.Again, t0 + 10 * DAY_MS);
  assert.ok(lapsed.card.stability < second.card.stability, 'Lapse must reduce stability');
  assert.ok(lapsed.card.difficulty >= second.card.difficulty, 'Lapse must increase difficulty');
  assert.equal(lapsed.card.lapses, 1);
});

test('01 FSRS: Trainer queue prioritizes rusting cards and avoids immediate repeats', () => {
  const t0 = Date.UTC(2026, 11, 1);
  const c60 = reviewCard(createFsrsCard('note:60', 'note'), Rating.Again, t0).card;
  const c62 = reviewCard(createFsrsCard('note:62', 'note'), Rating.Easy, t0 + 2 * DAY_MS).card;
  const map = { 'note:60': c60, 'note:62': c62 };

  const picked = selectNextTrainerItem([60, 62, 64], map, 'note:', 'note:62', t0 + 3 * DAY_MS);
  assert.equal(picked.item, 60);

  const songs = [{ id: 'oda', title: 'Oda' }, { id: 'eliza', title: 'Eliza' }];
  const sCard = reviewCard(createFsrsCard('song:oda', 'song'), Rating.Hard, t0).card;
  const rusting = getRustingSongs(songs, { 'song:oda': sCard }, t0 + 4 * DAY_MS);
  assert.equal(rusting.length, 1);
  assert.equal(rusting[0].song.id, 'oda');
  assert.ok(['rusting', 'critical'].includes(getMemoryStatus(sCard, t0 + 4 * DAY_MS).status));
  assert.equal(gradeFromPractice({ accuracy: 98, tempoScale: 1.0 }), Rating.Easy);
  assert.equal(gradeFromTrainer({ correct: true, usedHint: true, responseMs: 900 }), Rating.Hard);
});

import {
  addDays,
  computeHabitStrengthEMA,
  applyAutomaticStreakFreeze,
  computeStreakSummary,
  buildHeatmapGrid,
  getMicroMilestoneProgress,
} from '../src/retention/habitEngine.js';

test('02 Habit EMA: matches Loop Habit Tracker curve (~80% at 30d, ~96% at 60d) and survives single miss', () => {
  const today = '2026-12-15';
  const hist30 = {};
  for (let i = 29; i >= 0; i--) {
    hist30[addDays(today, -i)] = { seconds: 300, notesHit: 100, songsCompleted: 1 };
  }
  const s30 = computeHabitStrengthEMA(hist30, [], 300, today);
  assert.ok(s30 >= 78 && s30 <= 82, `Expected ~80% after 30 days, got ${s30}`);

  const hist60 = {};
  for (let i = 59; i >= 0; i--) {
    hist60[addDays(today, -i)] = { seconds: 300, notesHit: 100, songsCompleted: 1 };
  }
  const s60 = computeHabitStrengthEMA(hist60, [], 300, today);
  assert.ok(s60 >= 94 && s60 <= 98, `Expected ~96% after 60 days, got ${s60}`);

  // Single missed day after 30 days should decay gently, NOT reset to 0!
  delete hist30[addDays(today, -1)];
  const afterMiss = computeHabitStrengthEMA(hist30, [], 300, today);
  assert.ok(afterMiss >= 70, `EMA must remain strong after 1 miss, got ${afterMiss}`);
});

test('02 Streak Freeze: auto-bridges 1-day gap using freeze token and preserves streak', () => {
  const today = '2026-12-15';
  const hist = {
    '2026-12-11': { seconds: 320, notesHit: 50, songsCompleted: 1 },
    '2026-12-12': { seconds: 350, notesHit: 60, songsCompleted: 1 },
    '2026-12-13': { seconds: 400, notesHit: 80, songsCompleted: 2 },
    // Missed 2026-12-14!
  };
  const { state, freezeTriggered, daysFrozen } = applyAutomaticStreakFreeze(
    { dailyHistory: hist, dailyGoalSec: 300, streakFreezes: 1, frozenDays: [] },
    today
  );
  assert.equal(freezeTriggered, true);
  assert.equal(daysFrozen, 1);
  assert.equal(state.streakFreezes, 0);
  assert.deepEqual(state.frozenDays, ['2026-12-14']);

  const summary = computeStreakSummary(state, today);
  assert.equal(summary.currentStreak, 3);
  assert.equal(summary.streakAtRisk, true);

  const grid = buildHeatmapGrid(state.dailyHistory, state.frozenDays, 300, today, 26);
  assert.equal(grid.weeks.length, 26);
  assert.equal(grid.activeDays, 3);
  assert.equal(getMicroMilestoneProgress(600).reachedCount, 1);
});

import {
  GRADE_SCALE,
  getGradeDetails,
  judgeTimingOffset,
  getFeverState,
  computeScoreV2,
  evaluateGrade,
  computePbDelta,
  getNearMissMessage,
} from '../src/retention/rhythmScoring.js';

test('03 ScoreV2: osu!lazer Accuracy^5 nonlinearity, timing windows, Fever & SS-C ranks', () => {
  assert.equal(judgeTimingOffset(0.02, 'rhythm').tier, 'marvelous');
  assert.equal(judgeTimingOffset(-0.14, 'rhythm').earlyLate, 'WCZEŚNIE');
  assert.equal(judgeTimingOffset(0.15, 'rhythm').earlyLate, 'PÓŹNO');

  assert.equal(getFeverState(10).multiplier, 1);
  assert.equal(getFeverState(15).multiplier, 2);
  assert.equal(getFeverState(30).multiplier, 3);
  assert.equal(getFeverState(55).multiplier, 4);

  const N = 40;
  const maxComboW = (N * (N + 1)) / 2;
  const perfectRun = computeScoreV2({
    hits: N,
    missed: 0,
    wrong: 0,
    totalTarget: N,
    weightedHitSum: N,
    comboWeightSum: maxComboW,
    tempoScale: 1.0,
  });
  const sloppyRun = computeScoreV2({
    hits: N,
    missed: 0,
    wrong: 0,
    totalTarget: N,
    weightedHitSum: N * 0.85,
    comboWeightSum: maxComboW,
    tempoScale: 1.0,
  });
  // Accuracy^5 causes an 85% accuracy run to lose over half of the 500k accuracy component!
  assert.equal(perfectRun.score, 1_000_000);
  assert.ok(perfectRun.score - sloppyRun.score > 250_000, `Expected strong Accuracy^5 separation, got ${perfectRun.score - sloppyRun.score}`);

  assert.equal(evaluateGrade({ accuracyPct: 100, missed: 0, wrong: 0, hits: 40, totalTarget: 40 }).grade, 'SS');
  assert.equal(evaluateGrade({ accuracyPct: 96, missed: 1, wrong: 0, hits: 39, totalTarget: 40 }).grade, 'S');
  assert.equal(evaluateGrade({ accuracyPct: 90, missed: 3, wrong: 1, hits: 37, totalTarget: 40 }).grade, 'A');

  const delta = computePbDelta(400_000, 600_000, 20, 40);
  assert.equal(delta.ahead, true);
  assert.equal(delta.delta, 100_000);

  const msg = getNearMissMessage({ accuracyPct: 93, grade: 'A', fullCombo: false, isNewPb: false, scoreDelta: 0, missed: 2, wrong: 0, remainingDailySec: 0 });
  assert.ok(msg.includes('S'));
});

import {
  computePrdConstant,
  createDefaultRewardsState,
  getNextDropChance,
  rollMysteryDrop,
  DAILY_DROP_CAP,
} from '../src/retention/rewardEngine.js';

test('04 PRD Rewards: C-constant accuracy, escalating chance, hard pity, Habitica bonus & Daily Cap', () => {
  // Known Dota 2 / Warcraft III PRD value: P=0.25 -> C ≈ 0.08474
  const c25 = computePrdConstant(0.25);
  assert.ok(Math.abs(c25 - 0.08474) < 0.002, `Expected C(0.25) ≈ 0.08474, got ${c25}`);

  let state = createDefaultRewardsState('2026-12-15');
  const p1 = getNextDropChance(state, {});
  const pRusting = getNextDropChance(state, { wasRusting: true, grade: 'S' });
  assert.ok(pRusting > p1 + 0.2, 'Rusting song + S grade must boost Habitica drop chance');

  // Force misses using rng = () => 0.99 until hard pity triggers on 6th attempt
  for (let i = 0; i < 5; i++) {
    const r = rollMysteryDrop(state, { todayKey: '2026-12-15', accuracyPct: 85 }, () => 0.99);
    assert.equal(r.dropped, false);
    state = r.state;
  }
  assert.equal(state.dryStreak, 5);
  assert.equal(getNextDropChance(state, {}), 1.0, 'Hard pity guarantees 100% on 6th attempt');

  const hit = rollMysteryDrop(state, { todayKey: '2026-12-15', accuracyPct: 92, isNewPb: true }, () => 0.5);
  assert.equal(hit.dropped, true);
  assert.equal(hit.state.dryStreak, 0);
  assert.equal(hit.state.dropsTodayCount, 1);

  // Enforce Daily Drop Cap (3/day)
  let cappedState = { ...hit.state, dropsTodayCount: DAILY_DROP_CAP };
  const blocked = rollMysteryDrop(cappedState, { todayKey: '2026-12-15', accuracyPct: 99 }, () => 0.0);
  assert.equal(blocked.dropped, false);
  assert.equal(blocked.capped, true);
});

import {
  updateGlicko2,
  getLadderTargetRating,
  pickChallengeForRating,
  getGlickoTier,
} from '../src/retention/glicko2Engine.js';

test('05 Glicko-2: matches Mark Glickman official paper worked numerical example', () => {
  // Official Glicko-2 paper example:
  // Player r=1500, RD=200, sigma=0.06, tau=0.5 against 3 opponents:
  // (1400, RD=30, win=1), (1550, RD=100, loss=0), (1700, RD=300, loss=0)
  // Expected: r' ≈ 1464.06, RD' ≈ 151.52, sigma' ≈ 0.05999
  const res = updateGlicko2(
    { rating: 1500, rd: 200, volatility: 0.06 },
    [
      { rating: 1400, rd: 30, score: 1 },
      { rating: 1550, rd: 100, score: 0 },
      { rating: 1700, rd: 300, score: 0 },
    ],
    0.5
  );
  assert.ok(Math.abs(res.rating - 1464.06) < 0.25, `Expected ~1464.06, got ${res.rating}`);
  assert.ok(Math.abs(res.rd - 151.52) < 0.25, `Expected ~151.52, got ${res.rd}`);
  assert.ok(Math.abs(res.volatility - 0.05999) < 0.0005, `Expected ~0.05999, got ${res.volatility}`);

  // Ladder progression climbs smoothly from easy notes to advanced chords
  assert.ok(getLadderTargetRating(20) > getLadderTargetRating(0));
  const easyCh = pickChallengeForRating(950, null, () => 0);
  const hardCh = pickChallengeForRating(2000, null, () => 0);
  assert.ok(hardCh.rating > easyCh.rating + 600);
  assert.equal(getGlickoTier(1950).title, 'Arcymistrz Akordów');
});

import {
  detectWeakSpotRange,
  evaluateLoopDdaStep,
  bucketMistakesForTimeline,
} from '../src/retention/practiceDdaEngine.js';

test('06 Weak-Spot Clustering & Flow DDA: isolates densest bars and ramps tempo up/down', () => {
  const mistakes = [
    { time: 14.2, pitch: 64, kind: 'missed', weight: 1.2 },
    { time: 15.1, pitch: 65, kind: 'wrong', weight: 1.0 },
    { time: 15.6, pitch: 67, kind: 'missed', weight: 1.2 },
    { time: 16.0, pitch: 64, kind: 'missed', weight: 1.2 },
    { time: 3.1, pitch: 60, kind: 'wrong', weight: 1.0 },
  ];
  // 120 BPM, 4/4 -> bar = 2.0s; hotspot around 14-16s (bars 8..9)
  const spot = detectWeakSpotRange(mistakes, 32, 120, 4);
  assert.ok(spot !== null);
  assert.ok(spot.a <= 14.2 && spot.b >= 16.0, `Expected range covering 14.2..16.0, got ${spot.a}..${spot.b}`);
  assert.equal(spot.mistakeCount, 4);
  assert.equal(spot.recommendedTempo, 0.7);

  const up = evaluateLoopDdaStep({ currentTempo: 0.7, hits: 12, missed: 0, wrong: 0, targetTempo: 1.0 });
  assert.equal(up.action, 'ramp_up');
  assert.equal(up.nextTempo, 0.75);

  const reached = evaluateLoopDdaStep({ currentTempo: 0.95, hits: 10, missed: 0, wrong: 0, targetTempo: 1.0 });
  assert.equal(reached.nextTempo, 1.0);
  assert.equal(reached.reachedTarget, true);

  const down = evaluateLoopDdaStep({ currentTempo: 0.7, hits: 5, missed: 4, wrong: 2 });
  assert.equal(down.action, 'ease_down');
  assert.equal(down.nextTempo, 0.65);

  const ticks = bucketMistakesForTimeline(mistakes, 32);
  assert.ok(ticks.length >= 4);
});

import {
  generateDailyQuests,
  createDefaultQuestsState,
  applyQuestProgress,
  getLevelInfo,
  getZeigarnikHook,
} from '../src/retention/questEngine.js';

test('07 Daily Quests & XP: deterministic per date, awards XP + grand bonus, detects Zeigarnik hook', () => {
  const qA = generateDailyQuests('2026-12-15');
  const qB = generateDailyQuests('2026-12-15');
  assert.deepEqual(qA.map((x) => x.id), qB.map((x) => x.id), 'Daily quests must be deterministic for same date');
  assert.equal(qA.length, 3);

  let st = createDefaultQuestsState('2026-12-15');
  // Partial progress on Tier 1 quest triggers Zeigarnik hook
  const step1 = applyQuestProgress(st, '2026-12-15', { addNotesHit: 60, todaySeconds: 120, directXp: 30 });
  st = step1.state;
  const hook = getZeigarnikHook(st);
  assert.ok(hook !== null && hook.pct > 0 && hook.pct < 100);

  // Complete all 3 quests at once -> awards all XP + 100 grand bonus
  const step2 = applyQuestProgress(st, '2026-12-15', {
    addNotesHit: 200,
    todaySeconds: 400,
    combo: 30,
    accuracy: 96,
    score: 800000,
    addSongsCompleted: 3,
    addTrainerSolved: 10,
    dailyGoalMet: true,
  });
  assert.equal(step2.allThreeJustFinished, true);
  assert.ok(step2.state.totalXp >= 300);
  const lvl = getLevelInfo(step2.state.totalXp);
  assert.ok(lvl.level >= 2, `Expected level >= 2, got ${lvl.level}`);
});

import {
  rankRecommendedSongs,
  buildPostSessionCarousel,
  createDefaultBanditState,
  computeRecoveringArmScore,
  selectRecoveringBanditTrigger,
  recordBanditFeedback,
} from '../src/retention/recommenderBandit.js';

test('08 X-Algorithm Ranker & Duolingo Recovering Bandit: diversity penalty, recovery & learning', () => {
  const now = Date.UTC(2026, 11, 15, 18, 0, 0);
  const songs = [
    { id: 's1', title: 'S1', category: 'Klasyka', difficulty: 2, duration: 60 },
    { id: 's2', title: 'S2', category: 'Klasyka', difficulty: 2, duration: 60 },
    { id: 's3', title: 'S3', category: 'Kolędy', difficulty: 2, duration: 60 },
    { id: 's4', title: 'S4', category: 'Filmowe', difficulty: 2, duration: 60 },
  ];
  // s1 is near-miss (88% accuracy), s2 is same category, s3 & s4 are other categories
  const progress = {
    songScores: {
      s1: { bestAccuracy: 88, stars: 2, plays: 2, lastPlayedAt: now - 86_400_000 },
      s2: { bestAccuracy: 98, stars: 3, plays: 5, lastPlayedAt: now - 300_000 }, // played 5 mins ago -> recency penalty
    },
  };
  const recs = rankRecommendedSongs(songs, { progress, fsrsCards: {}, favorites: [], nowMs: now, limit: 3 });
  assert.equal(recs.length, 3);
  assert.equal(recs[0].song.id, 's1', 'Near-miss song should rank #1');
  // Category Diversity Penalty ensures s3 & s4 beat same-category recently-played s2
  const cats = new Set(recs.map((r) => r.song.category));
  assert.equal(cats.size, 3, 'Diversity penalty must diversify recommended categories');

  // Recovering Bandit: recently shown arm has sharply suppressed score and recovers over 24h
  let bandit = createDefaultBanditState();
  const scoreFresh = computeRecoveringArmScore(bandit.arms.streak_risk, 1, now);
  bandit = recordBanditFeedback(bandit, 'streak_risk', 'dismissed', now);
  const scoreImmediate = computeRecoveringArmScore(bandit.arms.streak_risk, 2, now + 60_000);
  const scoreRecovered = computeRecoveringArmScore(bandit.arms.streak_risk, 2, now + 36 * 3600_000);
  assert.ok(scoreImmediate < scoreFresh * 0.35, 'Freshly dismissed arm must be strongly suppressed');
  assert.ok(scoreRecovered > scoreImmediate * 3, 'Arm must recover over time');

  // Clicking an arm increases its alpha and selects contextual triggers cleanly
  bandit = recordBanditFeedback(bandit, 'storm_challenge', 'clicked', now - 48 * 3600_000);
  assert.ok(bandit.arms.storm_challenge.alpha > 2.0);
  const trigger = selectRecoveringBanditTrigger(
    bandit,
    { songs, progress, fsrsCards: {}, mastery: { habit: { todayGoalMet: false, remainingTodaySec: 240 } }, glicko: { rating: 1250 } },
    now
  );
  assert.ok(trigger && trigger.armId && trigger.text.length > 10);
});

test('09 Completion Summary: Grade scale Polish descriptions & Post-session song carousel curation', () => {
  // Grade scale covers C -> B -> A -> S -> SS with explicit Polish verdicts & meanings
  assert.deepEqual(
    GRADE_SCALE.map((g) => g.grade),
    ['C', 'B', 'A', 'S', 'SS']
  );
  const gradeA = getGradeDetails('A');
  assert.equal(gradeA.verdict, 'Świetnie!');
  assert.ok(gradeA.meaning.includes('88%'));
  assert.equal(getGradeDetails('C').verdict, 'Do poćwiczenia');
  assert.equal(getGradeDetails('SS').verdict, 'Perfekcyjnie!');

  const evalA = evaluateGrade({ accuracyPct: 91, missed: 2, wrong: 1, hits: 38, totalTarget: 40 });
  assert.equal(evalA.grade, 'A');
  assert.equal(evalA.verdict, 'Świetnie!');

  // Post-session carousel blends favorites/frequently played + fresh similar-vibe/discovery proposals
  const now = Date.UTC(2026, 11, 16, 18, 0, 0);
  const catalog = [
    { id: 'active', title: 'Dni, których nie znamy', artist: 'Marek Grechuta', genre: 'Poezja śpiewana', decade: '1970s', difficulty: 2, duration: 55 },
    { id: 'fav1', title: 'Różowa Pantera', artist: 'Henry Mancini', genre: 'Filmowe', decade: '1960s', difficulty: 2, duration: 48 },
    { id: 'freq1', title: 'Jak zapomnieć', artist: 'Jeden Osiem L', genre: 'Hip-Hop', decade: '2000s', difficulty: 2, duration: 50 },
    { id: 'same-artist', title: 'Będziesz moją panią', artist: 'Marek Grechuta', genre: 'Poezja śpiewana', decade: '1970s', difficulty: 2, duration: 52 },
    { id: 'fresh1', title: 'Interstellar', artist: 'Hans Zimmer', genre: 'Filmowe', decade: '2010s', difficulty: 3, duration: 64 },
    { id: 'fresh2', title: 'Oda do Radości', artist: 'Beethoven', genre: 'Klasyka', decade: 'Klasyka', difficulty: 1, duration: 40 },
  ];
  const progress = {
    songScores: {
      fav1: { bestAccuracy: 94, stars: 3, plays: 5, bestGrade: 'A', lastPlayedAt: now - 3600_000 },
      freq1: { bestAccuracy: 86, stars: 2, plays: 4, bestGrade: 'B', lastPlayedAt: now - 7200_000 },
    },
  };
  const songPracticeSeconds = { fav1: 420, freq1: 260 };

  const mixRes = buildPostSessionCarousel(catalog, {
    activeSong: catalog[0],
    progress,
    favorites: ['fav1'],
    songPracticeSeconds,
    mode: 'mix',
    limit: 6,
    nowMs: now,
  });
  assert.ok(!mixRes.items.some((i) => i.song.id === 'active'), 'Active song must be excluded from carousel');
  assert.equal(mixRes.items[0].song.id, 'fav1', 'Favorite/frequent song should lead mixed carousel');
  assert.ok(mixRes.items[0].reason.includes('Ulubiony'));
  assert.ok(mixRes.items.slice(0, 4).some((i) => i.pool === 'proposal'), 'First 4 visible cards must include fresh proposals');
  assert.ok(mixRes.items.slice(0, 4).some((i) => i.pool === 'joy'), 'First 4 visible cards must include joy/frequent picks');
  assert.equal(mixRes.counts.favorites, 2);

  const favOnly = buildPostSessionCarousel(catalog, {
    activeSong: catalog[0],
    progress,
    favorites: ['fav1'],
    songPracticeSeconds,
    mode: 'favorites',
    limit: 6,
    nowMs: now,
  });
  assert.deepEqual(favOnly.items.map((i) => i.song.id), ['fav1', 'freq1']);

  const discoverOnly = buildPostSessionCarousel(catalog, {
    activeSong: catalog[0],
    progress,
    favorites: ['fav1'],
    songPracticeSeconds,
    mode: 'discover',
    limit: 6,
    nowMs: now,
  });
  assert.ok(discoverOnly.items.some((i) => i.song.id === 'same-artist'), 'Same artist/vibe song should appear in discover proposals');
});
