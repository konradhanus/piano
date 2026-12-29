/**
 * Client-side Smart Piano Arranger tailored for the 61-key Casio LK-280 (C2=36 .. C7=96).
 *
 * Works identically for imported .mid files AND browser-transcribed audio (.mp3/.wav/.m4a/.flac),
 * generating clean 2-hand arrangements with ergonomic fingerings (1–5) in three presets:
 *   - 'easy'   (melody + simple bass)
 *   - 'medium' (balanced two hands)
 *   - 'full'   (rich polyphony)
 */

import { CASIO_61_MAX, CASIO_61_MIN } from '../utils/musicTheory.js';

export function fitToCasio61(pitch) {
  let p = Math.round(Number(pitch) || 60);
  while (p < CASIO_61_MIN) p += 12;
  while (p > CASIO_61_MAX) p -= 12;
  return p;
}

export function estimateBpmFromNotes(notes) {
  if (!notes || notes.length < 8) return 108;
  const onsets = notes.map((n) => Number(n.start) || 0).sort((a, b) => a - b);
  const unique = [];
  for (const t of onsets) {
    if (unique.length === 0 || t - unique[unique.length - 1] > 0.045) {
      unique.push(t);
    }
  }
  if (unique.length < 6) return 108;

  const scores = new Float64Array(165);
  const maxLook = Math.min(unique.length, 360);
  for (let i = 0; i < maxLook; i++) {
    const t0 = unique[i];
    for (let j = i + 1; j < Math.min(i + 8, maxLook); j++) {
      const dt = unique[j] - t0;
      if (dt < 0.14 || dt > 2.2) continue;
      let bpm = 60 / dt;
      while (bpm < 68) bpm *= 2;
      while (bpm > 152) bpm /= 2;
      const idx = Math.round(bpm);
      if (idx >= 68 && idx <= 152) {
        const w = Math.max(0.3, 1.0 - Math.abs(idx - 110) / 140);
        scores[idx] += w;
        if (idx > 68) scores[idx - 1] += w * 0.45;
        if (idx < 152) scores[idx + 1] += w * 0.45;
      }
    }
  }

  let bestBpm = 108;
  let bestScore = 0.1;
  for (let b = 68; b <= 152; b++) {
    if (scores[b] > bestScore) {
      bestScore = scores[b];
      bestBpm = b;
    }
  }
  return bestBpm;
}

function assignErgonomicFingerings(notes) {
  const byHand = { right: [], left: [] };
  for (const n of notes) {
    (n.hand === 'left' ? byHand.left : byHand.right).push(n);
  }

  for (const hand of ['right', 'left']) {
    const list = byHand[hand].sort((a, b) => a.start - b.start || a.pitch - b.pitch);
    // Group simultaneous chords within 45ms
    let i = 0;
    let prevCenter = hand === 'right' ? 66 : 50;
    let prevFinger = hand === 'right' ? 3 : 3;

    while (i < list.length) {
      const cluster = [list[i]];
      let j = i + 1;
      while (j < list.length && list[j].start - list[i].start <= 0.045) {
        cluster.push(list[j]);
        j++;
      }
      cluster.sort((a, b) => a.pitch - b.pitch);

      if (cluster.length === 1) {
        const n = cluster[0];
        const diff = n.pitch - prevCenter;
        let f;
        if (hand === 'right') {
          if (Math.abs(diff) <= 1) f = prevFinger;
          else if (diff > 0) f = Math.min(5, Math.max(2, prevFinger + (diff >= 5 ? 2 : 1)));
          else f = Math.max(1, Math.min(4, prevFinger - (diff <= -5 ? 2 : 1)));
        } else {
          if (Math.abs(diff) <= 1) f = prevFinger;
          else if (diff > 0) f = Math.max(1, Math.min(4, prevFinger - (diff >= 5 ? 2 : 1)));
          else f = Math.min(5, Math.max(2, prevFinger + (diff <= -5 ? 2 : 1)));
        }
        n.finger = f;
        prevCenter = n.pitch;
        prevFinger = f;
      } else {
        // Assign chord fingers bottom-to-top
        const k = cluster.length;
        const patternsR = { 2: [1, 5], 3: [1, 3, 5], 4: [1, 2, 3, 5] };
        const patternsL = { 2: [5, 1], 3: [5, 3, 1], 4: [5, 3, 2, 1] };
        const pat = (hand === 'right' ? patternsR : patternsL)[Math.min(4, k)] || [1, 3, 5];
        cluster.forEach((n, idx) => {
          n.finger = pat[Math.min(idx, pat.length - 1)];
        });
        prevCenter = cluster[Math.floor(k / 2)].pitch;
        prevFinger = 3;
      }
      i = j;
    }
  }
  return notes;
}

function cleanNotes(rawNotes, fit61 = true) {
  const out = [];
  for (const raw of rawNotes || []) {
    const start = Math.max(0, Number(raw.start) || 0);
    const rawEnd = raw.end !== undefined ? Number(raw.end) : start + (Number(raw.duration) || 0.25);
    const dur = Math.max(0.05, Math.min(6.0, rawEnd - start));
    const vel = Math.max(24, Math.min(127, Math.round(Number(raw.velocity) || 82)));
    const pitch = fit61 ? fitToCasio61(raw.pitch) : Math.max(21, Math.min(108, Math.round(raw.pitch)));
    const hand = raw.hand === 'left' || raw.hand === 'right' ? raw.hand : pitch >= 60 ? 'right' : 'left';
    out.push({
      pitch,
      start,
      end: start + dur,
      duration: dur,
      velocity: vel,
      hand,
      finger: raw.finger || 0,
    });
  }

  out.sort((a, b) => a.start - b.start || a.pitch - b.pitch);

  // Deduplicate rapid same-pitch overlaps (< 45ms)
  const deduped = [];
  const lastByPitch = new Map();
  for (const n of out) {
    const prev = lastByPitch.get(n.pitch);
    if (prev) {
      if (n.start - prev.start < 0.045) {
        prev.end = Math.max(prev.end, n.end);
        prev.duration = prev.end - prev.start;
        prev.velocity = Math.max(prev.velocity, n.velocity);
        continue;
      }
      if (prev.end > n.start - 0.015) {
        prev.end = Math.max(prev.start + 0.05, n.start - 0.015);
        prev.duration = prev.end - prev.start;
      }
    }
    deduped.push(n);
    lastByPitch.set(n.pitch, n);
  }
  return deduped;
}

/**
 * Arrange raw notes into a clean, ergonomic Casio LK-280 arrangement for 'easy' | 'medium' | 'full'.
 */
export function arrangeNotesForCasio61(rawNotes, options = {}) {
  const {
    difficulty = 'medium',
    fit61 = true,
    bpm: explicitBpm = null,
    timeSignature = [4, 4],
  } = options;

  const cleaned = cleanNotes(rawNotes, fit61);
  if (cleaned.length === 0) {
    return {
      bpm: explicitBpm || 110,
      duration: 0,
      timeSignature,
      notes: [],
      sections: [{ label: 'Początek', time: 0 }],
    };
  }

  const bpm = explicitBpm || estimateBpmFromNotes(cleaned);
  const preset = difficulty === 'easy' || difficulty === 'full' ? difficulty : 'medium';

  // Cluster simultaneous notes within 55ms slices and apply hand polyphony caps per preset
  const maxRh = preset === 'easy' ? 1 : preset === 'medium' ? 2 : 4;
  const maxLh = preset === 'easy' ? 1 : preset === 'medium' ? 2 : 3;
  const minGapEasyLh = preset === 'easy' ? 0.36 : 0;
  const minGapEasyRh = preset === 'easy' ? 0.14 : 0;

  const kept = [];
  let lastEasyRhStart = -1;
  let lastEasyLhStart = -1;

  let i = 0;
  while (i < cleaned.length) {
    const t0 = cleaned[i].start;
    const slice = [cleaned[i]];
    let j = i + 1;
    while (j < cleaned.length && cleaned[j].start - t0 <= 0.055) {
      slice.push(cleaned[j]);
      j++;
    }

    const rh = slice.filter((n) => n.hand !== 'left').sort((a, b) => b.pitch - a.pitch);
    const lh = slice.filter((n) => n.hand === 'left').sort((a, b) => a.pitch - b.pitch);

    // Keep top-most melody notes in RH within 12-semitone ergonomic span
    const pickedRh = [];
    for (const n of rh) {
      if (pickedRh.length >= maxRh) break;
      if (pickedRh.length > 0 && Math.abs(pickedRh[0].pitch - n.pitch) > 12) continue;
      pickedRh.push(n);
    }

    // Keep root bass + optional harmony in LH within 12-semitone ergonomic span
    const pickedLh = [];
    for (const n of lh) {
      if (pickedLh.length >= maxLh) break;
      if (pickedLh.length > 0 && Math.abs(n.pitch - pickedLh[0].pitch) > 12) continue;
      pickedLh.push(n);
    }

    if (pickedRh.length > 0 && (minGapEasyRh === 0 || t0 - lastEasyRhStart >= minGapEasyRh)) {
      kept.push(...pickedRh);
      lastEasyRhStart = t0;
    }
    if (pickedLh.length > 0 && (minGapEasyLh === 0 || t0 - lastEasyLhStart >= minGapEasyLh)) {
      kept.push(...pickedLh);
      lastEasyLhStart = t0;
    }
    i = j;
  }

  let arranged = kept.length > 0 ? kept : cleaned;

  // Trim excessive leading silence so song starts smoothly around 0.8s
  const firstStart = arranged[0]?.start || 0;
  if (firstStart > 1.0) {
    const shift = firstStart - 0.8;
    arranged = arranged.map((n) => ({
      ...n,
      start: Number((n.start - shift).toFixed(4)),
      end: Number((n.end - shift).toFixed(4)),
      duration: Number((n.end - n.start).toFixed(4)),
    }));
  } else {
    arranged = arranged.map((n) => ({
      ...n,
      start: Number(n.start.toFixed(4)),
      end: Number(n.end.toFixed(4)),
      duration: Number(Math.max(0.06, n.end - n.start).toFixed(4)),
    }));
  }

  assignErgonomicFingerings(arranged);
  arranged.sort((a, b) => a.start - b.start || a.pitch - b.pitch);

  const duration = Number(arranged.reduce((mx, n) => Math.max(mx, n.end), 0).toFixed(2));
  const sections = [{ label: 'Początek', time: 0 }];
  if (duration > 26) {
    const step = duration > 110 ? 30 : duration > 60 ? 20 : Math.round(duration / 2);
    let secNum = 2;
    for (let t = step; t < duration - 10 && secNum <= 6; t += step) {
      sections.push({ label: `Część ${secNum}`, time: Number(t.toFixed(1)) });
      secNum++;
    }
  }

  return {
    bpm: Math.max(44, Math.min(220, Math.round(bpm))),
    duration,
    timeSignature,
    notes: arranged,
    sections,
  };
}
