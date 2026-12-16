import test from 'node:test';
import assert from 'node:assert/strict';

import { CURATED_SONGS } from '../src/data/songs.js';
import {
  computeSongBarBlocks,
  findBarBlockIndex,
  getDrillCountdownState,
} from '../src/retention/barDrillEngine.js';

test('Bar Drill Engine: slices 3/4 waltz (Grechuta) and 4/4 song into clean measure blocks', () => {
  const grechuta = CURATED_SONGS.find((s) => s.id === 'grechuta-dni-ktorych-nie-znamy');
  const blocks2 = computeSongBarBlocks(grechuta, 2);
  assert.ok(blocks2.length >= 6, `Expected >= 6 two-bar blocks, got ${blocks2.length}`);
  assert.equal(blocks2[0].label, 'Takty 1–2');
  assert.equal(blocks2[1].label, 'Takty 3–4');
  assert.ok(blocks2[0].b > blocks2[0].a + 1.0);
  assert.ok(blocks2[1].a < blocks2[1].b);

  const blocks1 = computeSongBarBlocks(grechuta, 1);
  assert.equal(blocks1[0].label, 'Takt 1');
  assert.equal(blocks1[1].label, 'Takt 2');

  const midTime = (blocks2[2].a + blocks2[2].b) / 2;
  assert.equal(findBarBlockIndex(blocks2, midTime), 2);
});

test('Bar Drill Engine: repetition countdown computes done, remaining & completion cleanly', () => {
  const s0 = getDrillCountdownState(0, 5);
  assert.equal(s0.remaining, 5);
  assert.equal(s0.completed, false);
  assert.match(s0.statusText, /0\/5/);
  assert.match(s0.statusText, /zostało 5×/);

  const s3 = getDrillCountdownState(3, 5);
  assert.equal(s3.remaining, 2);
  assert.equal(s3.completed, false);
  assert.match(s3.statusText, /3\/5/);
  assert.match(s3.statusText, /zostało 2×/);

  const s5 = getDrillCountdownState(5, 5);
  assert.equal(s5.remaining, 0);
  assert.equal(s5.completed, true);
  assert.match(s5.statusText, /Zaliczono 5\/5/);

  // Extra warm-up passes stay completed with 0 remaining
  const s7 = getDrillCountdownState(7, 5);
  assert.equal(s7.remaining, 0);
  assert.equal(s7.completed, true);
});
