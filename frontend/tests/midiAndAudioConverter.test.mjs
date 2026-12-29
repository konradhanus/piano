import test from 'node:test';
import assert from 'node:assert/strict';

import { parseMidiArrayBuffer, rearrangeLocalSong } from '../src/midi/midiParser.js';
import { notesToCasioMidiBytes } from '../src/midi/midiWriter.js';
import { transcribeMonoPcm } from '../src/midi/audioTranscriber.js';
import { parseApiJson, buildApiUrl } from '../src/utils/apiClient.js';
import { saveLocalMidis, loadLocalMidis } from '../src/utils/storage.js';

test('Casio MIDI writer -> parser round-trip preserves notes, hands, tempo, fingerings & Easy/Medium/Full presets', () => {
  const srcNotes = [
    { pitch: 48, start: 0.0, end: 0.5, velocity: 84, hand: 'left' },
    { pitch: 55, start: 0.0, end: 0.5, velocity: 80, hand: 'left' },
    { pitch: 60, start: 0.0, end: 0.5, velocity: 92, hand: 'right' },
    { pitch: 64, start: 0.0, end: 0.5, velocity: 90, hand: 'right' },
    { pitch: 67, start: 0.0, end: 0.5, velocity: 88, hand: 'right' },
    { pitch: 62, start: 0.5, end: 1.0, velocity: 90, hand: 'right' },
    { pitch: 64, start: 1.0, end: 1.5, velocity: 90, hand: 'right' },
    { pitch: 53, start: 1.0, end: 1.5, velocity: 82, hand: 'left' },
  ];

  const midiBytes = notesToCasioMidiBytes(srcNotes, { bpm: 120, title: 'Test Casio Song' });
  const parsedFull = parseMidiArrayBuffer(midiBytes, 'test_song.mid', { fitTo61: true, difficulty: 'full' });

  assert.equal(parsedFull.title, 'test song');
  assert.equal(parsedFull.bpm, 120);
  assert.equal(parsedFull.genre, 'Własne');
  assert.equal(parsedFull.source, 'midi');
  assert.equal(parsedFull.notes.length, srcNotes.length);
  assert.ok(parsedFull.notes.every((n) => n.finger >= 1 && n.finger <= 5), 'All parsed notes should get fingerings 1-5');
  assert.ok(parsedFull.notes.some((n) => n.hand === 'left'), 'Should preserve Casio Ch 3 left hand');
  assert.ok(parsedFull.notes.some((n) => n.hand === 'right'), 'Should preserve Casio Ch 4 right hand');

  const easy = rearrangeLocalSong(parsedFull, 'easy');
  assert.equal(easy.arrangementPreset, 'easy');
  assert.ok(easy.notes.length < parsedFull.notes.length, 'Easy preset should reduce chord density');
});

test('MIDI parser handles RIFF-wrapped .rmi/.mid files, SMPTE timecode, SysEx/System Common, and trailing bytes after 0x2F', () => {
  const baseMidi = notesToCasioMidiBytes(
    [
      { pitch: 60, start: 0.0, end: 0.4, velocity: 90, hand: 'right' },
      { pitch: 64, start: 0.5, end: 0.9, velocity: 90, hand: 'right' },
      { pitch: 48, start: 0.0, end: 0.9, velocity: 80, hand: 'left' },
    ],
    { bpm: 110, title: 'RIFF Wrap Test' }
  );

  // 1. Wrap inside a Windows RIFF RMID container header (20 bytes before MThd)
  const riffHeader = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0, 0, 1, 0, // RIFF + size
    0x52, 0x4d, 0x49, 0x44,             // RMID
    0x64, 0x61, 0x74, 0x61, 0, 0, 1, 0, // data + size
  ]);
  const riffMidi = new Uint8Array(riffHeader.length + baseMidi.length);
  riffMidi.set(riffHeader, 0);
  riffMidi.set(baseMidi, riffHeader.length);

  const parsedRiff = parseMidiArrayBuffer(riffMidi, 'windows_riff.mid');
  assert.equal(parsedRiff.notes.length, 3);

  // 2. Build a track containing SysEx (0xF0), System Common (0xF2, 0xF3), Realtime (0xF8), running status, and garbage after 0x2F
  const trackData = [
    0x00, 0xf0, 0x03, 0x7e, 0x7f, 0x09, // SysEx (3 bytes)
    0x00, 0xf2, 0x00, 0x00,             // Song Position Pointer (2 bytes)
    0x00, 0xf3, 0x01,                   // Song Select (1 byte)
    0x00, 0xf8,                         // Timing Clock (0 bytes)
    0x00, 0x90, 60, 100,                // Note On C4
    0x60, 64, 96,                       // Running status Note On E4
    0x60, 60, 0,                        // Running status Note Off C4
    0x60, 64, 0,                        // Running status Note Off E4
    0x00, 0xff, 0x2f, 0x00,             // End of Track
    0xde, 0xad, 0xbe, 0xef,             // Trailing garbage that must be ignored
  ];
  // SMPTE division: -25 fps (0xE7) * 40 ticks/frame (0x28) = 1000 ticks/sec
  const smpteMidi = new Uint8Array([
    0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 0xe7, 0x28,
    0x4d, 0x54, 0x72, 0x6b, 0, 0, 0, trackData.length,
    ...trackData,
  ]);
  const parsedSmpte = parseMidiArrayBuffer(smpteMidi, 'smpte_sysex.mid');
  assert.equal(parsedSmpte.notes.length, 2);
  assert.deepEqual(
    parsedSmpte.notes.map((n) => n.pitch),
    [60, 64]
  );
});

test('Browser audio transcriber (pure-JS FFT harmonic pitch detector) accurately detects synthesized piano notes', async () => {
  const sr = 22050;
  const durSec = 2.0;
  const pcm = new Float32Array(sr * durSec);

  // Synthesize two clear sequential notes with realistic 2nd & 3rd harmonics:
  // 0.1s..0.9s: A4 (MIDI 69, 440 Hz)
  // 1.0s..1.8s: C5 (MIDI 72, 523.25 Hz)
  const addNote = (midi, tStart, tEnd) => {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const i0 = Math.floor(tStart * sr);
    const i1 = Math.floor(tEnd * sr);
    for (let i = i0; i < i1; i++) {
      const t = (i - i0) / sr;
      const env = Math.min(1, t / 0.015) * Math.exp(-t * 2.2);
      pcm[i] +=
        env *
        (0.7 * Math.sin(2 * Math.PI * f * t) +
          0.25 * Math.sin(2 * Math.PI * f * 2 * t) +
          0.1 * Math.sin(2 * Math.PI * f * 3 * t));
    }
  };

  addNote(69, 0.1, 0.9);
  addNote(72, 1.0, 1.8);

  const detected = await transcribeMonoPcm(pcm, { sampleRate: sr });
  const pitches = new Set(detected.map((n) => n.pitch));
  assert.ok(pitches.has(69), `Expected A4 (69) to be detected, got [${[...pitches]}]`);
  assert.ok(pitches.has(72), `Expected C5 (72) to be detected, got [${[...pitches]}]`);
});

test('API client safely handles HTML 404/405 responses (GitHub Pages) without crashing on JSON parse', async () => {
  assert.equal(buildApiUrl('http://127.0.0.1:8765', '/api/health'), 'http://127.0.0.1:8765/api/health');
  assert.equal(buildApiUrl('', 'api/health'), '/api/health');

  const fakeHtml404 = {
    ok: false,
    status: 404,
    headers: new Headers({ 'content-type': 'text/html; charset=utf-8' }),
    json: async () => {
      throw new SyntaxError('Unexpected token <');
    },
  };

  await assert.rejects(
    () => parseApiJson(fakeHtml404),
    (err) => err.message.includes('start.bat') && !err.message.includes('Unexpected token')
  );
});

test('saveLocalMidis gracefully evicts older entries when localStorage quota is tight', () => {
  const prev = globalThis.localStorage;
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => {
      if (String(v).length > 400) throw new Error('QuotaExceededError');
      store.set(k, String(v));
    },
    removeItem: (k) => store.delete(k),
  };
  try {
    const bigOld = { id: 'old1', title: 'Old', notes: Array(30).fill({ pitch: 60, start: 0, end: 1 }) };
    const fresh = { id: 'new1', title: 'New', notes: [{ pitch: 64, start: 0, end: 1 }] };
    saveLocalMidis([fresh, bigOld]);
    const loaded = loadLocalMidis();
    assert.equal(loaded.length, 1);
    assert.equal(loaded[0].id, 'new1');
  } finally {
    if (prev === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = prev;
  }
});
