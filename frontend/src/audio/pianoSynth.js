/**
 * Expressive Multi-Instrument Web Audio Synthesizer + Studio Metronome.
 *
 * Supports classic Acoustic Piano synthesis plus rich Casio LK-280 Tone Bank profiles
 * (Grand/Bright/Honky-Tonk Piano, Electric Piano/Rhodes/FM, Harpsichord, Celesta,
 * Music Box, Vibraphone, Pipe/Rock Organ, Accordion, Nylon/Steel/Jazz/Clean/Overdriven/
 * Distortion Guitar with tube WaveShaper & 4x12 cabinet filter, Acoustic/Electric/Synth Bass,
 * Strings/Violin/Cello/Harp/Choir, Brass/Trumpet/Saxophone/Flute, Synth Lead/Pad, Chiptune).
 */

import { midiToFreq } from '../utils/musicTheory.js';

/**
 * Synthesis profile definitions for all Casio LK-280 tone families & legacy voice presets.
 */
const TONE_PROFILES = {
  // === Pianos ===
  acoustic: {
    reverb: 0.24,
    gainScale: 0.24,
    attack: 0.006,
    sustainRatio: 0.42,
    decayMult: 1.0,
    release: 0.22,
    filterBrightMult: 6.5,
    filterBaseMult: 3.2,
    filterWarmMult: 1.8,
    filterQ: 0.7,
    transient: 'hammer',
    partials: [
      { mult: 1.0, detune: -1.2, gain: 0.62, type: 'triangle' },
      { mult: 1.0, detune: 1.4, gain: 0.34, type: 'sine' },
      { mult: 2.0006, detune: 0.5, gain: 0.22, velScale: 0.35, type: 'sine' },
      { mult: 3.0018, detune: -0.6, gain: 0.095, velScale: 1.0, type: 'sine' },
      { mult: 4.004, detune: 0, gain: 0.042, velScale: 1.0, type: 'sine' },
    ],
  },
  grand_piano: {
    reverb: 0.32,
    gainScale: 0.24,
    attack: 0.005,
    sustainRatio: 0.44,
    decayMult: 1.15,
    release: 0.24,
    filterBrightMult: 7.0,
    filterBaseMult: 3.4,
    filterWarmMult: 1.9,
    filterQ: 0.7,
    transient: 'hammer',
    partials: [
      { mult: 1.0, detune: -1.6, gain: 0.56, type: 'triangle' },
      { mult: 1.0, detune: 1.7, gain: 0.42, type: 'sine' },
      { mult: 2.0008, detune: 0.6, gain: 0.26, velScale: 0.4, type: 'sine' },
      { mult: 3.002, detune: -0.8, gain: 0.12, velScale: 1.0, type: 'triangle' },
      { mult: 4.005, detune: 0.3, gain: 0.06, velScale: 1.0, type: 'sine' },
    ],
  },
  concert_grand: {
    reverb: 0.42,
    gainScale: 0.24,
    attack: 0.006,
    sustainRatio: 0.45,
    decayMult: 1.25,
    release: 0.26,
    filterBrightMult: 7.2,
    filterBaseMult: 3.5,
    filterWarmMult: 2.0,
    filterQ: 0.7,
    transient: 'hammer',
    partials: [
      { mult: 1.0, detune: -2.0, gain: 0.54, type: 'triangle' },
      { mult: 1.0, detune: 2.1, gain: 0.46, type: 'sine' },
      { mult: 2.001, detune: 0.8, gain: 0.28, velScale: 0.4, type: 'sine' },
      { mult: 3.0025, detune: -1.0, gain: 0.14, velScale: 1.0, type: 'triangle' },
      { mult: 4.006, detune: 0.4, gain: 0.07, velScale: 1.0, type: 'sine' },
    ],
  },
  warm_piano: {
    reverb: 0.36,
    gainScale: 0.25,
    attack: 0.009,
    sustainRatio: 0.46,
    decayMult: 1.22,
    release: 0.28,
    filterBrightMult: 4.0,
    filterBaseMult: 2.2,
    filterWarmMult: 1.4,
    filterQ: 0.65,
    transient: 'pluck_soft',
    partials: [
      { mult: 1.0, detune: -1.1, gain: 0.66, type: 'sine' },
      { mult: 1.0, detune: 1.2, gain: 0.36, type: 'triangle' },
      { mult: 2.0005, detune: 0.4, gain: 0.18, velScale: 0.5, type: 'sine' },
      { mult: 3.0012, detune: -0.4, gain: 0.06, velScale: 1.0, type: 'sine' },
    ],
  },
  bright_piano: {
    reverb: 0.22,
    gainScale: 0.23,
    attack: 0.003,
    sustainRatio: 0.46,
    decayMult: 0.95,
    release: 0.2,
    filterBrightMult: 10.5,
    filterBaseMult: 5.2,
    filterWarmMult: 2.9,
    filterQ: 0.85,
    transient: 'hammer_bright',
    partials: [
      { mult: 1.0, detune: -1.2, gain: 0.52, type: 'triangle' },
      { mult: 1.0, detune: 1.3, gain: 0.34, type: 'sawtooth' },
      { mult: 2.001, detune: 0.5, gain: 0.30, velScale: 0.4, type: 'sine' },
      { mult: 3.003, detune: -0.7, gain: 0.16, velScale: 1.0, type: 'triangle' },
      { mult: 5.008, detune: 0, gain: 0.06, velScale: 1.0, type: 'sine' },
    ],
  },
  honky_tonk: {
    reverb: 0.18,
    gainScale: 0.21,
    attack: 0.003,
    sustainRatio: 0.42,
    decayMult: 0.82,
    release: 0.18,
    filterBrightMult: 9.5,
    filterBaseMult: 4.8,
    filterWarmMult: 2.7,
    filterQ: 0.9,
    transient: 'hammer_bright',
    partials: [
      { mult: 1.0, detune: -12.5, gain: 0.42, type: 'triangle' },
      { mult: 1.0, detune: 13.0, gain: 0.42, type: 'triangle' },
      { mult: 2.002, detune: -8.0, gain: 0.22, type: 'sine' },
      { mult: 2.002, detune: 9.0, gain: 0.22, type: 'sine' },
      { mult: 3.004, detune: 4.0, gain: 0.11, type: 'sine' },
    ],
  },

  // === Electric Pianos & Keyboard Percussion ===
  rhodes: {
    reverb: 0.30,
    gainScale: 0.24,
    attack: 0.006,
    sustainRatio: 0.48,
    decayMult: 1.1,
    release: 0.25,
    filterBrightMult: 6.0,
    filterBaseMult: 2.8,
    filterWarmMult: 1.7,
    filterQ: 0.7,
    transient: 'tine',
    partials: [
      { mult: 1.0, detune: -0.8, gain: 0.78, type: 'sine' },
      { mult: 1.0, detune: 3.8, gain: 0.24, type: 'sine' },
      { mult: 2.0, detune: 0, gain: 0.14, velScale: 1.0, type: 'sine' },
      { mult: 7.0, detune: 0, gain: 0.045, velScale: 1.0, type: 'sine' },
    ],
  },
  electric_piano: {
    reverb: 0.32,
    gainScale: 0.24,
    attack: 0.005,
    sustainRatio: 0.50,
    decayMult: 1.12,
    release: 0.25,
    filterBrightMult: 6.5,
    filterBaseMult: 3.0,
    filterWarmMult: 1.8,
    filterQ: 0.8,
    transient: 'tine',
    tremolo: { rate: 4.4, depth: 0.12 },
    partials: [
      { mult: 1.0, detune: -1.0, gain: 0.74, type: 'sine' },
      { mult: 1.0, detune: 3.4, gain: 0.28, type: 'sine' },
      { mult: 2.0, detune: 0.4, gain: 0.16, velScale: 0.8, type: 'triangle' },
      { mult: 4.0, detune: 0, gain: 0.06, velScale: 1.0, type: 'sine' },
      { mult: 7.0, detune: 0, gain: 0.05, velScale: 1.0, type: 'sine' },
    ],
  },
  fm_epiano: {
    reverb: 0.34,
    gainScale: 0.22,
    attack: 0.003,
    sustainRatio: 0.44,
    decayMult: 1.05,
    release: 0.26,
    filterBrightMult: 9.0,
    filterBaseMult: 4.5,
    filterWarmMult: 2.2,
    filterQ: 0.9,
    transient: 'bell',
    partials: [
      { mult: 1.0, detune: -2.2, gain: 0.68, type: 'sine' },
      { mult: 1.0, detune: 2.5, gain: 0.36, type: 'sine' },
      { mult: 3.0, detune: 0.5, gain: 0.14, velScale: 1.0, type: 'sine' },
      { mult: 6.0, detune: 0, gain: 0.075, velScale: 1.0, type: 'sine' },
      { mult: 10.0, detune: 0, gain: 0.03, velScale: 1.0, type: 'sine' },
    ],
  },
  clavinet: {
    reverb: 0.14,
    gainScale: 0.20,
    attack: 0.002,
    sustainRatio: 0.28,
    decayMult: 0.45,
    release: 0.1,
    filterBrightMult: 11.0,
    filterBaseMult: 5.5,
    filterWarmMult: 2.4,
    filterQ: 2.2,
    transient: 'pluck',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.52, type: 'sawtooth' },
      { mult: 2.0, detune: 1.2, gain: 0.30, type: 'square' },
      { mult: 3.0, detune: -1.0, gain: 0.14, type: 'triangle' },
    ],
  },
  harpsichord: {
    reverb: 0.18,
    gainScale: 0.19,
    attack: 0.002,
    sustainRatio: 0.34,
    decayMult: 0.44,
    release: 0.11,
    fixedCutoff: 9600,
    filterQ: 1.1,
    transient: 'pluck',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.44, type: 'sawtooth' },
      { mult: 2.0, detune: 1.5, gain: 0.30, type: 'sawtooth' },
      { mult: 3.0, detune: -1.2, gain: 0.16, type: 'triangle' },
    ],
  },
  celesta: {
    reverb: 0.46,
    gainScale: 0.22,
    attack: 0.002,
    sustainRatio: 0.36,
    decayMult: 0.85,
    release: 0.42,
    fixedCutoff: 11500,
    filterQ: 0.7,
    transient: 'bell',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.76, type: 'sine' },
      { mult: 2.0, detune: 1.4, gain: 0.18, type: 'sine' },
      { mult: 4.0, detune: -0.6, gain: 0.11, velScale: 0.8, type: 'sine' },
      { mult: 6.76, detune: 0, gain: 0.045, velScale: 1.0, type: 'sine' }, // crystalline bar mode
    ],
  },
  music_box: {
    reverb: 0.44,
    gainScale: 0.20,
    attack: 0.0015,
    sustainRatio: 0.25,
    decayMult: 0.75,
    release: 0.48,
    fixedCutoff: 13500,
    filterQ: 0.8,
    transient: 'bell',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.72, type: 'sine' },
      { mult: 2.756, detune: 0, gain: 0.18, type: 'sine' }, // music box steel comb overtone
      { mult: 5.404, detune: 0, gain: 0.075, velScale: 0.9, type: 'sine' },
    ],
  },
  vibraphone: {
    reverb: 0.38,
    gainScale: 0.23,
    attack: 0.004,
    sustainRatio: 0.48,
    decayMult: 1.18,
    release: 0.36,
    filterBrightMult: 6.5,
    filterBaseMult: 3.5,
    filterWarmMult: 2.1,
    filterQ: 0.7,
    transient: 'mallet',
    tremolo: { rate: 5.6, depth: 0.26 },
    partials: [
      { mult: 1.0, detune: 0, gain: 0.84, type: 'sine' },
      { mult: 4.0, detune: 0.5, gain: 0.16, velScale: 0.8, type: 'sine' },
      { mult: 9.8, detune: 0, gain: 0.03, velScale: 1.0, type: 'sine' },
    ],
  },

  // === Organs & Accordion ===
  pipe_organ: {
    reverb: 0.54,
    gainScale: 0.19,
    attack: 0.032,
    sustainRatio: 0.96,
    sustained: true,
    decayMult: 2.8,
    release: 0.32,
    fixedCutoff: 5400,
    filterQ: 0.7,
    transient: 'none',
    partials: [
      { mult: 0.5, detune: 0, gain: 0.38, type: 'triangle' },    // 16' Subbass
      { mult: 1.0, detune: -1.8, gain: 0.48, type: 'sawtooth' }, // 8' Principal
      { mult: 1.0, detune: 1.8, gain: 0.36, type: 'triangle' },
      { mult: 2.0, detune: 0.6, gain: 0.32, type: 'sawtooth' },  // 4' Octave
      { mult: 3.0, detune: -0.5, gain: 0.16, type: 'sine' },     // 2-2/3' Nazard
      { mult: 4.0, detune: 0.4, gain: 0.14, type: 'triangle' },  // 2' Superoctave
    ],
  },
  hammond_organ: {
    reverb: 0.28,
    gainScale: 0.20,
    attack: 0.008,
    sustainRatio: 0.94,
    sustained: true,
    decayMult: 2.4,
    release: 0.15,
    fixedCutoff: 3900,
    filterQ: 0.85,
    tremolo: { rate: 5.2, depth: 0.16 }, // Warm blues Leslie speaker swirl
    transient: 'organ_click',
    partials: [
      { mult: 0.5, detune: 0, gain: 0.46, type: 'sine' },
      { mult: 1.0, detune: -0.8, gain: 0.62, type: 'sine' },
      { mult: 1.5, detune: 0, gain: 0.30, type: 'sine' },
      { mult: 2.0, detune: 0.9, gain: 0.34, type: 'sine' },
      { mult: 3.0, detune: 0, gain: 0.16, type: 'sine' },
    ],
  },
  rock_organ: {
    reverb: 0.24,
    gainScale: 0.18,
    attack: 0.008,
    sustainRatio: 0.95,
    sustained: true,
    decayMult: 2.4,
    release: 0.14,
    drive: 4.5,
    cabCutoff: 4100,
    midBoost: { freq: 1100, gain: 3.5, Q: 1.0 },
    tremolo: { rate: 6.2, depth: 0.14 }, // Leslie rotary shimmer
    transient: 'organ_click',
    partials: [
      { mult: 0.5, detune: 0, gain: 0.42, type: 'sine' },
      { mult: 1.0, detune: -1.2, gain: 0.58, type: 'sine' },
      { mult: 1.5, detune: 0, gain: 0.34, type: 'sine' },
      { mult: 2.0, detune: 1.4, gain: 0.42, type: 'sine' },
      { mult: 3.0, detune: -0.6, gain: 0.24, type: 'sine' },
      { mult: 4.0, detune: 0.8, gain: 0.20, type: 'sine' },
    ],
  },
  accordion: {
    reverb: 0.26,
    gainScale: 0.18,
    attack: 0.025,
    sustainRatio: 0.92,
    sustained: true,
    decayMult: 2.2,
    release: 0.16,
    fixedCutoff: 3800,
    filterQ: 1.2,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -11.0, gain: 0.38, type: 'sawtooth' }, // French musette reed detune
      { mult: 1.0, detune: 0, gain: 0.44, type: 'sawtooth' },
      { mult: 1.0, detune: 11.5, gain: 0.38, type: 'sawtooth' },
      { mult: 2.0, detune: 2.0, gain: 0.16, type: 'triangle' },
    ],
  },

  // === Guitars (Acoustic, Jazz, Clean, Overdriven, Distortion!) ===
  nylon_guitar: {
    reverb: 0.28,
    gainScale: 0.24,
    attack: 0.004,
    sustainRatio: 0.34,
    decayMult: 0.72,
    release: 0.18,
    filterBrightMult: 4.6,
    filterBaseMult: 2.4,
    filterWarmMult: 1.5,
    filterQ: 0.8,
    transient: 'pluck_soft',
    partials: [
      { mult: 1.0, detune: -0.6, gain: 0.68, type: 'triangle' },
      { mult: 2.0, detune: 0.5, gain: 0.24, type: 'sine' },
      { mult: 3.0, detune: -0.4, gain: 0.09, velScale: 0.9, type: 'sine' },
      { mult: 4.0, detune: 0, gain: 0.04, velScale: 1.0, type: 'sine' },
    ],
  },
  steel_guitar: {
    reverb: 0.26,
    gainScale: 0.22,
    attack: 0.0025,
    sustainRatio: 0.36,
    decayMult: 0.86,
    release: 0.18,
    filterBrightMult: 8.5,
    filterBaseMult: 4.2,
    filterWarmMult: 2.0,
    filterQ: 1.0,
    transient: 'pluck',
    partials: [
      { mult: 1.0, detune: -1.4, gain: 0.52, type: 'triangle' },
      { mult: 1.0, detune: 1.5, gain: 0.26, type: 'sawtooth' },
      { mult: 2.001, detune: 0.8, gain: 0.26, velScale: 0.5, type: 'triangle' },
      { mult: 3.002, detune: -0.7, gain: 0.14, velScale: 0.9, type: 'sine' },
      { mult: 5.005, detune: 0, gain: 0.06, velScale: 1.0, type: 'sine' },
    ],
  },
  jazz_guitar: {
    reverb: 0.28,
    gainScale: 0.24,
    attack: 0.005,
    sustainRatio: 0.42,
    decayMult: 0.82,
    release: 0.18,
    filterBrightMult: 3.6,
    filterBaseMult: 2.1,
    filterWarmMult: 1.35,
    filterQ: 1.1,
    transient: 'pluck_soft',
    partials: [
      { mult: 1.0, detune: -0.8, gain: 0.76, type: 'triangle' },
      { mult: 1.0, detune: 1.2, gain: 0.22, type: 'sine' },
      { mult: 2.0, detune: 0, gain: 0.20, velScale: 0.6, type: 'sine' },
      { mult: 3.0, detune: 0, gain: 0.06, velScale: 1.0, type: 'sine' },
    ],
  },
  clean_guitar: {
    reverb: 0.30,
    gainScale: 0.21,
    attack: 0.0025,
    sustainRatio: 0.40,
    decayMult: 0.95,
    release: 0.18,
    filterBrightMult: 7.5,
    filterBaseMult: 3.8,
    filterWarmMult: 2.1,
    filterQ: 1.25,
    transient: 'pluck',
    partials: [
      { mult: 1.0, detune: -2.0, gain: 0.50, type: 'triangle' },
      { mult: 1.0, detune: 2.2, gain: 0.28, type: 'sawtooth' },
      { mult: 2.0, detune: 0.6, gain: 0.22, type: 'sine' },
      { mult: 3.0, detune: -0.5, gain: 0.12, velScale: 0.8, type: 'triangle' },
    ],
  },
  overdrive_guitar: {
    reverb: 0.22,
    gainScale: 0.18,
    attack: 0.004,
    sustainRatio: 0.72,
    decayMult: 1.35,
    release: 0.14,
    drive: 9.5,
    cabCutoff: 3700,
    cabQ: 1.35,
    midBoost: { freq: 1250, gain: 4.5, Q: 1.1 },
    transient: 'pick',
    partials: [
      { mult: 1.0, detune: -2.4, gain: 0.58, type: 'sawtooth' },
      { mult: 1.0, detune: 2.6, gain: 0.42, type: 'triangle' },
      { mult: 2.0, detune: 0.8, gain: 0.20, type: 'sine' },
    ],
  },
  overdriven_guitar: {
    reverb: 0.22,
    gainScale: 0.18,
    attack: 0.004,
    sustainRatio: 0.72,
    decayMult: 1.35,
    release: 0.14,
    drive: 9.5,
    cabCutoff: 3700,
    cabQ: 1.35,
    midBoost: { freq: 1250, gain: 4.5, Q: 1.1 },
    transient: 'pick',
    partials: [
      { mult: 1.0, detune: -2.4, gain: 0.58, type: 'sawtooth' },
      { mult: 1.0, detune: 2.6, gain: 0.42, type: 'triangle' },
      { mult: 2.0, detune: 0.8, gain: 0.20, type: 'sine' },
    ],
  },
  distortion_guitar: {
    reverb: 0.18,
    gainScale: 0.17,
    attack: 0.003,
    sustainRatio: 0.84,
    decayMult: 1.65,
    release: 0.11,
    drive: 24.0,
    cabCutoff: 3200,
    cabQ: 1.55,
    midBoost: { freq: 1450, gain: 6.0, Q: 1.25 },
    highpassHz: 95,
    transient: 'pick',
    partials: [
      { mult: 1.0, detune: -4.2, gain: 0.55, type: 'sawtooth' },
      { mult: 1.0, detune: 4.5, gain: 0.52, type: 'sawtooth' },
      { mult: 1.5, detune: 0.5, gain: 0.14, type: 'triangle' }, // subtle power-fifth harmonic grit
      { mult: 2.0, detune: -1.0, gain: 0.18, type: 'square' },
    ],
  },

  // === Bass ===
  acoustic_bass: {
    reverb: 0.16,
    gainScale: 0.28,
    attack: 0.006,
    sustainRatio: 0.36,
    decayMult: 0.72,
    release: 0.16,
    filterBrightMult: 3.5,
    filterBaseMult: 2.0,
    filterWarmMult: 1.3,
    filterQ: 0.9,
    transient: 'pluck_soft',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.82, type: 'triangle' },
      { mult: 2.0, detune: 0.6, gain: 0.22, type: 'sine' },
      { mult: 3.0, detune: 0, gain: 0.08, velScale: 1.0, type: 'sine' },
    ],
  },
  electric_bass: {
    reverb: 0.12,
    gainScale: 0.26,
    attack: 0.004,
    sustainRatio: 0.50,
    decayMult: 0.85,
    release: 0.14,
    filterBrightMult: 5.0,
    filterBaseMult: 2.5,
    filterWarmMult: 1.5,
    filterQ: 1.4,
    transient: 'pluck',
    partials: [
      { mult: 1.0, detune: -0.6, gain: 0.74, type: 'triangle' },
      { mult: 1.0, detune: 0.7, gain: 0.26, type: 'sawtooth' },
      { mult: 2.0, detune: 0, gain: 0.24, velScale: 0.7, type: 'sine' },
    ],
  },
  synth_bass: {
    reverb: 0.12,
    gainScale: 0.23,
    attack: 0.004,
    sustainRatio: 0.62,
    decayMult: 0.80,
    release: 0.12,
    filterBrightMult: 7.0,
    filterBaseMult: 3.2,
    filterWarmMult: 1.4,
    filterQ: 3.2,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -4.0, gain: 0.56, type: 'sawtooth' },
      { mult: 1.0, detune: 4.0, gain: 0.44, type: 'square' },
      { mult: 0.5, detune: 0, gain: 0.32, type: 'sine' },
    ],
  },

  // === Strings, Harp & Choir ===
  strings: {
    reverb: 0.48,
    gainScale: 0.19,
    attack: 0.14,
    sustainRatio: 0.90,
    sustained: true,
    decayMult: 2.6,
    release: 0.42,
    fixedCutoff: 3400,
    filterQ: 0.7,
    vibrato: { rate: 5.2, depthCents: 6 },
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -9.0, gain: 0.42, type: 'sawtooth' },
      { mult: 1.0, detune: 0.5, gain: 0.36, type: 'sawtooth' },
      { mult: 1.0, detune: 9.5, gain: 0.42, type: 'sawtooth' },
      { mult: 2.0, detune: 4.0, gain: 0.16, type: 'triangle' },
    ],
  },
  violin: {
    reverb: 0.40,
    gainScale: 0.20,
    attack: 0.075,
    sustainRatio: 0.90,
    sustained: true,
    decayMult: 2.4,
    release: 0.24,
    fixedCutoff: 4200,
    filterQ: 1.4,
    midBoost: { freq: 2400, gain: 3.5, Q: 1.3 },
    vibrato: { rate: 5.8, depthCents: 12 },
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -2.0, gain: 0.56, type: 'sawtooth' },
      { mult: 1.0, detune: 2.2, gain: 0.34, type: 'triangle' },
      { mult: 2.0, detune: 0, gain: 0.18, type: 'sine' },
    ],
  },
  cello: {
    reverb: 0.42,
    gainScale: 0.22,
    attack: 0.085,
    sustainRatio: 0.90,
    sustained: true,
    decayMult: 2.5,
    release: 0.28,
    fixedCutoff: 2400,
    filterQ: 1.2,
    midBoost: { freq: 520, gain: 4.0, Q: 1.2 },
    vibrato: { rate: 5.0, depthCents: 10 },
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -3.0, gain: 0.60, type: 'sawtooth' },
      { mult: 1.0, detune: 3.2, gain: 0.38, type: 'triangle' },
      { mult: 0.5, detune: 0, gain: 0.18, type: 'sine' },
    ],
  },
  harp: {
    reverb: 0.44,
    gainScale: 0.22,
    attack: 0.004,
    sustainRatio: 0.38,
    decayMult: 1.25,
    release: 0.46,
    filterBrightMult: 6.0,
    filterBaseMult: 3.2,
    filterWarmMult: 1.7,
    filterQ: 0.7,
    transient: 'pluck_soft',
    partials: [
      { mult: 1.0, detune: -1.2, gain: 0.66, type: 'triangle' },
      { mult: 1.0, detune: 1.2, gain: 0.30, type: 'sine' },
      { mult: 2.0, detune: 0.4, gain: 0.22, type: 'sine' },
      { mult: 3.0, detune: 0, gain: 0.08, velScale: 0.9, type: 'sine' },
    ],
  },
  choir: {
    reverb: 0.56,
    gainScale: 0.19,
    attack: 0.18,
    sustainRatio: 0.88,
    sustained: true,
    decayMult: 2.8,
    release: 0.48,
    fixedCutoff: 2100,
    filterQ: 1.6,
    midBoost: { freq: 920, gain: 5.0, Q: 1.8 },
    vibrato: { rate: 4.8, depthCents: 8 },
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -10.0, gain: 0.44, type: 'triangle' },
      { mult: 1.0, detune: 0, gain: 0.44, type: 'sine' },
      { mult: 1.0, detune: 10.5, gain: 0.44, type: 'sawtooth' },
      { mult: 2.0, detune: 4.0, gain: 0.18, type: 'sine' },
    ],
  },

  // === Brass, Reed & Woodwinds ===
  trumpet: {
    reverb: 0.30,
    gainScale: 0.19,
    attack: 0.028,
    sustainRatio: 0.88,
    sustained: true,
    decayMult: 2.1,
    release: 0.15,
    filterBrightMult: 7.5,
    filterBaseMult: 4.0,
    filterWarmMult: 2.8,
    filterQ: 1.5,
    midBoost: { freq: 1650, gain: 4.5, Q: 1.2 },
    vibrato: { rate: 5.5, depthCents: 7 },
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -1.5, gain: 0.62, type: 'sawtooth' },
      { mult: 1.0, detune: 1.5, gain: 0.34, type: 'sawtooth' },
      { mult: 2.0, detune: 0, gain: 0.22, type: 'triangle' },
    ],
  },
  brass: {
    reverb: 0.36,
    gainScale: 0.18,
    attack: 0.042,
    sustainRatio: 0.90,
    sustained: true,
    decayMult: 2.2,
    release: 0.22,
    filterBrightMult: 8.0,
    filterBaseMult: 4.2,
    filterWarmMult: 2.6,
    filterQ: 1.2,
    midBoost: { freq: 1200, gain: 3.5, Q: 1.0 },
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -8.5, gain: 0.44, type: 'sawtooth' },
      { mult: 1.0, detune: 0, gain: 0.44, type: 'sawtooth' },
      { mult: 1.0, detune: 8.5, gain: 0.44, type: 'sawtooth' },
      { mult: 0.5, detune: 0, gain: 0.20, type: 'triangle' },
    ],
  },
  synth_brass: {
    reverb: 0.32,
    gainScale: 0.18,
    attack: 0.022,
    sustainRatio: 0.88,
    sustained: true,
    decayMult: 2.1,
    release: 0.22,
    filterBrightMult: 10.5,
    filterBaseMult: 5.5,
    filterWarmMult: 3.2,
    filterQ: 2.2,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -11.0, gain: 0.46, type: 'sawtooth' },
      { mult: 1.0, detune: 0, gain: 0.42, type: 'sawtooth' },
      { mult: 1.0, detune: 11.5, gain: 0.46, type: 'sawtooth' },
      { mult: 2.0, detune: 3.0, gain: 0.20, type: 'sawtooth' },
    ],
  },
  sax: {
    reverb: 0.32,
    gainScale: 0.20,
    attack: 0.036,
    sustainRatio: 0.88,
    sustained: true,
    decayMult: 2.2,
    release: 0.18,
    fixedCutoff: 2700,
    filterQ: 1.6,
    midBoost: { freq: 880, gain: 5.5, Q: 1.5 },
    vibrato: { rate: 5.4, depthCents: 13 },
    transient: 'breath',
    partials: [
      { mult: 1.0, detune: -1.8, gain: 0.56, type: 'sawtooth' },
      { mult: 1.0, detune: 1.8, gain: 0.32, type: 'square' },
      { mult: 2.0, detune: 0.5, gain: 0.18, type: 'sine' },
    ],
  },
  saxophone: {
    reverb: 0.32,
    gainScale: 0.20,
    attack: 0.036,
    sustainRatio: 0.88,
    sustained: true,
    decayMult: 2.2,
    release: 0.18,
    fixedCutoff: 2700,
    filterQ: 1.6,
    midBoost: { freq: 880, gain: 5.5, Q: 1.5 },
    vibrato: { rate: 5.4, depthCents: 13 },
    transient: 'breath',
    partials: [
      { mult: 1.0, detune: -1.8, gain: 0.56, type: 'sawtooth' },
      { mult: 1.0, detune: 1.8, gain: 0.32, type: 'square' },
      { mult: 2.0, detune: 0.5, gain: 0.18, type: 'sine' },
    ],
  },
  flute: {
    reverb: 0.38,
    gainScale: 0.22,
    attack: 0.048,
    sustainRatio: 0.90,
    sustained: true,
    decayMult: 2.2,
    release: 0.22,
    fixedCutoff: 4600,
    filterQ: 0.7,
    vibrato: { rate: 5.3, depthCents: 10 },
    transient: 'breath',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.78, type: 'sine' },
      { mult: 2.0, detune: 0.6, gain: 0.20, type: 'triangle' },
      { mult: 3.0, detune: 0, gain: 0.05, type: 'sine' },
    ],
  },

  // === Synths & Retro ===
  synth_lead: {
    reverb: 0.26,
    gainScale: 0.18,
    attack: 0.008,
    sustainRatio: 0.86,
    sustained: true,
    decayMult: 2.0,
    release: 0.18,
    filterBrightMult: 9.0,
    filterBaseMult: 5.0,
    filterWarmMult: 3.2,
    filterQ: 2.1,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -7.0, gain: 0.48, type: 'sawtooth' },
      { mult: 1.0, detune: 7.0, gain: 0.48, type: 'sawtooth' },
      { mult: 2.0, detune: 2.0, gain: 0.22, type: 'square' },
    ],
  },
  synth_pad: {
    reverb: 0.52,
    gainScale: 0.19,
    attack: 0.16,
    sustainRatio: 0.82,
    sustained: true,
    decayMult: 2.4,
    release: 0.48,
    fixedCutoff: 2800,
    filterQ: 0.8,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -7.5, gain: 0.45, type: 'sawtooth' },
      { mult: 1.0, detune: 7.5, gain: 0.45, type: 'triangle' },
      { mult: 0.5, detune: 0, gain: 0.26, type: 'sine' },
      { mult: 2.0, detune: 4.0, gain: 0.15, type: 'sine' },
    ],
  },
  warm_pad: {
    reverb: 0.52,
    gainScale: 0.20,
    attack: 0.16,
    sustainRatio: 0.72,
    sustained: true,
    decayMult: 1.35,
    release: 0.45,
    fixedCutoff: 2800,
    filterQ: 0.8,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: -7.5, gain: 0.45, type: 'sawtooth' },
      { mult: 1.0, detune: 7.5, gain: 0.45, type: 'triangle' },
      { mult: 0.5, detune: 0, gain: 0.26, type: 'sine' },
      { mult: 2.0, detune: 4.0, gain: 0.15, type: 'sine' },
    ],
  },
  chiptune: {
    reverb: 0.05,
    gainScale: 0.16,
    attack: 0.004,
    sustainRatio: 0.55,
    decayMult: 0.45,
    release: 0.08,
    fixedCutoff: 11500,
    filterQ: 0.7,
    transient: 'none',
    partials: [
      { mult: 1.0, detune: 0, gain: 0.58, type: 'square' },
      { mult: 2.0, detune: 2.0, gain: 0.22, type: 'square' },
    ],
  },
};

export const SUPPORTED_TONE_PROFILES = Object.keys(TONE_PROFILES);

class AcousticPianoSynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.compressor = null;
    this.convolver = null;
    this.distortionCurves = new Map();
    this.noiseBuffer = null;

    this.muted = false;
    this.volume = 0.78;
    this.reverbAmount = 0.24;
    this.sustainDown = false;
    this.voicePreset = 'acoustic';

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

    const AudioCtx = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Dynamics compressor to prevent clipping on rich chords & distorted guitar stacks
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

  _getDistortionCurve(drive = 12) {
    const key = Math.round(drive * 10);
    if (this.distortionCurves.has(key)) return this.distortionCurves.get(key);
    const samples = 2048;
    const curve = new Float32Array(samples);
    const norm = Math.tanh(drive) || 1;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      // Asymmetric warm tube saturation for juicy rock harmonics
      const asym = x >= 0 ? Math.tanh(x * drive) : Math.tanh(x * drive * 0.88) * 1.04;
      curve[i] = Math.max(-1, Math.min(1, asym / norm));
    }
    this.distortionCurves.set(key, curve);
    return curve;
  }

  _getNoiseBuffer(ctx) {
    if (this.noiseBuffer) return this.noiseBuffer;
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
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

  /**
   * Switch active synth tone profile (Casio LK-280 tone family or legacy preset).
   * Safe to call in headless environments and with any unknown profileId (falls back to 'acoustic').
   */
  setToneProfile(profileId = 'acoustic') {
    const resolved = profileId && TONE_PROFILES[profileId] ? profileId : 'acoustic';
    this.voicePreset = resolved;
    const profile = TONE_PROFILES[resolved];
    const targetWet = profile.reverb ?? 0.24;
    this.reverbAmount = targetWet;
    if (this.wetGain && this.ctx) {
      this.wetGain.gain.setTargetAtTime(targetWet, this.ctx.currentTime, 0.04);
    }
    if (this.dryGain && this.ctx) {
      this.dryGain.gain.setTargetAtTime(1.0 - targetWet * 0.35, this.ctx.currentTime, 0.04);
    }
    return resolved;
  }

  /**
   * Backward-compatible alias for setToneProfile().
   */
  setVoice(voiceId = 'acoustic') {
    return this.setToneProfile(voiceId);
  }

  getToneProfile() {
    return this.voicePreset;
  }

  setSustain(down) {
    const wasDown = this.sustainDown;
    this.sustainDown = Boolean(down);
    if (wasDown && !this.sustainDown) {
      for (const voice of Array.from(this.sustainedVoices)) {
        this._releaseVoice(voice, voice.releaseSec || 0.22);
      }
      this.sustainedVoices.clear();
    }
  }

  _addAttackTransient(ctx, kind, freq, velNorm, now, targetNode) {
    if (!kind || kind === 'none') return;

    if (kind === 'breath') {
      const src = ctx.createBufferSource();
      src.buffer = this._getNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(Math.min(4800, Math.max(900, freq * 2.2)), now);
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.045 * velNorm, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      src.connect(bp);
      bp.connect(g);
      g.connect(targetNode);
      src.start(now);
      src.stop(now + 0.11);
      return;
    }

    if (kind === 'pick' || kind === 'pluck' || kind === 'organ_click') {
      const src = ctx.createBufferSource();
      src.buffer = this._getNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(kind === 'pick' ? 2800 : kind === 'organ_click' ? 3800 : 2200, now);
      bp.Q.value = kind === 'pick' ? 1.1 : 1.8;
      const g = ctx.createGain();
      const dur = kind === 'organ_click' ? 0.014 : 0.022;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime((kind === 'pick' ? 0.16 : 0.085) * velNorm, now + 0.0015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(bp);
      bp.connect(g);
      g.connect(targetNode);
      src.start(now);
      src.stop(now + dur + 0.01);
      return;
    }

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = kind === 'bell' ? 'sine' : 'triangle';
    const startFreq =
      kind === 'bell'
        ? Math.min(9500, freq * 6.2)
        : kind === 'tine'
        ? Math.min(7200, freq * 5.0)
        : kind === 'mallet'
        ? Math.min(3600, freq * 2.8)
        : kind === 'hammer_bright'
        ? Math.min(5400, freq * 4.5)
        : Math.min(4200, freq * 3.5);
    const endFreq = kind === 'bell' ? startFreq * 0.96 : Math.max(120, freq * 1.1);
    const dur = kind === 'bell' ? 0.065 : kind === 'tine' ? 0.042 : 0.028;
    const peak = (kind === 'pluck_soft' ? 0.05 : kind === 'bell' ? 0.085 : 0.075) * velNorm;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), now + dur * 0.8);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(targetNode);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  /**
   * Play a note using the currently active tone profile.
   * @param {number} midi MIDI note 21..108
   * @param {number} velocity 1..127
   * @param {number|null} autoDurationSec optional fixed duration (for demo/accompaniment/preview playback)
   */
  noteOn(midi, velocity = 86, autoDurationSec = null) {
    const ctx = this._ensureContext();
    if (!ctx || this.muted) return null;

    const profile = TONE_PROFILES[this.voicePreset] || TONE_PROFILES.acoustic;
    const now = ctx.currentTime;
    const freq = midiToFreq(midi);
    const velNorm = Math.max(0.12, Math.min(1.0, velocity / 127));
    const pitchNorm = Math.max(0, Math.min(1, (midi - 24) / 72));
    const baseDecay = 4.6 - pitchNorm * 3.1; // ~4.5s in bass -> ~1.5s in treble

    // Retrigger softening: gracefully fade existing voice of the same pitch
    const existing = this.activeVoices.get(midi);
    if (existing && existing.length > 0) {
      for (const old of existing) {
        this._releaseVoice(old, 0.05);
      }
    }

    const voiceGain = ctx.createGain();
    const oscSum = ctx.createGain();
    oscSum.gain.value = 1.0;

    // Build tone-specific signal chain: oscSum -> [highpass] -> [waveshaper drive] -> [midBoost] -> lowpass filter -> voiceGain
    let chainNode = oscSum;

    if (profile.highpassHz) {
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(profile.highpassHz, now);
      hp.Q.value = 0.7;
      chainNode.connect(hp);
      chainNode = hp;
    }

    if (profile.drive && profile.drive > 1) {
      const preDrive = ctx.createGain();
      preDrive.gain.value = 0.55 + velNorm * 0.65;
      const shaper = ctx.createWaveShaper();
      shaper.curve = this._getDistortionCurve(profile.drive);
      shaper.oversample = '2x';
      chainNode.connect(preDrive);
      preDrive.connect(shaper);
      chainNode = shaper;
    }

    if (profile.midBoost) {
      const eq = ctx.createBiquadFilter();
      eq.type = 'peaking';
      eq.frequency.setValueAtTime(profile.midBoost.freq, now);
      eq.gain.setValueAtTime(profile.midBoost.gain, now);
      eq.Q.value = profile.midBoost.Q || 1.2;
      chainNode.connect(eq);
      chainNode = eq;
    }

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const decayTime = Math.max(0.35, baseDecay * (profile.decayMult || 1.0));
    if (profile.cabCutoff) {
      const cabStart = Math.min(9000, profile.cabCutoff * (0.88 + velNorm * 0.32));
      filter.frequency.setValueAtTime(cabStart, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(900, profile.cabCutoff * 0.78), now + 0.45);
      filter.Q.value = profile.cabQ || 1.2;
    } else if (profile.fixedCutoff) {
      filter.frequency.setValueAtTime(Math.min(15000, Math.max(freq * 2.2, profile.fixedCutoff)), now);
      filter.Q.value = profile.filterQ || 0.8;
    } else {
      const brightCutoff = Math.min(
        14500,
        freq * ((profile.filterBaseMult || 3.2) + velNorm * (profile.filterBrightMult || 6.5))
      );
      const warmCutoff = Math.min(6000, freq * ((profile.filterWarmMult || 1.8) + velNorm * 1.4));
      filter.frequency.setValueAtTime(brightCutoff, now);
      filter.frequency.exponentialRampToValueAtTime(
        Math.max(240, warmCutoff),
        now + Math.min(1.2, decayTime * 0.45)
      );
      filter.Q.value = profile.filterQ || 0.7;
    }

    chainNode.connect(filter);
    filter.connect(voiceGain);

    // Optional tremolo LFO (Rhodes, Vibraphone, Leslie Rock Organ)
    const lfos = [];
    let outputNode = voiceGain;
    if (profile.tremolo) {
      const tremGain = ctx.createGain();
      tremGain.gain.value = 1.0 - profile.tremolo.depth * 0.5;
      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(profile.tremolo.rate, now);
      lfoDepth.gain.value = profile.tremolo.depth * 0.5;
      lfo.connect(lfoDepth);
      lfoDepth.connect(tremGain.gain);
      lfo.start(now);
      lfos.push(lfo);
      voiceGain.connect(tremGain);
      outputNode = tremGain;
    }

    // Gentle stereo panning from left (bass) to right (treble)
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.value = (pitchNorm - 0.5) * 0.52;
      outputNode.connect(panner);
      panner.connect(this.dryGain);
      panner.connect(this.wetGain);
    } else {
      outputNode.connect(this.dryGain);
      outputNode.connect(this.wetGain);
    }

    // Amplitude envelope
    const peakGain =
      (profile.gainScale || 0.22) * Math.pow(velNorm, 1.25) * (1.06 - pitchNorm * 0.22);
    const attackTime = profile.attack || 0.006;
    const sustainLevel = Math.max(0.0008, peakGain * (profile.sustainRatio || 0.42));

    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(peakGain, now + attackTime);
    if (profile.sustained) {
      voiceGain.gain.exponentialRampToValueAtTime(sustainLevel, now + Math.max(attackTime + 0.06, 0.18));
      // Gentle natural safety tail for sustained instruments (8..11s max if noteOff never arrives)
      voiceGain.gain.exponentialRampToValueAtTime(0.0006, now + Math.max(6.0, decayTime * 2.4));
    } else {
      voiceGain.gain.exponentialRampToValueAtTime(sustainLevel, now + Math.max(attackTime + 0.05, 0.14));
      voiceGain.gain.exponentialRampToValueAtTime(0.0004, now + decayTime);
    }

    // Optional vibrato LFO (Strings, Violin, Cello, Sax, Trumpet, Flute, Choir)
    let vibGain = null;
    if (profile.vibrato) {
      const vibOsc = ctx.createOscillator();
      vibGain = ctx.createGain();
      vibOsc.type = 'sine';
      vibOsc.frequency.setValueAtTime(profile.vibrato.rate, now);
      vibGain.gain.setValueAtTime(0.0001, now);
      vibGain.gain.linearRampToValueAtTime(profile.vibrato.depthCents, now + 0.28);
      vibOsc.connect(vibGain);
      vibOsc.start(now);
      lfos.push(vibOsc);
    }

    // Multi-harmonic oscillators
    const oscs = [];
    for (const p of profile.partials) {
      if (freq * p.mult > 15500) continue;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, now);
      osc.detune.setValueAtTime(p.detune || 0, now);
      if (vibGain) {
        vibGain.connect(osc.detune);
      }
      const pGain = p.velScale ? p.gain * (1 - p.velScale + p.velScale * velNorm) : p.gain;
      g.gain.value = pGain;
      osc.connect(g);
      g.connect(oscSum);
      osc.start(now);
      oscs.push(osc);
    }

    this._addAttackTransient(ctx, profile.transient, freq, velNorm, now, oscSum);

    const voice = {
      midi,
      oscs: [...oscs, ...lfos],
      voiceGain,
      releaseSec: profile.release || 0.22,
      released: false,
      stopTimer: null,
    };

    const naturalStop = now + (profile.sustained ? Math.max(6.2, decayTime * 2.5) : decayTime + 0.18);
    for (const o of voice.oscs) {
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
        this._releaseVoice(voice, Math.min(0.24, voice.releaseSec));
      }, Math.max(45, autoDurationSec * 1000));
    }

    return voice;
  }

  /**
   * Play a short tasteful preview chord / riff for the active (or specified) tone profile
   * so the user immediately hears the instrument character in the browser.
   */
  playPreviewChord(profileId = null) {
    if (profileId) this.setToneProfile(profileId);
    const ctx = this._ensureContext();
    if (!ctx || this.muted) return;

    const p = this.voicePreset;
    let steps;
    if (p === 'distortion_guitar' || p === 'overdrive_guitar' || p === 'overdriven_guitar') {
      // Iconic E5 rock power chord + octave bite
      steps = [
        { midi: 40, delayMs: 0, vel: 108, dur: 0.72 },
        { midi: 47, delayMs: 14, vel: 104, dur: 0.72 },
        { midi: 52, delayMs: 28, vel: 100, dur: 0.72 },
      ];
    } else if (p === 'acoustic_bass' || p === 'electric_bass' || p === 'synth_bass') {
      steps = [
        { midi: 40, delayMs: 0, vel: 102, dur: 0.34 },
        { midi: 43, delayMs: 130, vel: 96, dur: 0.34 },
        { midi: 47, delayMs: 260, vel: 98, dur: 0.52 },
      ];
    } else if (p === 'sax' || p === 'saxophone' || p === 'jazz_guitar' || p === 'vibraphone') {
      // Warm Em9 jazz motif
      steps = [
        { midi: 64, delayMs: 0, vel: 90, dur: 0.36 },
        { midi: 67, delayMs: 95, vel: 88, dur: 0.36 },
        { midi: 71, delayMs: 190, vel: 92, dur: 0.52 },
      ];
    } else if (p === 'celesta' || p === 'music_box' || p === 'harp') {
      // Shimmering magical arpeggio
      steps = [
        { midi: 71, delayMs: 0, vel: 88, dur: 0.55 },
        { midi: 76, delayMs: 85, vel: 90, dur: 0.55 },
        { midi: 79, delayMs: 170, vel: 92, dur: 0.65 },
      ];
    } else if (p === 'pipe_organ' || p === 'rock_organ' || p === 'hammond_organ') {
      // Majestic sustained organ chord
      steps = [
        { midi: 48, delayMs: 0, vel: 92, dur: 0.72 },
        { midi: 55, delayMs: 20, vel: 88, dur: 0.70 },
        { midi: 60, delayMs: 40, vel: 90, dur: 0.70 },
        { midi: 64, delayMs: 60, vel: 86, dur: 0.68 },
      ];
    } else if (p === 'brass' || p === 'trumpet' || p === 'synth_brass') {
      // Bold heroic fifth + octave fanfare
      steps = [
        { midi: 60, delayMs: 0, vel: 96, dur: 0.42 },
        { midi: 67, delayMs: 70, vel: 98, dur: 0.52 },
        { midi: 72, delayMs: 140, vel: 100, dur: 0.60 },
      ];
    } else {
      // Clean warm Cmaj9 studio strum
      steps = [
        { midi: 60, delayMs: 0, vel: 88, dur: 0.56 },
        { midi: 64, delayMs: 55, vel: 84, dur: 0.54 },
        { midi: 67, delayMs: 110, vel: 86, dur: 0.58 },
      ];
    }

    for (const s of steps) {
      if (s.delayMs <= 0) {
        this.noteOn(s.midi, s.vel, s.dur);
      } else {
        setTimeout(() => {
          this.noteOn(s.midi, s.vel, s.dur);
        }, s.delayMs);
      }
    }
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
      this._releaseVoice(v, v.releaseSec || 0.22);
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
