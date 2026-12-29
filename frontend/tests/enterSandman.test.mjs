import test from 'node:test';
import assert from 'node:assert/strict';

import { CURATED_SONGS } from '../src/data/songs.js';
import { getSongArrangement } from '../src/data/arrangementEngine.js';

const INTRO_PITCHES = [52, 64, 67, 58, 57, 64]; // E3, E4, G4 (peak), Bb3 (tritone), A3, E4
const INTRO_BEATS = [0, 1, 1.5, 2, 2.5, 3.5];

const FS_RIFF_PITCH_CLASSES = [6, 6, 9, 0, 11, 6]; // F#, F#, A, C (tritone), B, F#
const TURNAROUND_PITCH_CLASSES = [7, 4, 6, 4, 6, 7, 6]; // G, E, F#, E, F#, G, F#
const TURNAROUND_BEATS = [0, 1, 1.5, 2, 2.5, 3, 3.5];

const START_OFFSET_SEC = 0.6;

function beatOf(note, bpm) {
  return ((note.start - START_OFFSET_SEC) * bpm) / 60;
}

function roundBeat(val) {
  const r = Math.round(val * 4) / 4; // snap to 16th-note grid (0.25 beat) to neutralize toFixed(2) time rounding
  return r === 0 ? 0 : r;
}

function sectionBeatOf(sec, bpm) {
  if (typeof sec.beat === 'number') return sec.beat;
  return Math.round((((sec.time - START_OFFSET_SEC) * bpm) / 60) * 2) / 2;
}

function getNotesInBeatWindow(notes, bpm, startBeat, endBeat, hand = null) {
  return notes
    .filter((n) => {
      if (hand && n.hand !== hand) return false;
      const b = beatOf(n, bpm);
      return b >= startBeat - 0.02 && b < endBeat - 0.02;
    })
    .sort((a, b) => a.start - b.start || a.pitch - b.pitch);
}

function groupByBeatOnset(notes, bpm) {
  const groups = [];
  for (const n of notes) {
    const b = Math.round(beatOf(n, bpm) * 100) / 100;
    const last = groups[groups.length - 1];
    if (last && Math.abs(last.beat - b) < 0.03) {
      last.pitches.push(n.pitch);
    } else {
      groups.push({ beat: b, pitches: [n.pitch] });
    }
  }
  return groups;
}

function findSemitoneClashes(notes) {
  const rh = notes.filter((n) => n.hand === 'right');
  const lh = notes.filter((n) => n.hand === 'left');
  const clashes = [];
  const EPS = 0.015; // ignore microscopic release-overlap boundaries

  for (const r of rh) {
    for (const l of lh) {
      const overlap = Math.min(r.end, l.end) - Math.max(r.start, l.start);
      if (overlap > EPS) {
        const mod = Math.abs(r.pitch - l.pitch) % 12;
        if (mod === 1 || mod === 11) {
          clashes.push({
            start: Number(Math.max(r.start, l.start).toFixed(3)),
            rhPitch: r.pitch,
            lhPitch: l.pitch,
            intervalMod12: mod,
          });
        }
      }
    }
  }
  return clashes;
}

test('Enter Sandman base song & ALL 5 tiers open with the exact authentic intro riff contour & syncopation', () => {
  const base = CURATED_SONGS.find((s) => s.id === 'metallica-enter-sandman');
  assert.ok(base, 'metallica-enter-sandman must exist in CURATED_SONGS');
  assert.equal(base.bpm, 123);
  assert.equal(base.keySignature, 'e-moll');
  assert.deepEqual(base.timeSignature, [4, 4]);

  const variants = [
    { label: 'base', song: base },
    ...[1, 2, 3, 4, 5].map((tier) => ({ label: `T${tier}`, song: getSongArrangement(base, tier) })),
  ];

  for (const { label, song } of variants) {
    // Check all 4 bars of Clean Intro (beats 0..16)
    for (let bar = 0; bar < 4; bar++) {
      const barStart = bar * 4;
      const rhBar = getNotesInBeatWindow(song.notes, song.bpm, barStart, barStart + 4, 'right');
      assert.equal(
        rhBar.length,
        6,
        `${label} Intro bar ${bar + 1}: expected 6 RH notes, got ${rhBar.length}`
      );
      assert.deepEqual(
        rhBar.map((n) => n.pitch),
        INTRO_PITCHES,
        `${label} Intro bar ${bar + 1}: pitch contour must match E3-E4-G4-Bb3-A3-E4`
      );
      const relBeats = rhBar.map((n) => roundBeat(beatOf(n, song.bpm) - barStart));
      assert.deepEqual(
        relBeats,
        INTRO_BEATS,
        `${label} Intro bar ${bar + 1}: rhythm must match [0, 1, 1.5, 2, 2.5, 3.5]`
      );

      // LH holds clean E2 (MIDI 40) pedal during Clean Intro (no B2 clash!)
      const lhBar = getNotesInBeatWindow(song.notes, song.bpm, barStart, barStart + 4, 'left');
      assert.ok(lhBar.length >= 1, `${label} Intro bar ${bar + 1}: expected LH E2 pedal`);
      assert.ok(
        lhBar.every((n) => n.pitch === 40),
        `${label} Intro bar ${bar + 1}: Clean Intro LH must be pure E2 (40), got ${lhBar.map((n) => n.pitch)}`
      );
    }
  }
});

test('Enter Sandman features authentic Bar-4 turnaround, transposed F# minor Pre-Chorus, and F#5->C5->B5 Chorus', () => {
  const base = CURATED_SONGS.find((s) => s.id === 'metallica-enter-sandman');
  const variants = [
    { label: 'base', tier: 0, song: base },
    ...[1, 2, 3, 4, 5].map((tier) => ({ label: `T${tier}`, tier, song: getSongArrangement(base, tier) })),
  ];

  for (const { label, tier, song } of variants) {
    // 1. Pre-Chorus (exists in base & T2..T5): verify exact whole-step transposed F# minor riff on bar 2
    const preSec = song.sections.find((s) => /Pre-Chorus/i.test(s.label));
    if (tier !== 1) {
      assert.ok(preSec, `${label}: expected Pre-Chorus section`);
      const bar2Start = sectionBeatOf(preSec, song.bpm) + 4;
      const rhBar2 = getNotesInBeatWindow(song.notes, song.bpm, bar2Start, bar2Start + 4, 'right');
      const rhOnsets = groupByBeatOnset(rhBar2, song.bpm);

      // Every tier's bar-2 Pre-Chorus answer plays F# -> F#' -> A' -> C (tritone) -> B -> F#'
      // (T5 splits beat 1 into two 8ths [0, 0.5] before the same [1, 1.5, 2, 2.5, 3.5] contour)
      const relBeats = rhOnsets.map((g) => roundBeat(g.beat - bar2Start));
      const leadPitchClasses = rhOnsets.map((g) => Math.min(...g.pitches) % 12);
      const topPitchClasses = rhOnsets.map((g) => Math.max(...g.pitches) % 12);

      if (tier === 5) {
        assert.deepEqual(relBeats, [0, 0.5, 1, 1.5, 2, 2.5, 3.5], `${label}: T5 Pre-Chorus bar-2 rhythm`);
        assert.deepEqual(
          [leadPitchClasses[0], ...topPitchClasses.slice(2)],
          FS_RIFF_PITCH_CLASSES,
          `${label}: T5 Pre-Chorus bar-2 must transpose riff to F# minor`
        );
      } else {
        assert.deepEqual(relBeats, INTRO_BEATS, `${label}: Pre-Chorus bar-2 rhythm must match riff`);
        assert.deepEqual(
          leadPitchClasses,
          FS_RIFF_PITCH_CLASSES,
          `${label}: Pre-Chorus bar-2 must transpose riff to F# minor (F#-F#-A-C-B-F#)`
        );
      }

      // LH follows F# -> C -> B tritone drop on beats 2.0 and 2.5
      const lhBar2 = getNotesInBeatWindow(song.notes, song.bpm, bar2Start, bar2Start + 4, 'left');
      const lhAtC = lhBar2.filter((n) => Math.abs(beatOf(n, song.bpm) - (bar2Start + 2)) < 0.05);
      const lhAtB = lhBar2.filter((n) => Math.abs(beatOf(n, song.bpm) - (bar2Start + 2.5)) < 0.05);
      assert.ok(lhAtC.some((n) => n.pitch % 12 === 0), `${label}: Pre-Chorus LH must hit C tritone on beat 3`);
      assert.ok(lhAtB.some((n) => n.pitch % 12 === 11), `${label}: Pre-Chorus LH must resolve to B on beat 3&`);
    }

    // 2. Chorus ("Exit light, enter night"): verify F#5 -> C5 -> B5 hooks + E-minor Main Riff answer + G5-F#5-E5 turnaround
    const chorusSec = song.sections.find((s) => /Refren/i.test(s.label));
    assert.ok(chorusSec, `${label}: expected Chorus (Refren) section`);
    const chorusBeat = sectionBeatOf(chorusSec, song.bpm);

    // Bars 1, 3, 5 of Chorus: LH hits F# (beat 0) -> C (beat 2.0) -> B (beat 2.5)
    for (const hookBarOffset of [0, 8, 16]) {
      const b0 = chorusBeat + hookBarOffset;
      const lhHook = getNotesInBeatWindow(song.notes, song.bpm, b0, b0 + 4, 'left');
      const at0 = lhHook.filter((n) => Math.abs(beatOf(n, song.bpm) - b0) < 0.05);
      const at2 = lhHook.filter((n) => Math.abs(beatOf(n, song.bpm) - (b0 + 2)) < 0.05);
      const at25 = lhHook.filter((n) => Math.abs(beatOf(n, song.bpm) - (b0 + 2.5)) < 0.05);
      assert.ok(at0.some((n) => n.pitch % 12 === 6), `${label}: Chorus hook bar @${b0} LH beat 1 must be F#`);
      assert.ok(at2.some((n) => n.pitch % 12 === 0), `${label}: Chorus hook bar @${b0} LH beat 3 must be C (tritone)`);
      assert.ok(at25.some((n) => n.pitch % 12 === 11), `${label}: Chorus hook bar @${b0} LH beat 3& must be B`);

      // RH vocal belt hits G -> F# over C5 -> B5
      const rhHook = getNotesInBeatWindow(song.notes, song.bpm, b0, b0 + 4, 'right');
      const rhAt2 = rhHook.filter((n) => Math.abs(beatOf(n, song.bpm) - (b0 + 2)) < 0.05);
      const rhAt25 = rhHook.filter((n) => Math.abs(beatOf(n, song.bpm) - (b0 + 2.5)) < 0.05);
      assert.ok(rhAt2.some((n) => n.pitch % 12 === 7), `${label}: Chorus hook RH beat 3 must belt G ("LIGHT/NIGHT/HAND")`);
      assert.ok(rhAt25.some((n) => n.pitch % 12 === 6), `${label}: Chorus hook RH beat 3& must resolve to F#`);
    }

    // Bar 7 of Chorus ("...never-never..."): iconic G5 -> E -> F#5 -> E -> F#5 -> G5 -> F#5 turnaround
    const turnBeat = chorusBeat + 24;
    const rhTurn = getNotesInBeatWindow(song.notes, song.bpm, turnBeat, turnBeat + 4, 'right');
    const rhTurnGroups = groupByBeatOnset(rhTurn, song.bpm);
    const lhTurn = getNotesInBeatWindow(song.notes, song.bpm, turnBeat, turnBeat + 4, 'left');
    assert.ok(
      lhTurn.some((n) => Math.abs(beatOf(n, song.bpm) - turnBeat) < 0.05 && n.pitch % 12 === 7),
      `${label}: Chorus bar-7 turnaround must start on G downbeat in LH`
    );
    if (tier !== 1) {
      assert.deepEqual(
        rhTurnGroups.map((g) => roundBeat(g.beat - turnBeat)),
        TURNAROUND_BEATS,
        `${label}: Chorus bar-7 turnaround rhythm must match G-E-F#-E-F#-G-F#`
      );
      assert.deepEqual(
        rhTurnGroups.map((g) => Math.min(...g.pitches) % 12),
        TURNAROUND_PITCH_CLASSES,
        `${label}: Chorus bar-7 turnaround pitches must match G-E-F#-E-F#-G-F#`
      );
    }

    // Bar 8 of Chorus ("...LAND!"): resolves to E in both hands
    const landBeat = chorusBeat + 28;
    const rhLand = getNotesInBeatWindow(song.notes, song.bpm, landBeat, landBeat + 1, 'right');
    const lhLand = getNotesInBeatWindow(song.notes, song.bpm, landBeat, landBeat + 1, 'left');
    assert.ok(rhLand.some((n) => n.pitch % 12 === 4), `${label}: Chorus bar 8 must resolve to E in RH`);
    assert.ok(lhLand.some((n) => n.pitch % 12 === 4), `${label}: Chorus bar 8 must resolve to E in LH`);
  }
});

test('Enter Sandman has ZERO LH/RH semitone clashes and ZERO muddy sub-C3 triads across all 5 tiers', () => {
  const base = CURATED_SONGS.find((s) => s.id === 'metallica-enter-sandman');
  const variants = [
    { label: 'base', song: base },
    ...[1, 2, 3, 4, 5].map((tier) => ({ label: `T${tier}`, song: getSongArrangement(base, tier) })),
  ];

  for (const { label, song } of variants) {
    // 1. Strict Casio LK-280 C2-C7 pitch range
    for (const n of song.notes) {
      assert.ok(
        n.pitch >= 36 && n.pitch <= 96,
        `${label}: pitch ${n.pitch} outside Casio LK-280 range (36..96)`
      );
    }

    // 2. ZERO simultaneous LH/RH minor-2nd / minor-9th / major-7th harmonic clashes
    const clashes = findSemitoneClashes(song.notes);
    assert.equal(
      clashes.length,
      0,
      `${label}: found ${clashes.length} LH/RH semitone clashes, first: ${JSON.stringify(clashes[0])}`
    );

    // 3. ZERO muddy sub-C3 triads (>= 3 simultaneous LH notes all below MIDI 48)
    const lhOnsets = groupByBeatOnset(
      song.notes.filter((n) => n.hand === 'left'),
      song.bpm
    );
    for (const g of lhOnsets) {
      const subC3 = g.pitches.filter((p) => p < 48);
      assert.ok(
        subC3.length <= 2,
        `${label}: muddy sub-C3 chord cluster at beat ${g.beat}: ${JSON.stringify(subC3)}`
      );
    }
  }
});
