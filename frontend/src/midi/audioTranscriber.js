/**
 * 100% Client-Side Browser Audio-to-Piano Polyphonic Transcriber (MP3 / WAV / M4A / OGG / FLAC).
 *
 * Allows converting audio files directly on GitHub Pages with ZERO Python server required!
 * Pipeline:
 *   1. Native Web Audio API `AudioContext.decodeAudioData()` + mono mixdown & trim (startSec..endSec)
 *   2. Fast in-place Radix-2 FFT (4096-point Hann window, 512-sample hop @ 22,050 Hz -> 43 fps)
 *   3. Multi-harmonic piano pitch scoring across Casio LK-280 61 keys (C2=36 .. C7=96)
 *      with octave/fifth overtone suppression and spectral-flux onset peak detection
 *   4. Smart Casio 61-key 2-hand arrangement with fingerings (1–5) & Easy/Medium/Full presets
 */

import { CASIO_61_MAX, CASIO_61_MIN } from '../utils/musicTheory.js';
import { arrangeNotesForCasio61 } from './pianoArranger.js';

const TARGET_SR = 22050;
const FFT_SIZE = 4096;
const HOP_SIZE = 512;

/** Fast in-place iterative Cooley-Tukey Radix-2 FFT (length must be power of 2). */
function fftInPlace(re, im) {
  const n = re.length;
  // Bit-reversal permutation
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let tmp = re[i];
      re[i] = re[j];
      re[j] = tmp;
      tmp = im[i];
      im[i] = im[j];
      im[j] = tmp;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const ang = (-2 * Math.PI) / len;
    const wLenRe = Math.cos(ang);
    const wLenIm = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let wRe = 1;
      let wIm = 0;
      for (let j = 0; j < half; j++) {
        const uRe = re[i + j];
        const uIm = im[i + j];
        const vRe = re[i + j + half] * wRe - im[i + j + half] * wIm;
        const vIm = re[i + j + half] * wIm + im[i + j + half] * wRe;
        re[i + j] = uRe + vRe;
        im[i + j] = uIm + vIm;
        re[i + j + half] = uRe - vRe;
        im[i + j + half] = uIm - vIm;
        const nextWRe = wRe * wLenRe - wIm * wLenIm;
        wIm = wRe * wLenIm + wIm * wLenRe;
        wRe = nextWRe;
      }
    }
  }
}

/** Resample mono Float32Array to targetSampleRate with simple linear interpolation. */
function resampleMono(samples, srcRate, dstRate) {
  if (srcRate === dstRate) return samples;
  const ratio = srcRate / dstRate;
  const outLen = Math.max(1, Math.floor(samples.length / ratio));
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    const srcIdx = i * ratio;
    const i0 = Math.floor(srcIdx);
    const i1 = Math.min(samples.length - 1, i0 + 1);
    const frac = srcIdx - i0;
    out[i] = samples[i0] * (1 - frac) + samples[i1] * frac;
  }
  return out;
}

/**
 * Core pure-JS polyphonic piano note detector operating on 22,050 Hz mono PCM samples.
 * Exported directly so unit tests can verify pitch detection in Node.js without DOM AudioContext!
 */
export async function transcribeMonoPcm(samples, options = {}) {
  const { sampleRate = TARGET_SR, onProgress = null } = options;
  const pcm = sampleRate === TARGET_SR ? samples : resampleMono(samples, sampleRate, TARGET_SR);

  if (!pcm || pcm.length < FFT_SIZE) {
    return [];
  }

  // Normalize peak loudness
  let peak = 0;
  for (let i = 0; i < pcm.length; i++) {
    const a = Math.abs(pcm[i]);
    if (a > peak) peak = a;
  }
  if (peak < 1e-5) return [];

  const norm = new Float32Array(pcm.length);
  const invPeak = 1 / peak;
  for (let i = 0; i < pcm.length; i++) norm[i] = pcm[i] * invPeak;

  // Precompute Hann window
  const hann = new Float32Array(FFT_SIZE);
  for (let i = 0; i < FFT_SIZE; i++) {
    hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (FFT_SIZE - 1)));
  }

  // Precompute FFT bin ranges for every MIDI pitch C2 (36) .. C7 (96) + 2nd & 3rd harmonics
  const nPitches = CASIO_61_MAX - CASIO_61_MIN + 1; // 61 keys
  const binHz = TARGET_SR / FFT_SIZE;
  const maxBin = (FFT_SIZE >> 1) - 2;
  const pitchBins = [];
  for (let idx = 0; idx < nPitches; idx++) {
    const midi = CASIO_61_MIN + idx;
    const hz = 440 * Math.pow(2, (midi - 69) / 12);
    const b1 = Math.max(2, Math.min(maxBin, Math.round(hz / binHz)));
    const b2 = Math.min(maxBin, Math.round((hz * 2) / binHz));
    const b3 = Math.min(maxBin, Math.round((hz * 3) / binHz));
    pitchBins.push({ midi, b1, b2, b3 });
  }

  const nFrames = Math.max(1, Math.floor((norm.length - FFT_SIZE) / HOP_SIZE) + 1);
  const energyMat = new Float32Array(nFrames * nPitches);
  const re = new Float32Array(FFT_SIZE);
  const im = new Float32Array(FFT_SIZE);
  const mag = new Float32Array(FFT_SIZE >> 1);

  // Yield periodically so browser UI stays smooth at 60fps
  const yieldStep = 48;
  for (let f = 0; f < nFrames; f++) {
    const start = f * HOP_SIZE;
    for (let i = 0; i < FFT_SIZE; i++) {
      re[i] = norm[start + i] * hann[i];
      im[i] = 0;
    }
    fftInPlace(re, im);

    for (let b = 0; b < mag.length; b++) {
      mag[b] = Math.hypot(re[b], im[b]);
    }

    const rowOffset = f * nPitches;
    // Measure raw harmonic energy per piano key
    for (let p = 0; p < nPitches; p++) {
      const { b1, b2, b3 } = pitchBins[p];
      // Peak across ±1 bin around fundamental for tuning tolerance
      const e1 = Math.max(mag[b1 - 1], mag[b1], mag[b1 + 1]);
      const e2 = b2 < maxBin ? Math.max(mag[b2 - 1], mag[b2], mag[b2 + 1]) : 0;
      const e3 = b3 < maxBin ? Math.max(mag[b3 - 1], mag[b3], mag[b3 + 1]) : 0;
      // Require fundamental presence so pure overtones don't create octave ghost notes
      const score = e1 > 0.001 ? e1 + 0.35 * Math.min(e1 * 1.6, e2) + 0.16 * Math.min(e1 * 1.4, e3) : 0;
      energyMat[rowOffset + p] = score;
    }

    // Mild overtone suppression: if pitch p is very strong, suppress false ghost energy at p+12 and p+19
    for (let p = 0; p < nPitches - 12; p++) {
      const baseE = energyMat[rowOffset + p];
      if (baseE > 0) {
        energyMat[rowOffset + p + 12] = Math.max(0, energyMat[rowOffset + p + 12] - baseE * 0.28);
        if (p + 19 < nPitches) {
          energyMat[rowOffset + p + 19] = Math.max(0, energyMat[rowOffset + p + 19] - baseE * 0.16);
        }
      }
    }

    if (onProgress && f % yieldStep === 0) {
      onProgress(0.35 + 0.45 * (f / nFrames), `Analiza widma audio w przeglądarce: ${Math.round((f * 100) / nFrames)}%…`);
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  // Normalize global energy matrix and compute adaptive threshold
  let maxE = 0;
  for (let i = 0; i < energyMat.length; i++) {
    if (energyMat[i] > maxE) maxE = energyMat[i];
  }
  if (maxE < 1e-6) return [];

  const invMax = 1 / maxE;
  for (let i = 0; i < energyMat.length; i++) energyMat[i] *= invMax;

  // Estimate noise floor from sampled non-zero values
  const sampleVals = [];
  const stride = Math.max(1, Math.floor(energyMat.length / 4000));
  for (let i = 0; i < energyMat.length; i += stride) sampleVals.push(energyMat[i]);
  sampleVals.sort((a, b) => a - b);
  const p92 = sampleVals[Math.floor(sampleVals.length * 0.92)] || 0.12;
  const activeThresh = Math.max(0.11, Math.min(0.34, p92 * 1.15));
  const onsetBoost = Math.max(0.06, activeThresh * 0.42);
  const frameSec = HOP_SIZE / TARGET_SR;

  if (onProgress) onProgress(0.84, 'Wykrywanie ataków nut i rozdzielanie akordów…');

  const rawNotes = [];
  for (let p = 0; p < nPitches; p++) {
    const midi = CASIO_61_MIN + p;
    let inNote = false;
    let startF = 0;
    let peakVal = 0;
    let lowRun = 0;

    const flush = (endF) => {
      const dur = (endF - startF) * frameSec;
      if (dur >= 0.085 && peakVal >= activeThresh * 1.05) {
        const vel = Math.max(40, Math.min(118, Math.round(42 + peakVal * 78)));
        rawNotes.push({
          pitch: midi,
          start: Number((startF * frameSec).toFixed(4)),
          end: Number((endF * frameSec).toFixed(4)),
          velocity: vel,
          hand: midi >= 60 ? 'right' : 'left',
        });
      }
    };

    for (let f = 0; f < nFrames; f++) {
      const val = energyMat[f * nPitches + p];
      const prev = f > 0 ? energyMat[(f - 1) * nPitches + p] : 0;
      const flux = val - prev;

      if (!inNote) {
        if (val >= activeThresh && (flux >= onsetBoost * 0.45 || f === 0 || val >= activeThresh * 1.35)) {
          inNote = true;
          startF = f;
          peakVal = val;
          lowRun = 0;
        }
      } else {
        // Detect clear re-attack on the same pitch
        if (f - startF >= 4 && flux >= onsetBoost && val >= activeThresh * 1.25 && prev < peakVal * 0.72) {
          flush(f);
          startF = f;
          peakVal = val;
          lowRun = 0;
          continue;
        }
        if (val > peakVal) peakVal = val;
        if (val < activeThresh * 0.62) {
          lowRun++;
          if (lowRun >= 2) {
            flush(f - lowRun + 1);
            inNote = false;
            peakVal = 0;
            lowRun = 0;
          }
        } else {
          lowRun = 0;
        }
      }
    }
    if (inNote) flush(nFrames);
  }

  rawNotes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
  return rawNotes;
}

/**
 * Decode an uploaded audio File (.mp3/.wav/.m4a/.ogg/.flac/.webm) in the browser
 * and transcribe it into a playable Casio LK-280 piano song object!
 */
export async function transcribeAudioFileInBrowser(file, options = {}) {
  const {
    difficulty = 'medium',
    fit61 = true,
    startSec = 0,
    endSec = null,
    maxDurationSec = 180,
    onProgress = null,
  } = options;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    throw new Error('Twoja przeglądarka nie obsługuje Web Audio API potrzebnego do analizy plików audio.');
  }

  if (onProgress) onProgress(0.1, `Dekodowanie pliku ${file.name}…`);
  const arrayBuf = await file.arrayBuffer();
  const ctx = new AudioCtx();
  let decoded;
  try {
    decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
  } catch {
    throw new Error('Nie udało się zdekodować pliku audio. Upewnij się, że to poprawny plik MP3, WAV, M4A, OGG lub FLAC.');
  } finally {
    try {
      await ctx.close();
    } catch {
      // ignore
    }
  }

  if (onProgress) onProgress(0.25, 'Miksowanie i przycinanie fragmentu (22 kHz)…');

  const sr = decoded.sampleRate;
  const totalSec = decoded.duration;
  const s0 = Math.max(0, Math.min(totalSec - 1, Number(startSec) || 0));
  const s1 =
    endSec !== null && endSec !== '' && Number(endSec) > s0 + 1
      ? Math.min(totalSec, s0 + maxDurationSec, Number(endSec))
      : Math.min(totalSec, s0 + maxDurationSec);

  const i0 = Math.floor(s0 * sr);
  const i1 = Math.min(decoded.length, Math.floor(s1 * sr));
  const len = Math.max(0, i1 - i0);
  if (len < sr * 0.5) {
    throw new Error('Wybrany fragment audio jest za krótki (minimum 0,5 sekundy).');
  }

  // Mix channels down to mono
  const mono = new Float32Array(len);
  const chCount = decoded.numberOfChannels;
  for (let ch = 0; ch < chCount; ch++) {
    const chData = decoded.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      mono[i] += chData[i0 + i] / chCount;
    }
  }

  const rawNotes = await transcribeMonoPcm(mono, { sampleRate: sr, onProgress });
  if (!rawNotes || rawNotes.length === 0) {
    throw new Error('Nie wykryto wyraźnych nut melodycznych w wybranym fragmencie audio. Spróbuj nagrania z wyraźniejszym fortepianem lub melodią.');
  }

  if (onProgress) onProgress(0.94, 'Układanie aranżacji na 61 klawiszy Casio LK-280 (lewa i prawa ręka)…');
  const arranged = arrangeNotesForCasio61(rawNotes, { difficulty, fit61 });
  const title =
    file.name.replace(/\.(mp3|wav|ogg|m4a|flac|webm|aac|opus)$/i, '').replace(/[_-]+/g, ' ').trim() ||
    'Przesłany utwór audio';
  const diffLevel = difficulty === 'easy' ? 2 : difficulty === 'full' ? 4 : 3;

  return {
    id: `aud_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    title,
    artist: 'Konwersja audio (w przeglądarce)',
    category: 'Własne',
    genre: 'Własne',
    decade: 'Własne',
    source: 'midi', // persisted locally in browser storage, supports instant Easy/Medium/Full + .mid export
    origin: 'browser-audio',
    difficulty: diffLevel,
    arrangementPreset: difficulty,
    fit61: Boolean(fit61),
    bpm: arranged.bpm,
    duration: arranged.duration,
    timeSignature: arranged.timeSignature,
    notes: arranged.notes,
    rawNotes: rawNotes.length <= 2800 ? rawNotes : rawNotes.slice(0, 2800),
    sections: arranged.sections,
    description: `Transkrypcja audio w przeglądarce (${arranged.notes.length} nut${fit61 ? ', 61 klawiszy Casio LK-280' : ''}).`,
  };
}
