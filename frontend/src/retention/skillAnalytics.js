/**
 * Skill Level Profiling, Per-Tier Progress Analytics & Trend Detection Engine.
 *
 * Powers:
 *  - Pianist skill tier estimation (1.0 .. 5.0) from weighted attempt history, tempo, course & Glicko-2
 *  - Per-(song, tier) trend analysis (delta vs previous, linear regression slope, SMA-3 / SMA-5)
 *  - Contextual "Jak ostatnio poszło?" hints and readiness recommendations (level up / stay / step down)
 *  - Global multi-session progress series & period-over-period comparisons for SVG charts
 *  - Automatic backward-compatible legacy migration from flat `progress.songScores[songId]`
 */

import { clampTier, getTierMeta, makeArrangementKey } from '../data/arrangementEngine.js';

const DAY_MS = 86_400_000;
const HALF_LIFE_DAYS = 30;
const GRADE_RANK = { C: 1, B: 2, A: 3, S: 4, SS: 5 };
const MONTHS_SHORT_PL = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];

export const PIANIST_SKILL_LEVELS = Object.freeze([
  { min: 1.0, max: 1.6, label: 'Początkujący', tier: 1, hint: 'Skup się na czystej melodii i spokojnym basie (poziomy 1–2).' },
  { min: 1.6, max: 2.5, label: 'Rozwijający się', tier: 2, hint: 'Dobry moment na płynne łączenie obu rąk i pełniejsze fragmenty.' },
  { min: 2.5, max: 3.4, label: 'Średniozaawansowany', tier: 3, hint: 'Gotowy na rozszerzone formy, dwudźwięki i pełny akompaniament.' },
  { min: 3.4, max: 4.3, label: 'Zaawansowany', tier: 4, hint: 'Możesz śmiało sięgać po pełne utwory w oryginalnym tempie.' },
  { min: 4.3, max: 5.1, label: 'Poziom koncertowy', tier: 5, hint: 'Pełne wersje mistrzowskie, oktawy i repertuar koncertowy są w Twoim zasięgu.' },
]);

export function getSkillLevelInfo(skillTier = 1.5) {
  const v = Math.max(1, Math.min(5, Number(skillTier) || 1.5));
  return PIANIST_SKILL_LEVELS.find((l) => v >= l.min && v < l.max) || PIANIST_SKILL_LEVELS[0];
}

/**
 * Tempo-adjusted mastery score (0..105) so playing 88% at 100% tempo outranks 92% at 60% tempo.
 */
export function computeEffectiveMastery(accuracy = 0, tempoScale = 1.0) {
  const acc = Math.max(0, Math.min(100, Number(accuracy) || 0));
  const t = Math.max(0.35, Math.min(1.4, Number(tempoScale) || 1.0));
  const factor = Math.max(0.55, Math.min(1.05, 0.55 + 0.45 * t));
  return Math.round(acc * factor);
}

/**
 * Read per-tier summary score for `(songId, tier)` with graceful legacy migration
 * from flat `progress.songScores[songId]` onto `defaultTier` when no tiered scores exist yet.
 */
export function getArrangementScore(progress, songId, tier, defaultTier = 2) {
  if (!progress || !songId) return null;
  const t = clampTier(tier);
  const arrScores = progress.arrangementScores || {};
  const direct = arrScores[makeArrangementKey(songId, t)];
  if (direct) return direct;

  // Legacy migration: if user has NO tiered entries for this song yet, map legacy flat score to defaultTier
  const prefix = `${songId}::t`;
  const hasAnyTiered = Object.keys(arrScores).some((k) => k.startsWith(prefix));
  if (!hasAnyTiered && t === clampTier(defaultTier)) {
    const legacy = progress.songScores?.[songId];
    if (legacy && legacy.plays > 0) {
      return {
        songId,
        tier: t,
        bestAccuracy: legacy.bestAccuracy || 0,
        bestScore: legacy.bestScore || 0,
        bestGrade: legacy.bestGrade || 'C',
        bestTempoScale: 1.0,
        bestEffectiveScore: legacy.bestScore || 0,
        maxStreak: legacy.maxStreak || 0,
        stars: legacy.stars || 0,
        plays: legacy.plays || 0,
        fullCombos: legacy.fullCombos || 0,
        lastAccuracy: legacy.lastAccuracy ?? legacy.bestAccuracy ?? 0,
        lastScore: legacy.lastScore ?? legacy.bestScore ?? 0,
        lastGrade: legacy.lastGrade ?? legacy.bestGrade ?? 'C',
        lastTempoScale: 1.0,
        lastMode: 'wait',
        lastPlayedAt: legacy.lastPlayedAt || null,
        isLegacyMigrated: true,
      };
    }
  }
  return null;
}

export function classifyTierStatus(scoreObj) {
  if (!scoreObj || !(scoreObj.plays > 0)) return 'unplayed';
  const gradeRank = GRADE_RANK[scoreObj.bestGrade] || 0;
  const tempo = scoreObj.bestTempoScale ?? 1.0;
  if (gradeRank >= 4 || (scoreObj.bestAccuracy >= 94 && tempo >= 0.95) || scoreObj.masteredAt) {
    return 'mastered';
  }
  if (scoreObj.bestAccuracy >= 85 && tempo >= 0.85) {
    return 'passed';
  }
  return 'in_progress';
}

export function getSongTierStatusMap(progress, songId, defaultTier = 2) {
  const map = {};
  for (let t = 1; t <= 5; t++) {
    const scoreObj = getArrangementScore(progress, songId, t, defaultTier);
    map[t] = {
      tier: t,
      status: classifyTierStatus(scoreObj),
      score: scoreObj,
    };
  }
  return map;
}

export function getHighestMasteredTier(progress, songId, defaultTier = 2) {
  let highest = 0;
  for (let t = 1; t <= 5; t++) {
    const sc = getArrangementScore(progress, songId, t, defaultTier);
    const st = classifyTierStatus(sc);
    if (st === 'mastered' || (st === 'passed' && (sc?.bestAccuracy || 0) >= 90 && (sc?.bestTempoScale ?? 1) >= 0.9)) {
      highest = t;
    }
  }
  return highest;
}

export function formatRelativeDatePl(ts, nowMs = Date.now()) {
  if (!ts || !Number.isFinite(ts)) return '';
  const diffMs = Math.max(0, nowMs - ts);
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 2) return 'przed chwilą';
  if (mins < 60) return `${mins} min temu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 6) return `${hrs} godz. temu`;

  const dNow = new Date(nowMs);
  const dThen = new Date(ts);
  const startNow = new Date(dNow.getFullYear(), dNow.getMonth(), dNow.getDate()).getTime();
  const startThen = new Date(dThen.getFullYear(), dThen.getMonth(), dThen.getDate()).getTime();
  const dayDiff = Math.round((startNow - startThen) / DAY_MS);

  if (dayDiff === 0) return 'dzisiaj';
  if (dayDiff === 1) return 'wczoraj';
  if (dayDiff < 7) return `${dayDiff} dni temu`;
  if (dayDiff < 28) {
    const weeks = Math.floor(dayDiff / 7);
    return weeks === 1 ? 'tydzień temu' : `${weeks} tyg. temu`;
  }
  return `${dThen.getDate()} ${MONTHS_SHORT_PL[dThen.getMonth()]}`;
}

export function formatShortChartDate(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return `${d.getDate()} ${MONTHS_SHORT_PL[d.getMonth()]}`;
}

function linearSlope(values = []) {
  const n = values.length;
  if (n < 2) return 0;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumXX += i * i;
  }
  const denom = n * sumXX - sumX * sumX;
  if (denom === 0) return 0;
  return (n * sumXY - sumX * sumY) / denom;
}

function avg(arr = []) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function formatSigned(num, suffix = '') {
  if (num === null || num === undefined || !Number.isFinite(num)) return '';
  const rounded = Math.round(num * 10) / 10;
  if (rounded === 0) return `0${suffix}`;
  const str = String(Math.abs(rounded)).replace('.', ',');
  return `${rounded > 0 ? '+' : '−'}${str}${suffix}`;
}

/**
 * Analyze all attempts for a specific `(songId, tier)` to drive charts, deltas,
 * "jak ostatnio poszło?" hints, and level-up / step-down suggestions.
 */
export function analyzeTierProgress(attempts = [], songId, tier, progress = null, defaultTier = 2, nowMs = Date.now()) {
  const t = clampTier(tier);
  const filtered = (attempts || [])
    .filter((a) => a && a.songId === songId && clampTier(a.tier ?? defaultTier) === t)
    .slice()
    .sort((a, b) => (a.ts || 0) - (b.ts || 0));

  const series = filtered.map((a, idx) => {
    const tempoScale = Number(a.tempoScale ?? 1.0);
    const acc = Math.round(Number(a.accuracy) || 0);
    const eff = computeEffectiveMastery(acc, tempoScale);
    return {
      idx: idx + 1,
      id: a.id || `${songId}-${t}-${idx}`,
      ts: a.ts || 0,
      dateLabel: formatShortChartDate(a.ts),
      accuracy: acc,
      score: Math.round(Number(a.score) || 0),
      tempoPct: Math.round(tempoScale * 100),
      tempoScale,
      effectiveMastery: eff,
      grade: a.grade || 'C',
      stars: a.stars || 0,
      maxStreak: a.maxStreak || 0,
      mode: a.mode || 'wait',
      handMode: a.handMode || 'both',
      fullCombo: Boolean(a.fullCombo),
      weakSpotBar: a.weakSpotBar ?? null,
    };
  });

  // Compute 3-point & 5-point moving average on accuracy
  for (let i = 0; i < series.length; i++) {
    const w3 = series.slice(Math.max(0, i - 2), i + 1).map((x) => x.accuracy);
    const w5 = series.slice(Math.max(0, i - 4), i + 1).map((x) => x.accuracy);
    series[i].ma3 = Math.round(avg(w3) * 10) / 10;
    series[i].ma5 = Math.round(avg(w5) * 10) / 10;
  }

  const scoreSummary = getArrangementScore(progress, songId, t, defaultTier);
  const count = series.length;
  const latest = count > 0 ? series[count - 1] : null;
  const previous = count > 1 ? series[count - 2] : null;

  const best = series.reduce((mx, item) => {
    if (!mx) return item;
    if (item.score > mx.score) return item;
    if (item.score === mx.score && item.accuracy > mx.accuracy) return item;
    return mx;
  }, null);

  const accuracyDelta = latest && previous ? latest.accuracy - previous.accuracy : null;
  const scoreDelta = latest && previous ? latest.score - previous.score : null;
  const tempoDeltaPct = latest && previous ? latest.tempoPct - previous.tempoPct : null;
  const effectiveDelta = latest && previous ? latest.effectiveMastery - previous.effectiveMastery : null;

  const recentEff = series.slice(-10).map((x) => x.effectiveMastery);
  const slope = Number(linearSlope(recentEff).toFixed(2));
  const recentAvg3 = count > 0 ? Math.round(avg(series.slice(-3).map((x) => x.accuracy)) * 10) / 10 : null;
  const recentAvg5 = count > 0 ? Math.round(avg(series.slice(-5).map((x) => x.accuracy)) * 10) / 10 : null;

  let trend = 'new';
  let trendLabel = 'Brak jeszcze zagrań';
  let trendShort = 'Nowy';

  if (count === 0 && scoreSummary?.plays > 0) {
    trend = 'steady';
    trendLabel = 'Zapisany wynik historyczny';
    trendShort = `${scoreSummary.bestAccuracy}%`;
  } else if (count === 1) {
    trend = 'new';
    trendLabel = 'Pierwsze zapisane podejście';
    trendShort = '1. próba';
  } else if (count >= 2) {
    const signal = count >= 4 ? slope * 1.4 + (effectiveDelta || 0) * 0.35 : effectiveDelta || 0;
    if (signal >= 2.2) {
      trend = 'improving';
      trendLabel = 'Progres rośnie';
      trendShort = `↑ ${formatSigned(accuracyDelta, '%')}`;
    } else if (signal <= -2.2) {
      trend = 'declining';
      trendLabel = 'Lekki spadek formy';
      trendShort = `↓ ${formatSigned(accuracyDelta, '%')}`;
    } else {
      trend = 'steady';
      trendLabel = 'Stabilny poziom';
      trendShort = accuracyDelta === 0 ? '→ bez zmian' : `→ ${formatSigned(accuracyDelta, '%')}`;
    }
  }

  // Build crisp Polish "jak ostatnio poszło" hint
  let lastRunHint = 'Ten poziom nie był jeszcze grany.';
  if (latest) {
    const when = formatRelativeDatePl(latest.ts, nowMs);
    const tempoTxt = latest.tempoPct !== 100 ? ` w ${latest.tempoPct}% tempa` : '';
    if (previous) {
      const deltaPart =
        accuracyDelta > 0
          ? ` (+${accuracyDelta}% vs poprzednio — lepiej)`
          : accuracyDelta < 0
          ? tempoDeltaPct > 0
            ? ` (${accuracyDelta}%, ale w szybszym tempie +${tempoDeltaPct}%)`
            : ` (${accuracyDelta}% vs poprzednio)`
          : tempoDeltaPct > 0
          ? ` (taka sama trafność, ale +${tempoDeltaPct}% tempa)`
          : ' (taki sam wynik jak poprzednio)';
      lastRunHint = `Ostatnio${when ? ` (${when})` : ''}: ${latest.grade} · ${latest.accuracy}%${tempoTxt}${deltaPart}.`;
    } else {
      lastRunHint = `Pierwsza próba${when ? ` (${when})` : ''}: ${latest.grade} · ${latest.accuracy}%${tempoTxt}.`;
    }
  } else if (scoreSummary?.plays > 0) {
    const when = formatRelativeDatePl(scoreSummary.lastPlayedAt, nowMs);
    lastRunHint = `Najlepszy zapisany wynik${when ? ` (${when})` : ''}: ${scoreSummary.bestGrade} · ${scoreSummary.bestAccuracy}% (${scoreSummary.plays}×).`;
  }

  // Readiness recommendation
  let readiness = { action: 'stay', targetTier: t, reason: 'Utrwalaj płynność na tym poziomie.' };
  const lastTwo = series.slice(-2);
  const effectiveBestAcc = Math.max(latest?.accuracy || 0, scoreSummary?.bestAccuracy || 0);
  const effectiveBestTempo = Math.max(latest?.tempoScale || 0, scoreSummary?.bestTempoScale || 0);

  if (t < 5 && (effectiveBestAcc >= 92 && effectiveBestTempo >= 0.95)) {
    const nextMeta = getTierMeta(t + 1);
    readiness = {
      action: 'level_up',
      targetTier: t + 1,
      reason: `Opanowano poziom ${t} — czas na poziom ${t + 1}: ${nextMeta.label} (${nextMeta.defaultScopeLabel}).`,
    };
  } else if (t > 1 && lastTwo.length === 2 && lastTwo.every((x) => x.accuracy < 68)) {
    const prevMeta = getTierMeta(t - 1);
    readiness = {
      action: 'step_down',
      targetTier: t - 1,
      reason: `Dwie ostatnie próby poniżej 68% — spróbuj poziom ${t - 1} (${prevMeta.label}) lub tempo 75%.`,
    };
  } else if (latest && latest.accuracy < 72 && latest.tempoPct >= 95) {
    readiness = {
      action: 'slow_down',
      targetTier: t,
      reason: 'Zwolnij tempo do 75–80% i przećwicz trudniejsze takty w pętli.',
    };
  } else if (latest && latest.accuracy >= 88 && latest.tempoPct < 95) {
    readiness = {
      action: 'speed_up',
      targetTier: t,
      reason: `Świetna trafność w ${latest.tempoPct}% tempa — podnieś tempo o +5% lub +10%.`,
    };
  }

  return {
    songId,
    tier: t,
    count,
    series,
    latest,
    previous,
    best,
    scoreSummary,
    accuracyDelta,
    scoreDelta,
    tempoDeltaPct,
    effectiveDelta,
    movingAvg3: recentAvg3,
    movingAvg5: recentAvg5,
    slope,
    trend,
    trendLabel,
    trendShort,
    lastRunHint,
    readiness,
  };
}

/**
 * Compute holistic pianist skill profile (1.0 .. 5.0) + overall trend & repertoire coverage.
 */
export function computePianistProfile({
  songs = [],
  progress = {},
  attempts = [],
  glickoRating = 1200,
  completedLessons = null,
  nowMs = Date.now(),
} = {}) {
  const lessonsMap = completedLessons || progress?.completedLessons || {};
  const arrScores = progress?.arrangementScores || {};
  const sortedAttempts = (attempts || []).slice().sort((a, b) => (a.ts || 0) - (b.ts || 0));

  // 1. Exponentially time-decayed weighted skill estimate from attempt history
  let weightedSum = 0;
  let weightTotal = 0;

  for (const a of sortedAttempts) {
    const t = clampTier(a.tier || 2);
    const eff = computeEffectiveMastery(a.accuracy || 0, a.tempoScale ?? 1.0);
    const shift = eff >= 94 ? 0.65 : eff >= 88 ? 0.32 : eff >= 78 ? 0.0 : eff >= 68 ? -0.32 : -0.65;
    const ageDays = Math.max(0, (nowMs - (a.ts || nowMs)) / DAY_MS);
    const decay = Math.exp(-ageDays / HALF_LIFE_DAYS);
    const weight = decay * (0.75 + 0.12 * t);
    weightedSum += (t + shift) * weight;
    weightTotal += weight;
  }

  // Fallback to aggregate song/arrangement scores if attempt history is empty (legacy users)
  if (weightTotal === 0) {
    const curated = songs.filter((s) => !s.source || s.source === 'curated');
    for (const s of curated) {
      for (let t = 1; t <= 5; t++) {
        const sc = getArrangementScore(progress, s.id, t, s.defaultTier || s.difficulty || 2);
        if (!sc || !sc.plays) continue;
        const eff = computeEffectiveMastery(sc.bestAccuracy || 0, sc.bestTempoScale ?? 1.0);
        const shift = eff >= 94 ? 0.6 : eff >= 88 ? 0.25 : eff >= 78 ? 0 : -0.3;
        const w = Math.min(3, sc.plays);
        weightedSum += (t + shift) * w;
        weightTotal += w;
      }
    }
  }

  // 2. Glicko-2 contribution mapped to [1.0, 5.0]
  const glickoTier = Math.max(1, Math.min(5, 1 + ((glickoRating || 1200) - 900) / 300));

  // 3. Conservatory course completion bonus (up to +1.2 tier signal across 80 lessons)
  const completedLessonCount = Object.keys(lessonsMap).length;
  const courseTier = Math.min(4.6, 1.0 + completedLessonCount / 22);

  let skillTier;
  if (weightTotal === 0) {
    skillTier = completedLessonCount > 0 ? Math.min(3.5, glickoTier * 0.45 + courseTier * 0.55) : Math.min(2.1, glickoTier);
  } else {
    const historyTier = weightedSum / weightTotal;
    const histWeight = Math.min(0.76, 0.42 + weightTotal * 0.04);
    const rem = 1 - histWeight;
    skillTier = historyTier * histWeight + glickoTier * (rem * 0.65) + courseTier * (rem * 0.35);
  }
  skillTier = Number(Math.max(1.0, Math.min(5.0, skillTier)).toFixed(2));
  const recommendedTier = clampTier(Math.round(skillTier));
  const levelInfo = getSkillLevelInfo(skillTier);

  // 4. Mastery coverage counts across curated songs & all 5 tiers
  const masteredByTier = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const playedByTier = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const playedSongIds = new Set();
  const curated = songs.filter((s) => !s.source || s.source === 'curated');
  let masteredArrangementsCount = 0;

  for (const s of curated) {
    const defT = s.defaultTier || s.difficulty || 2;
    for (let t = 1; t <= 5; t++) {
      const sc = getArrangementScore(progress, s.id, t, defT);
      if (sc && sc.plays > 0) {
        playedByTier[t] += 1;
        playedSongIds.add(s.id);
        const st = classifyTierStatus(sc);
        if (st === 'mastered' || st === 'passed') {
          masteredByTier[t] += 1;
          masteredArrangementsCount += 1;
        }
      }
    }
  }

  // 5. Recent form comparison (last 5 attempts vs previous 5 attempts)
  const last5 = sortedAttempts.slice(-5);
  const prev5 = sortedAttempts.slice(-10, -5);
  let recentTrend = { direction: 'new', label: 'Zagraj kilka utworów, aby zobaczyć trend', delta: null, currentAvg: null, previousAvg: null };
  if (last5.length >= 2) {
    const curAvg = Number(avg(last5.map((a) => computeEffectiveMastery(a.accuracy, a.tempoScale))).toFixed(1));
    const curAccAvg = Number(avg(last5.map((a) => a.accuracy || 0)).toFixed(1));
    if (prev5.length >= 2) {
      const pAvg = Number(avg(prev5.map((a) => computeEffectiveMastery(a.accuracy, a.tempoScale))).toFixed(1));
      const pAccAvg = Number(avg(prev5.map((a) => a.accuracy || 0)).toFixed(1));
      const delta = Number((curAccAvg - pAccAvg).toFixed(1));
      const effDelta = curAvg - pAvg;
      const direction = effDelta >= 2.0 ? 'improving' : effDelta <= -2.0 ? 'declining' : 'steady';
      const label =
        direction === 'improving'
          ? `Progres rośnie (${formatSigned(delta, '%')} vs poprzednie 5 prób)`
          : direction === 'declining'
          ? `Lekki spadek (${formatSigned(delta, '%')} vs poprzednie 5 prób)`
          : `Stabilna forma (${formatSigned(delta, '%')} vs poprzednie 5 prób)`;
      recentTrend = { direction, label, delta, currentAvg: curAccAvg, previousAvg: pAccAvg };
    } else {
      recentTrend = { direction: 'steady', label: `Średnia z ostatnich ${last5.length} prób: ${curAccAvg}%`, delta: null, currentAvg: curAccAvg, previousAvg: null };
    }
  }

  // 6. Weekly comparison (last 7 days vs 7–14 days ago)
  const thisWeek = sortedAttempts.filter((a) => nowMs - (a.ts || 0) <= 7 * DAY_MS);
  const prevWeek = sortedAttempts.filter((a) => {
    const age = nowMs - (a.ts || 0);
    return age > 7 * DAY_MS && age <= 14 * DAY_MS;
  });
  const thisWeekAvg = thisWeek.length ? Number(avg(thisWeek.map((a) => a.accuracy || 0)).toFixed(1)) : null;
  const prevWeekAvg = prevWeek.length ? Number(avg(prevWeek.map((a) => a.accuracy || 0)).toFixed(1)) : null;

  return {
    skillTier,
    recommendedTier,
    rankLabel: levelInfo.label,
    rankHint: levelInfo.hint,
    totalSongs: curated.length,
    totalArrangements: curated.length * 5,
    totalAttempts: sortedAttempts.length,
    trackedTierEntries: Object.keys(arrScores).length,
    playedSongsCount: playedSongIds.size,
    masteredArrangementsCount,
    masteredMasterTierCount: masteredByTier[5],
    masteredByTier,
    playedByTier,
    recentTrend,
    weeklyComparison: {
      thisWeekCount: thisWeek.length,
      prevWeekCount: prevWeek.length,
      thisWeekAvg,
      prevWeekAvg,
      delta: thisWeekAvg !== null && prevWeekAvg !== null ? Number((thisWeekAvg - prevWeekAvg).toFixed(1)) : null,
    },
  };
}

/**
 * Recommend the single best difficulty tier (1..5) for a specific song given the pianist's current state.
 */
export function recommendTierForSong(song, { pianistProfile = null, progress = {}, attempts = [], nowMs = Date.now() } = {}) {
  if (!song) return { tier: 2, reason: 'Domyślny poziom', kind: 'skill_match', highestMasteredTier: 0, activeTier: 2 };
  const defT = clampTier(song.defaultTier || song.baseDifficulty || song.difficulty || 2);
  const statusMap = getSongTierStatusMap(progress, song.id, defT);
  const highestMastered = getHighestMasteredTier(progress, song.id, defT);
  const playedTiers = [1, 2, 3, 4, 5].filter((t) => statusMap[t].status !== 'unplayed');

  if (playedTiers.length > 0) {
    // Ready to advance past highest mastered tier?
    if (highestMastered >= 1 && highestMastered < 5) {
      const nextT = highestMastered + 1;
      if (statusMap[nextT].status === 'unplayed') {
        const nextMeta = getTierMeta(nextT);
        return {
          tier: nextT,
          reason: `Opanowano poziom ${highestMastered} — spróbuj ${nextMeta.label} (${nextMeta.defaultScopeLabel})`,
          kind: 'advance',
          highestMasteredTier: highestMastered,
          activeTier: nextT,
        };
      }
    }

    // Check most recently played or highest played tier
    const lastTier = progress?.lastTierBySong?.[song.id];
    const focusTier =
      lastTier && statusMap[lastTier]?.status !== 'unplayed'
        ? clampTier(lastTier)
        : playedTiers[playedTiers.length - 1];
    const analysis = analyzeTierProgress(attempts, song.id, focusTier, progress, defT, nowMs);

    if (analysis.readiness.action === 'step_down') {
      return {
        tier: focusTier - 1,
        reason: `Warto utrwalić poziom ${focusTier - 1} po dwóch trudniejszych próbach`,
        kind: 'step_down',
        highestMasteredTier: highestMastered,
        activeTier: focusTier - 1,
      };
    }

    if (analysis.readiness.action === 'level_up' && focusTier < 5) {
      return {
        tier: focusTier + 1,
        reason: `Gotowy na poziom ${focusTier + 1} (${getTierMeta(focusTier + 1).label})`,
        kind: 'advance',
        highestMasteredTier: highestMastered,
        activeTier: focusTier + 1,
      };
    }

    const lastAcc = analysis.latest?.accuracy ?? statusMap[focusTier].score?.lastAccuracy ?? statusMap[focusTier].score?.bestAccuracy;
    const trendTxt = analysis.trendShort && analysis.count >= 2 ? `, ${analysis.trendShort}` : '';
    return {
      tier: focusTier,
      reason: `Kontynuuj (ostatnio ${lastAcc}%${trendTxt})`,
      kind: 'continue',
      highestMasteredTier: highestMastered,
      activeTier: focusTier,
    };
  }

  // Never played this song: match pianist's global skill tier
  const skill = pianistProfile?.skillTier ?? 1.8;
  const matched = clampTier(Math.round(skill * 0.78 + defT * 0.22));
  const skillStr = Number(skill).toFixed(1).replace('.', ',');
  return {
    tier: matched,
    reason: `Dopasowany do Twojego poziomu (${skillStr}/5)`,
    kind: 'skill_match',
    highestMasteredTier: 0,
    activeTier: matched,
  };
}

/**
 * Build chronological global attempt series for the Progress -> Analytics chart.
 */
export function buildGlobalProgressSeries(attempts = [], { tierFilter = 0, daysFilter = 0, limit = 40, nowMs = Date.now() } = {}) {
  let list = (attempts || []).slice().sort((a, b) => (a.ts || 0) - (b.ts || 0));
  if (tierFilter >= 1 && tierFilter <= 5) {
    list = list.filter((a) => clampTier(a.tier || 2) === tierFilter);
  }
  if (daysFilter > 0) {
    const cutoff = nowMs - daysFilter * DAY_MS;
    list = list.filter((a) => (a.ts || 0) >= cutoff);
  }
  if (limit > 0 && list.length > limit) {
    list = list.slice(-limit);
  }

  return list.map((a, idx) => {
    const acc = Math.round(Number(a.accuracy) || 0);
    const tempoScale = Number(a.tempoScale ?? 1.0);
    const window5 = list.slice(Math.max(0, idx - 4), idx + 1).map((x) => Number(x.accuracy) || 0);
    return {
      idx: idx + 1,
      id: a.id || `g-${idx}`,
      ts: a.ts || 0,
      dateLabel: formatShortChartDate(a.ts),
      songId: a.songId,
      tier: clampTier(a.tier || 2),
      accuracy: acc,
      score: Math.round(Number(a.score) || 0),
      tempoPct: Math.round(tempoScale * 100),
      effectiveMastery: computeEffectiveMastery(acc, tempoScale),
      grade: a.grade || 'C',
      ma5: Math.round(avg(window5) * 10) / 10,
    };
  });
}

/**
 * Build per-song analytics rows for every song the user has played (at least 1 tier or attempt).
 */
export function buildPlayedSongsAnalytics(songs = [], progress = {}, attempts = [], pianistProfile = null, nowMs = Date.now()) {
  const rows = [];
  for (const song of songs) {
    const defT = clampTier(song.defaultTier || song.difficulty || 2);
    const statusMap = getSongTierStatusMap(progress, song.id, defT);
    const playedTiers = [1, 2, 3, 4, 5].filter((t) => statusMap[t].status !== 'unplayed');
    const songAttempts = (attempts || [])
      .filter((a) => a && a.songId === song.id)
      .sort((a, b) => (a.ts || 0) - (b.ts || 0));

    if (playedTiers.length === 0 && songAttempts.length === 0) continue;

    const totalPlays = playedTiers.reduce((sum, t) => sum + (statusMap[t].score?.plays || 0), 0) || songAttempts.length;
    const latestAttempt = songAttempts[songAttempts.length - 1] || null;
    const activeTier = clampTier(latestAttempt?.tier ?? progress?.lastTierBySong?.[song.id] ?? playedTiers[playedTiers.length - 1] ?? defT);
    const analysis = analyzeTierProgress(attempts, song.id, activeTier, progress, defT, nowMs);
    const rec = recommendTierForSong(song, { pianistProfile, progress, attempts, nowMs });
    const lastPlayedAt =
      latestAttempt?.ts ||
      playedTiers.reduce((mx, t) => Math.max(mx, statusMap[t].score?.lastPlayedAt || 0), 0);

    rows.push({
      song,
      activeTier,
      statusMap,
      playedTiers,
      highestMasteredTier: rec.highestMasteredTier,
      totalPlays,
      lastPlayedAt,
      lastPlayedLabel: formatRelativeDatePl(lastPlayedAt, nowMs),
      latestAccuracy: analysis.latest?.accuracy ?? statusMap[activeTier].score?.lastAccuracy ?? statusMap[activeTier].score?.bestAccuracy ?? 0,
      latestGrade: analysis.latest?.grade ?? statusMap[activeTier].score?.lastGrade ?? statusMap[activeTier].score?.bestGrade ?? 'C',
      bestAccuracy: statusMap[activeTier].score?.bestAccuracy ?? analysis.best?.accuracy ?? 0,
      bestGrade: statusMap[activeTier].score?.bestGrade ?? analysis.best?.grade ?? 'C',
      accuracyDelta: analysis.accuracyDelta,
      trend: analysis.trend,
      trendLabel: analysis.trendLabel,
      trendShort: analysis.trendShort,
      sparkline: analysis.series.slice(-12).map((p) => p.accuracy),
      recommendation: rec,
    });
  }

  return rows.sort((a, b) => (b.lastPlayedAt || 0) - (a.lastPlayedAt || 0));
}
