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
  activeVoice = 'acoustic',
  activeTheme = 'ribbon',
  onSelectVoice,
  onSelectTheme,
  notificationsEnabled = false,
  onToggleNotifications,
}) {
  const [subTab, setSubTab] = useState(initialTab); // 'ritual' | 'clock' | 'collection'
  const selectSubTab = (next) => {
    setSubTab(next);
    onChangeSubTab?.(next);
  };
  const [hoveredCell, setHoveredCell] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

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

  const rightCaption =
    subTab === 'ritual'
      ? `Poziom ${levelInfo.level} — ${levelInfo.title} (${levelInfo.xpToNext} XP do poziomu ${levelInfo.level + 1})`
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
