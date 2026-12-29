import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CASIO_LK280_TONES,
  CASIO_TONE_CATEGORIES,
  DEFAULT_CASIO_TONE,
  getCasioToneById,
  getDefaultToneForSong,
  getRecommendedTonesForSong,
  getTonePreviewNotes,
} from '../src/data/casioTones.js';
import { CURATED_SONGS } from '../src/data/songs.js';
import { casioMidi, DEFAULT_MIDI_SETTINGS } from '../src/midi/casioMidi.js';
import { pianoSynth, SUPPORTED_TONE_PROFILES } from '../src/audio/pianoSynth.js';
import { loadSongTones, saveSongTones } from '../src/utils/storage.js';

test('CASIO_LK280_TONES has >= 25 verified Casio LK-280 tones with valid MIDI & synth fields', () => {
  assert.ok(
    CASIO_LK280_TONES.length >= 25,
    `Expected >= 25 Casio LK-280 tones, got ${CASIO_LK280_TONES.length}`
  );
  assert.ok(CASIO_TONE_CATEGORIES.length >= 5, 'Expected multiple Polish tone categories');
  assert.ok(DEFAULT_CASIO_TONE && DEFAULT_CASIO_TONE.casioNumber === '001');

  const seenIds = new Set();
  const seenNumbers = new Set();

  for (const tone of CASIO_LK280_TONES) {
    assert.ok(typeof tone.id === 'string' && tone.id.length > 0, 'Tone id must be non-empty string');
    assert.ok(!seenIds.has(tone.id), `Duplicate tone id: ${tone.id}`);
    seenIds.add(tone.id);

    assert.match(
      String(tone.casioNumber),
      /^\d{3}$/,
      `Invalid 3-digit Casio number for ${tone.id}: ${tone.casioNumber}`
    );
    const numVal = Number(tone.casioNumber);
    assert.ok(numVal >= 1 && numVal <= 600, `Casio LK-280 tone number out of 001..600 range: ${tone.casioNumber}`);
    assert.ok(!seenNumbers.has(tone.casioNumber), `Duplicate Casio number: ${tone.casioNumber}`);
    seenNumbers.add(tone.casioNumber);

    assert.ok(typeof tone.name === 'string' && tone.name.trim().length > 0, `Missing Polish name for ${tone.id}`);
    assert.ok(typeof tone.casioName === 'string' && tone.casioName.trim().length > 0, `Missing casioName for ${tone.id}`);
    assert.ok(typeof tone.category === 'string' && CASIO_TONE_CATEGORIES.includes(tone.category));
    assert.ok(typeof tone.shortTag === 'string' && tone.shortTag.trim().length > 0);

    assert.ok(
      Number.isInteger(tone.program) && tone.program >= 0 && tone.program <= 127,
      `Invalid MIDI program for ${tone.id}: ${tone.program}`
    );
    assert.ok(
      Number.isInteger(tone.bankMsb) && tone.bankMsb >= 0 && tone.bankMsb <= 127,
      `Invalid bankMsb for ${tone.id}: ${tone.bankMsb}`
    );
    assert.ok(
      Number.isInteger(tone.bankLsb) && tone.bankLsb >= 0 && tone.bankLsb <= 127,
      `Invalid bankLsb for ${tone.id}: ${tone.bankLsb}`
    );

    assert.ok(
      typeof tone.synthProfile === 'string' && SUPPORTED_TONE_PROFILES.includes(tone.synthProfile),
      `Unsupported synthProfile "${tone.synthProfile}" on tone ${tone.id}`
    );

    assert.equal(getCasioToneById(tone.id)?.id, tone.id);
    assert.equal(getCasioToneById(tone.casioNumber)?.id, tone.id);

    const preview = getTonePreviewNotes(tone);
    assert.ok(Array.isArray(preview) && preview.length >= 3, `Expected preview chord notes for ${tone.id}`);
    for (const n of preview) {
      assert.ok(n.pitch >= 21 && n.pitch <= 108);
      assert.ok(n.velocity >= 1 && n.velocity <= 127);
      assert.ok(n.durationMs > 0);
    }
  }

  assert.equal(getCasioToneById('non-existent-tone-xyz'), null);
  assert.equal(getCasioToneById(null), null);
});

test('Every single curated song (203+) and mock imported MIDI/YouTube songs get exactly 5 distinct valid tones', () => {
  assert.ok(CURATED_SONGS.length >= 203, `Expected >= 203 curated songs, got ${CURATED_SONGS.length}`);
  const validIds = new Set(CASIO_LK280_TONES.map((t) => t.id));

  const checkSong = (song, label) => {
    const recs = getRecommendedTonesForSong(song);
    assert.equal(recs.length, 5, `${label}: expected exactly 5 recommendations, got ${recs.length}`);

    const ids = new Set();
    for (const tone of recs) {
      assert.ok(tone && validIds.has(tone.id), `${label}: invalid recommended tone ${tone?.id}`);
      assert.ok(!ids.has(tone.id), `${label}: duplicate recommended tone ${tone.id}`);
      ids.add(tone.id);
    }

    const def = getDefaultToneForSong(song);
    assert.equal(def?.id, recs[0].id, `${label}: getDefaultToneForSong must match #1 recommended tone`);
  };

  for (const song of CURATED_SONGS) {
    checkSong(song, `curated:${song.id}`);
    // Also verify arrangement tier variant (`baseSongId` + `::t3` suffix) maps identically
    checkSong({ ...song, id: `${song.id}::t3`, baseSongId: song.id }, `tier:${song.id}::t3`);
  }

  const mockImportedSongs = [
    {
      id: 'yt-import-metallica-nothing-else',
      title: 'Metallica - Master of Puppets (YouTube)',
      artist: 'Metallica',
      source: 'youtube',
      genre: 'Własny',
    },
    {
      id: 'midi-import-jazz-standard',
      title: 'Autumn Leaves Jazz Trio',
      artist: 'MIDI Import',
      source: 'local-midi',
    },
    {
      id: 'midi-import-untitled',
      title: 'Moje nagranie 01',
      source: 'local-midi',
    },
  ];

  for (const mockSong of mockImportedSongs) {
    checkSong(mockSong, `mock:${mockSong.id}`);
  }

  // Imported Metallica rock song should automatically recommend Distortion Guitar #1
  const ytMetallicaTop = getRecommendedTonesForSong(mockImportedSongs[0]);
  assert.equal(ytMetallicaTop[0].id, 'distortion-guitar');
  // Imported Jazz MIDI should automatically recommend Tenor Sax #1
  const jazzTop = getRecommendedTonesForSong(mockImportedSongs[1]);
  assert.equal(jazzTop[0].id, 'tenor-sax');

  // Null/empty fallback must still return 5 distinct valid tones
  const fallback = getRecommendedTonesForSong(null);
  assert.equal(fallback.length, 5);
  assert.equal(new Set(fallback.map((t) => t.id)).size, 5);
});

test('Flagship songs receive musically tailored #1 and top-5 Casio LK-280 recommendations', () => {
  const byId = (id) => {
    const s = CURATED_SONGS.find((item) => item.id === id);
    assert.ok(s, `Curated song "${id}" must exist in CURATED_SONGS`);
    return s;
  };

  // Metallica - Enter Sandman: Distortion Guitar #1 (Casio 150) + rock guitar/organ family in top 5
  const sandman = getRecommendedTonesForSong(byId('metallica-enter-sandman'));
  assert.equal(sandman[0].id, 'distortion-guitar');
  assert.equal(sandman[0].casioNumber, '150');
  assert.equal(sandman[0].program, 30);
  assert.equal(sandman[0].bankMsb, 2);
  const sandmanIds = sandman.map((t) => t.id);
  assert.ok(sandmanIds.includes('overdrive-guitar'), 'Enter Sandman top 5 must include Overdrive Guitar');
  assert.ok(sandmanIds.includes('clean-guitar'), 'Enter Sandman top 5 must include Clean Guitar');
  assert.ok(sandmanIds.includes('rock-organ'), 'Enter Sandman top 5 must include Rock Organ');

  // Henry Mancini - Różowa Pantera: Tenor Sax #1 + Jazz Guitar / Vibraphone
  const panther = getRecommendedTonesForSong(byId('mancini-rozowa-pantera'));
  assert.equal(panther[0].id, 'tenor-sax');
  assert.ok(panther.some((t) => t.id === 'jazz-guitar'));
  assert.ok(panther.some((t) => t.id === 'vibraphone'));

  // Hans Zimmer - Interstellar: Pipe Organ #1 + Piano / Strings
  const interstellar = getRecommendedTonesForSong(byId('zimmer-interstellar'));
  assert.equal(interstellar[0].id, 'pipe-organ');
  assert.ok(interstellar.some((t) => t.id === 'stereo-grand-piano'));

  // John Williams - Harry Potter: Celesta #1 + Music Box
  const potter = getRecommendedTonesForSong(byId('williams-harry-potter'));
  assert.equal(potter[0].id, 'celesta');
  assert.ok(potter.some((t) => t.id === 'music-box'));

  // Pirates of the Caribbean: Strings #1 + Brass + Harpsichord
  const pirate = getRecommendedTonesForSong(byId('hes-a-pirate-easy'));
  assert.equal(pirate[0].id, 'strings');
  assert.ok(pirate.some((t) => t.id === 'brass'));
  assert.ok(pirate.some((t) => t.id === 'harpsichord'));

  // Bach Prelude in C: Stereo Grand Piano #1 + Harpsichord + Pipe Organ
  const bach = getRecommendedTonesForSong(byId('bach-prelude-c'));
  assert.equal(bach[0].id, 'stereo-grand-piano');
  assert.ok(bach.some((t) => t.id === 'harpsichord'));
  assert.ok(bach.some((t) => t.id === 'pipe-organ'));

  // Lulajże Jezuniu: Celesta #1 + Church Organ / Harp
  const lulajze = getRecommendedTonesForSong(byId('lulajze-jezuniu'));
  assert.equal(lulajze[0].id, 'celesta');
  assert.ok(lulajze.some((t) => t.id === 'church-organ'));

  // Additional iconic verification checks
  assert.equal(getRecommendedTonesForSong(byId('europe-final-countdown'))[0].id, 'synth-brass');
  assert.equal(getRecommendedTonesForSong(byId('the-entertainer'))[0].id, 'honky-tonk');
  assert.equal(getRecommendedTonesForSong(byId('djawadi-game-of-thrones'))[0].id, 'cello');
});

test('casioMidi.selectTone sends exact CC0/CC32/PC on Ch 1 without clobbering Ch 3/4 silent LEDs', () => {
  const sent = [];
  const fakeOutput = {
    id: 'casio-lk280-out',
    name: 'CASIO USB-MIDI',
    state: 'connected',
    send(bytes, timestamp) {
      sent.push({ bytes: Array.from(bytes), timestamp });
    },
  };

  const prevOut = casioMidi.activeOutput;
  const prevSettings = { ...casioMidi.settings };
  const prevTone = casioMidi.activeTone;
  const prevReady = casioMidi.audioChannelReady;

  try {
    casioMidi.activeOutput = fakeOutput;
    casioMidi.settings = {
      ...DEFAULT_MIDI_SETTINGS,
      leftChannel: 3,
      rightChannel: 4,
      silentLights: true,
      sendAudioToCasio: true,
      midiThruEnabled: false,
    };
    casioMidi.audioChannelReady = false;
    casioMidi.litNotes.clear();

    const distGuitar = getCasioToneById('distortion-guitar');
    assert.ok(distGuitar);

    // 1. selectTone must transmit exact CC0 (MSB=2), CC32 (LSB=0), PC (30) on Ch 1 (0xB0/0xC0)
    casioMidi.selectTone(distGuitar);
    assert.deepEqual(sent[0].bytes, [0xb0, 0, distGuitar.bankMsb]);
    assert.deepEqual(sent[1].bytes, [0xb0, 32, distGuitar.bankLsb]);
    assert.deepEqual(sent[2].bytes, [0xc0, distGuitar.program]);
    assert.deepEqual(sent[3].bytes, [0xb0, 7, 112]);
    assert.deepEqual(sent[4].bytes, [0xb0, 11, 127]);

    // Must NOT touch Ch 3 (ch0=2 -> 0xB2/0xC2) or Ch 4 (ch0=3 -> 0xB3/0xC3)
    assert.equal(
      sent.some((m) => (m.bytes[0] & 0x0f) === 2 || (m.bytes[0] & 0x0f) === 3),
      false,
      'selectTone must not write to Ch 3 or Ch 4 LED channels'
    );

    // Snapshot exposes activeTone cleanly
    const snap = casioMidi.getSnapshot();
    assert.equal(snap.activeTone?.id, 'distortion-guitar');
    assert.equal(snap.activeTone?.casioNumber, '150');
    assert.equal(snap.settings.midiThruEnabled, false);

    // 2. Waking Ch 3 / Ch 4 silent LEDs via syncTargetLights must NOT reset Ch 1 back to Piano!
    sent.length = 0;
    casioMidi.syncTargetLights([
      { pitch: 48, hand: 'left', id: 'l1' },
      { pitch: 64, hand: 'right', id: 'r1' },
    ]);
    // Ch 3 & Ch 4 receive silent LED setup (Bank 0, Program 16, CC7=0, CC11=0) + Note On
    assert.ok(sent.some((m) => m.bytes[0] === 0xb2 && m.bytes[1] === 7 && m.bytes[2] === 0));
    assert.ok(sent.some((m) => m.bytes[0] === 0xb3 && m.bytes[1] === 7 && m.bytes[2] === 0));
    assert.ok(sent.some((m) => m.bytes[0] === 0x92 && m.bytes[1] === 48));
    assert.ok(sent.some((m) => m.bytes[0] === 0x93 && m.bytes[1] === 64));
    // ZERO messages on Ch 1 (ch0=0) during LED wake
    assert.equal(
      sent.some((m) => (m.bytes[0] & 0x0f) === 0),
      false,
      'syncTargetLights must never reset or overwrite Ch 1 active tone'
    );

    // 3. Port connect / reconnect (_applyOutputChannelLevels) re-applies activeTone on Ch 1 AND silent Ch 3/4
    sent.length = 0;
    casioMidi._applyOutputChannelLevels();
    const ch1Msgs = sent.filter((m) => (m.bytes[0] & 0x0f) === 0).map((m) => m.bytes);
    assert.deepEqual(ch1Msgs.slice(0, 5), [
      [0xb0, 0, distGuitar.bankMsb],
      [0xb0, 32, distGuitar.bankLsb],
      [0xc0, distGuitar.program],
      [0xb0, 7, 112],
      [0xb0, 11, 127],
    ]);
    // Ch 3 & Ch 4 stay silent Organ LEDs
    assert.ok(sent.some((m) => m.bytes[0] === 0xc2 && m.bytes[1] === 16));
    assert.ok(sent.some((m) => m.bytes[0] === 0xb2 && m.bytes[1] === 7 && m.bytes[2] === 0));
    assert.ok(sent.some((m) => m.bytes[0] === 0xc3 && m.bytes[1] === 16));
    assert.ok(sent.some((m) => m.bytes[0] === 0xb3 && m.bytes[1] === 7 && m.bytes[2] === 0));

    // 4. Switching to Pipe Organ (bankMsb=1, bankLsb=0, program=19) while audioChannelReady=true sends exact 3 bytes
    sent.length = 0;
    const pipeOrgan = getCasioToneById('pipe-organ');
    casioMidi.selectTone(pipeOrgan);
    assert.deepEqual(
      sent.map((m) => m.bytes),
      [
        [0xb0, 0, 1],
        [0xb0, 32, 0],
        [0xc0, 19],
      ]
    );

    // 5. If user puts silent LEDs on Ch 1, selectTone routes to Ch 2 (0xB1/0xC1) to avoid collision
    sent.length = 0;
    casioMidi.settings = { ...casioMidi.settings, leftChannel: 1, rightChannel: 1, silentLights: true };
    casioMidi.audioChannelReady = true;
    casioMidi.selectTone(distGuitar);
    assert.deepEqual(
      sent.map((m) => m.bytes),
      [
        [0xb1, 0, distGuitar.bankMsb],
        [0xb1, 32, distGuitar.bankLsb],
        [0xc1, distGuitar.program],
      ]
    );

    // 6. Optional MIDI Thru routes physical Ch 1 keys & sustain to audio channel while blocking Ch 3/4 echo
    sent.length = 0;
    casioMidi.settings = {
      ...DEFAULT_MIDI_SETTINGS,
      leftChannel: 3,
      rightChannel: 4,
      silentLights: true,
      midiThruEnabled: true,
    };
    casioMidi.audioChannelReady = true;
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x90, 60, 100]) });
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x80, 60, 0]) });
    casioMidi._handleMidiMessage({ data: new Uint8Array([0xb0, 64, 127]) });
    // Incoming Ch 3 LED echo must be ignored
    casioMidi._handleMidiMessage({ data: new Uint8Array([0x92, 48, 96]) });
    assert.deepEqual(
      sent.map((m) => m.bytes),
      [
        [0x90, 60, 100],
        [0x80, 60, 0],
        [0xb0, 64, 127],
      ]
    );
  } finally {
    casioMidi.allLightsOff();
    casioMidi.activeOutput = prevOut;
    casioMidi.settings = prevSettings;
    casioMidi.activeTone = prevTone;
    casioMidi.audioChannelReady = prevReady;
  }
});

test('pianoSynth.setToneProfile handles every Casio tone synthProfile cleanly (headless & mocked Web Audio)', () => {
  const prevProfile = pianoSynth.getToneProfile();
  const prevCtx = pianoSynth.ctx;
  const prevDry = pianoSynth.dryGain;
  const prevWet = pianoSynth.wetGain;
  const prevMaster = pianoSynth.masterGain;
  const prevMuted = pianoSynth.muted;

  try {
    // 1. Headless mode: setToneProfile & setVoice must succeed for every single tone in CASIO_LK280_TONES
    for (const tone of CASIO_LK280_TONES) {
      const resolved = pianoSynth.setToneProfile(tone.synthProfile);
      assert.equal(resolved, tone.synthProfile, `Profile mismatch for ${tone.id}`);
      assert.equal(pianoSynth.getToneProfile(), tone.synthProfile);
    }

    // Backward-compatible setVoice() & safe unknown-profile fallback
    assert.equal(pianoSynth.setVoice('electric_piano'), 'electric_piano');
    assert.equal(pianoSynth.setToneProfile('unknown_nonexistent_profile'), 'acoustic');
    assert.equal(pianoSynth.getToneProfile(), 'acoustic');

    // 2. Mocked Web Audio graph exercise: verify every unique synthProfile executes noteOn/noteOff cleanly
    //    and distortion_guitar / overdrive_guitar genuinely engage WaveShaper overdrive!
    const makeParam = (initial = 0) => ({
      value: initial,
      setValueAtTime() {},
      linearRampToValueAtTime() {},
      exponentialRampToValueAtTime() {},
      setTargetAtTime() {},
      cancelScheduledValues() {},
    });
    const makeNode = (extra = {}) => ({
      connect() {},
      disconnect() {},
      ...extra,
    });

    let waveShaperCount = 0;
    const fakeCtx = {
      state: 'running',
      currentTime: 0,
      sampleRate: 44100,
      destination: makeNode(),
      resume: () => Promise.resolve(),
      createGain: () => makeNode({ gain: makeParam(1) }),
      createBiquadFilter: () => makeNode({ type: 'lowpass', frequency: makeParam(1000), gain: makeParam(0), Q: makeParam(1) }),
      createOscillator: () => makeNode({ type: 'sine', frequency: makeParam(440), detune: makeParam(0), start() {}, stop() {} }),
      createBuffer: (ch, len) => ({
        getChannelData: () => new Float32Array(len),
      }),
      createBufferSource: () => makeNode({ buffer: null, start() {}, stop() {} }),
      createStereoPanner: () => makeNode({ pan: makeParam(0) }),
      createWaveShaper: () => {
        waveShaperCount += 1;
        return makeNode({ curve: null, oversample: 'none' });
      },
    };

    pianoSynth.ctx = fakeCtx;
    pianoSynth.dryGain = fakeCtx.createGain();
    pianoSynth.wetGain = fakeCtx.createGain();
    pianoSynth.masterGain = fakeCtx.createGain();
    pianoSynth.muted = false;

    const uniqueProfiles = Array.from(new Set(CASIO_LK280_TONES.map((t) => t.synthProfile)));
    for (const profile of uniqueProfiles) {
      pianoSynth.setToneProfile(profile);
      const voice = pianoSynth.noteOn(60, 96, null);
      assert.ok(voice && voice.oscs.length >= 1, `Expected active voice for synthProfile ${profile}`);
      pianoSynth.noteOff(60);
    }

    assert.ok(
      waveShaperCount >= 2,
      `Expected WaveShaper overdrive to be instantiated for rock/guitar profiles, got ${waveShaperCount}`
    );
  } finally {
    pianoSynth.allNotesOff();
    pianoSynth.ctx = prevCtx;
    pianoSynth.dryGain = prevDry;
    pianoSynth.wetGain = prevWet;
    pianoSynth.masterGain = prevMaster;
    pianoSynth.muted = prevMuted;
    pianoSynth.setToneProfile(prevProfile);
  }
});

test('storage.js saveSongTones / loadSongTones persists and sanitizes per-song tone selections', () => {
  const prevDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const backing = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: {
      getItem(k) {
        return backing.has(k) ? backing.get(k) : null;
      },
      setItem(k, v) {
        backing.set(k, String(v));
      },
      removeItem(k) {
        backing.delete(k);
      },
      clear() {
        backing.clear();
      },
    },
  });

  try {
    assert.deepEqual(loadSongTones(), {});

    saveSongTones({
      'metallica-enter-sandman': 'distortion-guitar',
      'zimmer-interstellar': 'pipe-organ',
      'mancini-rozowa-pantera': ' tenor-sax ',
      'invalid-empty': '   ',
      'invalid-nonstring': 123,
    });

    assert.deepEqual(loadSongTones(), {
      'metallica-enter-sandman': 'distortion-guitar',
      'zimmer-interstellar': 'pipe-organ',
      'mancini-rozowa-pantera': 'tenor-sax',
    });

    // Updating preserves new selections
    saveSongTones({
      'metallica-enter-sandman': 'overdrive-guitar',
      'williams-harry-potter': 'celesta',
    });
    assert.deepEqual(loadSongTones(), {
      'metallica-enter-sandman': 'overdrive-guitar',
      'williams-harry-potter': 'celesta',
    });

    // Corrupt storage JSON recovers cleanly to {}
    backing.set('klawisz_song_tones_v1', '{broken-json');
    assert.deepEqual(loadSongTones(), {});
  } finally {
    if (prevDescriptor) {
      Object.defineProperty(globalThis, 'localStorage', prevDescriptor);
    } else {
      delete globalThis.localStorage;
    }
  }
});
