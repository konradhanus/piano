/**
 * Expressive Acoustic Piano Web Audio Synthesizer + Studio Metronome.
 *
 * Uses velocity-shaped multi-harmonic synthesis with subtle acoustic inharmonicity,
 * felt hammer transient, stereo keyboard panning, sustain pedal damper tracking,
 * and a procedurally generated warm studio room convolver reverb.
 */

import { midiToFreq } from '../utils/musicTheory.js';

class AcousticPianoSynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.compressor = null;
    this.convolver = null;

    this.muted = false;
    this.volume = 0.78;
    this.reverbAmount = 0.24;
    this.sustainDown = false;
    this.voicePreset = 'acoustic'; // 'acoustic' | 'concert_grand' | 'rhodes' | 'harpsichord' | 'warm_pad' | 'chiptune'

    // Active voices: midi -> array of voice handles
    this.activeVoices = new Map();
    // Voices kept ringing by sustain pedal
    this.sustainedVoices = new Set();
  }

  _ensureContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Dynamics compressor to prevent clipping on rich chords
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;

    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : this.volume;

    const dry = ctx.createGain();
    dry.gain.value = 1.0 - this.reverbAmount * 0.35;

    const wet = ctx.createGain();
    wet.gain.value = this.reverbAmount;

    const conv = ctx.createConvolver();
    conv.buffer = this._createStudioImpulse(ctx, 1.55, 2.8);

    dry.connect(comp);
    wet.connect(conv);
    conv.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);

    this.compressor = comp;
    this.masterGain = master;
    this.dryGain = dry;
    this.wetGain = wet;
    this.convolver = conv;
    return ctx;
  }

  _createStudioImpulse(ctx, durationSec, decay) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * durationSec);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        // Gentle lowpass smoothing for warm wooden studio hall
        const white = Math.random() * 2 - 1;
        prev = prev * 0.62 + white * 0.38;
        data[i] = prev * env * 0.48;
      }
    }
    return buf;
  }

  unlock() {
    this._ensureContext();
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, Number(v)));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  setMuted(m) {
    this.muted = Boolean(m);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  setVoice(voiceId = 'acoustic') {
    this.voicePreset = voiceId || 'acoustic';
    if (this.wetGain && this.ctx) {
      const wetMap = {
        acoustic: 0.24,
        concert_grand: 0.42,
        rhodes: 0.30,
        harpsichord: 0.16,
        warm_pad: 0.52,
        chiptune: 0.05,
      };
      const targetWet = wetMap[this.voicePreset] ?? 0.24;
      this.reverbAmount = targetWet;
      this.wetGain.gain.setTargetAtTime(targetWet, this.ctx.currentTime, 0.04);
    }
  }

  setSustain(down) {
    const wasDown = this.sustainDown;
    this.sustainDown = Boolean(down);
    if (wasDown && !this.sustainDown) {
      for (const voice of Array.from(this.sustainedVoices)) {
        this._releaseVoice(voice, 0.22);
      }
      this.sustainedVoices.clear();
    }
  }

  /**
   * Play a piano note.
   * @param {number} midi MIDI note 21..108
   * @param {number} velocity 1..127
   * @param {number|null} autoDurationSec optional fixed duration (for demo/accompaniment playback)
   */
  noteOn(midi, velocity = 86, autoDurationSec = null) {
    const ctx = this._ensureContext();
    if (!ctx || this.muted) return null;

    const now = ctx.currentTime;
    const freq = midiToFreq(midi);
    const velNorm = Math.max(0.12, Math.min(1.0, velocity / 127));
    // Lower notes ring longer, upper notes decay more briskly (real acoustic string physics)
    const pitchNorm = Math.max(0, Math.min(1, (midi - 24) / 72));
    const decayTime = 4.6 - pitchNorm * 3.1; // ~4.5s in bass -> ~1.5s in treble

    // Retrigger softening: gracefully fade existing voice of the same pitch
    const existing = this.activeVoices.get(midi);
    if (existing && existing.length > 0) {
      for (const old of existing) {
        this._releaseVoice(old, 0.06);
      }
    }

    const voiceGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const brightCutoff = Math.min(14000, freq * (3.2 + velNorm * 6.5));
    const warmCutoff = Math.min(5500, freq * (1.8 + velNorm * 1.4));
    filter.frequency.setValueAtTime(brightCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(240, warmCutoff), now + Math.min(1.2, decayTime * 0.45));
    filter.Q.value = 0.7;

    // Gentle stereo panning from left (bass) to right (treble)
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.value = (pitchNorm - 0.5) * 0.56;
    }

    // Main envelope & voice architecture tailored to selected unlockable preset
    const preset = this.voicePreset || 'acoustic';
    const peakGain =
      (preset === 'chiptune' ? 0.16 : preset === 'warm_pad' ? 0.20 : 0.24) *
      Math.pow(velNorm, 1.3) *
      (1.08 - pitchNorm * 0.25);

    const attackTime = preset === 'warm_pad' ? 0.16 : preset === 'harpsichord' ? 0.002 : 0.006;
    const presetDecay =
      preset === 'concert_grand'
        ? decayTime * 1.25
        : preset === 'harpsichord'
        ? Math.max(0.45, decayTime * 0.42)
        : preset === 'chiptune'
        ? Math.max(0.35, decayTime * 0.38)
        : preset === 'warm_pad'
        ? decayTime * 1.35
        : decayTime;

    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(peakGain, now + attackTime);
    voiceGain.gain.exponentialRampToValueAtTime(
      Math.max(0.0008, peakGain * (preset === 'warm_pad' ? 0.72 : 0.42)),
      now + Math.max(attackTime + 0.05, 0.14)
    );
    voiceGain.gain.exponentialRampToValueAtTime(0.0004, now + presetDecay);

    // Multi-harmonic oscillators per synth voice preset
    const oscs = [];
    const presetPartials = {
      acoustic: [
        { mult: 1.0, detune: -1.2, gain: 0.62, type: 'triangle' },
        { mult: 1.0, detune: 1.4, gain: 0.34, type: 'sine' },
        { mult: 2.0006, detune: 0.5, gain: 0.22 * (0.65 + 0.35 * velNorm), type: 'sine' },
        { mult: 3.0018, detune: -0.6, gain: 0.095 * velNorm, type: 'sine' },
        { mult: 4.004, detune: 0, gain: 0.042 * velNorm, type: 'sine' },
      ],
      concert_grand: [
        { mult: 1.0, detune: -2.0, gain: 0.54, type: 'triangle' },
        { mult: 1.0, detune: 2.1, gain: 0.46, type: 'sine' },
        { mult: 2.001, detune: 0.8, gain: 0.28 * (0.6 + 0.4 * velNorm), type: 'sine' },
        { mult: 3.0025, detune: -1.0, gain: 0.14 * velNorm, type: 'triangle' },
        { mult: 4.006, detune: 0.4, gain: 0.07 * velNorm, type: 'sine' },
      ],
      rhodes: [
        { mult: 1.0, detune: -0.8, gain: 0.78, type: 'sine' },
        { mult: 1.0, detune: 3.8, gain: 0.24, type: 'sine' }, // warm electric chorus beat
        { mult: 2.0, detune: 0, gain: 0.14 * velNorm, type: 'sine' },
        { mult: 7.0, detune: 0, gain: 0.045 * velNorm, type: 'sine' }, // Rhodes tine bell
      ],
      harpsichord: [
        { mult: 1.0, detune: 0, gain: 0.42, type: 'sawtooth' },
        { mult: 2.0, detune: 1.5, gain: 0.28, type: 'sawtooth' },
        { mult: 3.0, detune: -1.2, gain: 0.16, type: 'triangle' },
      ],
      warm_pad: [
        { mult: 1.0, detune: -7.5, gain: 0.45, type: 'sawtooth' },
        { mult: 1.0, detune: 7.5, gain: 0.45, type: 'triangle' },
        { mult: 0.5, detune: 0, gain: 0.26, type: 'sine' },
        { mult: 2.0, detune: 4.0, gain: 0.15, type: 'sine' },
      ],
      chiptune: [
        { mult: 1.0, detune: 0, gain: 0.58, type: 'square' },
        { mult: 2.0, detune: 2.0, gain: 0.22, type: 'square' },
      ],
    };
    const partials = presetPartials[preset] || presetPartials.acoustic;

    if (preset === 'warm_pad') {
      filter.frequency.setValueAtTime(Math.min(2800, freq * 3.2), now);
    } else if (preset === 'harpsichord' || preset === 'chiptune') {
      filter.frequency.setValueAtTime(Math.min(12000, freq * 8.0), now);
    }

    for (const p of partials) {
      if (freq * p.mult > 15500) continue;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, now);
      osc.detune.setValueAtTime(p.detune, now);
      g.gain.value = p.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      oscs.push(osc);
    }

    // Subtle felt-hammer attack transient (20ms warm click)
    const hammerOsc = ctx.createOscillator();
    const hammerGain = ctx.createGain();
    hammerOsc.type = 'triangle';
    hammerOsc.frequency.setValueAtTime(Math.min(4200, freq * 3.5), now);
    hammerOsc.frequency.exponentialRampToValueAtTime(Math.max(120, freq * 1.1), now + 0.022);
    hammerGain.gain.setValueAtTime(0.0001, now);
    hammerGain.gain.linearRampToValueAtTime(0.075 * velNorm, now + 0.002);
    hammerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
    hammerOsc.connect(hammerGain);
    hammerGain.connect(filter);
    hammerOsc.start(now);
    hammerOsc.stop(now + 0.035);

    filter.connect(voiceGain);
    if (panner) {
      voiceGain.connect(panner);
      panner.connect(this.dryGain);
      panner.connect(this.wetGain);
    } else {
      voiceGain.connect(this.dryGain);
      voiceGain.connect(this.wetGain);
    }

    const voice = {
      midi,
      oscs,
      voiceGain,
      released: false,
      stopTimer: null,
    };

    // Automatic cleanup after natural string decay
    const naturalStop = now + presetDecay + 0.15;
    for (const o of oscs) {
      try {
        o.stop(naturalStop);
      } catch {
        // ignore
      }
    }

    if (!this.activeVoices.has(midi)) this.activeVoices.set(midi, []);
    this.activeVoices.get(midi).push(voice);

    if (autoDurationSec !== null && autoDurationSec > 0) {
      voice.stopTimer = setTimeout(() => {
        this._releaseVoice(voice, 0.18);
      }, Math.max(45, autoDurationSec * 1000));
    }

    return voice;
  }

  noteOff(midi) {
    const list = this.activeVoices.get(midi);
    if (!list || list.length === 0) return;
    if (this.sustainDown) {
      for (const v of list) this.sustainedVoices.add(v);
      this.activeVoices.set(midi, []);
      return;
    }
    for (const v of list) {
      this._releaseVoice(v, 0.22);
    }
    this.activeVoices.set(midi, []);
  }

  _releaseVoice(voice, releaseSec = 0.2) {
    if (!voice || voice.released || !this.ctx) return;
    voice.released = true;
    if (voice.stopTimer) {
      clearTimeout(voice.stopTimer);
      voice.stopTimer = null;
    }
    const now = this.ctx.currentTime;
    try {
      voice.voiceGain.gain.cancelScheduledValues(now);
      voice.voiceGain.gain.setValueAtTime(Math.max(0.0005, voice.voiceGain.gain.value), now);
      voice.voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + releaseSec);
      for (const o of voice.oscs) {
        try {
          o.stop(now + releaseSec + 0.03);
        } catch {
          // already stopped
        }
      }
    } catch {
      // ignore audio node errors
    }
    const list = this.activeVoices.get(voice.midi);
    if (list) {
      const idx = list.indexOf(voice);
      if (idx !== -1) list.splice(idx, 1);
    }
  }

  allNotesOff() {
    for (const list of this.activeVoices.values()) {
      for (const v of list) this._releaseVoice(v, 0.08);
    }
    this.activeVoices.clear();
    for (const v of this.sustainedVoices) {
      this._releaseVoice(v, 0.08);
    }
    this.sustainedVoices.clear();
  }

  /**
   * Studio wooden metronome click.
   * @param {boolean} accented true for beat 1 of measure
   */
  playMetronomeClick(accented = false) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(accented ? 1280 : 880, now);
    osc.frequency.exponentialRampToValueAtTime(accented ? 720 : 520, now + 0.025);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(accented ? 0.24 : 0.14, now + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /**
   * Warm harmonic reward chime for PB / S-Rank / Quest / Drop / Tempo Ramp celebrations.
   * @param {'victory'|'drop'|'ramp'|'quest'} kind
   */
  playRewardChime(kind = 'victory') {
    const ctx = this._ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const seqs = {
      victory: [60, 64, 67, 71, 74, 76], // Cmaj9 upward sparkle
      drop: [62, 66, 69, 74, 78],        // Dmaj9 mystery chest chime
      quest: [60, 67, 72],               // Crisp fifth-octave ding
      ramp: [64, 67, 72],                // Quick tempo-up cue
    };
    const notes = seqs[kind] || seqs.victory;
    const step = kind === 'victory' ? 0.068 : 0.058;

    notes.forEach((midi, idx) => {
      const t = now + idx * step;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(midi), t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.095 * this.volume, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(g);
      g.connect(this.dryGain || ctx.destination);
      if (this.wetGain) g.connect(this.wetGain);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  }
}

export const pianoSynth = new AcousticPianoSynth();
