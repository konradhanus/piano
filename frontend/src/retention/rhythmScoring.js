/**
 * Rhythm-Game Dopamine Loop Engine:
 *  - osu!lazer ScoreV2 (comboProgress + Accuracy^5 * accuracyProgress + Fever bonus)
 *  - StepMania millisecond timing windows (IDEALNIE / ŚWIETNIE / WCZEŚNIE / PÓŹNO)
 *  - Fever / Overdrive multiplier tiers (x2 / x3 / x4)
 *  - SS / S / A / B / C rank grading & Near-Miss motivational hooks
 *  - Live Personal Best (PB) Ghost Delta calculation
 *  - Zero-dependency High-FPS Canvas Confetti celebration
 *
 * References:
 *  - ppy/osu OsuScoreProcessor.cs (https://github.com/ppy/osu)
 *  - stepmania/stepmania timing windows (https://github.com/stepmania/stepmania)
 *  - catdad/canvas-confetti (https://github.com/catdad/canvas-confetti)
 */

export const TIMING_WINDOWS = Object.freeze({
  marvelousMs: 55,
  perfectMs: 115,
  goodMs: 210,
  okMs: 290,
});

/**
 * Evaluate millisecond timing delta (playerTime - noteStart) in Rhythm mode.
 */
export function judgeTimingOffset(deltaSec, mode = 'rhythm') {
  if (mode === 'wait') {
    return { tier: 'marvelous', label: 'IDEALNIE', weight: 1.0, color: '#78c996', earlyLate: '' };
  }
  const absMs = Math.abs(deltaSec * 1000);
  const earlyLate = deltaSec < -0.075 ? 'WCZEŚNIE' : deltaSec > 0.075 ? 'PÓŹNO' : '';

  if (absMs <= TIMING_WINDOWS.marvelousMs) {
    return { tier: 'marvelous', label: 'IDEALNIE', weight: 1.0, color: '#78c996', earlyLate: '' };
  }
  if (absMs <= TIMING_WINDOWS.perfectMs) {
    return { tier: 'perfect', label: 'ŚWIETNIE', weight: 0.9, color: '#9de0b5', earlyLate };
  }
  if (absMs <= TIMING_WINDOWS.goodMs) {
    return {
      tier: 'good',
      label: earlyLate || 'DOBRZE',
      weight: 0.65,
      color: '#e2b47c',
      earlyLate,
    };
  }
  return {
    tier: 'ok',
    label: earlyLate || 'SŁABO',
    weight: 0.35,
    color: '#e09665',
    earlyLate,
  };
}

/**
 * Compute Fever / Overdrive multiplier state from current consecutive hit streak.
 */
export function getFeverState(streak = 0) {
  if (streak >= 50) {
    return { tier: 3, multiplier: 4, label: 'OVERDRIVE ×4', accent: '#ffd166', glow: 1.0 };
  }
  if (streak >= 25) {
    return { tier: 2, multiplier: 3, label: 'FEVER ×3', accent: '#f4b860', glow: 0.72 };
  }
  if (streak >= 12) {
    return { tier: 1, multiplier: 2, label: 'SERIA ×2', accent: '#78c996', glow: 0.35 };
  }
  return { tier: 0, multiplier: 1, label: '', accent: '#e2b47c', glow: 0 };
}

/**
 * osu!lazer standardized ScoreV2 formula:
 *   Total = (500,000 * comboProgress + 500,000 * Accuracy^5 * accuracyProgress + feverBonus) * tempoMod
 */
export function computeScoreV2({
  hits = 0,
  missed = 0,
  wrong = 0,
  totalTarget = 1,
  weightedHitSum = null,
  comboWeightSum = 0,
  feverBonus = 0,
  tempoScale = 1.0,
}) {
  const N = Math.max(1, totalTarget);
  const maxComboWeight = (N * (N + 1)) / 2;
  const comboProgress = Math.min(1, Math.max(0, comboWeightSum / Math.max(1, maxComboWeight)));

  const effectiveWeightSum = weightedHitSum !== null ? weightedHitSum : hits;
  const attempted = Math.max(1, hits + missed + wrong * 0.5);
  const accuracyRatio = Math.min(1, Math.max(0, effectiveWeightSum / attempted));
  const accuracyProgress = Math.min(1, Math.max(0, hits / N));

  const baseComboPart = 500_000 * comboProgress;
  const baseAccPart = 500_000 * Math.pow(accuracyRatio, 5) * accuracyProgress;
  const tempoMod = Math.max(0.75, Math.min(1.15, 0.65 + 0.35 * (tempoScale || 1.0)));

  const totalScore = Math.round((baseComboPart + baseAccPart + Math.max(0, feverBonus)) * tempoMod);

  return {
    score: totalScore,
    accuracyPct: Math.round(accuracyRatio * 100),
    comboProgress,
    accuracyRatio,
    tempoMod: Number(tempoMod.toFixed(2)),
  };
}

/**
 * Canonical rank scale from weakest (C) to highest (SS) with plain-Polish explanations.
 */
export const GRADE_SCALE = Object.freeze([
  {
    grade: 'C',
    verdict: 'Do poćwiczenia',
    label: 'Rozgrzewka',
    meaning: 'Dobry początek (<76%) — poćwicz trudniejsze takty nieco wolniej',
    shortRange: '<76%',
    tone: 'muted',
    color: '#c4a79b',
    rank: 1,
  },
  {
    grade: 'B',
    verdict: 'Dobrze',
    label: 'Dobra baza',
    meaning: 'Solidne wykonanie (76–87%) — już blisko pełnej płynności',
    shortRange: '76–87%',
    tone: 'steel',
    color: '#72b5c4',
    rank: 2,
  },
  {
    grade: 'A',
    verdict: 'Świetnie!',
    label: 'Świetna płynność',
    meaning: 'Bardzo dobry wynik (88%+) — wysoka precyzja, o krok od rangi S',
    shortRange: '88–94%',
    tone: 'sage',
    color: '#78c996',
    rank: 3,
  },
  {
    grade: 'S',
    verdict: 'Mistrzowsko!',
    label: 'Mistrzowskie wykonanie',
    meaning: 'Poziom koncertowy (95%+ i najwyżej 1 drobna pomyłka)',
    shortRange: '95%+',
    tone: 'brass',
    color: '#f5c77e',
    rank: 4,
  },
  {
    grade: 'SS',
    verdict: 'Perfekcyjnie!',
    label: 'Perfekcja (Full Combo)',
    meaning: 'Najwyższa możliwa ocena — 99–100% bez ani jednej pomyłki',
    shortRange: '99%+ FC',
    tone: 'gold',
    color: '#ffe082',
    rank: 5,
  },
]);

export function getGradeDetails(grade) {
  return GRADE_SCALE.find((item) => item.grade === grade) || GRADE_SCALE[0];
}

/**
 * Assign classic rhythm-game rank SS / S / A / B / C with human-readable Polish verdict.
 */
export function evaluateGrade({ accuracyPct = 0, missed = 0, wrong = 0, hits = 0, totalTarget = 1 }) {
  const fullCombo = hits >= totalTarget && missed === 0 && wrong === 0;
  if (accuracyPct >= 99 && fullCombo) {
    return { ...getGradeDetails('SS'), fullCombo: true };
  }
  if (accuracyPct >= 95 && missed <= 1 && wrong <= 1) {
    return { ...getGradeDetails('S'), fullCombo };
  }
  if (accuracyPct >= 88) {
    return { ...getGradeDetails('A'), fullCombo };
  }
  if (accuracyPct >= 76) {
    return { ...getGradeDetails('B'), fullCombo: false };
  }
  return { ...getGradeDetails('C'), fullCombo: false };
}

/**
 * Compute live delta vs user's Personal Best ghost at the current point in the song.
 */
export function computePbDelta(currentScore, bestScore, processedNotes, totalTarget) {
  if (!bestScore || bestScore <= 0 || !totalTarget || processedNotes < 3) {
    return null;
  }
  const progress = Math.min(1, Math.max(0.02, processedNotes / totalTarget));
  const expectedGhost = Math.round(bestScore * progress);
  const delta = Math.round(currentScore - expectedGhost);
  return {
    delta,
    ahead: delta >= 0,
    expectedGhost,
    formatted: `${delta >= 0 ? '+' : ''}${delta.toLocaleString('pl-PL')}`,
  };
}

/**
 * Generate a concrete Near-Miss or Peak-End motivational message for the completion overlay.
 */
export function getNearMissMessage({
  accuracyPct,
  grade,
  fullCombo,
  isNewPb,
  scoreDelta,
  missed,
  wrong,
  remainingDailySec,
}) {
  if (grade === 'SS' || fullCombo) {
    return isNewPb && scoreDelta > 0
      ? `PEŁNE COMBO i nowy rekord (+${scoreDelta.toLocaleString('pl-PL')} pkt)! Czysta magia.`
      : 'PEŁNE COMBO — ani jednej pomyłki od pierwszej do ostatniej nuty!';
  }
  if (isNewPb && scoreDelta > 0) {
    return `Nowy rekord osobisty (+${scoreDelta.toLocaleString('pl-PL')} pkt)! Czujesz ten postęp?`;
  }
  if (grade === 'A' && accuracyPct >= 92) {
    const gap = Math.max(1, 95 - accuracyPct);
    return `O włos od rangi S! Brakowało tylko ${gap}% celności — spróbuj jeszcze raz, póki ręce są rozgrzane.`;
  }
  if (missed + wrong <= 3 && missed + wrong > 0) {
    return `Zaledwie ${missed + wrong} ${missed + wrong === 1 ? 'drobny błąd dzielił' : 'drobne błędy dzieliły'} Cię od Pełnego Combo!`;
  }
  if (remainingDailySec > 0 && remainingDailySec <= 180) {
    const mins = Math.ceil(remainingDailySec / 60);
    return `Świetnie! Jeszcze ok. ${mins} min gry i dzisiejszy cel nawyku będzie zaliczony.`;
  }
  if (accuracyPct >= 88) {
    return 'Świetna płynność! Spróbuj podnieść tempo o +5% lub wejść w tryb W rytmie.';
  }
  return 'Dobra rozgrzewka! Użyj przycisku „Przećwicz trudny fragment”, aby opanować najtrudniejsze takty w 2 minuty.';
}

/**
 * Lightweight, zero-dependency Canvas Confetti burst (inspired by catdad/canvas-confetti).
 * Safe no-op in headless/Node environments.
 */
export function launchConfetti({ count = 90, durationMs = 2400 } = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
  document.body.appendChild(canvas);

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const colors = ['#e2b47c', '#ffd166', '#78c996', '#72b5c4', '#f5d8b2', '#ff7b6b'];
  const particles = Array.from({ length: count }, (_, i) => {
    const fromLeft = i % 2 === 0;
    const angle = fromLeft ? -Math.PI / 3 + (Math.random() - 0.5) * 0.7 : (-2 * Math.PI) / 3 + (Math.random() - 0.5) * 0.7;
    const speed = 7 + Math.random() * 11;
    return {
      x: fromLeft ? w * 0.18 : w * 0.82,
      y: h * 0.72,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      w: 6 + Math.random() * 6,
      h: 3 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.24,
      color: colors[i % colors.length],
    };
  });

  const startTs = performance.now();
  const frame = (now) => {
    const elapsed = now - startTs;
    if (elapsed >= durationMs) {
      canvas.remove();
      return;
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    const fade = elapsed > durationMs * 0.7 ? Math.max(0, 1 - (elapsed - durationMs * 0.7) / (durationMs * 0.3)) : 1;

    for (const pt of particles) {
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.28; // gravity
      pt.vx *= 0.985;
      pt.rot += pt.vrot;

      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = pt.color;
      ctx.fillRect(-pt.w / 2, -pt.h / 2, pt.w, pt.h);
      ctx.restore();
    }
    ctx.restore();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
