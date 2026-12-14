/**
 * Music theory, Casio LK-280 61-key layout geometry, Polish/International notation,
 * QWERTY fallback mapping, and chord definitions.
 */

export const CASIO_61_MIN = 36; // C2
export const CASIO_61_MAX = 96; // C7
export const PIANO_88_MIN = 21; // A0
export const PIANO_88_MAX = 108; // C8

const NAMES_INTL = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NAMES_PL = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];
const NAMES_SOLFEGE = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'Si♭', 'Si'];

const BLACK_SEMITONES = new Set([1, 3, 6, 8, 10]);

export function isBlackKey(midi) {
  return BLACK_SEMITONES.has(((midi % 12) + 12) % 12);
}

export function midiToNoteName(midi, notation = 'pl', includeOctave = true) {
  const semi = ((midi % 12) + 12) % 12;
  const oct = Math.floor(midi / 12) - 1;
  const table = notation === 'pl' ? NAMES_PL : notation === 'solfege' ? NAMES_SOLFEGE : NAMES_INTL;
  const name = table[semi];
  return includeOctave ? `${name}${oct}` : name;
}

export function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Parse note strings like "C4", "F#4", "Bb3", "Eb5" into MIDI numbers.
 */
export function noteToMidi(str) {
  if (typeof str === 'number') return str;
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(str).trim());
  if (!m) throw new Error(`Nieznana nuta: ${str}`);
  const baseMap = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let semi = baseMap[m[1].toUpperCase()];
  if (m[2] === '#') semi += 1;
  if (m[2] === 'b') semi -= 1;
  const oct = parseInt(m[3], 10);
  return (oct + 1) * 12 + semi;
}

/**
 * Compute exact normalized X positions (in white-key units) for all keys in [minMidi, maxMidi].
 * Used identically by the Falling Notes Canvas and the interactive piano keyboard so notes align to the pixel.
 */
export function buildKeyboardLayout(minMidi = CASIO_61_MIN, maxMidi = CASIO_61_MAX) {
  const keys = [];
  let whiteCount = 0;

  for (let m = minMidi; m <= maxMidi; m++) {
    if (!isBlackKey(m)) {
      keys.push({
        midi: m,
        black: false,
        xUnit: whiteCount,
        widthUnit: 1,
      });
      whiteCount += 1;
    }
  }

  // Slight realistic offset of black keys inside the white key gap
  const blackOffset = {
    1: -0.34, // C#
    3: -0.26, // D#
    6: -0.35, // F#
    8: -0.30, // G#
    10: -0.25, // A#
  };

  let prevWhiteX = 0;
  for (let m = minMidi; m <= maxMidi; m++) {
    if (!isBlackKey(m)) {
      prevWhiteX += 1;
    } else {
      const semi = ((m % 12) + 12) % 12;
      const w = 0.62;
      const offset = blackOffset[semi] ?? -0.31;
      keys.push({
        midi: m,
        black: true,
        xUnit: prevWhiteX + offset,
        widthUnit: w,
      });
    }
  }

  const byMidi = new Map();
  for (const k of keys) byMidi.set(k.midi, k);

  return {
    minMidi,
    maxMidi,
    whiteCount,
    keys,
    whiteKeys: keys.filter((k) => !k.black),
    blackKeys: keys.filter((k) => k.black),
    byMidi,
  };
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

/**
 * Computer QWERTY keyboard mapping so users can practice or test before plugging in Casio LK-280.
 * Lower row: C3..B3 | Upper row: C4..E5
 */
export const QWERTY_TO_MIDI = {
  // Lower octave (C3 - B3)
  KeyZ: 48,
  KeyS: 49,
  KeyX: 50,
  KeyD: 51,
  KeyC: 52,
  KeyV: 53,
  KeyG: 54,
  KeyB: 55,
  KeyH: 56,
  KeyN: 57,
  KeyJ: 58,
  KeyM: 59,
  // Middle octave (C4 - E5)
  KeyQ: 60,
  Digit2: 61,
  KeyW: 62,
  Digit3: 63,
  KeyE: 64,
  KeyR: 65,
  Digit5: 66,
  KeyT: 67,
  Digit6: 68,
  KeyY: 69,
  Digit7: 70,
  KeyU: 71,
  KeyI: 72,
  Digit9: 73,
  KeyO: 74,
  Digit0: 75,
  KeyP: 76,
};

export const MIDI_TO_QWERTY_HINT = Object.fromEntries(
  Object.entries(QWERTY_TO_MIDI).map(([code, midi]) => [
    midi,
    code.replace('Key', '').replace('Digit', ''),
  ])
);

export const TRAINER_CHORDS = [
  { name: 'C-dur', symbol: 'C', notes: [60, 64, 67], hint: 'C4 + E4 + G4 (palce 1–3–5)' },
  { name: 'G-dur', symbol: 'G', notes: [55, 59, 62], hint: 'G3 + H3 + D4 (palce 1–3–5)' },
  { name: 'a-moll', symbol: 'Am', notes: [57, 60, 64], hint: 'A3 + C4 + E4 (palce 1–3–5)' },
  { name: 'F-dur', symbol: 'F', notes: [53, 57, 60], hint: 'F3 + A3 + C4 (palce 1–3–5)' },
  { name: 'd-moll', symbol: 'Dm', notes: [62, 65, 69], hint: 'D4 + F4 + A4 (palce 1–3–5)' },
  { name: 'e-moll', symbol: 'Em', notes: [64, 67, 71], hint: 'E4 + G4 + H4 (palce 1–3–5)' },
  { name: 'D-dur', symbol: 'D', notes: [62, 66, 69], hint: 'D4 + Fis4 + A4 (czarny klawisz w środku)' },
  { name: 'A-dur', symbol: 'A', notes: [57, 61, 64], hint: 'A3 + Cis4 + E4 (czarny klawisz w środku)' },
];
