/**
 * Screens 07, 08, 09: Dedicated Full-Page "Postęp" Workspace (promoted out of overloaded MasteryModal + RewardsModal).
 * Three calm inline sub-tabs:
 *  - 07: Rytuał i misje (Habit EMA, 52-week Heatmap, Daily Quests hairline list)
 *  - 08: Licznik 10 000 godzin (Monumental concert-hall clock, 7-step Milestone progression, Bandit reminders)
 *  - 09: Brzmienia i motywy (Web Audio Synth Voices & 61-key Stage Palettes, zero violet, zero yellow card outlines)
 */

import React, { useMemo, useState } from 'react';
import {
  MASTERY_RANKS,
  formatMasteryCountdown,
  formatPracticedTime,
  masteryTracker,
} from '../utils/masteryTracker.js';
import {
  DAILY_GOAL_PRESETS_MIN,
  buildHeatmapGrid,
} from '../retention/habitEngine.js';
import { getLevelInfo } from '../retention/questEngine.js';
import {
  REWARD_BADGES,
  STAGE_THEMES,
  SYNTH_VOICES,
  getNextDropChance,
} from '../retention/rewardEngine.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { DIFFICULTY_TIERS, getTierMeta } from '../data/arrangementEngine.js';
import {
  buildGlobalProgressSeries,
  buildPlayedSongsAnalytics,
} from '../retention/skillAnalytics.js';
import {
  PerformanceLineChart,
  TierDistributionBars,
  TrendIndicator,
  TrendSparkline,
} from '../components/ProgressCharts.jsx';
import { SongDetailPanel, TierLadderControl } from '../components/SongTierLadder.jsx';

const POLISH_MONTHS = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'];

const MILESTONE_STEPS = [
  { hours: 1, label: '1 h', name: 'Pierwszy próg' },
  { hours: 5, label: '5 h', name: 'Pierwsze Dźwięki' },
  { hours: 10, label: '10 h', name: 'Stały Rytuał' },
  { hours: 50, label: '50 h', name: 'Pianista' },
  { hours: 250, label: '250 h', name: 'Interpretator' },
  { hours: 1000, label: '1 000 h', name: 'Solista' },
  { hours: 10000, label: '10 000 h', name: 'Mistrz Pianina' },
];

function formatSpacedCountdown(remSec) {
  const safe = Math.max(0, Math.floor(remSec || 0));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const hrsStr = hrs.toLocaleString('pl-PL');
  return `${hrsStr} : ${String(mins).padStart(2, '0')} : ${String(secs).padStart(2, '0')}`;
}

export default function ProgressView({
  initialTab = 'ritual',
  onChangeSubTab,
  mastery,
  questsState,
  rewards,
  songs = [],
  progress = {},
  attempts = [],
  pianistProfile = null,
  onSelectSong,
  activeVoice = 'acoustic',
  activeTheme = 'ribbon',
  onSelectVoice,
  onSelectTheme,
  notificationsEnabled = false,
  onToggleNotifications,
}) {
  const [subTab, setSubTab] = useState(initialTab); // 'ritual' | 'analytics' | 'clock' | 'collection'
  const selectSubTab = (next) => {
    setSubTab(next);
    onChangeSubTab?.(next);
  };
  const [hoveredCell, setHoveredCell] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [chartMetric, setChartMetric] = useState('accuracy');
  const [chartDays, setChartDays] = useState(30); // 7 | 30 | 0 (all)
  const [chartTier, setChartTier] = useState(0); // 0 | 1..5
  const [expandedSongId, setExpandedSongId] = useState(null);
  const [selectedTierBySong, setSelectedTierBySong] = useState({});

  const habit = mastery.habit || {
    currentStreak: 0,
    longestStreak: 0,
    dailyGoalSec: 600,
    dailyGoalPct: 0,
    todayGoalMet: false,
    remainingTodaySec: 600,
    streakFreezes: 1,
    maxFreezes: 3,
    habitStrength: 0,
  };

  const levelInfo = useMemo(() => getLevelInfo(questsState?.totalXp || 0), [questsState?.totalXp]);
  const quests = questsState?.quests || [];
  const questsDone = quests.filter((q) => q.completed).length;

  const heatmap = useMemo(
    () => buildHeatmapGrid(mastery.dailyHistory, mastery.frozenDays, habit.dailyGoalSec, mastery.todayKey, 52),
    [mastery.dailyHistory, mastery.frozenDays, habit.dailyGoalSec, mastery.todayKey]
  );

  // Build rolling 12-month labels ending on today's month
  const monthLabels = useMemo(() => {
    const now = new Date();
    const curM = now.getMonth();
    const out = [];
    for (let i = 11; i >= 0; i--) {
      out.push(POLISH_MONTHS[(curM - i + 12) % 12]);
    }
    return out;
  }, []);

  const practicedHours = (mastery.practicedSeconds || 0) / 3600;
  const nextRank = mastery.rank?.nextHours
    ? MASTERY_RANKS.find((r) => r.minHours === mastery.rank.nextHours)
    : null;
  const toNextSec = nextRank ? Math.max(0, nextRank.minHours * 3600 - (mastery.practicedSeconds || 0)) : 0;
  const nextMilestoneIdx = MILESTONE_STEPS.findIndex((m) => practicedHours < m.hours);

  const nextDropPct = Math.round(getNextDropChance(rewards, {}) * 100);
  const unlockedVoices = useMemo(() => new Set(rewards?.unlockedVoices || ['acoustic']), [rewards]);
  const unlockedThemes = useMemo(() => new Set(rewards?.unlockedThemes || ['ribbon']), [rewards]);
  const unlockedBadges = useMemo(() => new Set(rewards?.unlockedBadges || []), [rewards]);

  const previewVoice = (voiceId) => {
    pianoSynth.unlock();
    const prev = pianoSynth.voicePreset;
    pianoSynth.setVoice(voiceId);
    [60, 64, 67, 72].forEach((m, idx) => {
      setTimeout(() => pianoSynth.noteOn(m, 88, 0.55), idx * 95);
    });
    if (!unlockedVoices.has(voiceId)) {
      setTimeout(() => pianoSynth.setVoice(prev), 650);
    }
  };

  const songTitleMap = useMemo(() => new Map(songs.map((s) => [s.id, s.title])), [songs]);
  const globalSeries = useMemo(
    () => buildGlobalProgressSeries(attempts, { tierFilter: chartTier, daysFilter: chartDays, limit: 45 }),
    [attempts, chartTier, chartDays]
  );
  const playedSongsRows = useMemo(
    () => buildPlayedSongsAnalytics(songs, progress, attempts, pianistProfile),
    [songs, progress, attempts, pianistProfile]
  );

  const rightCaption =
    subTab === 'ritual'
      ? `Poziom ${levelInfo.level} — ${levelInfo.title} (${levelInfo.xpToNext} XP do poziomu ${levelInfo.level + 1})`
      : subTab === 'analytics'
      ? pianistProfile
        ? `${pianistProfile.rankLabel} — polecany poziom ${pianistProfile.recommendedTier} z 5`
        : 'Analiza wszystkich podejść i poziomów trudności'
      : subTab === 'clock'
      ? 'Odlicza automatycznie wyłącznie podczas faktycznej gry'
      : `Szansa na kolejną nagrodę PRD: ${nextDropPct}% (gwarancja przy 6. utworze)`;

  const goalMin = Math.round((habit.dailyGoalSec || 600) / 60);

  return (
    <>
      {/* Shared Calm Header with 3 Inline Sub-Tabs (1:1 Screens 07, 08, 09) */}
      <div className="page-head">
        <div className="page-head__left">
          <h1 className="page-title">Postęp</h1>
          <div className="sub-tabs" role="tablist" aria-label="Sekcje postępu">
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={subTab === 'ritual'}
              onClick={() => selectSubTab('ritual')}
            >
              Rytuał i misje
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={subTab === 'analytics'}
              onClick={() => selectSubTab('analytics')}
            >
              Analityka i utwory
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={subTab === 'clock'}
              onClick={() => selectSubTab('clock')}
            >
              Licznik 10 000 godzin
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={subTab === 'collection'}
              onClick={() => selectSubTab('collection')}
            >
              Brzmienia i motywy
            </button>
          </div>
        </div>

        <span className="page-caption">{rightCaption}</span>
      </div>

      <hr className="hrule" />

      {/* ── SCREEN 07: RYTUAŁ I MISJE + FULL 52-WEEK HEATMAP ── */}
      {subTab === 'ritual' && (
        <>
          <div className="progress-kpis">
            <div className="progress-kpi">
              <span className="progress-kpi__label">Seria dni</span>
              <div className="progress-kpi__val progress-kpi__val--brass">
                <span>{habit.currentStreak}</span>
                <span className="progress-kpi__unit">{habit.currentStreak === 1 ? 'dzień' : 'dni'}</span>
              </div>
              <span className="progress-kpi__sub">Rekord osobisty: {habit.longestStreak} dni</span>
            </div>

            <span className="vrule" aria-hidden="true" />

            <div className="progress-kpi">
              <span className="progress-kpi__label">Siła nawyku (EMA)</span>
              <div className="progress-kpi__val progress-kpi__val--sage">{habit.habitStrength}%</div>
              <span className="progress-kpi__sub">Wygładzanie bez twardego resetu</span>
            </div>

            <span className="vrule" aria-hidden="true" />

            <div className="progress-kpi">
              <span className="progress-kpi__label">Zamrożenia serii</span>
              <div className="progress-kpi__val progress-kpi__val--steel">
                {habit.streakFreezes} / {habit.maxFreezes}
              </div>
              <span className="progress-kpi__sub">Dodatkowe co 5 dni regularnej gry</span>
            </div>

            <span className="vrule" aria-hidden="true" />

            <div className="progress-kpi">
              <span className="progress-kpi__label">Dzisiejszy mikro-cel ({goalMin} min)</span>
              <div className="progress-kpi__val">{habit.dailyGoalPct}%</div>
              <div className="progress-kpi__sub goal-presets">
                <span>Zmień próg:</span>
                {DAILY_GOAL_PRESETS_MIN.map((m, idx) => (
                  <React.Fragment key={m}>
                    {idx > 0 && <span>/</span>}
                    <button
                      type="button"
                      className={`goal-preset-btn ${goalMin === m ? 'goal-preset-btn--on' : ''}`}
                      onClick={() => masteryTracker.setDailyGoalSec(m * 60)}
                    >
                      {m}
                    </button>
                  </React.Fragment>
                ))}
                <span>min</span>
              </div>
            </div>
          </div>

          {/* Full 52-Week Activity Heatmap Well (1:1 Screen 07) */}
          <section className="heatmap-well" aria-label="Roczna mapa regularności">
            <div className="heatmap-head">
              <span className="heatmap-title">
                {hoveredCell
                  ? `${hoveredCell.dateKey} — ${formatPracticedTime(hoveredCell.seconds)}, ${hoveredCell.notesHit} nut${hoveredCell.isFrozen ? ' (zamrożony dzień)' : ''}`
                  : `Roczna mapa regularności — ${heatmap.activeDays} aktywne dni w ostatnich 12 miesiącach`}
              </span>
              <div className="heatmap-legend" aria-hidden="true">
                <span>Mniej</span>
                <span className="heatmap-swatch" style={{ background: 'var(--at-active)' }} />
                <span className="heatmap-swatch" style={{ background: 'var(--at-sage-1)' }} />
                <span className="heatmap-swatch" style={{ background: 'var(--at-sage-2)' }} />
                <span className="heatmap-swatch" style={{ background: 'var(--at-sage)' }} />
                <span className="heatmap-swatch" style={{ background: 'var(--at-steel)' }} />
                <span>Zamrożony dzień</span>
              </div>
            </div>

            <div className="heatmap-months" aria-hidden="true">
              {monthLabels.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>

            <div className="heatmap-grid" role="grid" aria-label="52-tygodniowa mapa aktywności">
              {heatmap.weeks.map((week, wIdx) => (
                <div key={wIdx} className="heatmap-col" role="row">
                  {week.map((cell) => (
                    <button
                      key={cell.dateKey}
                      type="button"
                      disabled={cell.isFuture}
                      className={`heatmap-cell heatmap-cell--lv${cell.level} ${
                        cell.isFrozen ? 'heatmap-cell--frozen' : ''
                      }`}
                      onMouseEnter={() => setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                      onFocus={() => setHoveredCell(cell)}
                      aria-label={`${cell.dateKey}: ${Math.round(cell.seconds / 60)} min`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* Daily Quests Hairline List (Zero Cards-in-Cards) */}
          <section className="quests-section" aria-label="Codzienne misje">
            <h2 className="quests-section__title" style={{ fontFamily: 'var(--font-sans)' }}>
              Codzienne misje ({questsDone} z {quests.length} ukończone)
            </h2>
            {quests.map((q) => {
              const ratio = Math.min(1, (q.progress || 0) / Math.max(1, q.target || 1));
              const isTime = q.unit === 's';
              const curDisp = isTime ? Math.floor((q.progress || 0) / 60) : q.progress || 0;
              const tgtDisp = isTime ? Math.floor((q.target || 60) / 60) : q.target || 1;
              return (
                <div key={q.id} className="quest-row">
                  <div>
                    <div className={`quest-row__title ${q.completed ? 'quest-row__title--done' : ''}`}>
                      {q.completed ? `✓ ${q.title}` : q.title}
                    </div>
                    <div className="quest-row__desc">{q.desc}</div>
                  </div>
                  <div className="meter-track">
                    <div
                      className={`meter-fill ${q.completed ? 'meter-fill--sage' : ''}`}
                      style={{ transform: `scaleX(${ratio})` }}
                    />
                  </div>
                  <span
                    className="quest-row__ratio"
                    style={{ color: q.completed ? 'var(--at-sage)' : 'var(--at-brass)' }}
                  >
                    {curDisp} / {tgtDisp}
                  </span>
                  <span className="quest-row__xp">+{q.xp} XP</span>
                </div>
              );
            })}
          </section>
        </>
      )}

      {/* ── SCREEN 10: ANALITYKA POSTĘPU I UTWORY (1–5) ── */}
      {subTab === 'analytics' && (() => {
        const prof = pianistProfile || {
          skillTier: 1.5,
          recommendedTier: 2,
          rankLabel: 'Początkujący',
          rankHint: 'Zagraj kilka utworów, aby system precyzyjnie dopasował Twój poziom.',
          totalSongs: songs.length,
          totalArrangements: songs.length * 5,
          totalAttempts: attempts.length,
          playedSongsCount: 0,
          masteredArrangementsCount: 0,
          masteredMasterTierCount: 0,
          masteredByTier: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
          recentTrend: { direction: 'new', label: 'Brak wystarczających danych', delta: null, currentAvg: null },
          weeklyComparison: { thisWeekCount: 0, prevWeekCount: 0, thisWeekAvg: null, prevWeekAvg: null, delta: null },
        };
        const tierBars = DIFFICULTY_TIERS.map((m) => ({
          tier: m.tier,
          label: m.label,
          sub: m.defaultScope === 'full' ? 'całość' : m.defaultScopeLabel,
          value: prof.masteredByTier?.[m.tier] || 0,
          total: prof.totalSongs || songs.length || 1,
          valueLabel: `${prof.masteredByTier?.[m.tier] || 0} / ${prof.totalSongs || songs.length}`,
        }));
        const trendColor =
          prof.recentTrend.direction === 'improving'
            ? 'progress-kpi__val--sage'
            : prof.recentTrend.direction === 'declining'
            ? 'progress-kpi__val--vermilion'
            : '';

        return (
          <div className="analytics-workspace" data-testid="progress-analytics-view">
            <div className="progress-kpis">
              <div className="progress-kpi">
                <span className="progress-kpi__label">Poziom zaawansowania</span>
                <div className="progress-kpi__val progress-kpi__val--brass">
                  <span>{prof.skillTier.toFixed(1).replace('.', ',')}</span>
                  <span className="progress-kpi__unit">/ 5</span>
                </div>
                <span className="progress-kpi__sub">{prof.rankLabel} — polecany poziom {prof.recommendedTier}</span>
              </div>

              <span className="vrule" aria-hidden="true" />

              <div className="progress-kpi">
                <span className="progress-kpi__label">Trend ostatnich 5 prób</span>
                <div className={`progress-kpi__val ${trendColor}`}>
                  {prof.recentTrend.delta !== null
                    ? `${prof.recentTrend.delta > 0 ? '+' : prof.recentTrend.delta < 0 ? '−' : ''}${String(Math.abs(prof.recentTrend.delta)).replace('.', ',')}%`
                    : prof.recentTrend.currentAvg !== null
                    ? `${String(prof.recentTrend.currentAvg).replace('.', ',')}%`
                    : '—'}
                </div>
                <span className="progress-kpi__sub">{prof.recentTrend.label}</span>
              </div>

              <span className="vrule" aria-hidden="true" />

              <div className="progress-kpi">
                <span className="progress-kpi__label">Opanowane aranżacje</span>
                <div className="progress-kpi__val progress-kpi__val--steel">
                  <span>{prof.masteredArrangementsCount}</span>
                  <span className="progress-kpi__unit">/ {prof.totalArrangements.toLocaleString('pl-PL')}</span>
                </div>
                <span className="progress-kpi__sub">
                  W tym {prof.masteredMasterTierCount} z {prof.totalSongs} wersji mistrzowskich
                </span>
              </div>

              <span className="vrule" aria-hidden="true" />

              <div className="progress-kpi">
                <span className="progress-kpi__label">Ostatnie 7 dni</span>
                <div className="progress-kpi__val">
                  <span>{prof.weeklyComparison.thisWeekCount}</span>
                  <span className="progress-kpi__unit">
                    {prof.weeklyComparison.thisWeekCount === 1 ? 'próba' : 'prób'}
                  </span>
                </div>
                <span className="progress-kpi__sub">
                  {prof.weeklyComparison.thisWeekAvg !== null
                    ? `Średnio ${String(prof.weeklyComparison.thisWeekAvg).replace('.', ',')}%${
                        prof.weeklyComparison.delta !== null
                          ? ` (${prof.weeklyComparison.delta > 0 ? '+' : prof.weeklyComparison.delta < 0 ? '−' : ''}${String(Math.abs(prof.weeklyComparison.delta)).replace('.', ',')}% vs poprz. tydz.)`
                          : ''
                      }`
                    : `Poprzedni tydzień: ${prof.weeklyComparison.prevWeekCount}`}
                </span>
              </div>
            </div>

            <div className="analytics-grid">
              <section className="walnut-well analytics-chart-panel" aria-label="Wykres postępu w czasie">
                <div className="analytics-panel-head">
                  <div>
                    <h2 className="analytics-panel-title">
                      Krzywa postępu
                      {chartTier > 0 ? ` — Poziom ${chartTier} (${getTierMeta(chartTier).label})` : ' (wszystkie poziomy)'}
                    </h2>
                    <p className="analytics-panel-sub">{prof.rankHint}</p>
                  </div>
                  <div className="analytics-panel-controls">
                    <div className="seg-group" role="group" aria-label="Metryka wykresu globalnego">
                      {[
                        ['accuracy', 'Trafność'],
                        ['score', 'Wynik'],
                        ['tempo', 'Tempo'],
                      ].map(([key, lbl]) => (
                        <button
                          key={key}
                          type="button"
                          className="seg-btn"
                          aria-pressed={chartMetric === key}
                          onClick={() => setChartMetric(key)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    <div className="seg-group" role="group" aria-label="Zakres czasu">
                      {[
                        [7, '7 dni'],
                        [30, '30 dni'],
                        [0, 'Wszystko'],
                      ].map(([days, lbl]) => (
                        <button
                          key={days}
                          type="button"
                          className="seg-btn"
                          aria-pressed={chartDays === days}
                          onClick={() => setChartDays(days)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <PerformanceLineChart
                  series={globalSeries}
                  metric={chartMetric}
                  height={216}
                  emptyText={
                    chartTier > 0
                      ? `Brak zapisanych podejść na poziomie ${chartTier} w wybranym okresie.`
                      : 'Ukończ swój pierwszy utwór w Studiu, aby wykres pokazał trafność, wynik i trend.'
                  }
                  resolvePointTitle={(pt) => `${songTitleMap.get(pt.songId) || pt.songId} (Poz. ${pt.tier})`}
                />
              </section>

              <section className="walnut-well analytics-tiers-panel" aria-label="Opanowanie według poziomów">
                <h2 className="analytics-panel-title">Opanowanie repertuaru (1–5)</h2>
                <p className="analytics-panel-sub">
                  Kliknij poziom, aby odfiltrować wykres po lewej.
                  {chartTier > 0 && (
                    <>
                      {' '}
                      <button
                        type="button"
                        className="repertoire-reset-link"
                        onClick={() => setChartTier(0)}
                      >
                        Pokaż wszystkie
                      </button>
                    </>
                  )}
                </p>
                <TierDistributionBars
                  items={tierBars}
                  totalPerTier={prof.totalSongs}
                  activeTier={chartTier}
                  onSelectTier={setChartTier}
                />
              </section>
            </div>

            <section className="analytics-songs-section" aria-label="Grane utwory i trend">
              <div className="analytics-songs-head">
                <h2 className="analytics-panel-title">
                  Grane utwory ({playedSongsRows.length})
                </h2>
                <span className="page-caption">
                  Kliknij tytuł lub „Szczegóły”, aby zobaczyć pełną drabinkę 1–5 i wykres konkretnego utworu.
                </span>
              </div>

              {playedSongsRows.length === 0 ? (
                <div className="empty-atelier">
                  <p>Nie masz jeszcze ukończonych utworów. Zagraj dowolny utwór w zakładce Repertuar lub Ćwicz.</p>
                </div>
              ) : (
                <div className="song-table-wrap">
                  <table className="song-table">
                    <thead>
                      <tr>
                        <th>Utwór</th>
                        <th style={{ width: 170 }}>Opanowanie 1–5</th>
                        <th style={{ width: 130 }}>Ostatnia próba</th>
                        <th style={{ width: 100 }}>Trend</th>
                        <th style={{ width: 92 }}>Wykres</th>
                        <th style={{ width: 96 }}>Najlepszy</th>
                        <th>Sugestia systemu</th>
                        <th style={{ width: 150, textAlign: 'right' }} aria-label="Akcja" />
                      </tr>
                    </thead>
                    <tbody>
                      {playedSongsRows.map((row) => {
                        const isExpanded = expandedSongId === row.song.id;
                        const detailTier = selectedTierBySong[row.song.id] || row.activeTier;
                        return (
                          <React.Fragment key={row.song.id}>
                            <tr className={isExpanded ? 'song-row--expanded' : ''}>
                              <td>
                                <button
                                  type="button"
                                  className="song-title-btn"
                                  aria-expanded={isExpanded}
                                  onClick={() => setExpandedSongId(isExpanded ? null : row.song.id)}
                                >
                                  <span className="song-title-cell">{row.song.title}</span>
                                  <span className="song-artist-cell">
                                    {row.song.artist} · {row.totalPlays}×
                                  </span>
                                </button>
                              </td>
                              <td>
                                <TierLadderControl
                                  size="sm"
                                  selectedTier={detailTier}
                                  recommendedTier={row.recommendation.tier}
                                  statusMap={row.statusMap}
                                  onSelectTier={(t) => {
                                    setSelectedTierBySong((prev) => ({ ...prev, [row.song.id]: t }));
                                    setExpandedSongId(row.song.id);
                                  }}
                                />
                              </td>
                              <td>
                                <div className="song-last-cell">
                                  <span className="song-last-cell__top">
                                    Poz. {row.activeTier} · {row.latestGrade} {row.latestAccuracy}%
                                  </span>
                                  <span className="song-last-cell__when">{row.lastPlayedLabel}</span>
                                </div>
                              </td>
                              <td>
                                <TrendIndicator compact trend={row.trend} label={row.trendShort} />
                              </td>
                              <td>
                                <TrendSparkline values={row.sparkline} trend={row.trend} />
                              </td>
                              <td className="song-score-cell">
                                {row.bestGrade} {row.bestAccuracy}%
                              </td>
                              <td className="song-meta-cell">{row.recommendation.reason}</td>
                              <td className="song-actions-cell">
                                <div className="song-actions-inner">
                                  <button
                                    type="button"
                                    className="btn btn--ghost"
                                    style={{ padding: '4px 6px', fontSize: 12 }}
                                    onClick={() => setExpandedSongId(isExpanded ? null : row.song.id)}
                                  >
                                    {isExpanded ? 'Zwiń' : 'Szczegóły'}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn--brass-link"
                                    onClick={() => onSelectSong?.(row.song, row.recommendation.tier)}
                                  >
                                    Zagraj
                                  </button>
                                </div>
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr className="song-detail-row">
                                <td colSpan={8}>
                                  <SongDetailPanel
                                    song={row.song}
                                    selectedTier={detailTier}
                                    onSelectTier={(t) =>
                                      setSelectedTierBySong((prev) => ({ ...prev, [row.song.id]: t }))
                                    }
                                    onPlayTier={(songObj, t) => onSelectSong?.(songObj, t)}
                                    progress={progress}
                                    attempts={attempts}
                                    pianistProfile={pianistProfile}
                                    onClose={() => setExpandedSongId(null)}
                                  />
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        );
      })()}

      {/* ── SCREEN 08: MONUMENTAL 10,000-HOUR MASTERY CLOCK ── */}
      {subTab === 'clock' && (
        <>
          <section className="clock-hero" aria-label="Licznik 10 000 godzin mistrzostwa">
            <span className="clock-hero__label">Pozostały czas do 10 000 godzin mistrzostwa</span>
            <div className="clock-hero__digits">{formatSpacedCountdown(mastery.remainingSeconds)}</div>
            <div className="clock-hero__bar-wrap">
              <div className="meter-track" style={{ height: 5 }}>
                <div
                  className="meter-fill"
                  style={{
                    transform: `scaleX(${Math.max(mastery.practicedSeconds > 0 ? 0.015 : 0.005, (mastery.percent || 0) / 100)})`,
                  }}
                />
              </div>
              <div className="clock-hero__meta">
                <span>
                  Zagrano: {formatPracticedTime(mastery.practicedSeconds)} (
                  {(mastery.percent || 0).toFixed((mastery.percent || 0) >= 1 ? 2 : 4).replace('.', ',')}%)
                </span>
                <span className="clock-hero__next">
                  {nextRank
                    ? `Do rangi ${nextRank.title} (${nextRank.minHours} h): ${formatPracticedTime(toNextSec)}`
                    : 'Osiągnięto najwyższą rangę Mistrza Pianina'}
                </span>
              </div>
            </div>
          </section>

          <section className="milestones-section" aria-label="Ścieżka kamieni milowych">
            <h2 className="milestones-title">Ścieżka kamieni milowych</h2>
            <div className="milestones-row">
              {MILESTONE_STEPS.map((ms, idx) => {
                const done = practicedHours >= ms.hours;
                const isNext = idx === nextMilestoneIdx;
                const pct = isNext ? Math.min(99, Math.round((practicedHours / ms.hours) * 100)) : 0;
                return (
                  <div key={ms.hours} className="milestone-col">
                    <span
                      className={`milestone-col__hrs ${
                        done ? 'milestone-col__hrs--done' : isNext ? 'milestone-col__hrs--next' : ''
                      }`}
                    >
                      {ms.label}
                    </span>
                    <span
                      className={`milestone-col__name ${
                        isNext ? 'milestone-col__name--active' : done ? 'milestone-col__name--done' : ''
                      }`}
                    >
                      {ms.name}
                      {isNext ? ` (${pct}%)` : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <hr className="hrule" />

          <div className="clock-foot">
            <div className="reminder-row">
              <button
                type="button"
                role="switch"
                aria-checked={notificationsEnabled}
                className="toggle-switch"
                onClick={() => onToggleNotifications?.()}
              >
                <span className="toggle-switch__knob" aria-hidden="true" />
              </button>
              <span>Inteligentne przypomnienia przeglądarki (Recovering Bandit — bez spamu)</span>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                style={{ color: 'var(--at-muted)' }}
                onClick={() => setConfirmReset(true)}
                disabled={(mastery.practicedSeconds || 0) <= 0}
              >
                Wyzeruj licznik
              </button>
            ) : (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, color: 'var(--at-felt)' }}>Na pewno wyzerować?</span>
                <button
                  type="button"
                  className="btn btn--danger-ghost btn--sm"
                  onClick={() => {
                    masteryTracker.reset();
                    setConfirmReset(false);
                  }}
                >
                  Tak, wyzeruj
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Anuluj
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* ── SCREEN 09: CALM GALLERY OF WEB AUDIO VOICES & 61-KEY PALETTES ── */}
      {subTab === 'collection' && (
        <>
          <div className="gallery-section-title">
            Brzmienia syntezatora Web Audio ({unlockedVoices.size} z {SYNTH_VOICES.length} odblokowanych)
          </div>

          <div className="gallery-grid">
            {SYNTH_VOICES.map((v) => {
              const owned = unlockedVoices.has(v.id);
              const eq = activeVoice === v.id;
              return (
                <div
                  key={v.id}
                  className={`gallery-card ${eq ? 'gallery-card--active' : ''} ${
                    !owned ? 'gallery-card--locked' : ''
                  }`}
                >
                  <div className="gallery-card__top">
                    <span className="gallery-card__title">{v.name}</span>
                    {eq ? (
                      <span className="gallery-card__status gallery-card__status--active">
                        <span className="status-dot status-dot--brass" style={{ width: 6, height: 6 }} />
                        Aktywne
                      </span>
                    ) : (
                      <span className="gallery-card__status">
                        {owned ? 'Odblokowane' : 'Z puli PRD'}
                      </span>
                    )}
                  </div>
                  <p className="gallery-card__desc">{v.desc}</p>
                  <div className="gallery-card__actions">
                    <button
                      type="button"
                      className="btn btn--sm"
                      onClick={() => previewVoice(v.id)}
                    >
                      Odsłuchaj akord
                    </button>
                    {eq ? (
                      <span style={{ fontSize: 12, color: 'var(--at-felt)' }}>Wybrane do ćwiczeń</span>
                    ) : owned ? (
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => onSelectVoice?.(v.id)}
                      >
                        Wybierz
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="gallery-section-title" style={{ marginTop: 4 }}>
            Palety sceny 61 klawiszy ({unlockedThemes.size} z {STAGE_THEMES.length} odblokowanych)
          </div>

          <div className="gallery-grid">
            {STAGE_THEMES.map((t) => {
              const owned = unlockedThemes.has(t.id);
              const eq = activeTheme === t.id;
              const sw = [
                t.palette?.bgTop || '#0d0c0a',
                t.palette?.rhFill || '#d99b38',
                t.palette?.lhFill || '#5e97ab',
              ];
              return (
                <div
                  key={t.id}
                  className={`gallery-card ${eq ? 'gallery-card--active' : ''} ${
                    !owned ? 'gallery-card--locked' : ''
                  }`}
                >
                  <div className="gallery-card__top">
                    <div className="gallery-card__title-wrap">
                      <span className="gallery-swatches" aria-hidden="true">
                        {sw.map((hex, i) => (
                          <span key={i} className="gallery-swatch" style={{ background: hex }} />
                        ))}
                      </span>
                      <span className="gallery-card__title" style={{ fontSize: 18 }}>
                        {t.name}
                      </span>
                    </div>
                    {eq ? (
                      <span className="gallery-card__status gallery-card__status--active">
                        <span className="status-dot status-dot--brass" style={{ width: 6, height: 6 }} />
                        Aktywny
                      </span>
                    ) : owned ? (
                      <button
                        type="button"
                        className="btn btn--ghost"
                        style={{ padding: 0, fontSize: 12, fontWeight: 600 }}
                        onClick={() => onSelectTheme?.(t.id)}
                      >
                        Zastosuj
                      </button>
                    ) : (
                      <span className="gallery-card__status">Z puli PRD</span>
                    )}
                  </div>
                  <p className="gallery-card__desc">{t.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Quiet Hairline Badges List (zero rainbow boxes!) */}
          {REWARD_BADGES.length > 0 && (
            <div style={{ marginTop: 8 }}>
              <div className="gallery-section-title">
                Odznaki mistrzowskie ({unlockedBadges.size} z {REWARD_BADGES.length})
              </div>
              <div className="badge-row-list">
                {REWARD_BADGES.map((b) => {
                  const earned = unlockedBadges.has(b.id);
                  return (
                    <div key={b.id} className={`badge-item ${earned ? '' : 'badge-item--locked'}`}>
                      <span
                        className={`status-dot ${earned ? 'status-dot--brass' : ''}`}
                        style={{ marginTop: 6 }}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="badge-item__name">{b.name}</div>
                        <div className="badge-item__desc">{b.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
