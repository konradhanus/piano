import test from 'node:test';
import assert from 'node:assert/strict';

import { CURATED_SONGS } from '../src/data/songs.js';
import {
  createDefaultReelsProfile,
  recordReelSignal,
  generateReelsBatch,
  applyProfileDecay,
  summarizeAlgorithmProfile,
} from '../src/retention/reelsFeedEngine.js';

test('Reels Engine: watch completion, rewatch & Studio launch raise taste affinity while fast skip lowers it', () => {
  const now = Date.now();
  let profile = createDefaultReelsProfile(now);
  const pinkPanther = CURATED_SONGS.find((s) => s.id === 'mancini-rozowa-pantera');
  const discoSong = CURATED_SONGS.find((s) => s.genre === 'Disco i biesiadne');

  // Rewatch Pink Panther (Filmowa) -> strong positive signal
  profile = recordReelSignal(
    profile,
    pinkPanther,
    { type: 'dwell', dwellMs: 32000, durationMs: 28000, loops: 1 },
    now
  );
  assert.ok(profile.genreAffinity['Filmowa'] >= 1.5, 'Rewatch must boost genre affinity');
  assert.equal(profile.songStats[pinkPanther.id].completions, 1);
  assert.equal(profile.songStats[pinkPanther.id].rewatches, 1);

  // Fast skip Disco song (< 2.4s) -> negative implicit signal
  profile = recordReelSignal(
    profile,
    discoSong,
    { type: 'dwell', dwellMs: 900, durationMs: 20000, loops: 0 },
    now + 2000
  );
  assert.ok(profile.genreAffinity['Disco i biesiadne'] < 0, 'Fast skip must decrease genre affinity');
  assert.equal(profile.songStats[discoSong.id].fastSkips, 1);

  // Launch Pink Panther in Studio -> highest utility signal
  const before = profile.genreAffinity['Filmowa'];
  profile = recordReelSignal(profile, pinkPanther, { type: 'play_in_studio' }, now + 5000);
  assert.ok(profile.genreAffinity['Filmowa'] > before + 2.5);
});

test('Reels Engine: 75/25 exploitation/exploration schedule, artist diversity, and infinite wrap work cleanly', () => {
  const now = Date.now();
  let profile = createDefaultReelsProfile(now);
  const rockSongs = CURATED_SONGS.filter((s) => s.genre === 'Polski Rock');
  for (const s of rockSongs.slice(0, 3)) {
    profile = recordReelSignal(profile, s, { type: 'favorite', added: true }, now);
  }

  const batch1 = generateReelsBatch(CURATED_SONGS, {
    profile,
    favorites: rockSongs.slice(0, 2).map((s) => s.id),
    startIndex: 0,
    batchSize: 8,
    nowMs: now,
    sessionSeed: 42,
  });

  assert.equal(batch1.length, 8);
  // Every 4th card (indices 3 and 7) must be an exploration/discovery wildcard slot!
  assert.equal(batch1[3].slotKind, 'explore');
  assert.equal(batch1[7].slotKind, 'explore');
  assert.equal(batch1[0].slotKind, 'exploit');

  // Diversity constraint: no two adjacent cards should have the exact same artist
  for (let i = 1; i < batch1.length; i++) {
    assert.notEqual(
      batch1[i].song.artist,
      batch1[i - 1].song.artist,
      `Adjacent duplicate artist at slot ${i}: ${batch1[i].song.artist}`
    );
  }

  // Infinite wrap: even when excluding all 202 songs, still returns a fresh full batch!
  const wrappedBatch = generateReelsBatch(CURATED_SONGS, {
    profile,
    excludeIds: CURATED_SONGS.map((s) => s.id),
    startIndex: 202,
    batchSize: 8,
    nowMs: now,
    sessionSeed: 42,
  });
  assert.equal(wrappedBatch.length, 8);
});

test('Reels Engine: Monolith expirable embeddings decay gently over 21 days & Not Interested suppresses song', () => {
  const t0 = 1_700_000_000_000;
  let profile = createDefaultReelsProfile(t0);
  const song = CURATED_SONGS[0];
  profile = recordReelSignal(profile, song, { type: 'favorite', added: true }, t0);
  const initialAff = profile.genreAffinity[song.genre];

  // After 21 days, affinity decays to ~1/e (~36.8%)
  const decayed = applyProfileDecay(profile, t0 + 21 * 24 * 3600 * 1000);
  assert.ok(decayed.genreAffinity[song.genre] < initialAff * 0.42);
  assert.ok(decayed.genreAffinity[song.genre] > initialAff * 0.31);

  // Not Interested sets 7-day suppression and summarizes cleanly
  const dismissed = recordReelSignal(profile, song, { type: 'not_interested' }, t0 + 1000);
  assert.ok(dismissed.songStats[song.id].dismissedUntil > t0 + 6 * 24 * 3600 * 1000);
  const summary = summarizeAlgorithmProfile(profile, CURATED_SONGS, [song.id]);
  assert.equal(summary.explorationPct, 25);
  assert.ok(summary.topGenres.length >= 1);
});
