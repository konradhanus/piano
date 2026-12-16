import test from 'node:test';
import assert from 'node:assert/strict';

import { casioMidi, DEFAULT_MIDI_SETTINGS } from '../src/midi/casioMidi.js';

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
