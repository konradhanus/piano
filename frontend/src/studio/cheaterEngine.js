/**
 * Pure, deterministic CHEATER Mode pitch-remapping engine.
 *
 * Behavior:
 *  - Wait Mode STILL waits for every physical/QWERTY/click key press (never auto-plays!).
 *  - When the user presses an exact target pitch, it plays cleanly (`remapped: false`).
 *  - When the user presses a wrong key while target notes are active, the wrong pitch is
 *    silenced and automatically remapped to the best unsatisfied target pitch (preferring
 *    unheld chord notes, same hand side, earliest start, and closest pitch).
 *  - When there are no active target notes (silence/rest), the wrong key is completely muted
 *    (`action: 'mute'`) so dissonant notes never sound.
 *  - Releasing a raw key cleanly releases its exact mapped pitch with zero hanging notes.
 */

function resolveNoteHand(note) {
  if (note && (note.hand === 'left' || note.hand === 'right')) {
    return note.hand;
  }
  return (note?.pitch ?? 60) < 60 ? 'left' : 'right';
}

function matchesHandFilter(note, handFilter) {
  if (!handFilter || handFilter === 'both') return true;
  return resolveNoteHand(note) === handFilter;
}

function isNoteSatisfied(note, idx, { hitIds, missedIds, noteState }) {
  if (noteState && noteState[idx] !== undefined && noteState[idx] !== 0) {
    return true;
  }
  const hasId = note && note.id !== undefined && note.id !== null;
  if (hitIds) {
    if ((hasId && hitIds.has(note.id)) || hitIds.has(idx)) return true;
  }
  if (missedIds) {
    if ((hasId && missedIds.has(note.id)) || missedIds.has(idx)) return true;
  }
  return false;
}

/**
 * Collect the active target chord/cluster of unsatisfied notes for CHEATER Mode.
 *
 * @param {Array} notes Song notes array
 * @param {number} currentTime Current song playback position in seconds
 * @param {Object} [options]
 * @param {'both'|'left'|'right'} [options.handFilter='both']
 * @param {Set} [options.hitIds] Set of already-hit note IDs (or indices)
 * @param {Set} [options.missedIds] Set of already-missed note IDs (or indices)
 * @param {Array<number>} [options.noteState] Optional FallingNotesStage state array (0=pending)
 * @param {Array<number>} [options.waitClusterIndices] Optional frozen Wait Mode cluster indices
 * @param {number} [options.lookaheadSec=0.55] Lookahead window in seconds
 * @param {number} [options.chordWindowSec=0.14] Simultaneous chord grouping window in seconds
 * @param {boolean} [options.waitModePaused=false] When true, always allow earliest unsatisfied note
 * @param {boolean} [options.allowNextCluster=false] When true, always allow earliest unsatisfied note
 * @returns {Array} Candidate note objects sorted by start then pitch
 */
export function collectCheaterCandidates(
  notes,
  currentTime = 0,
  {
    handFilter = 'both',
    hitIds = null,
    missedIds = null,
    noteState = null,
    waitClusterIndices = null,
    lookaheadSec = 0.55,
    chordWindowSec = 0.14,
    waitModePaused = false,
    allowNextCluster = false,
  } = {}
) {
  if (!Array.isArray(notes) || notes.length === 0) return [];

  // If Wait Mode is actively paused on a frozen chord cluster, prioritize those exact notes
  if (Array.isArray(waitClusterIndices) && waitClusterIndices.length > 0) {
    const clusterNotes = [];
    for (const idx of waitClusterIndices) {
      const n = notes[idx];
      if (!n) continue;
      if (!matchesHandFilter(n, handFilter)) continue;
      if (isNoteSatisfied(n, idx, { hitIds, missedIds, noteState })) continue;
      clusterNotes.push(n);
    }
    if (clusterNotes.length > 0) {
      clusterNotes.sort((a, b) => (a.start - b.start) || (a.pitch - b.pitch));
      return clusterNotes;
    }
  }

  const unsatisfied = [];
  for (let i = 0; i < notes.length; i++) {
    const n = notes[i];
    if (!n) continue;
    if (!matchesHandFilter(n, handFilter)) continue;
    if (isNoteSatisfied(n, i, { hitIds, missedIds, noteState })) continue;
    unsatisfied.push(n);
  }

  if (unsatisfied.length === 0) return [];

  unsatisfied.sort((a, b) => (a.start - b.start) || (a.pitch - b.pitch));
  const earliest = unsatisfied[0];

  if (!waitModePaused && !allowNextCluster) {
    if (earliest.start > currentTime + lookaheadSec) {
      return [];
    }
  }

  const clusterCutoff = earliest.start + Math.max(0, chordWindowSec);
  return unsatisfied.filter((n) => n.start <= clusterCutoff);
}

/**
 * Resolve a Note On press in CHEATER Mode:
 *  - No active candidates -> `{ action: 'mute', mappedPitch: null, remapped: true, target: null }`
 *  - Exact match in candidates -> `{ action: 'play', mappedPitch: rawPitch, remapped: false, target }`
 *  - Wrong key -> remap to best unsatisfied target (prefer unheld -> same hand -> earliest -> closest pitch)
 */
export function resolveCheaterNoteOn({
  rawPitch,
  candidateTargets = [],
  activeRemap = null,
  activeHeldMapped = null,
} = {}) {
  if (!Array.isArray(candidateTargets) || candidateTargets.length === 0) {
    return {
      action: 'mute',
      mappedPitch: null,
      remapped: true,
      target: null,
    };
  }

  const heldSet = new Set();
  if (activeHeldMapped) {
    for (const p of activeHeldMapped) {
      if (typeof p === 'number') heldSet.add(p);
    }
  }
  if (activeRemap instanceof Map) {
    for (const mapped of activeRemap.values()) {
      if (typeof mapped === 'number') heldSet.add(mapped);
    }
  }

  // 1. Exact pitch match first (prefer an unheld candidate if duplicates exist)
  const exactMatches = candidateTargets.filter((c) => c && c.pitch === rawPitch);
  if (exactMatches.length > 0) {
    const exact = exactMatches.find((c) => !heldSet.has(c.pitch)) || exactMatches[0];
    return {
      action: 'play',
      mappedPitch: rawPitch,
      remapped: false,
      target: exact,
    };
  }

  // 2. Wrong key pressed: choose an unsatisfied candidate NOT yet held, preferring same hand,
  //    then earliest start, then closest pitch distance to rawPitch
  const unheld = candidateTargets.filter((c) => c && !heldSet.has(c.pitch));
  const pool = unheld.length > 0 ? unheld : candidateTargets.filter(Boolean);
  if (pool.length === 0) {
    return {
      action: 'mute',
      mappedPitch: null,
      remapped: true,
      target: null,
    };
  }

  const preferredHand = rawPitch < 60 ? 'left' : 'right';
  const sorted = pool.slice().sort((a, b) => {
    const aHandScore = resolveNoteHand(a) === preferredHand ? 0 : 1;
    const bHandScore = resolveNoteHand(b) === preferredHand ? 0 : 1;
    if (aHandScore !== bHandScore) return aHandScore - bHandScore;

    const startDiff = (a.start ?? 0) - (b.start ?? 0);
    if (Math.abs(startDiff) > 1e-6) return startDiff;

    const distDiff = Math.abs(a.pitch - rawPitch) - Math.abs(b.pitch - rawPitch);
    if (distDiff !== 0) return distDiff;

    return a.pitch - b.pitch;
  });

  const target = sorted[0];
  return {
    action: 'play',
    mappedPitch: target.pitch,
    remapped: true,
    target,
  };
}

/**
 * Resolve a Note Off release in CHEATER Mode so releasing a remapped raw key
 * cleanly stops the exact sounding target pitch with zero hanging notes.
 */
export function resolveCheaterNoteOff({ rawPitch, activeRemap } = {}) {
  if (!(activeRemap instanceof Map) || !activeRemap.has(rawPitch)) {
    return { hadMapping: false, mappedPitch: null };
  }
  const mappedPitch = activeRemap.get(rawPitch);
  activeRemap.delete(rawPitch);
  return {
    hadMapping: true,
    mappedPitch: typeof mappedPitch === 'number' ? mappedPitch : null,
  };
}
