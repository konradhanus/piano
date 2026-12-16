import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CURATED_SONGS,
  SONG_GENRES,
  SONG_DECADES,
} from '../src/data/songs.js';

test('Curated repertoire includes 200+ playable songs covering Pink Panther, world icons & 1966–2026 Polish hits', () => {
  assert.ok(CURATED_SONGS.length >= 200, `Expected >= 200 songs, got ${CURATED_SONGS.length}`);

  const pinkPanther = CURATED_SONGS.find((s) => s.id === 'mancini-rozowa-pantera');
  assert.ok(pinkPanther, 'Henry Mancini - Różowa Pantera must exist');
  assert.equal(pinkPanther.artist, 'Henry Mancini');
  assert.equal(pinkPanther.year, 1963);
  assert.equal(pinkPanther.genre, 'Filmowa');
  assert.equal(pinkPanther.decade, 'Lata 60.–70.');
  assert.ok(pinkPanther.notes.length >= 80, 'Różowa Pantera arrangement should be full multi-section');

  for (const requiredId of [
    'zimmer-interstellar',
    'tiersen-comptine-amelia',
    'williams-harry-potter',
    'williams-marsz-imperialny',
    'rota-ojciec-chrzestny',
    'yiruma-river-flows-in-you',
    'lennon-imagine',
    'queen-bohemian-rhapsody',
    'cohen-hallelujah',
  ]) {
    assert.ok(
      CURATED_SONGS.some((s) => s.id === requiredId),
      `Expected iconic song ${requiredId} to exist`
    );
  }

  const grechuta = CURATED_SONGS.find((s) => s.id === 'grechuta-dni-ktorych-nie-znamy');
  assert.ok(grechuta, 'Marek Grechuta - Dni, których nie znamy must exist');
  assert.equal(grechuta.artist, 'Marek Grechuta');
  assert.equal(grechuta.year, 1971);
  assert.equal(grechuta.genre, 'Poezja śpiewana');
  assert.equal(grechuta.decade, 'Lata 60.–70.');
  assert.deepEqual(grechuta.timeSignature, [3, 4]);
  assert.ok(grechuta.notes.length >= 60, 'Grechuta arrangement should be full multi-section');

  const jedenOsiemL = CURATED_SONGS.find((s) => s.id === 'jeden-osiem-l-jak-zapomniec');
  assert.ok(jedenOsiemL, 'Jeden Osiem L - Jak zapomnieć must exist');
  assert.equal(jedenOsiemL.artist, 'Jeden Osiem L');
  assert.equal(jedenOsiemL.year, 2003);
  assert.equal(jedenOsiemL.genre, 'Hip-Hop / Rap');
  assert.equal(jedenOsiemL.decade, '2000–2009');
  assert.ok(jedenOsiemL.notes.length >= 60, 'Jak zapomnieć arrangement should be full multi-section');
});

test('Every curated song has unique id, valid genre/decade, balanced 2-hand parts, and fits Casio LK-280 (C2–C7)', () => {
  const seenIds = new Set();

  for (const s of CURATED_SONGS) {
    assert.ok(!seenIds.has(s.id), `Duplicate song id: ${s.id}`);
    seenIds.add(s.id);

    assert.ok(SONG_GENRES.includes(s.genre), `Invalid genre for ${s.id}: ${s.genre}`);
    assert.ok(SONG_DECADES.includes(s.decade), `Invalid decade for ${s.id}: ${s.decade}`);
    assert.ok(s.notes.length >= 20, `Too few notes in ${s.id}: ${s.notes.length}`);

    const rh = s.notes.filter((n) => n.hand === 'right');
    const lh = s.notes.filter((n) => n.hand === 'left');
    assert.ok(rh.length > 0, `Missing right-hand notes in ${s.id}`);
    assert.ok(lh.length > 0, `Missing left-hand notes in ${s.id}`);

    const rhEnd = Math.max(...rh.map((n) => n.end));
    const lhEnd = Math.max(...lh.map((n) => n.end));
    assert.ok(
      Math.abs(rhEnd - lhEnd) <= 2.5,
      `Unbalanced RH/LH end times in ${s.id}: RH=${rhEnd}s LH=${lhEnd}s`
    );

    for (const n of s.notes) {
      assert.ok(
        Number.isInteger(n.pitch) && n.pitch >= 36 && n.pitch <= 96,
        `Out-of-range MIDI pitch in ${s.id}: ${n.pitch} (${n.hand})`
      );
      assert.ok(
        Number.isFinite(n.start) && Number.isFinite(n.duration) && n.duration > 0,
        `Invalid timing in ${s.id}`
      );
    }
  }
});

test('All decades from 1980 to 2026 and all canonical genres are richly populated', () => {
  const decadesToCheck = ['Lata 60.–70.', 'Lata 80.', 'Lata 90.', '2000–2009', '2010–2019', '2020–2026', 'Klasyka i tradycja'];
  for (const dec of decadesToCheck) {
    const count = CURATED_SONGS.filter((s) => s.decade === dec).length;
    assert.ok(count >= 10, `Expected >= 10 songs in ${dec}, got ${count}`);
  }

  for (const genre of SONG_GENRES.filter((g) => g !== 'Wszystkie')) {
    const count = CURATED_SONGS.filter((s) => s.genre === genre).length;
    assert.ok(count >= 4, `Expected >= 4 songs in genre ${genre}, got ${count}`);
  }
});
