import test from 'node:test';
import assert from 'node:assert/strict';

import {
  collectCheaterCandidates,
  resolveCheaterNoteOn,
  resolveCheaterNoteOff,
} from '../src/studio/cheaterEngine.js';
import {
  casioMidi,
  CASIO_SYSEX,
  DEFAULT_MIDI_SETTINGS,
  buildCasioPartIps,
} from '../src/midi/casioMidi.js';
import { loadCheaterMode, saveCheaterMode } from '../src/utils/storage.js';

function saveCasioState() {
  return {
    sysexEnabled: casioMidi.sysexEnabled,
    softLocalActive: casioMidi.softLocalActive,
    cheaterIntercept: casioMidi.cheaterIntercept,
    cheaterMutedA01: casioMidi.cheaterMutedA01,
    activeOutput: casioMidi.activeOutput,
    settings: { ...casioMidi.settings },
    audioChannelReady: casioMidi.audioChannelReady,
    echoBlockedCount: casioMidi.echoBlockedCount,
  };
}

function restoreCasioState(saved) {
  casioMidi.allLightsOff();
  casioMidi.recentSentNotes.clear();
  casioMidi.recentSentNoteOffs.clear();
  casioMidi.pressedKeys.clear();
  casioMidi.sysexEnabled = saved.sysexEnabled;
  casioMidi.softLocalActive = saved.softLocalActive;
  casioMidi.cheaterIntercept = saved.cheaterIntercept;
  casioMidi.cheaterMutedA01 = saved.cheaterMutedA01;
  casioMidi.activeOutput = saved.activeOutput;
  casioMidi.settings = saved.settings;
  casioMidi.audioChannelReady = saved.audioChannelReady;
  casioMidi.echoBlockedCount = saved.echoBlockedCount;
}

test('CHEATER Engine: wrong key maps cleanly to target note, exact key stays unremapped, and release clears mapping', () => {
  const notes = [
    { id: 'n1', pitch: 64, start: 1.0, end: 1.5, hand: 'right' }, // E4
    { id: 'n2', pitch: 67, start: 2.0, end: 2.5, hand: 'right' }, // G4
  ];
  const hitIds = new Set();
  const activeRemap = new Map();

  // At t=0.8 (within 0.55s lookahead), candidate is E4 (64)
  const cands = collectCheaterCandidates(notes, 0.8, { hitIds });
  assert.deepEqual(cands.map((c) => c.pitch), [64]);

  // Pressing wrong key F#4 (66) remaps to E4 (64)
  const wrongRes = resolveCheaterNoteOn({ rawPitch: 66, candidateTargets: cands, activeRemap });
  assert.equal(wrongRes.action, 'play');
  assert.equal(wrongRes.mappedPitch, 64);
  assert.equal(wrongRes.remapped, true);
  assert.equal(wrongRes.target?.id, 'n1');
  activeRemap.set(66, wrongRes.mappedPitch);

  // Releasing wrong key F#4 (66) releases E4 (64) cleanly with zero hanging notes
  const offRes = resolveCheaterNoteOff({ rawPitch: 66, activeRemap });
  assert.deepEqual(offRes, { hadMapping: true, mappedPitch: 64 });
  assert.equal(activeRemap.size, 0);
  assert.deepEqual(resolveCheaterNoteOff({ rawPitch: 66, activeRemap }), {
    hadMapping: false,
    mappedPitch: null,
  });

  // Pressing exact correct key E4 (64) plays unchanged (remapped: false)
  const exactRes = resolveCheaterNoteOn({ rawPitch: 64, candidateTargets: cands, activeRemap });
  assert.equal(exactRes.action, 'play');
  assert.equal(exactRes.mappedPitch, 64);
  assert.equal(exactRes.remapped, false);
});

test('CHEATER Engine: 3-note chord maps 3 different wrong keys to 3 distinct chord pitches without collision', () => {
  const chord = [
    { id: 'c1', pitch: 60, start: 1.0, end: 2.0, hand: 'right' }, // C4
    { id: 'c2', pitch: 64, start: 1.0, end: 2.0, hand: 'right' }, // E4
    { id: 'c3', pitch: 67, start: 1.0, end: 2.0, hand: 'right' }, // G4
  ];

  const cands = collectCheaterCandidates(chord, 0.9, { chordWindowSec: 0.14 });
  assert.equal(cands.length, 3);

  const activeRemap = new Map();
  const activeHeldMapped = new Set();
  const mappedPitches = [];

  for (const wrongRaw of [61, 63, 66]) {
    const res = resolveCheaterNoteOn({
      rawPitch: wrongRaw,
      candidateTargets: cands,
      activeRemap,
      activeHeldMapped,
    });
    assert.equal(res.action, 'play');
    assert.equal(res.remapped, true);
    activeRemap.set(wrongRaw, res.mappedPitch);
    activeHeldMapped.add(res.mappedPitch);
    mappedPitches.push(res.mappedPitch);
  }

  // Must cover all 3 distinct pitches of C4+E4+G4 without colliding
  assert.deepEqual(mappedPitches.slice().sort((a, b) => a - b), [60, 64, 67]);

  // Releasing all 3 wrong raw keys releases all 3 distinct chord pitches
  const released = [61, 63, 66].map((raw) => resolveCheaterNoteOff({ rawPitch: raw, activeRemap }).mappedPitch);
  assert.deepEqual(released.slice().sort((a, b) => a - b), [60, 64, 67]);
  assert.equal(activeRemap.size, 0);
});

test('CHEATER Engine: prefers same hand side (<60 -> left, >=60 -> right) and mutes during silence', () => {
  const twoHandChord = [
    { id: 'lh', pitch: 48, start: 5.0, end: 6.0, hand: 'left' },  // C3
    { id: 'rh', pitch: 72, start: 5.0, end: 6.0, hand: 'right' }, // C5
  ];

  // During silence (t=1.0, >0.55s before next note at 5.0) -> empty candidates -> mute!
  const silentCands = collectCheaterCandidates(twoHandChord, 1.0, { lookaheadSec: 0.55 });
  assert.equal(silentCands.length, 0);
  const muted = resolveCheaterNoteOn({ rawPitch: 61, candidateTargets: silentCands });
  assert.deepEqual(muted, { action: 'mute', mappedPitch: null, remapped: true, target: null });

  // Wait Mode paused exposes next cluster even before lookahead
  const pausedCands = collectCheaterCandidates(twoHandChord, 1.0, { waitModePaused: true });
  assert.equal(pausedCands.length, 2);

  // Wrong key in left-hand register (<60, e.g. 55) prefers left-hand target (48)
  const lhPick = resolveCheaterNoteOn({ rawPitch: 55, candidateTargets: pausedCands });
  assert.equal(lhPick.action, 'play');
  assert.equal(lhPick.mappedPitch, 48);

  // Wrong key in right-hand register (>=60, e.g. 61) prefers right-hand target (72)
  const rhPick = resolveCheaterNoteOn({ rawPitch: 61, candidateTargets: pausedCands });
  assert.equal(rhPick.action, 'play');
  assert.equal(rhPick.mappedPitch, 72);

  // Also works with FallingNotesStage noteState & waitClusterIndices
  const stateCands = collectCheaterCandidates(twoHandChord, 5.0, {
    noteState: [1, 0], // left already hit, right pending
    waitClusterIndices: [0, 1],
  });
  assert.deepEqual(stateCands.map((c) => c.pitch), [72]);
});

test('casioMidi.setCheaterIntercept suppresses raw MIDI Thru, mutes A01 via SysEx, routes corrected notes to B01, and restores A01', () => {
  const saved = saveCasioState();
  const receivedNotes = [];
  const receivedSustains = [];
  const unsubNote = casioMidi.onNote((ev) => receivedNotes.push(ev));
  const unsubSus = casioMidi.onSustain((down) => receivedSustains.push(down));

  try {
    const sent = [];
    casioMidi.activeOutput = {
      id: 'lk-out',
      name: 'CASIO USB-MIDI',
      state: 'connected',
      send(bytes) {
        sent.push(Array.from(bytes));
      },
    };
    casioMidi.sysexEnabled = true;
    casioMidi.softLocalActive = false;
    casioMidi.cheaterIntercept = false;
    casioMidi.cheaterMutedA01 = false;
    casioMidi.settings = {
      ...DEFAULT_MIDI_SETTINGS,
      liveToneMode: 'casio_sysex',
      midiThruEnabled: true,
      sendAudioToCasio: true,
    };
    casioMidi.audioChannelReady = true;

    // 1. Enable CHEATER intercept -> sends IPS A01 Part Enable = 0
    casioMidi.setCheaterIntercept(true);
    assert.equal(casioMidi.getSnapshot().cheaterIntercept, true);
    assert.equal(casioMidi.getSnapshot().cheaterMutedA01, true);
    assert.equal(casioMidi.shouldRouteCheaterToCasio(), true);
    assert.ok(
      sent.some(
        (b) =>
          b.length === 21 &&
          b[0] === 0xf0 &&
          b[5] === 0x02 &&
          b[10] === CASIO_SYSEX.PART_A01 &&
          b[13] === 0x68 &&
          b[19] === 0x00
      ),
      'setCheaterIntercept(true) must mute A01 via SysEx Part Enable = 0'
    );

    // 2. Wrong physical key on Ch 1 must NOT be forwarded raw via MIDI Thru, while noteListener & sustain CC64 still work!
    sent.length = 0;
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x90, 61, 100]) }); // wrong C#4
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x80, 61, 0]) });
    casioMidi._handleMidiMessage({ data: new Uint8Array([0xb0, 64, 127]) }); // sustain down
    assert.equal(receivedNotes.length, 2);
    assert.deepEqual(receivedSustains, [true]);
    assert.equal(
      sent.some((b) => (b[0] & 0xf0) === 0x90 && b[1] === 61),
      false,
      'Raw wrong physical pitch 61 must NEVER be forwarded via MIDI Thru while CHEATER intercept is active'
    );
    assert.ok(
      sent.some((b) => b[0] === 0xb0 && b[1] === 64 && b[2] === 127),
      'Sustain CC64 must still pass through cleanly'
    );

    // 3. sendCheaterAudioNote routes ONLY the corrected target pitch (64) to Casio B01 with echo-safe 'thru' tagging
    sent.length = 0;
    assert.equal(casioMidi.sendCheaterAudioNote(64, 96, true), true);
    assert.equal(casioMidi.sendCheaterAudioNote(64, 0, false), true);
    assert.deepEqual(sent, [
      [0x90, 64, 96],
      [0x80, 64, 0],
    ]);

    // 4. Disabling CHEATER intercept restores A01 Part Enable = 1 cleanly
    sent.length = 0;
    casioMidi.setCheaterIntercept(false);
    assert.equal(casioMidi.getSnapshot().cheaterIntercept, false);
    assert.equal(casioMidi.getSnapshot().cheaterMutedA01, false);
    assert.deepEqual(sent[0], buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [1]));

    // 5. Disconnecting output while CHEATER muted A01 ALSO restores A01 Part Enable = 1!
    casioMidi.setCheaterIntercept(true);
    sent.length = 0;
    casioMidi.restoreCasioA01Local();
    assert.equal(casioMidi.getSnapshot().cheaterMutedA01, false);
    assert.deepEqual(sent[0], buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [1]));
  } finally {
    unsubNote();
    unsubSus();
    restoreCasioState(saved);
  }
});

test('storage.js loadCheaterMode / saveCheaterMode persists CHEATER Mode cleanly', () => {
  const prevDesc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const backing = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: {
      getItem: (k) => (backing.has(k) ? backing.get(k) : null),
      setItem: (k, v) => backing.set(k, String(v)),
      removeItem: (k) => backing.delete(k),
      clear: () => backing.clear(),
    },
  });

  try {
    assert.equal(loadCheaterMode(), false);
    saveCheaterMode(true);
    assert.equal(loadCheaterMode(), true);
    saveCheaterMode(false);
    assert.equal(loadCheaterMode(), false);
  } finally {
    if (prevDesc) Object.defineProperty(globalThis, 'localStorage', prevDesc);
    else delete globalThis.localStorage;
  }
});
