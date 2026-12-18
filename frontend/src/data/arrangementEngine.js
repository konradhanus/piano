/**
 * Multi-Tier Graded Song Arrangement Engine (Tiers 1–5: Fragment → Full Concert Piece).
 *
 * Design principles:
 *  - One song = one canonical entity in CURATED_SONGS (zero duplicate rows).
 *  - Every song exposes 5 strictly graded, ergonomically playable tiers (1..5):
 *      1: Początkujący (fragment)
 *      2: Podstawowy   (fragment)
 *      3: Średni       (rozszerzony)
 *      4: Zaawansowany (całość)
 *      5: Mistrzowski  (całość · koncert)
 *  - All notes are octave-folded strictly inside Casio LK-280 61-key range (C2–C7, MIDI 36–96),
 *    preserving exact pitch classes and ergonomic single-hand spans (≤ 12 semitones, ≤ 4 notes).
 *  - Supports two bespoke blueprint modes:
 *      (A) `tiers`: explicit hand-authored { right, left, bpm, sections, scope, description }
 *          for each tier 1..5 (used for authentic complete public-domain classical masterworks).
 *      (B) `parts`: hand-authored modular sections (intro, verse1, chorus1, verse2, bridge,
 *          solo, chorusFinal, outro) + `forms` + chord-aware harmonic/textural grading.
 *  - Lazy cached compilation so initial app startup stays under ~20 ms while all 1,010
 *    arrangements are instantaneously playable on demand.
 */

import { CASIO_61_MAX, CASIO_61_MIN, noteToMidi } from '../utils/musicTheory.js';
import {
  LH_CHORDS,
  RAW_SONG_SOURCES,
  RAW_SONG_SOURCES_BY_ID,
  buildLeftAccomp,
  compileTrack,
} from './songBuilder.js';

export const DIFFICULTY_TIERS = Object.freeze([
  {
    tier: 1,
    key: 'beginner',
    label: 'Początkujący',
    shortLabel: 'Łatwy',
    numeral: '1',
    defaultScope: 'fragment',
    defaultScopeLabel: 'fragment',
    tagline: 'Główny motyw · prosty bas',
  },
  {
    tier: 2,
    key: 'elementary',
    label: 'Podstawowy',
    shortLabel: 'Podst.',
    numeral: '2',
    defaultScope: 'fragment',
    defaultScopeLabel: 'fragment',
    tagline: 'Kluczowe sekcje · stabilny akompaniament',
  },
  {
    tier: 3,
    key: 'intermediate',
    label: 'Średni',
    shortLabel: 'Średni',
    numeral: '3',
    defaultScope: 'extended',
    defaultScopeLabel: 'rozszerzony',
    tagline: 'Rozwinięta forma · bogatsza harmonia',
  },
  {
    tier: 4,
    key: 'advanced',
    label: 'Zaawansowany',
    shortLabel: 'Zaaw.',
    numeral: '4',
    defaultScope: 'full',
    defaultScopeLabel: 'całość',
    tagline: 'Pełny utwór · pełne tempo i akordy',
  },
  {
    tier: 5,
    key: 'master',
    label: 'Mistrzowski',
    shortLabel: 'Mistrz',
    numeral: '5',
    defaultScope: 'full',
    defaultScopeLabel: 'całość · koncert',
    tagline: 'Pełna wersja koncertowa · wysoka złożoność',
  },
]);

export const DIFFICULTY_LABELS = Object.freeze({
  1: 'Początkujący',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
  5: 'Mistrzowski',
});

export const DIFFICULTY_SHORT_LABELS = Object.freeze({
  1: 'Łatwy',
  2: 'Podst.',
  3: 'Średni',
  4: 'Zaaw.',
  5: 'Mistrz',
});

export const SCOPE_LABELS = Object.freeze({
  fragment: 'fragment',
  extended: 'rozszerzony',
  full: 'całość',
});

export function getTierMeta(tier) {
  const idx = Math.max(1, Math.min(5, Math.round(Number(tier) || 1))) - 1;
  return DIFFICULTY_TIERS[idx];
}

export function clampTier(tier) {
  return Math.max(1, Math.min(5, Math.round(Number(tier) || 1)));
}

export function makeArrangementKey(songId, tier = 1) {
  return `${songId}::t${clampTier(tier)}`;
}

// ── Blueprint Registry & Caches ──────────────────────────────────────────────

const BLUEPRINT_REGISTRY = new Map();
const COMPILED_CACHE = new Map(); // `${songId}::t${tier}` -> playable song object
const SUMMARY_CACHE = new Map();  // songId -> array of 5 lightweight summaries

export function registerArrangementBlueprint(songId, blueprint) {
  if (!songId || !blueprint) return;
  BLUEPRINT_REGISTRY.set(songId, blueprint);
  for (let t = 1; t <= 5; t++) COMPILED_CACHE.delete(makeArrangementKey(songId, t));
  SUMMARY_CACHE.delete(songId);
}

export function registerArrangementPack(pack) {
  if (!pack || typeof pack !== 'object') return;
  for (const [songId, blueprint] of Object.entries(pack)) {
    registerArrangementBlueprint(songId, blueprint);
  }
}

export function hasArrangementBlueprint(songId) {
  return BLUEPRINT_REGISTRY.has(songId);
}

export function getArrangementBlueprint(songId) {
  return BLUEPRINT_REGISTRY.get(songId) || null;
}

export function getRegisteredBlueprintIds() {
  return Array.from(BLUEPRINT_REGISTRY.keys());
}

// ── Pitch, Key Signature & Chord Theory Helpers ──────────────────────────────

const START_OFFSET_SEC = 0.6;

const MAJOR_SCALE_STEPS = [0, 2, 4, 5, 7, 9, 11];
const MINOR_SCALE_STEPS = [0, 2, 3, 5, 7, 8, 10];
const DORIAN_SCALE_STEPS = [0, 2, 3, 5, 7, 9, 10];

// Polish & international tonic names -> pitch class (0=C .. 11=B)
const KEY_ROOT_MAP = {
  c: 0, 'c#': 1, cis: 1, db: 1, des: 1,
  d: 2, 'd#': 3, dis: 3, eb: 3, es: 3,
  e: 4,
  f: 5, 'f#': 6, fis: 6, gb: 6, ges: 6,
  g: 7, 'g#': 8, gis: 8, ab: 8, as: 8,
  a: 9, 'a#': 10, ais: 10, bb: 10, b: 10, // Polish B = Bb!
  h: 11, // Polish H = B natural
};

export function parseKeySignature(keyStr = 'C-dur') {
  const raw = String(keyStr || 'C-dur').trim().toLowerCase();
  const primary = raw.split(/[/(,]/)[0].trim();
  const isMinor = /moll|minor|\bm$/.test(primary) || /moll/.test(raw);
  const isDorian = /doryck|dorian/.test(raw);
  const token = primary
    .replace(/-(dur|moll|major|minor)$/, '')
    .replace(/\s+(dur|moll|major|minor)$/, '')
    .replace(/m$/, '')
    .trim();

  // If someone explicitly writes English "B major" vs Polish "B-dur" (Bb major)
  let rootPc = KEY_ROOT_MAP[token];
  if (rootPc === undefined) rootPc = 0;

  const steps = isDorian ? DORIAN_SCALE_STEPS : isMinor ? MINOR_SCALE_STEPS : MAJOR_SCALE_STEPS;
  const scalePcs = new Set(steps.map((s) => (rootPc + s) % 12));
  const tonicTriad = new Set([rootPc, (rootPc + (isMinor ? 3 : 4)) % 12, (rootPc + 7) % 12]);
  return { rootPc, isMinor, isDorian, scalePcs, tonicTriad };
}

export function foldMidiToRange(midi, minMidi = CASIO_61_MIN, maxMidi = CASIO_61_MAX) {
  let m = Math.round(Number(midi));
  if (!Number.isFinite(m)) return 60;
  while (m < minMidi) m += 12;
  while (m > maxMidi) m -= 12;
  return Math.max(minMidi, Math.min(maxMidi, m));
}

function toMidiSafe(p) {
  if (typeof p === 'number') return Math.round(p);
  return noteToMidi(p);
}

function chordNameToPitchClasses(chordName) {
  const v = LH_CHORDS[chordName];
  if (v) {
    return new Set(v.slice(0, 4).map((n) => ((noteToMidi(n) % 12) + 12) % 12));
  }
  return new Set([0, 4, 7]);
}

function chordNameToRootMidi(chordName) {
  const v = LH_CHORDS[chordName] || LH_CHORDS.C;
  return foldMidiToRange(noteToMidi(v[0]), 36, 55);
}

function measureTrackBeats(events = []) {
  let sum = 0;
  for (const ev of events) {
    if (!ev) continue;
    sum += Number(ev[1]) || 0;
  }
  return sum;
}

/**
 * Clean & sanitize a single hand track:
 *  - Fold all pitches into Casio LK-280 C2–C7 (36–96)
 *  - Deduplicate pitches inside each simultaneous chord
 *  - Enforce ergonomic span ≤ 12 semitones & ≤ 4 simultaneous notes
 */
function sanitizeTrackEvents(events = [], hand = 'right', preserveHandRange = false) {
  const out = [];
  for (const ev of events) {
    if (!ev) continue;
    const [target, rawBeats, fingerSpec = 0, vel = hand === 'right' ? 88 : 74, gate = 0.9] = ev;
    const durBeats = Number(rawBeats);
    if (!Number.isFinite(durBeats) || durBeats <= 0) continue;

    if (target === null || target === undefined || target === 'R') {
      out.push([null, durBeats]);
      continue;
    }

    const rawPitches = Array.isArray(target) ? target : [target];
    const minM = preserveHandRange ? CASIO_61_MIN : hand === 'left' ? CASIO_61_MIN : 48;
    const maxM = preserveHandRange ? CASIO_61_MAX : hand === 'left' ? 76 : CASIO_61_MAX;
    const folded = [];
    const seen = new Set();
    for (const p of rawPitches) {
      const m = foldMidiToRange(toMidiSafe(p), minM, maxM);
      if (!seen.has(m)) {
        seen.add(m);
        folded.push(m);
      }
    }
    folded.sort((a, b) => a - b);

    // Keep top melody anchor for RH, bottom bass anchor for LH; cap span to 12 semitones (1 octave)
    let trimmed = folded;
    if (trimmed.length > 1) {
      if (hand === 'right') {
        const top = trimmed[trimmed.length - 1];
        trimmed = trimmed.filter((m) => top - m <= 12);
      } else {
        const bot = trimmed[0];
        trimmed = trimmed.filter((m) => m - bot <= 12);
      }
    }
    if (trimmed.length > 4) {
      trimmed = [
        trimmed[0],
        trimmed[1],
        trimmed[trimmed.length - 2],
        trimmed[trimmed.length - 1],
      ];
    }

    const clampedVel = Math.max(40, Math.min(120, Math.round(Number(vel) || (hand === 'right' ? 88 : 74))));
    const clampedGate = Math.max(0.25, Math.min(4.0, Number(gate) || 0.9));

    if (trimmed.length === 1) {
      const f = Array.isArray(fingerSpec) ? fingerSpec[0] || 0 : Number(fingerSpec) || 0;
      out.push([trimmed[0], durBeats, f, clampedVel, clampedGate]);
    } else {
      const fArr =
        Array.isArray(fingerSpec) && fingerSpec.length === trimmed.length
          ? fingerSpec
          : assignChordFingers(trimmed.length, hand);
      out.push([trimmed, durBeats, fArr, clampedVel, clampedGate]);
    }
  }
  return out;
}

function assignChordFingers(count, hand) {
  if (hand === 'right') {
    if (count === 2) return [1, 5];
    if (count === 3) return [1, 3, 5];
    return [1, 2, 3, 5];
  }
  if (count === 2) return [5, 1];
  if (count === 3) return [5, 3, 1];
  return [5, 3, 2, 1];
}

function lastSoundingBeat(events = []) {
  let cursor = 0;
  let lastEnd = 0;
  for (const ev of events) {
    if (!ev) continue;
    const dur = Number(ev[1]) || 0;
    if (ev[0] !== null && ev[0] !== undefined && ev[0] !== 'R') {
      const gate = Math.max(0.25, Math.min(4.0, Number(ev[4]) || 0.9));
      lastEnd = Math.max(lastEnd, cursor + dur * gate);
    }
    cursor += dur;
  }
  return lastEnd;
}

function lastSoundingTarget(events = []) {
  for (let i = events.length - 1; i >= 0; i--) {
    const ev = events[i];
    if (ev && ev[0] !== null && ev[0] !== undefined && ev[0] !== 'R') return ev;
  }
  return null;
}

/**
 * Pad or gently balance the shorter hand so both tracks have matching length AND
 * sounding note ends stay well within 2.5 seconds at any tempo (Casio test invariant).
 */
function alignTrackEnds(rightEvents, leftEvents) {
  const rOut = rightEvents.slice();
  const lOut = leftEvents.slice();

  const padTrack = (arr, deltaBeats, defaultVel) => {
    if (deltaBeats <= 0.05) return;
    const anchor = lastSoundingTarget(arr);
    const total = measureTrackBeats(arr);
    const lastSound = lastSoundingBeat(arr);
    const trailingSilence = total - lastSound;
    if (anchor && trailingSilence + deltaBeats <= 3.5) {
      // Stretch last sounding event safely
      for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] && arr[i][0] !== null && arr[i][0] !== undefined && arr[i][0] !== 'R') {
          const copy = arr[i].slice();
          copy[1] = Number((copy[1] + deltaBeats).toFixed(4));
          arr[i] = copy;
          return;
        }
      }
    }
    if (anchor) {
      let rem = deltaBeats;
      while (rem > 4) {
        arr.push([anchor[0], 4, anchor[2] || 0, defaultVel, 0.92]);
        rem -= 4;
      }
      if (rem > 0.05) arr.push([anchor[0], Number(rem.toFixed(4)), anchor[2] || 0, defaultVel, 0.92]);
    } else {
      arr.push([null, Number(deltaBeats.toFixed(4))]);
    }
  };

  const rBeats = measureTrackBeats(rOut);
  const lBeats = measureTrackBeats(lOut);
  if (rBeats - lBeats > 0.05) padTrack(lOut, rBeats - lBeats, 64);
  else if (lBeats - rBeats > 0.05) padTrack(rOut, lBeats - rBeats, 72);

  // Also ensure neither hand ends with a huge trailing silence gap while the other keeps playing
  const rSound = lastSoundingBeat(rOut);
  const lSound = lastSoundingBeat(lOut);
  if (rSound - lSound > 2.2) {
    // Trim trailing rests from LH and add gentle resolving bass echo
    while (lOut.length > 0 && (lOut[lOut.length - 1][0] === null || lOut[lOut.length - 1][0] === 'R')) {
      lOut.pop();
    }
    const anchor = lastSoundingTarget(lOut);
    const gap = Math.max(0.5, measureTrackBeats(rOut) - measureTrackBeats(lOut));
    if (anchor) lOut.push([anchor[0], Number(gap.toFixed(4)), anchor[2] || 0, 62, 0.92]);
  } else if (lSound - rSound > 2.2) {
    while (rOut.length > 0 && (rOut[rOut.length - 1][0] === null || rOut[rOut.length - 1][0] === 'R')) {
      rOut.pop();
    }
    const anchor = lastSoundingTarget(rOut);
    const gap = Math.max(0.5, measureTrackBeats(lOut) - measureTrackBeats(rOut));
    if (anchor) rOut.push([anchor[0], Number(gap.toFixed(4)), anchor[2] || 0, 70, 0.92]);
  }

  return [rOut, lOut];
}

// ── Raw Track Splitting & Chord-Aware Musical Voicing ────────────────────────

function sliceTrackByBeats(events = [], startBeat = 0, endBeat = Infinity) {
  const out = [];
  let cursor = 0;
  const eps = 1e-4;
  for (const ev of events) {
    const dur = Number(ev?.[1]) || 0;
    if (dur <= 0) continue;
    const evStart = cursor;
    const evEnd = cursor + dur;
    cursor = evEnd;

    if (evEnd <= startBeat + eps) continue;
    if (evStart >= endBeat - eps) break;

    const clippedStart = Math.max(evStart, startBeat);
    const clippedEnd = Math.min(evEnd, endBeat);
    const clippedDur = Number((clippedEnd - clippedStart).toFixed(4));
    if (clippedDur <= eps) continue;

    if (evStart < startBeat - eps && ev[0] !== null && ev[0] !== undefined && ev[0] !== 'R') {
      // Avoid stuttering mid-note attack on slice boundary; rest remainder or re-articulate if large
      if (clippedDur < dur * 0.5) {
        out.push([null, clippedDur]);
        continue;
      }
    }
    const copy = ev.slice();
    copy[1] = clippedDur;
    out.push(copy);
  }
  return out;
}

function sliceChordsByBeats(progression = [], startBeat = 0, endBeat = Infinity) {
  if (!Array.isArray(progression) || progression.length === 0) return null;
  const out = [];
  let cursor = 0;
  const eps = 1e-4;
  for (const [chord, rawBeats] of progression) {
    const dur = Number(rawBeats) || 0;
    if (dur <= 0) continue;
    const s = cursor;
    const e = cursor + dur;
    cursor = e;
    if (e <= startBeat + eps) continue;
    if (s >= endBeat - eps) break;
    const clipped = Number((Math.min(e, endBeat) - Math.max(s, startBeat)).toFixed(4));
    if (clipped > eps) out.push([chord, clipped]);
  }
  return out.length > 0 ? out : null;
}

function buildChordLookup(chords, leftEvents, keyInfo) {
  const spans = [];
  if (Array.isArray(chords) && chords.length > 0) {
    let cursor = 0;
    for (const [name, beats] of chords) {
      const dur = Number(beats) || 0;
      spans.push({
        start: cursor,
        end: cursor + dur,
        name,
        pcs: chordNameToPitchClasses(name),
        rootMidi: chordNameToRootMidi(name),
      });
      cursor += dur;
    }
  } else if (Array.isArray(leftEvents) && leftEvents.length > 0) {
    // Infer chord tones from left-hand events grouped per 2-beat window
    let cursor = 0;
    for (const ev of leftEvents) {
      const dur = Number(ev?.[1]) || 0;
      if (ev[0] !== null && ev[0] !== undefined && ev[0] !== 'R') {
        const arr = Array.isArray(ev[0]) ? ev[0] : [ev[0]];
        const midis = arr.map((p) => toMidiSafe(p)).sort((a, b) => a - b);
        const rootPc = ((midis[0] % 12) + 12) % 12;
        const pcs = new Set(midis.map((m) => ((m % 12) + 12) % 12));
        // Add diatonic 3rd and 5th above bass root if single-note bass
        if (pcs.size === 1) {
          const third = keyInfo.scalePcs.has((rootPc + 4) % 12) ? (rootPc + 4) % 12 : (rootPc + 3) % 12;
          const fifth = (rootPc + 7) % 12;
          pcs.add(third);
          pcs.add(fifth);
        }
        spans.push({ start: cursor, end: cursor + dur, pcs, rootMidi: foldMidiToRange(midis[0], 36, 55) });
      }
      cursor += dur;
    }
  }

  return function chordAt(beat) {
    for (let i = spans.length - 1; i >= 0; i--) {
      if (beat >= spans[i].start - 0.01 && beat < spans[i].end - 0.01) {
        return spans[i];
      }
    }
    if (spans.length > 0) return spans[spans.length - 1];
    return { pcs: keyInfo.tonicTriad, rootMidi: 48 + keyInfo.rootPc };
  };
}

/**
 * Find the richest consonance below `topMidi` strictly from `chordPcs` (or `scalePcs`),
 * staying between `minInterval` and `maxInterval` semitones below.
 */
function pickHarmonyToneBelow(topMidi, chordPcs, scalePcs, minInterval = 3, maxInterval = 9) {
  for (let delta = minInterval; delta <= maxInterval; delta++) {
    const cand = topMidi - delta;
    if (cand < 52) break;
    const pc = ((cand % 12) + 12) % 12;
    if (chordPcs.has(pc)) return cand;
  }
  for (let delta = minInterval; delta <= maxInterval; delta++) {
    const cand = topMidi - delta;
    if (cand < 52) break;
    const pc = ((cand % 12) + 12) % 12;
    if (scalePcs.has(pc)) return cand;
  }
  return null;
}

function resolveLhStyleForTier(baseStyle = 'arpeggio', tier = 2, beatsPerBar = 4) {
  if (tier <= 1) return 'simple';
  if (tier === 2) {
    if (beatsPerBar === 3) return 'waltz';
    return baseStyle || 'ballad';
  }
  if (tier === 3) {
    if (beatsPerBar === 3 || baseStyle === 'waltz') return 'waltz';
    if (baseStyle === 'rock') return 'rock';
    if (baseStyle === 'hiphop') return 'hiphop';
    if (baseStyle === 'tango') return 'tango';
    if (baseStyle === 'pop') return 'pop';
    if (baseStyle === 'reggae') return 'reggae';
    if (baseStyle === 'ballad') return 'ballad_rich';
    return 'arpeggio';
  }
  if (tier === 4) {
    if (beatsPerBar === 3 || baseStyle === 'waltz') return 'waltz_rich';
    if (baseStyle === 'rock') return 'rock_rich';
    if (baseStyle === 'hiphop') return 'hiphop_rich';
    if (baseStyle === 'tango') return 'tango_rich';
    if (baseStyle === 'pop') return 'pop_rich';
    if (baseStyle === 'reggae') return 'reggae_rich';
    if (baseStyle === 'ballad') return 'ballad_rich';
    if (baseStyle === 'stride') return 'stride';
    if (baseStyle === 'alberti') return 'alberti';
    return 'arpeggio_concert';
  }
  // Tier 5: concert
  if (beatsPerBar === 3 || baseStyle === 'waltz') return 'waltz_concert';
  if (baseStyle === 'rock') return 'rock_concert';
  if (baseStyle === 'hiphop') return 'hiphop_rich';
  if (baseStyle === 'tango') return 'tango_rich';
  if (baseStyle === 'pop') return 'pop_concert';
  if (baseStyle === 'reggae') return 'reggae_rich';
  if (baseStyle === 'ballad') return 'ballad_concert';
  if (baseStyle === 'stride') return 'stride';
  if (baseStyle === 'alberti') return 'alberti';
  return 'arpeggio_concert';
}

/**
 * Transform a section's right-hand & left-hand events according to target tier & role.
 * `intensity`: 0 (gentle/intro/outro) | 1 (normal) | 2 (elevated/verse2/bridge) | 3 (climax/chorusFinal)
 */
function arrangeSectionForTier(
  part,
  { tier, intensity = 1, beatsPerBar = 4, keyInfo, defaultStyle = 'ballad', shiftOctave = 0 }
) {
  const rawRight = part.right || [];
  const rawLeft = part.left || [];
  const chords = part.chords || rawLeft?.__chordMeta?.progression || null;
  const partStyle = part.style || rawLeft?.__chordMeta?.style || defaultStyle;
  const totalBeats = Math.max(measureTrackBeats(rawRight), measureTrackBeats(rawLeft), 0);

  // 1. Build Left Hand
  let leftOut;
  if (chords && chords.length > 0 && !part.preserveLeft) {
    const style = resolveLhStyleForTier(partStyle, tier === 5 && intensity === 0 ? 4 : tier, beatsPerBar);
    leftOut = buildLeftAccomp(chords, style);
  } else if (tier <= 1) {
    // Simplify raw left hand: keep bass roots only (1 anchor per bar)
    leftOut = simplifyLeftHand(rawLeft, beatsPerBar, totalBeats);
  } else if (tier === 2) {
    // Keep raw left hand, cap to dyads
    leftOut = rawLeft.map((ev) => {
      if (!ev || ev[0] === null || ev[0] === undefined || ev[0] === 'R') return ev;
      if (Array.isArray(ev[0]) && ev[0].length > 2) {
        const sorted = ev[0].map(toMidiSafe).sort((a, b) => a - b);
        return [[sorted[0], sorted[sorted.length - 1]], ev[1], [5, 1], ev[3] || 72, ev[4] || 0.9];
      }
      return ev;
    });
  } else if (tier >= 4 && !part.preserveLeft) {
    leftOut = enrichRawLeftHand(rawLeft, tier, intensity, keyInfo, beatsPerBar);
  } else {
    leftOut = rawLeft.slice();
  }

  // 2. Build Right Hand
  const chordAt = buildChordLookup(chords, rawLeft, keyInfo);
  const rightOut = [];
  let cursor = 0;

  for (let i = 0; i < rawRight.length; i++) {
    const ev = rawRight[i];
    if (!ev) continue;
    const [target, rawDur, finger = 0, baseVel = 88, gate = 0.9] = ev;
    const dur = Number(rawDur) || 0;
    const beatPos = cursor;
    cursor += dur;

    if (target === null || target === undefined || target === 'R') {
      rightOut.push([null, dur]);
      continue;
    }

    const rawMidis = (Array.isArray(target) ? target : [target]).map(toMidiSafe).sort((a, b) => a - b);
    let top = rawMidis[rawMidis.length - 1];
    if (shiftOctave !== 0) {
      const shifted = top + shiftOctave * 12;
      if (shifted >= 55 && shifted <= 91) top = shifted;
    }
    top = foldMidiToRange(top, 55, 93);

    const isDownbeat = Math.abs(beatPos % beatsPerBar) < 0.08;
    const isHalfBar = beatsPerBar === 4 && Math.abs((beatPos % 4) - 2) < 0.08;
    const isBeat2Or3 = Math.abs(beatPos % 1) < 0.08;
    const velBoost = Math.min(18, (tier - 2) * 4 + intensity * 3);
    const vel = Math.max(58, Math.min(116, Math.round(baseVel + velBoost)));

    if (tier <= 1) {
      // Single-line pure melody (easy for beginners)
      rightOut.push([top, dur, Array.isArray(finger) ? finger[finger.length - 1] || 0 : finger, Math.min(92, baseVel), gate]);
      continue;
    }

    if (tier === 2 || part.preserveRight) {
      if (part.preserveRight && rawMidis.length > 1) {
        rightOut.push([rawMidis, dur, finger, vel, gate]);
      } else {
        rightOut.push([top, dur, Array.isArray(finger) ? finger[finger.length - 1] || 0 : finger, vel, gate]);
      }
      continue;
    }

    const chord = chordAt(beatPos);

    if (tier === 3) {
      // Warm harmonic 3rd/6th dyad on strong downbeats when note is long enough
      if ((isDownbeat || (intensity >= 2 && isHalfBar)) && dur >= 0.75) {
        const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 7);
        if (h1 !== null) {
          rightOut.push([[h1, top], dur, [1, 4], vel, gate]);
          continue;
        }
      }
      // Subtle expressive arpeggiated pickup on long downbeat (>= 3 beats)
      rightOut.push([top, dur, Array.isArray(finger) ? finger[finger.length - 1] || 0 : finger, vel, gate]);
      continue;
    }

    if (tier === 4) {
      // Full-song rich voicings: dyads on strong beats, full triad on climax downbeats
      if (isDownbeat && dur >= 0.75) {
        const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 5);
        const h2 = h1 ? pickHarmonyToneBelow(h1, chord.pcs, keyInfo.scalePcs, 3, 5) : null;
        if (intensity >= 2 && h1 && h2 && top - h2 <= 10) {
          rightOut.push([[h2, h1, top], dur, [1, 3, 5], vel + 3, gate]);
        } else if (h1) {
          rightOut.push([[h1, top], dur, [1, 4], vel + 2, gate]);
        } else {
          rightOut.push([top, dur, finger, vel, gate]);
        }
        continue;
      }
      if ((isHalfBar || (intensity >= 3 && isBeat2Or3)) && dur >= 0.75) {
        const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 8);
        if (h1) {
          rightOut.push([[h1, top], dur, [1, 5], vel, gate]);
          continue;
        }
      }
      // Flowing inner chord-tone echo on sustained ≥ 3-beat notes in non-final bars
      if (dur >= 3 && intensity >= 1 && i < rawRight.length - 1) {
        const echo = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 7);
        if (echo) {
          const half = Number((dur - 1).toFixed(4));
          rightOut.push([top, half, 5, vel, 0.92]);
          rightOut.push([echo, 0.5, 2, vel - 12, 0.85]);
          rightOut.push([top, 0.5, 5, vel - 6, 0.9]);
          continue;
        }
      }
      rightOut.push([top, dur, Array.isArray(finger) ? finger[finger.length - 1] || 0 : finger, vel, gate]);
      continue;
    }

    // Tier 5: Mistrzowski — concert texture with octaves, full inner-voice triads & sparkling fills
    const octaveBelow = top - 12 >= 55 ? top - 12 : null;
    if (intensity >= 3 && dur >= 0.5) {
      // Grand octave + inner chord tone climax!
      const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 5);
      const h2 = h1 ? pickHarmonyToneBelow(h1, chord.pcs, keyInfo.scalePcs, 3, 5) : null;
      if (octaveBelow !== null) {
        if (isDownbeat && h1 && h2 && h2 > octaveBelow) {
          rightOut.push([[octaveBelow, h2, h1, top], dur, [1, 2, 3, 5], Math.min(118, vel + 6), gate]);
        } else if (isDownbeat && h1 && h1 > octaveBelow) {
          rightOut.push([[octaveBelow, h1, top], dur, [1, 3, 5], Math.min(118, vel + 5), gate]);
        } else if (dur >= 0.75 || isBeat2Or3) {
          rightOut.push([[octaveBelow, top], dur, [1, 5], Math.min(116, vel + 3), gate]);
        } else {
          rightOut.push([top, dur, 5, vel, gate]);
        }
        continue;
      }
    }

    if (isDownbeat && dur >= 0.5) {
      const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 5);
      const h2 = h1 ? pickHarmonyToneBelow(h1, chord.pcs, keyInfo.scalePcs, 3, 5) : null;
      if (h1 && h2 && top - h2 <= 10) {
        rightOut.push([[h2, h1, top], dur, [1, 3, 5], vel + 4, gate]);
        continue;
      }
      if (h1) {
        rightOut.push([[h1, top], dur, [1, 4], vel + 3, gate]);
        continue;
      }
    }

    if ((isHalfBar || (intensity >= 2 && isBeat2Or3 && dur >= 0.5)) && dur >= 0.5) {
      const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 7);
      if (h1 && octaveBelow && intensity >= 2 && isHalfBar && h1 > octaveBelow) {
        rightOut.push([[octaveBelow, h1, top], dur, [1, 3, 5], vel + 2, gate]);
        continue;
      }
      if (h1) {
        rightOut.push([[h1, top], dur, [1, 5], vel, gate]);
        continue;
      }
    }

    // Sparkling concert fill on long sustained melody notes (≥ 2.5 beats) before next phrase
    if (dur >= 2.5 && i < rawRight.length - 1) {
      const h1 = pickHarmonyToneBelow(top, chord.pcs, keyInfo.scalePcs, 3, 5);
      const h2 = h1 ? pickHarmonyToneBelow(h1, chord.pcs, keyInfo.scalePcs, 3, 5) : null;
      if (h1 && h2) {
        const hold = Number((dur - 1.5).toFixed(4));
        rightOut.push([[h2, h1, top], hold, [1, 3, 5], vel + 2, 0.92]);
        rightOut.push([h2, 0.5, 1, vel - 12, 0.85]);
        rightOut.push([h1, 0.5, 3, vel - 8, 0.85]);
        rightOut.push([top, 0.5, 5, vel - 4, 0.9]);
        continue;
      }
    }

    rightOut.push([top, dur, Array.isArray(finger) ? finger[finger.length - 1] || 0 : finger, vel, gate]);
  }

  return alignTrackEnds(sanitizeTrackEvents(rightOut, 'right'), sanitizeTrackEvents(leftOut, 'left'));
}

function simplifyLeftHand(rawLeft, beatsPerBar, totalBeats) {
  const out = [];
  const barLen = beatsPerBar === 3 ? 3 : 4;
  for (let b = 0; b < totalBeats - 0.05; b += barLen) {
    const dur = Math.min(barLen, Number((totalBeats - b).toFixed(4)));
    const slice = sliceTrackByBeats(rawLeft, b, b + dur);
    const firstNote = slice.find((ev) => ev[0] !== null && ev[0] !== undefined && ev[0] !== 'R');
    if (!firstNote) {
      out.push([null, dur]);
    } else {
      const arr = Array.isArray(firstNote[0]) ? firstNote[0] : [firstNote[0]];
      const bot = Math.min(...arr.map(toMidiSafe));
      out.push([foldMidiToRange(bot, 36, 55), dur, 5, 72, 0.9]);
    }
  }
  return out;
}

function enrichRawLeftHand(rawLeft, tier, intensity, keyInfo) {
  const out = [];
  for (const ev of rawLeft) {
    if (!ev || ev[0] === null || ev[0] === undefined || ev[0] === 'R') {
      out.push(ev);
      continue;
    }
    const dur = Number(ev[1]) || 0;
    const arr = (Array.isArray(ev[0]) ? ev[0] : [ev[0]]).map(toMidiSafe).sort((a, b) => a - b);
    const root = foldMidiToRange(arr[0], 36, 52);
    const rootPc = ((root % 12) + 12) % 12;
    const fifth = foldMidiToRange(root + 7, 43, 60);
    const oct = foldMidiToRange(root + 12, 48, 64);
    const thirdInt = keyInfo.scalePcs.has((rootPc + 4) % 12) ? 4 : 3;
    const third = foldMidiToRange(root + thirdInt + 12, 52, 68);

    if (dur >= 3 && tier >= 4) {
      // Break sustained long bar into flowing 8th-note or quarter-note arpeggio
      const step = tier === 5 ? 0.5 : 1;
      const pattern = tier === 5 ? [root, fifth, oct, fifth, third, oct, fifth, oct] : [root, fifth, oct, fifth];
      let rem = dur;
      let idx = 0;
      while (rem > step + 0.05) {
        const p = pattern[idx % pattern.length];
        out.push([idx === 0 && tier === 5 && intensity >= 2 ? [root, fifth] : p, step, idx === 0 ? 5 : 2, idx === 0 ? 80 : 68, 0.88]);
        rem -= step;
        idx++;
      }
      if (rem > 0.05) out.push([pattern[idx % pattern.length], Number(rem.toFixed(4)), 2, 68, 0.9]);
      continue;
    }

    if (dur >= 2 && tier === 5) {
      out.push([[root, fifth], 1, [5, 1], 80, 0.88], [oct, 0.5, 1, 70, 0.85], [fifth, 0.5, 2, 68, 0.85]);
      if (dur > 2.05) out.push([third, Number((dur - 2).toFixed(4)), 1, 70, 0.9]);
      continue;
    }

    // Add 5th/octave fullness on strong bass hits
    if (tier === 5 && arr.length === 1 && dur >= 1) {
      out.push([[root, fifth], dur, [5, 1], Math.min(92, (ev[3] || 74) + 6), ev[4] || 0.88]);
    } else {
      out.push(ev);
    }
  }
  return out;
}

/**
 * Extract canonical named sections (`mainA`, `mainB`, `mainC`...) from the song's base raw source.
 */
function extractBaseParts(raw) {
  const rBeats = measureTrackBeats(raw.right);
  const lBeats = measureTrackBeats(raw.left);
  const totalBeats = Math.max(rBeats, lBeats);
  const secs = (raw.sections && raw.sections.length > 0 ? raw.sections : [{ label: 'Temat główny', beat: 0 }])
    .slice()
    .sort((a, b) => (a.beat || 0) - (b.beat || 0));

  const chordProg = raw.chordMeta?.progression || null;
  const style = raw.chordMeta?.style || (raw.timeSignature?.[0] === 3 ? 'waltz' : 'ballad');

  const parts = {};
  const list = [];
  for (let i = 0; i < secs.length; i++) {
    const start = secs[i].beat || 0;
    const end = i + 1 < secs.length ? secs[i + 1].beat : totalBeats;
    if (end <= start + 0.1) continue;
    const right = sliceTrackByBeats(raw.right, start, end);
    const left = sliceTrackByBeats(raw.left, start, end);
    const chords = sliceChordsByBeats(chordProg, start, end);
    const part = {
      label: secs[i].label || `Część ${i + 1}`,
      right,
      left,
      chords,
      style,
      beats: end - start,
    };
    const key = `base${i + 1}`;
    parts[key] = part;
    list.push({ key, ...part });
  }
  if (list.length >= 1) parts.verse1 = list[0];
  if (list.length >= 2) parts.chorus1 = list[1];
  else if (list.length === 1) parts.chorus1 = list[0];
  if (list.length >= 3) parts.base3 = list[2];
  if (list.length >= 4) parts.base4 = list[3];

  parts._fullBase = {
    label: list[0]?.label || 'Temat główny',
    right: raw.right || [],
    left: raw.left || [],
    chords: chordProg,
    style,
    beats: totalBeats,
  };
  parts._list = list;
  parts._totalBeats = totalBeats;
  parts._style = style;
  return parts;
}

/**
 * Compile a `parts`-based blueprint (or smart base-derived blueprint) into a specific tier (1..5).
 */
function buildFromPartsBlueprint(song, raw, bp, tier) {
  const meta = getTierMeta(tier);
  const keySignature = bp?.keySignature || raw.keySignature || song.keySignature || 'C-dur';
  const timeSignature = bp?.timeSignature || raw.timeSignature || song.timeSignature || [4, 4];
  const beatsPerBar = timeSignature[0] === 3 && timeSignature[1] === 4 ? 3 : timeSignature[0] === 6 ? 6 : 4;
  const keyInfo = parseKeySignature(keySignature);
  const baseParts = extractBaseParts(raw);
  const customParts = bp?.parts || {};
  const defaultStyle = bp?.style || baseParts._style || 'ballad';

  const getPart = (name) => {
    if (customParts[name]) return customParts[name];
    if (baseParts[name]) return baseParts[name];
    return null;
  };

  // Determine default musical form for each tier 1..5
  const hasIntro = Boolean(customParts.intro);
  const hasVerse2 = Boolean(customParts.verse2);
  const hasPre = Boolean(customParts.preChorus);
  const hasBridge = Boolean(customParts.bridge);
  const hasSolo = Boolean(customParts.solo || customParts.interlude);
  const hasChorusFinal = Boolean(customParts.chorusFinal);
  const hasOutro = Boolean(customParts.outro);
  const baseKeys = baseParts._list.map((p) => p.key);

  let formSpecs;
  if (bp?.forms && bp.forms[tier]) {
    formSpecs = bp.forms[tier];
  } else if (tier === 1) {
    // Easy concise fragment: primary theme / first section (at most ~24-32 beats)
    formSpecs = [{ part: customParts.verse1 ? 'verse1' : baseKeys[0] || '_fullBase', label: 'Motyw główny (fragment)', intensity: 0, maxBeats: beatsPerBar === 3 ? 24 : 24 }];
  } else if (tier === 2) {
    // Classic 2-section fragment (matches original song length)
    formSpecs = baseKeys.slice(0, Math.min(3, baseKeys.length)).map((k, idx) => ({
      part: k,
      intensity: idx === 0 ? 1 : 1,
    }));
  } else if (tier === 3) {
    // Extended multi-section arrangement (~50-75% of full song)
    formSpecs = [];
    if (hasIntro) formSpecs.push({ part: 'intro', label: 'Wstęp', intensity: 0 });
    for (const k of baseKeys) formSpecs.push({ part: k, intensity: 1 });
    if (hasVerse2) formSpecs.push({ part: 'verse2', label: 'Zwrotka 2', intensity: 2 });
    else if (hasBridge) formSpecs.push({ part: 'bridge', label: 'Przejście', intensity: 1 });
    if (hasOutro) formSpecs.push({ part: 'outro', label: 'Zakończenie', intensity: 0 });
  } else if (tier === 4) {
    // Full piece (all main sections)
    formSpecs = [];
    if (hasIntro) formSpecs.push({ part: 'intro', label: 'Wstęp', intensity: 0 });
    formSpecs.push({ part: customParts.verse1 ? 'verse1' : 'base1', label: 'Zwrotka 1', intensity: 1 });
    if (hasPre) formSpecs.push({ part: 'preChorus', label: 'Przedrefren', intensity: 2 });
    formSpecs.push({ part: customParts.chorus1 ? 'chorus1' : baseKeys[1] || 'base1', label: 'Refren 1', intensity: 2 });
    for (let i = 2; i < baseKeys.length; i++) {
      formSpecs.push({ part: baseKeys[i], intensity: 2 });
    }
    if (hasVerse2) formSpecs.push({ part: 'verse2', label: 'Zwrotka 2', intensity: 2 });
    else formSpecs.push({ part: 'base1', label: 'Zwrotka 2', intensity: 2 });
    formSpecs.push({ part: customParts.chorus1 ? 'chorus1' : baseKeys[1] || 'base1', label: 'Refren 2', intensity: 2 });
    if (hasBridge) formSpecs.push({ part: 'bridge', label: 'Mostek', intensity: 2 });
    formSpecs.push({
      part: hasChorusFinal ? 'chorusFinal' : baseKeys[1] || 'base1',
      label: 'Refren finałowy',
      intensity: 3,
    });
    if (hasOutro) formSpecs.push({ part: 'outro', label: 'Outro', intensity: 0 });
  } else {
    // Tier 5: Full concert master version
    formSpecs = [];
    if (hasIntro) formSpecs.push({ part: 'intro', label: 'Wstęp koncertowy', intensity: 1 });
    formSpecs.push({ part: customParts.verse1 ? 'verse1' : 'base1', label: 'Zwrotka 1', intensity: 1 });
    if (hasPre) formSpecs.push({ part: 'preChorus', label: 'Przedrefren', intensity: 2 });
    formSpecs.push({ part: customParts.chorus1 ? 'chorus1' : baseKeys[1] || 'base1', label: 'Refren 1', intensity: 2 });
    if (hasSolo) formSpecs.push({ part: customParts.solo ? 'solo' : 'interlude', label: 'Interludium fortepianowe', intensity: 2 });
    if (hasVerse2) formSpecs.push({ part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 });
    else formSpecs.push({ part: 'base1', label: 'Zwrotka 2 (wariacja)', intensity: 2, shiftOctave: 1 });
    if (hasPre) formSpecs.push({ part: 'preChorus', label: 'Przedrefren 2', intensity: 2 });
    formSpecs.push({ part: customParts.chorus1 ? 'chorus1' : baseKeys[1] || 'base1', label: 'Refren 2', intensity: 3 });
    for (let i = 2; i < baseKeys.length; i++) {
      formSpecs.push({ part: baseKeys[i], intensity: 2 });
    }
    if (hasBridge) formSpecs.push({ part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 });
    if (hasSolo) formSpecs.push({ part: customParts.solo ? 'solo' : 'interlude', label: 'Solo koncertowe', intensity: 3 });
    formSpecs.push({
      part: hasChorusFinal ? 'chorusFinal' : baseKeys[1] || 'base1',
      label: 'Wielki finał (oktawy)',
      intensity: 3,
      shiftOctave: hasChorusFinal ? 0 : 0,
    });
    if (hasOutro) formSpecs.push({ part: 'outro', label: 'Koda koncertowa', intensity: 0 });
  }

  // Normalize form entries (allow string shorthand `'intro'`)
  const rightAll = [];
  const leftAll = [];
  const sectionsRaw = [];
  let beatCursor = 0;

  for (const rawSpec of formSpecs) {
    const spec = typeof rawSpec === 'string' ? { part: rawSpec } : rawSpec;
    let pObj = getPart(spec.part);
    if (!pObj) continue;

    if (spec.maxBeats && measureTrackBeats(pObj.right) > spec.maxBeats + 2) {
      pObj = {
        ...pObj,
        right: sliceTrackByBeats(pObj.right, 0, spec.maxBeats),
        left: sliceTrackByBeats(pObj.left, 0, spec.maxBeats),
        chords: sliceChordsByBeats(pObj.chords, 0, spec.maxBeats),
      };
    }

    const [rSec, lSec] = arrangeSectionForTier(pObj, {
      tier: spec.overrideTier || tier,
      intensity: spec.intensity ?? 1,
      beatsPerBar,
      keyInfo,
      defaultStyle,
      shiftOctave: spec.shiftOctave || 0,
    });
    if (rSec.length === 0 && lSec.length === 0) continue;

    sectionsRaw.push({
      label: spec.label || pObj.label || `Sekcja ${sectionsRaw.length + 1}`,
      beat: Number(beatCursor.toFixed(2)),
    });
    rightAll.push(...rSec);
    leftAll.push(...lSec);
    beatCursor += Math.max(measureTrackBeats(rSec), measureTrackBeats(lSec));
  }

  // Resolve clean graded BPM (never jarring jumps)
  const baseBpm = bp?.baseBpm || raw.bpm || song.bpm || 100;
  const defaultBpmScales = { 1: 0.82, 2: 0.92, 3: 0.98, 4: 1.0, 5: 1.02 };
  const bpm = bp?.tierBpms?.[tier]
    ? Math.round(bp.tierBpms[tier])
    : Math.max(52, Math.min(176, Math.round(baseBpm * defaultBpmScales[tier])));

  // Add subtle concert cadence tonic resolution at very end of tier 5 if ending wasn't explicit
  const [finalR, finalL] = alignTrackEnds(rightAll, leftAll);
  const scope = bp?.tierScopes?.[tier] || meta.defaultScope;
  const scopeLabel = bp?.tierScopeLabels?.[tier] || meta.defaultScopeLabel;
  const description = bp?.tierDescriptions?.[tier] || buildDefaultTierDescription(tier, scope, sectionsRaw.length);

  return {
    bpm,
    timeSignature,
    keySignature,
    scope,
    scopeLabel,
    description,
    sectionsRaw,
    right: finalR,
    left: finalL,
    sourceKind: bp ? 'bespoke' : 'derived',
  };
}

function buildDefaultTierDescription(tier, scope, sectionCount) {
  if (tier === 1) return `Uproszczony motyw główny (${sectionCount} sekcja) — idealny na pierwsze zetknięcie z utworem.`;
  if (tier === 2) return `Klasyczny fragment (${sectionCount} sekcje) z czytelną melodią i wygodną lewą ręką.`;
  if (tier === 3) return `Rozszerzona aranżacja (${sectionCount} sekcje) z pełniejszym akompaniamentem i dwudźwiękami.`;
  if (tier === 4) return `Pełny utwór (${sectionCount} sekcji) — wszystkie główne części w docelowym tempie.`;
  return `Pełna wersja koncertowa (${sectionCount} sekcji) — oktawy, pełna harmonia i najwyższy poziom trudności.`;
}

// ── Public Compilation & Resolution API ──────────────────────────────────────

function finalizePlayableArrangement(song, tier, payload) {
  const meta = getTierMeta(tier);
  const bpm = Math.max(44, Math.min(200, Math.round(payload.bpm || song.bpm || 100)));
  const beatSec = 60 / bpm;
  const isBespokeScore = payload.sourceKind === 'bespoke-score';
  const rightClean = sanitizeTrackEvents(payload.right, 'right', isBespokeScore);
  const leftClean = sanitizeTrackEvents(payload.left, 'left', isBespokeScore);
  const [rAligned, lAligned] = alignTrackEnds(rightClean, leftClean);

  const notes = [
    ...compileTrack(rAligned, 'right', bpm, START_OFFSET_SEC),
    ...compileTrack(lAligned, 'left', bpm, START_OFFSET_SEC),
  ].sort((a, b) => a.start - b.start || a.pitch - b.pitch);

  const duration = Number(notes.reduce((mx, n) => Math.max(mx, n.end), 0).toFixed(2));
  const rawSections = payload.sectionsRaw || payload.sections || [{ label: 'Początek', beat: 0 }];
  const sections = rawSections.map((s) => ({
    label: s.label,
    time:
      typeof s.time === 'number'
        ? Number(s.time.toFixed(2))
        : Number((START_OFFSET_SEC + (s.beat || 0) * beatSec).toFixed(2)),
  }));

  const ts = payload.timeSignature || song.timeSignature || [4, 4];
  const beatsPerBar = ts[0] === 6 && ts[1] === 8 ? 3 : ts[0] || 4;
  const totalBeats = Math.max(measureTrackBeats(rAligned), measureTrackBeats(lAligned));
  const bars = Math.max(1, Math.round(totalBeats / beatsPerBar));

  const scope = payload.scope || meta.defaultScope;
  const scopeLabel = payload.scopeLabel || meta.defaultScopeLabel;
  const rhCount = notes.filter((n) => n.hand === 'right').length;
  const lhCount = notes.filter((n) => n.hand === 'left').length;

  return {
    ...song,
    baseSongId: song.id,
    arrangementId: makeArrangementKey(song.id, tier),
    tier,
    difficulty: tier,
    arrangementLabel: meta.label,
    arrangementShortLabel: meta.shortLabel,
    scope,
    scopeLabel,
    isFull: scope === 'full',
    bpm,
    timeSignature: ts,
    keySignature: payload.keySignature || song.keySignature,
    duration,
    bars,
    noteCount: notes.length,
    rhNoteCount: rhCount,
    lhNoteCount: lhCount,
    notesPerSec: duration > START_OFFSET_SEC ? Number((notes.length / (duration - START_OFFSET_SEC)).toFixed(2)) : 0,
    arrangementDescription: payload.description || buildDefaultTierDescription(tier, scope, sections.length),
    sourceKind: payload.sourceKind || 'bespoke',
    sections,
    notes,
  };
}

/**
 * Compile and return a playable arrangement object for `(song, tier)`.
 * Cached per `(song.id, tier)`. For custom MIDI/YouTube songs without tiers, returns `song`.
 */
export function getSongArrangement(song, requestedTier = null) {
  if (!song) return null;
  if (song.source && song.source !== 'curated') return song;

  const tier = clampTier(requestedTier ?? song.defaultTier ?? song.tier ?? song.difficulty ?? 2);
  const cacheKey = makeArrangementKey(song.id, tier);
  if (COMPILED_CACHE.has(cacheKey)) {
    return COMPILED_CACHE.get(cacheKey);
  }

  const bp = BLUEPRINT_REGISTRY.get(song.id) || null;
  let payload;

  if (bp?.tiers && bp.tiers[tier]) {
    const tDef = bp.tiers[tier];
    const resolved = typeof tDef === 'function' ? tDef(song) : tDef;
    payload = {
      bpm: resolved.bpm ?? bp.tierBpms?.[tier] ?? song.bpm,
      timeSignature: resolved.timeSignature || bp.timeSignature || song.timeSignature,
      keySignature: resolved.keySignature || bp.keySignature || song.keySignature,
      scope: resolved.scope || getTierMeta(tier).defaultScope,
      scopeLabel: resolved.scopeLabel || getTierMeta(tier).defaultScopeLabel,
      description: resolved.description || bp.tierDescriptions?.[tier] || '',
      sectionsRaw: resolved.sections || [{ label: 'Początek', beat: 0 }],
      right: resolved.right || [],
      left: resolved.left || [],
      sourceKind: 'bespoke-score',
    };
  } else {
    const raw = RAW_SONG_SOURCES.get(song) || RAW_SONG_SOURCES_BY_ID.get(song.id);
    if (!raw) {
      return {
        ...song,
        baseSongId: song.id,
        arrangementId: cacheKey,
        tier,
        arrangementLabel: getTierMeta(tier).label,
        arrangementShortLabel: getTierMeta(tier).shortLabel,
        scope: getTierMeta(tier).defaultScope,
        scopeLabel: getTierMeta(tier).defaultScopeLabel,
        isFull: tier >= 4,
      };
    }
    payload = buildFromPartsBlueprint(song, raw, bp, tier);
  }

  const compiled = finalizePlayableArrangement(song, tier, payload);
  COMPILED_CACHE.set(cacheKey, compiled);
  return compiled;
}

/**
 * Return lightweight metadata summaries for all 5 tiers of a song (cached per `song.id`).
 */
export function getSongArrangementSummaries(song) {
  if (!song) return [];
  if (song.source && song.source !== 'curated') {
    const t = clampTier(song.difficulty || 2);
    const meta = getTierMeta(t);
    return [
      {
        tier: t,
        arrangementId: makeArrangementKey(song.id, t),
        label: meta.label,
        shortLabel: meta.shortLabel,
        numeral: meta.numeral,
        scope: 'full',
        scopeLabel: 'własny',
        isFull: true,
        bpm: song.bpm || 100,
        duration: song.duration || 0,
        bars: 0,
        noteCount: song.notes?.length || 0,
        notesPerSec: 0,
        sectionLabels: (song.sections || []).map((s) => s.label),
        description: song.description || '',
        sourceKind: song.source,
      },
    ];
  }

  if (SUMMARY_CACHE.has(song.id)) {
    return SUMMARY_CACHE.get(song.id);
  }

  const list = [];
  for (let t = 1; t <= 5; t++) {
    const arr = getSongArrangement(song, t);
    const meta = getTierMeta(t);
    list.push({
      tier: t,
      arrangementId: arr.arrangementId,
      label: meta.label,
      shortLabel: meta.shortLabel,
      numeral: meta.numeral,
      scope: arr.scope,
      scopeLabel: arr.scopeLabel,
      isFull: arr.isFull,
      bpm: arr.bpm,
      duration: arr.duration,
      bars: arr.bars,
      noteCount: arr.noteCount,
      notesPerSec: arr.notesPerSec,
      sectionLabels: (arr.sections || []).map((s) => s.label),
      description: arr.arrangementDescription,
      sourceKind: arr.sourceKind,
    });
  }
  SUMMARY_CACHE.set(song.id, list);
  return list;
}

/**
 * Determine the canonical default starting tier for a song when opening it for the first time
 * (used for legacy score migration and backward-compatible CURATED_SONGS defaults).
 */
export function getDefaultTierForSong(song) {
  if (!song) return 2;
  const bp = BLUEPRINT_REGISTRY.get(song.id);
  if (bp?.defaultTier) return clampTier(bp.defaultTier);
  return clampTier(song.baseDifficulty ?? song.difficulty ?? 2);
}

export function clearArrangementCaches() {
  COMPILED_CACHE.clear();
  SUMMARY_CACHE.clear();
}
