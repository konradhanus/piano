/**
 * Native <dialog> displaying the 10,000-Hour Piano Mastery Countdown ("Licznik Mistrzowski").
 */

import React, { useEffect, useRef, useState } from 'react';
import { Trophy, X, RotateCcw, Flame, Clock } from 'lucide-react';
import {
  MASTERY_GOAL_HOURS,
  MASTERY_RANKS,
  formatMasteryCountdown,
  formatPracticedTime,
  masteryTracker,
} from '../utils/masteryTracker.js';

export default function MasteryModal({ open, onClose, mastery }) {
  const dialogRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);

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

  const practicedHours = mastery.practicedSeconds / 3600;
  const nextRank = mastery.rank.nextHours
    ? MASTERY_RANKS.find((r) => r.minHours === mastery.rank.nextHours)
    : null;
  const toNextSec = nextRank ? Math.max(0, nextRank.minHours * 3600 - mastery.practicedSeconds) : 0;

  return (
    <dialog
      ref={dialogRef}
      className="midi-dialog mastery-dialog"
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
          <h2 id="mastery-dialog-title">Licznik Mistrzowski — 10 000 godzin</h2>
        </div>
        <button
          type="button"
          className="btn btn--quiet btn--icon"
          onClick={onClose}
          aria-label="Zamknij licznik mistrzowski"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="midi-dialog__body">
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
              : 'Wstrzymany — zacznij grać na keyboardzie, klawiaturze lub ekranie, aby odliczać czas.'}
          </span>
        </div>

        <div className="mastery-hero">
          <span className="mastery-hero__label">Pozostało, aby zostać Mistrzem Pianina</span>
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
                {mastery.percent.toFixed(mastery.percent >= 1 ? 2 : 4)}% z {MASTERY_GOAL_HOURS.toLocaleString('pl-PL')} h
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

        <div className="mastery-stats-grid">
          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Clock size={13} aria-hidden="true" /> Zagrano łącznie
            </span>
            <strong className="mastery-stat-card__val mono num">
              {formatPracticedTime(mastery.practicedSeconds)}
            </strong>
          </div>
          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Flame size={13} aria-hidden="true" /> Dzisiaj
            </span>
            <strong className="mastery-stat-card__val mono num">
              {formatPracticedTime(mastery.todaySeconds)}
            </strong>
          </div>
          <div className="mastery-stat-card">
            <span className="mastery-stat-card__label">
              <Trophy size={13} aria-hidden="true" /> Aktualna ranga
            </span>
            <strong className="mastery-stat-card__val">{mastery.rank.title}</strong>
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

        <p className="song-cell-sub">
          Licznik odlicza czas wyłącznie podczas realnej gry (keyboard USB MIDI, gra w Studiu lub Trenerze kursu) i
          automatycznie zatrzymuje się podczas bezczynności lub odsłuchu demo. Postęp zapisuje się lokalnie w
          przeglądarce.
        </p>
      </div>

      <div className="midi-dialog__foot">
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
          <div className="transport-group">
            <span className="song-cell-sub">Na pewno wyzerować do 10 000h?</span>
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
          </div>
        )}

        <button type="button" className="btn" onClick={onClose}>
          Zamknij
        </button>
      </div>
    </dialog>
  );
}
