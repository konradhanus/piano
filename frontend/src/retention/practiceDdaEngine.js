/**
 * Zero-Friction Smart Weak-Spot Clustering (Monkeytype "Practice Missed Words" pattern)
 * + Dynamic Difficulty Adjustment (Auto-Tempo Ramp / Flow Channel).
 *
 * References:
 *  - monkeytypegame/monkeytype (https://github.com/monkeytypegame/monkeytype)
 *  - arrakh/ArrDDA (https://github.com/arrakh/ArrDDA)
 */

export const DDA_MIN_TEMPO = 0.45;
export const DDA_MAX_TEMPO = 1.20;
export const DDA_STEP = 0.05;

/**
 * Find the densest 2-bar (or 3-bar) mistake hotspot snapped cleanly to measure boundaries.
 * Returns null if no mistakes occurred.
 */
export function detectWeakSpotRange(mistakes = [], durationSec = 1, bpm = 100, timeSigTop = 4) {
  if (!Array.isArray(mistakes) || mistakes.length === 0 || !(durationSec > 0)) {
    return null;
  }

  const beatSec = 60 / Math.max(40, bpm || 100);
  const barSec = Math.max(1.2, beatSec * Math.max(2, timeSigTop || 4));
  const barsPerWindow = barSec < 2.2 ? 3 : 2;
  const windowSec = Math.min(durationSec, Math.max(3.2, Math.min(11.0, barsPerWindow * barSec)));
  const totalBars = Math.max(1, Math.ceil(durationSec / barSec));

  let bestScore = -1;
  let bestStart = 0;
  let bestEnd = Math.min(durationSec, windowSec);
  let bestCount = 0;
  let bestBarFrom = 1;
  let bestBarTo = Math.min(totalBars, barsPerWindow);

  for (let barIdx = 0; barIdx < totalBars; barIdx++) {
    const start = barIdx * barSec;
    const end = Math.min(durationSec, start + windowSec);
    if (end - start < 1.0 && barIdx > 0) continue;

    let score = 0;
    let count = 0;
    for (const m of mistakes) {
      if (m.time >= start && m.time <= end) {
        score += m.weight || (m.kind === 'missed' ? 1.2 : 1.0);
        count += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestStart = start;
      bestEnd = end;
      bestCount = count;
      bestBarFrom = barIdx + 1;
      bestBarTo = Math.min(totalBars, barIdx + barsPerWindow);
    }
  }

  if (bestCount <= 0) return null;

  // Give a 1-beat musical lead-in so the player isn't ambushed on the first note
  const leadStart = Math.max(0, Number((bestStart - beatSec * 0.5).toFixed(2)));
  const paddedEnd = Math.min(durationSec, Number((bestEnd + beatSec * 0.5).toFixed(2)));

  return {
    a: leadStart,
    b: Math.max(leadStart + 1.0, paddedEnd),
    mistakeCount: bestCount,
    barFrom: bestBarFrom,
    barTo: bestBarTo,
    recommendedTempo: 0.7,
  };
}

/**
 * Evaluate one completed A-B loop pass for Dynamic Difficulty Adjustment (Auto-Tempo Flow).
 */
export function evaluateLoopDdaStep({
  currentTempo = 0.7,
  hits = 0,
  missed = 0,
  wrong = 0,
  targetTempo = 1.0,
}) {
  const total = hits + missed + wrong * 0.5;
  if (hits + missed + wrong < 2) {
    return {
      action: 'hold',
      nextTempo: currentTempo,
      accuracyPct: 100,
      reachedTarget: false,
      message: 'Zagraj fragment w pętli, aby uruchomić automatyczne tempo Flow.',
    };
  }

  const accuracyPct = Math.round((hits / Math.max(1, total)) * 100);
  const roundedCur = Math.round(currentTempo * 20) / 20;

  if (accuracyPct >= 95 && hits >= 3) {
    const nextTempo = Math.min(DDA_MAX_TEMPO, Number((roundedCur + DDA_STEP).toFixed(2)));
    const reachedTarget = roundedCur < targetTempo && nextTempo >= targetTempo;
    const pct = Math.round(nextTempo * 100);
    return {
      action: nextTempo > roundedCur ? 'ramp_up' : 'mastered',
      nextTempo,
      accuracyPct,
      reachedTarget,
      message:
        nextTempo > roundedCur
          ? `Czyste przejście (${accuracyPct}%)! Flow DDA podnosi tempo → ${pct}%`
          : `Mistrzowskie przejście (${accuracyPct}%) przy maksymalnym tempie ${pct}%!`,
    };
  }

  if (accuracyPct < 75) {
    const nextTempo = Math.max(DDA_MIN_TEMPO, Number((roundedCur - DDA_STEP).toFixed(2)));
    const pct = Math.round(nextTempo * 100);
    return {
      action: nextTempo < roundedCur ? 'ease_down' : 'hold',
      nextTempo,
      accuracyPct,
      reachedTarget: false,
      message:
        nextTempo < roundedCur
          ? `Trafność ${accuracyPct}% — Flow DDA zwalnia do ${pct}%, żeby spokojnie ułożyć palce.`
          : `Trafność ${accuracyPct}% — pozostań na ${pct}%, skup się na równym rytmie.`,
    };
  }

  return {
    action: 'hold',
    nextTempo: roundedCur,
    accuracyPct,
    reachedTarget: false,
    message: `Dobrze (${accuracyPct}%) — jeszcze jedno czyste przejście (≥95%) podniesie tempo o +5%!`,
  };
}

/**
 * Bucket mistake timestamps into deduplicated percentage positions [0..100] for timeline error ticks.
 */
export function bucketMistakesForTimeline(mistakes = [], durationSec = 1) {
  if (!mistakes.length || !(durationSec > 0)) return [];
  const seen = new Set();
  const marks = [];
  for (const m of mistakes) {
    const pct = Math.max(0, Math.min(100, Math.round((m.time / durationSec) * 100)));
    if (!seen.has(pct)) {
      seen.add(pct);
      marks.push({ pct, kind: m.kind || 'missed' });
    }
  }
  return marks;
}
