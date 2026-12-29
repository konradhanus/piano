import test from 'node:test';
import assert from 'node:assert/strict';

import {
  casioMidi,
  CASIO_SYSEX,
  DEFAULT_MIDI_SETTINGS,
  buildCasioModelNameIpr,
  buildCasioPartIpr,
  buildCasioPartIps,
} from '../src/midi/casioMidi.js';
import { getCasioToneById } from '../src/data/casioTones.js';

test('MIDI settings default to routing Odsłuch playback audio directly to connected keyboard (Ch 1)', () => {
  assert.equal(DEFAULT_MIDI_SETTINGS.sendAudioToCasio, true);
  assert.equal(DEFAULT_MIDI_SETTINGS.leftChannel, 3);
  assert.equal(DEFAULT_MIDI_SETTINGS.rightChannel, 4);
  assert.equal(DEFAULT_MIDI_SETTINGS.silentLights, true);
});

test('casioMidi.playAudioNote routes Grand Piano Ch 1 MIDI to keyboard and suppresses laptop fallback', () => {
  const sent = [];
  const fakeOutput = {
    id: 'casio-out-1',
    name: 'CASIO USB-MIDI',
    state: 'connected',
    send(bytes, timestamp) {
      sent.push({ bytes: Array.from(bytes), timestamp });
    },
  };

  const prevOut = casioMidi.activeOutput;
  const prevSettings = { ...casioMidi.settings };
  try {
    casioMidi.activeOutput = null;
    assert.equal(casioMidi.shouldRoutePlaybackToKeyboard(), false);
    assert.equal(casioMidi.playAudioNote(60, 90, 200), false);

    casioMidi.activeOutput = fakeOutput;
    casioMidi.settings = { ...DEFAULT_MIDI_SETTINGS, sendAudioToCasio: true };
    casioMidi.audioChannelReady = false;

    assert.equal(casioMidi.shouldRoutePlaybackToKeyboard(), true);
    const routed = casioMidi.playAudioNote(64, 92, 500);
    assert.equal(routed, true);

    // Must initialize Ch 1 with Program 0 (Grand Piano), CC7=112, CC11=127, then Note On E4 (64)
    assert.deepEqual(sent[0].bytes, [0xc0, 0]);
    assert.deepEqual(sent[1].bytes, [0xb0, 7, 112]);
    assert.deepEqual(sent[2].bytes, [0xb0, 11, 127]);
    assert.deepEqual(sent[3].bytes, [0x90, 64, 92]);

    // Repeating same pitch E4 cleanly sends Note Off then re-triggered Note On
    sent.length = 0;
    casioMidi.playAudioNote(64, 88, 500);
    assert.deepEqual(sent[0].bytes, [0x80, 64, 0]);
    assert.deepEqual(sent[1].bytes, [0x90, 64, 88]);

    // Stopping audio notes clears timers & sends Note Off + CC123 All Notes Off
    sent.length = 0;
    casioMidi.stopAudioNotes();
    assert.ok(sent.some((m) => m.bytes[0] === 0x80 && m.bytes[1] === 64));
    assert.ok(sent.some((m) => m.bytes[0] === 0xb0 && m.bytes[1] === 123));
    assert.equal(casioMidi.activeAudioPitches.size, 0);
    assert.equal(casioMidi.audioNoteTimers.size, 0);
  } finally {
    casioMidi.stopAudioNotes();
    casioMidi.activeOutput = prevOut;
    casioMidi.settings = prevSettings;
  }
});

function saveCasioSingletonState() {
  return {
    access: casioMidi.access,
    supported: casioMidi.supported,
    permissionState: casioMidi.permissionState,
    errorMessage: casioMidi.errorMessage,
    sysexEnabled: casioMidi.sysexEnabled,
    casioModelName: casioMidi.casioModelName,
    casioA01SyncStatus: casioMidi.casioA01SyncStatus,
    softLocalActive: casioMidi.softLocalActive,
    inputs: casioMidi.inputs,
    outputs: casioMidi.outputs,
    activeInput: casioMidi.activeInput,
    activeOutput: casioMidi.activeOutput,
    settings: { ...casioMidi.settings },
    activeTone: casioMidi.activeTone,
    audioChannelReady: casioMidi.audioChannelReady,
    echoBlockedCount: casioMidi.echoBlockedCount,
  };
}

function restoreCasioSingletonState(saved) {
  casioMidi.allLightsOff();
  casioMidi.calibratedToneBytes.clear();
  casioMidi.recentSentNotes.clear();
  casioMidi.recentSentNoteOffs.clear();
  casioMidi.pressedKeys.clear();
  casioMidi.access = saved.access;
  casioMidi.supported = saved.supported;
  casioMidi.permissionState = saved.permissionState;
  casioMidi.errorMessage = saved.errorMessage;
  casioMidi.sysexEnabled = saved.sysexEnabled;
  casioMidi.casioModelName = saved.casioModelName;
  casioMidi.casioA01SyncStatus = saved.casioA01SyncStatus;
  casioMidi.softLocalActive = saved.softLocalActive;
  casioMidi.inputs = saved.inputs;
  casioMidi.outputs = saved.outputs;
  casioMidi.activeInput = saved.activeInput;
  casioMidi.activeOutput = saved.activeOutput;
  casioMidi.settings = saved.settings;
  casioMidi.activeTone = saved.activeTone;
  casioMidi.audioChannelReady = saved.audioChannelReady;
  casioMidi.echoBlockedCount = saved.echoBlockedCount;
}

test('Casio LK-280 SysEx frame builders emit exact official CTK-4200/LK-280 byte frames', () => {
  assert.deepEqual(buildCasioModelNameIpr(), [
    0xf0, 0x44, 0x16, 0x01, 0x7f, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x07, 0x00,
    0xf7,
  ]);
  assert.deepEqual(buildCasioPartIpr(CASIO_SYSEX.PART_B01, 0x6a, 0x00), [
    0xf0, 0x44, 0x16, 0x01, 0x7f, 0x01, 0x02, 0x00, 0x00, 0x00, 0x10, 0x00, 0x00, 0x6a, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xf7,
  ]);
  assert.deepEqual(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x6a, 0x00, [0x38, 0x02]), [
    0xf0, 0x44, 0x16, 0x01, 0x7f, 0x02, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x6a, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x38, 0x02, 0xf7,
  ]);
  assert.deepEqual(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [0]), [
    0xf0, 0x44, 0x16, 0x01, 0x7f, 0x02, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x68, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0xf7,
  ]);
});

test('connect() requests { sysex: true }, falls back cleanly to { sysex: false }, and reconnectWithSysEx() upgrades & reads LK-280 model', async () => {
  const saved = saveCasioSingletonState();
  const prevNavDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const calls = [];

  try {
    let allowSysex = false;
    const sent = [];

    const makeMockAccess = (sysexEnabled) => {
      const mockIn = { id: 'lk-in', name: 'CASIO USB-MIDI', state: 'connected', onmidimessage: null };
      const mockOut = {
        id: 'lk-out',
        name: 'CASIO USB-MIDI',
        state: 'connected',
        send(bytes) {
          const arr = Array.from(bytes);
          sent.push(arr);
          // Reply with ASCII "LK-280  " on Model Name IPR
          if (arr[0] === 0xf0 && arr[5] === 0x01 && arr[6] === 0x00 && arr[13] === 0x00) {
            const reply = [
              0xf0, 0x44, 0x16, 0x01, 0x7f, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
              0x07, 0x00, 0x4c, 0x4b, 0x2d, 0x32, 0x38, 0x30, 0x20, 0x20, 0xf7,
            ];
            setTimeout(() => mockIn.onmidimessage?.({ data: new Uint8Array(reply) }), 5);
          }
        },
      };
      return {
        sysexEnabled,
        inputs: new Map([[mockIn.id, mockIn]]),
        outputs: new Map([[mockOut.id, mockOut]]),
        onstatechange: null,
      };
    };

    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      writable: true,
      value: {
        async requestMIDIAccess(opts) {
          calls.push(Boolean(opts?.sysex));
          if (opts?.sysex && !allowSysex) {
            throw new Error('SysEx declined by user');
          }
          return makeMockAccess(Boolean(opts?.sysex && allowSysex));
        },
      },
    });

    // 1. Initial connect tries { sysex: true }, fails, and seamlessly falls back to { sysex: false }
    casioMidi.settings = { ...DEFAULT_MIDI_SETTINGS, liveToneMode: 'casio_sysex' };
    const ok1 = await casioMidi.connect();
    assert.equal(ok1, true);
    assert.deepEqual(calls, [true, false]);
    assert.equal(casioMidi.getSnapshot().sysexEnabled, false);
    assert.equal(casioMidi.getSnapshot().isConnected, true);

    const trumpet = getCasioToneById('trumpet');
    casioMidi.selectTone(trumpet);
    assert.equal(casioMidi.getSnapshot().casioA01SyncStatus, 'no_sysex');

    // 2. User clicks "Włącz SysEx" -> reconnectWithSysEx() upgrades to sysexEnabled=true & reads "LK-280"
    allowSysex = true;
    const ok2 = await casioMidi.reconnectWithSysEx();
    assert.equal(ok2, true);
    assert.equal(casioMidi.getSnapshot().sysexEnabled, true);
    await new Promise((r) => setTimeout(r, 35));
    assert.equal(casioMidi.getSnapshot().casioModelName, 'LK-280');
  } finally {
    if (prevNavDesc) Object.defineProperty(globalThis, 'navigator', prevNavDesc);
    else delete globalThis.navigator;
    restoreCasioSingletonState(saved);
  }
});

test('Self-calibrating Casio LK-280 SysEx B01 -> A01 handshake achieves synced_a01 and caches calibrated tone bytes', async () => {
  const saved = saveCasioSingletonState();
  try {
    const sent = [];
    let a01ToneBytes = [0x00, 0x02];
    const b01ToneBytes = [0x38, 0x02]; // Trumpet 1 calibrated bytes

    const mockOut = {
      id: 'lk-out',
      name: 'CASIO USB-MIDI',
      state: 'connected',
      send(bytes) {
        const arr = Array.from(bytes);
        sent.push(arr);
        if (arr[0] === 0xf0 && arr[1] === 0x44 && arr[2] === 0x16 && arr[3] === 0x01 && arr[6] === 0x02) {
          const action = arr[5];
          const part = arr[10];
          const prmLo = arr[13];
          if (action === 0x01 && part === 0x10 && prmLo === 0x6a) {
            setTimeout(() => {
              casioMidi._handleMidiMessage({
                data: new Uint8Array(buildCasioPartIps(0x10, 0x6a, 0x00, b01ToneBytes)),
              });
            }, 5);
          } else if (action === 0x02 && part === 0x00 && prmLo === 0x6a) {
            a01ToneBytes = arr.slice(19, 21);
          } else if (action === 0x01 && part === 0x00 && prmLo === 0x6a) {
            setTimeout(() => {
              casioMidi._handleMidiMessage({
                data: new Uint8Array(buildCasioPartIps(0x00, 0x6a, 0x00, a01ToneBytes)),
              });
            }, 5);
          }
        }
      },
    };

    casioMidi.activeOutput = mockOut;
    casioMidi.sysexEnabled = true;
    casioMidi.calibratedToneBytes.clear();
    casioMidi.settings = { ...DEFAULT_MIDI_SETTINGS, liveToneMode: 'casio_sysex' };
    casioMidi.audioChannelReady = true;

    const trumpet = getCasioToneById('trumpet');
    casioMidi.selectTone(trumpet);
    await casioMidi.waitForToneSync();

    // First call: CC0 + CC32 + PC -> IPR B01 (6A) -> IPS A01 (6A, [0x38, 0x02]) -> IPR A01 (6A) => synced_a01!
    assert.equal(casioMidi.getSnapshot().casioA01SyncStatus, 'synced_a01');
    assert.equal(casioMidi.getSnapshot().softLocalActive, false);
    assert.deepEqual(a01ToneBytes, [0x38, 0x02]);
    assert.ok(sent.some((b) => b[0] === 0xf0 && b[5] === 0x01 && b[10] === 0x10 && b[13] === 0x6a));
    assert.ok(sent.some((b) => b[0] === 0xf0 && b[5] === 0x02 && b[10] === 0x00 && b[13] === 0x6a && b[19] === 0x38 && b[20] === 0x02));

    // Second call for same tone: cache hit MUST skip IPR B01 and go straight to IPS A01 + IPR A01!
    sent.length = 0;
    casioMidi.selectTone(trumpet);
    await casioMidi.waitForToneSync();
    assert.equal(casioMidi.getSnapshot().casioA01SyncStatus, 'synced_a01');
    assert.equal(
      sent.some((b) => b[0] === 0xf0 && b[5] === 0x01 && b[10] === 0x10 && b[13] === 0x6a),
      false,
      'Cached tone should skip IPR B01 on subsequent selections'
    );
    assert.equal(
      sent.some((b) => b[0] === 0xf0 && b[5] === 0x02 && b[10] === 0x00 && b[13] === 0x6a),
      true,
      'Cached tone should immediately write IPS A01'
    );
  } finally {
    restoreCasioSingletonState(saved);
  }
});

test('Soft-Local fallback engages IPS A01 Part Enable=0 + Thru on A01 mismatch and safely restores Part Enable=1', async () => {
  const saved = saveCasioSingletonState();
  try {
    const sent = [];
    const mockOut = {
      id: 'lk-out',
      name: 'CASIO USB-MIDI',
      state: 'connected',
      send(bytes) {
        const arr = Array.from(bytes);
        sent.push(arr);
        if (arr[0] === 0xf0 && arr[1] === 0x44 && arr[2] === 0x16 && arr[3] === 0x01 && arr[6] === 0x02) {
          const action = arr[5];
          const part = arr[10];
          const prmLo = arr[13];
          if (action === 0x01 && part === 0x10 && prmLo === 0x6a) {
            setTimeout(() => {
              casioMidi._handleMidiMessage({
                data: new Uint8Array(buildCasioPartIps(0x10, 0x6a, 0x00, [0x1e, 0x02])),
              });
            }, 5);
          } else if (action === 0x01 && part === 0x00 && prmLo === 0x6a) {
            // Simulate firmware ignoring IPS A01 -> still reports Grand Piano [0x00, 0x02]
            setTimeout(() => {
              casioMidi._handleMidiMessage({
                data: new Uint8Array(buildCasioPartIps(0x00, 0x6a, 0x00, [0x00, 0x02])),
              });
            }, 5);
          }
        }
      },
    };

    casioMidi.activeOutput = mockOut;
    casioMidi.sysexEnabled = true;
    casioMidi.calibratedToneBytes.clear();
    casioMidi.settings = { ...DEFAULT_MIDI_SETTINGS, liveToneMode: 'casio_sysex' };
    casioMidi.audioChannelReady = true;

    casioMidi.selectTone(getCasioToneById('distortion-guitar'));
    await casioMidi.waitForToneSync();

    assert.equal(casioMidi.getSnapshot().casioA01SyncStatus, 'synced_soft_local');
    assert.equal(casioMidi.getSnapshot().softLocalActive, true);
    assert.ok(
      sent.some((b) => b[0] === 0xf0 && b[5] === 0x02 && b[10] === 0x00 && b[13] === 0x68 && b[19] === 0x00),
      'Must send IPS A01 Part Enable = 0'
    );

    // Physical Ch 1 keys now automatically route to B01 via Soft-Local Thru!
    sent.length = 0;
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x90, 52, 108]) });
    assert.deepEqual(sent[0], [0x90, 52, 108]);

    // Switching liveToneMode away from casio_sysex MUST restore IPS A01 Part Enable = 1!
    sent.length = 0;
    casioMidi.updateSettings({ liveToneMode: 'browser_synth' });
    assert.equal(casioMidi.getSnapshot().softLocalActive, false);
    assert.ok(
      sent.some((b) => b[0] === 0xf0 && b[5] === 0x02 && b[10] === 0x00 && b[13] === 0x68 && b[19] === 0x01),
      'Must restore IPS A01 Part Enable = 1 when leaving casio_sysex mode'
    );
  } finally {
    restoreCasioSingletonState(saved);
  }
});

test('MIDI Thru fast-repeat echo fix never drops identical rapid Ch 1 notes while keeping Ch 3/4 LED echo blocked', () => {
  const saved = saveCasioSingletonState();
  const receivedNotes = [];
  const unsub = casioMidi.onNote((ev) => receivedNotes.push(ev));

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
    casioMidi.settings = {
      ...DEFAULT_MIDI_SETTINGS,
      leftChannel: 3,
      rightChannel: 4,
      silentLights: true,
      liveToneMode: 'casio_thru',
      midiThruEnabled: true,
    };
    casioMidi.audioChannelReady = true;
    casioMidi.echoBlockedCount = 0;

    // Rapid identical-pitch, identical-velocity repeats within <5ms (e.g. Touch Response Off)
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x90, 64, 100]) });
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x80, 64, 0]) });
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x90, 64, 100]) });
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x80, 64, 0]) });

    assert.equal(casioMidi.echoBlockedCount, 0, 'Rapid physical Ch 1 repeats must NEVER be dropped as echo');
    assert.deepEqual(
      receivedNotes.map((n) => `${n.type}:${n.pitch}:${n.velocity}`),
      ['noteon:64:100', 'noteoff:64:0', 'noteon:64:100', 'noteoff:64:0']
    );
    assert.deepEqual(sent, [
      [0x90, 64, 100],
      [0x80, 64, 0],
      [0x90, 64, 100],
      [0x80, 64, 0],
    ]);

    // Ch 3 LED navigate echo must STILL be suppressed!
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x92, 48, 96]) });
    assert.equal(casioMidi.echoBlockedCount, 1);
    assert.equal(receivedNotes.length, 4);
  } finally {
    unsub();
    restoreCasioSingletonState(saved);
  }
});

test('liveToneMode browser_synth enables browser synth on MIDI input and disables keyboard playback routing', () => {
  const saved = saveCasioSingletonState();
  try {
    casioMidi.activeOutput = {
      id: 'lk-out',
      name: 'CASIO USB-MIDI',
      state: 'connected',
      send() {},
    };
    casioMidi.settings = {
      ...DEFAULT_MIDI_SETTINGS,
      sendAudioToCasio: true,
      liveToneMode: 'casio_sysex',
    };
    assert.equal(casioMidi.shouldPlayBrowserSynthOnMidiInput(), false);
    assert.equal(casioMidi.shouldRoutePlaybackToKeyboard(), true);

    casioMidi.updateSettings({ liveToneMode: 'browser_synth' });
    assert.equal(casioMidi.shouldPlayBrowserSynthOnMidiInput(), true);
    assert.equal(casioMidi.shouldRoutePlaybackToKeyboard(), false);
    assert.equal(casioMidi.getSnapshot().settings.midiThruEnabled, false);

    casioMidi.updateSettings({ liveToneMode: 'casio_thru' });
    assert.equal(casioMidi.shouldPlayBrowserSynthOnMidiInput(), false);
    assert.equal(casioMidi.shouldRoutePlaybackToKeyboard(), true);
    assert.equal(casioMidi.getSnapshot().settings.midiThruEnabled, true);
  } finally {
    restoreCasioSingletonState(saved);
  }
});
