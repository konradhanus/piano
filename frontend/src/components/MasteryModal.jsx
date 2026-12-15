/**
 * Habit Retention, Activity Heatmap (365d), Daily Micro-Goal, Streak Freeze &
 * 10,000-Hour Piano Mastery Countdown Dashboard ("Licznik Mistrzowski i Nawyk").
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Trophy, X, RotateCcw, Flame, Clock, Snowflake, Activity, Target, Calendar, Bell, BellOff } from 'lucide-react';
import {
  MASTERY_GOAL_HOURS,
  MASTERY_RANKS,
  formatMasteryCountdown,
  formatPracticedTime,
  masteryTracker,
} from '../utils/masteryTracker.js';
import {
  DAILY_GOAL_PRESETS_MIN,
  MICRO_MILESTONES,
  buildHeatmapGrid,
} from '../retention/habitEngine.js';
import QuestsBar from './QuestsBar.jsx';

export default function MasteryModal({
  open,
  onClose,
  mastery,
  questsState,
  notificationsEnabled = false,
  onToggleNotifications,
}) {
  const dialogRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [heatmapWeeks, setHeatmapWeeks] = useState(26); // 26w (half year) or 52w (364d)
  const [hoveredCell, setHoveredCell] = useState(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      setConfirmReset(false);
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  const habit = mastery.habit || {
    currentStreak: 0,
    longestStreak: 0,
    dailyGoalSec: 300,
    dailyGoalPct: 0,
    todayGoalMet: false,
    remainingTodaySec: 300,
    streakFreezes: 1,
    maxFreezes: 3,
    habitStrength: 0,
    streakAtRisk: false,
  };
  const micro = mastery.micro || { reachedCount: 0, totalCount: MICRO_MILESTONES.length, next: MICRO_MILESTONES[0], remainingSec: 300, pctToNext: 0 };

  const heatmap = useMemo(
    () => buildHeatmapGrid(mastery.dailyHistory, mastery.frozenDays, habit.dailyGoalSec, mastery.todayKey, heatmapWeeks),
    [mastery.dailyHistory, mastery.frozenDays, habit.dailyGoalSec, mastery.todayKey, heatmapWeeks]
  );

  const practicedHours = mastery.practicedSeconds / 3600;
  const nextRank = mastery.rank.nextHours
    ? MASTERY_RANKS.find((r) => r.minHours === mastery.rank.nextHours)
    : null;
  const toNextSec = nextRank ? Math.max(0, nextRank.minHours * 3600 - mastery.practicedSeconds) : 0;

  return (
    <dialog
      ref={dialogRef}
      className="midi-dialog mastery-dialog mastery-dialog--wide"
      aria-labelledby="mastery-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="midi-dialog__head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Trophy size={18} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          <h2 id="mastery-dialog-title">Nawyk, Seria i Licznik Mistrzowski</h2>
        </div>
        <button
          type="button"
          className="btn btn--quiet btn--icon"
          onClick={onClose}
          aria-label="Zamknij panel nawyku i licznika"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="midi-dialog__body">
        {mastery.freezeJustTriggered && (
          <div className="status-banner status-banner--ok" role="status">
            <Snowflake size={15} aria-hidden="true" />
            <span>
              Zamrożenie Serii uratowało Twój {habit.currentStreak}-dniowy streak (pokryto {mastery.freezeDaysSaved}{' '}
              {mastery.freezeDaysSaved === 1 ? 'opuszczony dzień' : 'opuszczone dni'})!
            </span>
          </div>
        )}

        <div
          className={`status-banner ${mastery.isCounting ? 'status-banner--ok' : ''}`}
          role="status"
          aria-live="polite"
        >
          <span
            className={`mastery-dot ${mastery.isCounting ? 'mastery-dot--active' : ''}`}
            aria-hidden="true"
          />
          <span>
            {mastery.isMaster
              ? 'Gratulacje! Osiągnąłeś 10 000 godzin gry — jesteś Mistrzem Pianina!'
              : mastery.isCounting
              ? 'Licznik aktywnie odlicza — wykryto grę na pianinie!'
              : habit.todayGoalMet
              ? `Dzisiejszy mikro-cel zaliczony (${Math.round(habit.dailyGoalSec / 60)} min)! Seria ${habit.currentStreak} dni jest bezpieczna.`
              : `Do zaliczenia dzisiejszego celu brakuje tylko ${formatPracticedTime(habit.remainingTodaySec)}.`}
          </span>
        </div>

        {/* Daily Quests (Zeigarnik Effect + Endowed Progress) & XP Level */}
        {questsState && <QuestsBar questsState={questsState} />}

        {/* Habit KPI Strip: Streak, EMA Strength, Freezes, Daily Goal */}
        <div className="habit-kpi-grid">
          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Flame size={13} aria-hidden="true" style={{ color: 'var(--color-accent)' }} /> Seria dni (Streak)
            </span>
            <strong className="mastery-stat-card__val mono num">
              {habit.currentStreak} {habit.currentStreak === 1 ? 'dzień' : 'dni'}
            </strong>
            <span className="song-cell-sub mono">Rekord: {habit.longestStreak} dni</span>
          </div>

          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Activity size={13} aria-hidden="true" style={{ color: 'var(--color-success)' }} /> Siła nawyku (EMA)
            </span>
            <strong className="mastery-stat-card__val mono num">{habit.habitStrength}%</strong>
            <span className="song-cell-sub">Algorytm Loop Habit (bez twardego resetu)</span>
          </div>

          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Snowflake size={13} aria-hidden="true" style={{ color: 'var(--color-hand-left)' }} /> Zamrożenia Serii
            </span>
            <strong className="mastery-stat-card__val mono num">
              {habit.streakFreezes} / {habit.maxFreezes}
            </strong>
            <span className="song-cell-sub">+1 za każde 5 dni serii lub z dropu</span>
          </div>

          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Target size={13} aria-hidden="true" /> Cel na dziś
            </span>
            <strong className="mastery-stat-card__val mono num">{habit.dailyGoalPct}%</strong>
            <span className="song-cell-sub mono">
              {formatPracticedTime(mastery.todaySeconds)} / {Math.round(habit.dailyGoalSec / 60)} min
            </span>
          </div>
        </div>

        {/* Daily Micro-Goal Configurator & Progress Bar */}
        <div className="habit-goal-box">
          <div className="habit-goal-box__head">
            <span className="field__label" style={{ margin: 0 }}>
              Dzienny mikro-cel (niski próg wejścia buduje nawyk)
            </span>
            <div className="seg-group" role="group" aria-label="Wybór dziennego celu czasu gry">
              {DAILY_GOAL_PRESETS_MIN.map((min) => (
                <button
                  key={min}
                  type="button"
                  className="seg-btn"
                  aria-pressed={Math.round(habit.dailyGoalSec / 60) === min}
                  onClick={() => masteryTracker.setDailyGoalSec(min * 60)}
                >
                  {min}m
                </button>
              ))}
            </div>
          </div>
          <div className="progress-bar" style={{ height: 8 }}>
            <div
              className="progress-bar__fill"
              style={{
                transform: `scaleX(${Math.max(habit.dailyGoalPct > 0 ? 0.01 : 0, habit.dailyGoalPct / 100)})`,
              }}
            />
          </div>
        </div>

        {/* 26w / 52w Activity Contribution Heatmap */}
        <div className="heatmap-box">
          <div className="heatmap-box__head">
            <span className="field__label" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={13} aria-hidden="true" />
              Mapa aktywności ({heatmap.activeDays} aktywnych dni)
            </span>
            <div className="seg-group" role="group" aria-label="Zakres heatmapy">
              <button
                type="button"
                className="seg-btn"
                aria-pressed={heatmapWeeks === 26}
                onClick={() => setHeatmapWeeks(26)}
              >
                6 mies.
              </button>
              <button
                type="button"
                className="seg-btn"
                aria-pressed={heatmapWeeks === 52}
                onClick={() => setHeatmapWeeks(52)}
              >
                365 dni
              </button>
            </div>
          </div>

          <div className="heatmap-scroll">
            <div
              className="heatmap-grid"
              style={{ gridTemplateColumns: `repeat(${heatmap.weeks.length}, 1fr)` }}
              role="grid"
              aria-label="Mapa codziennej aktywności gry na pianinie"
            >
              {heatmap.weeks.map((week, wIdx) => (
                <div key={wIdx} className="heatmap-col" role="row">
                  {week.map((cell) => (
                    <button
                      key={cell.dateKey}
                      type="button"
                      disabled={cell.isFuture}
                      className={`heatmap-cell heatmap-cell--lv${cell.level} ${
                        cell.isFrozen ? 'heatmap-cell--frozen' : ''
                      } ${cell.isToday ? 'heatmap-cell--today' : ''} ${
                        cell.isFuture ? 'heatmap-cell--future' : ''
                      }`}
                      onMouseEnter={() => setHoveredCell(cell)}
                      onFocus={() => setHoveredCell(cell)}
                      aria-label={`${cell.dateKey}: ${Math.round(cell.seconds / 60)} min gry`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="heatmap-foot">
            <span className="song-cell-sub mono">
              {hoveredCell
                ? `${hoveredCell.dateKey}: ${formatPracticedTime(hoveredCell.seconds)} · ${hoveredCell.notesHit} nut${
                    hoveredCell.isFrozen ? ' · ❄️ Zamrożony' : hoveredCell.goalMet ? ' · Cel zaliczony' : ''
                  }`
                : 'Najedź na kafelek dnia, aby zobaczyć szczegóły sesji.'}
            </span>
            <div className="heatmap-legend" aria-hidden="true">
              <span className="song-cell-sub">Mniej</span>
              {[0, 1, 2, 3, 4].map((lv) => (
                <span key={lv} className={`heatmap-cell heatmap-cell--lv${lv}`} />
              ))}
              <span className="heatmap-cell heatmap-cell--frozen" title="Zamrożenie Serii" />
              <span className="song-cell-sub">Więcej</span>
            </div>
          </div>
        </div>

        {/* Endowed-Progress Short-Horizon Milestones */}
        <div className="field">
          <div className="habit-goal-box__head">
            <span className="field__label" style={{ margin: 0 }}>
              Szybkie kamienie milowe ({micro.reachedCount}/{micro.totalCount})
            </span>
            {micro.next && (
              <span className="song-cell-sub mono">
                Następny ({micro.next.label}): za {formatPracticedTime(micro.remainingSec)}
              </span>
            )}
          </div>
          <div className="mastery-ranks">
            {MICRO_MILESTONES.map((m) => {
              const reached = mastery.practicedSeconds >= m.seconds;
              const isNext = micro.next?.id === m.id;
              return (
                <div
                  key={m.id}
                  className={`mastery-rank-chip ${
                    isNext ? 'mastery-rank-chip--current' : reached ? 'mastery-rank-chip--done' : ''
                  }`}
                  title={m.title}
                >
                  <span className="mastery-rank-chip__name">{m.label}</span>
                  <span className="mastery-rank-chip__hrs">{reached ? '✓' : isNext ? `${micro.pctToNext}%` : '—'}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Classic 10,000-Hour Mastery Countdown */}
        <div className="mastery-hero">
          <span className="mastery-hero__label">Licznik Mistrzowski 10 000 godzin — pozostało</span>
          <div className="mastery-hero__clock mono num">
            {formatMasteryCountdown(mastery.remainingSeconds)}
          </div>
          <div className="mastery-progress">
            <div className="progress-bar" style={{ height: 8 }}>
              <div
                className="progress-bar__fill"
                style={{
                  transform: `scaleX(${Math.max(mastery.practicedSeconds > 0 ? 0.004 : 0, mastery.percent / 100)})`,
                }}
              />
            </div>
            <div className="mastery-progress__meta mono num">
              <span>
                <Clock size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                Zagrano: {formatPracticedTime(mastery.practicedSeconds)} ({mastery.percent.toFixed(mastery.percent >= 1 ? 2 : 4)}% z{' '}
                {MASTERY_GOAL_HOURS.toLocaleString('pl-PL')} h)
              </span>
              {nextRank ? (
                <span>
                  Do rangi {nextRank.title}: {formatPracticedTime(toNextSec)}
                </span>
              ) : (
                <span>Najwyższa ranga zdobyta</span>
              )}
            </div>
          </div>
        </div>

        <div className="field">
          <span className="field__label">Ścieżka do Mistrza Pianina</span>
          <div className="mastery-ranks">
            {MASTERY_RANKS.map((r) => {
              const reached = practicedHours >= r.minHours;
              const isCurrent = mastery.rank.title === r.title;
              return (
                <div
                  key={r.title}
                  className={`mastery-rank-chip ${isCurrent ? 'mastery-rank-chip--current' : reached ? 'mastery-rank-chip--done' : ''}`}
                >
                  <span className="mastery-rank-chip__name">{r.title}</span>
                  <span className="mastery-rank-chip__hrs mono num">
                    {r.minHours.toLocaleString('pl-PL')}h
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="midi-dialog__foot">
        <div className="transport-group">
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn--sm btn--quiet"
              onClick={() => setConfirmReset(true)}
              disabled={mastery.practicedSeconds <= 0}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Wyzeruj licznik
            </button>
          ) : (
            <>
              <span className="song-cell-sub">Na pewno wyzerować historię i licznik?</span>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  masteryTracker.reset();
                  setConfirmReset(false);
                }}
              >
                Tak, wyzeruj
              </button>
              <button
                type="button"
                className="btn btn--sm btn--quiet"
                onClick={() => setConfirmReset(false)}
              >
                Anuluj
              </button>
            </>
          )}
          {typeof window !== 'undefined' && 'Notification' in window && onToggleNotifications && (
            <button
              type="button"
              className={`btn btn--sm ${notificationsEnabled ? '' : 'btn--quiet'}`}
              onClick={onToggleNotifications}
              title="Opcjonalne przypomnienia przeglądarki sterowane algorytmem Recovering Bandit"
            >
              {notificationsEnabled ? <Bell size={14} aria-hidden="true" /> : <BellOff size={14} aria-hidden="true" />}
              Przypomnienia: {notificationsEnabled ? 'Wł.' : 'Wył.'}
            </button>
          )}
        </div>

        <button type="button" className="btn" onClick={onClose}>
          Zamknij
        </button>
      </div>
    </dialog>
  );
}
