/**
 * Variable Ratio Rewards (PRD), Unlockable Synth Voices, Canvas Stage Themes & Badges Modal.
 */

import React, { useEffect, useRef } from 'react';
import { Gift, X, Music2, Palette, Award, Lock, Check, Volume2 } from 'lucide-react';
import {
  DAILY_DROP_CAP,
  REWARD_BADGES,
  STAGE_THEMES,
  SYNTH_VOICES,
  getNextDropChance,
} from '../retention/rewardEngine.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { getTodayKey } from '../utils/storage.js';

export default function RewardsModal({
  open,
  onClose,
  rewards,
  activeVoice,
  activeTheme,
  onSelectVoice,
  onSelectTheme,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  const todayKey = getTodayKey();
  const dropsToday = rewards?.dropsTodayKey === todayKey ? rewards?.dropsTodayCount || 0 : 0;
  const nextChancePct = Math.round(getNextDropChance(rewards, {}) * 100);
  const unlockedVoices = new Set(rewards?.unlockedVoices || ['acoustic']);
  const unlockedThemes = new Set(rewards?.unlockedThemes || ['ribbon']);
  const unlockedBadges = new Set(rewards?.unlockedBadges || []);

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

  return (
    <dialog
      ref={dialogRef}
      className="midi-dialog mastery-dialog mastery-dialog--wide"
      aria-labelledby="rewards-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="midi-dialog__head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Gift size={18} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          <h2 id="rewards-dialog-title">Kolekcja, Brzmienia i Złote Dropy (PRD)</h2>
        </div>
        <button type="button" className="btn btn--quiet btn--icon" onClick={onClose} aria-label="Zamknij kolekcję">
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="midi-dialog__body">
        {/* PRD Pity Meter & Daily Drop Cap */}
        <div className="habit-goal-box">
          <div className="habit-goal-box__head">
            <span className="field__label" style={{ margin: 0 }}>
              Algorytm Pseudo-Random Distribution (PRD) — szansa na kolejny Złoty Drop
            </span>
            <span className="mem-pill mem-pill--fresh mono num">
              {dropsToday >= DAILY_DROP_CAP
                ? `Limit dzienny (${DAILY_DROP_CAP}/${DAILY_DROP_CAP}) — wróć jutro!`
                : `~${nextChancePct}% (próba #${(rewards?.dryStreak || 0) + 1}) · dziś ${dropsToday}/${DAILY_DROP_CAP}`}
            </span>
          </div>
          <div className="progress-bar" style={{ height: 7 }}>
            <div
              className="progress-bar__fill"
              style={{ transform: `scaleX(${Math.max(0.04, nextChancePct / 100)})` }}
            />
          </div>
          <p className="song-cell-sub" style={{ margin: 0 }}>
            Każdy ukończony utwór (≥70%) bez dropu zwiększa szansę kolejnego trafienia (gwarancja w 6. próbie).
            Odświeżanie rdzewiejących utworów FSRS i rangi S/SS dają dodatkową premię!
          </p>
        </div>

        {/* Unlockable Web Audio Synth Voices */}
        <div className="field">
          <span className="field__label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Music2 size={14} aria-hidden="true" />
            Brzmienia syntezatora Web Audio ({unlockedVoices.size}/{SYNTH_VOICES.length})
          </span>
          <div className="unlock-grid">
            {SYNTH_VOICES.map((v) => {
              const owned = unlockedVoices.has(v.id);
              const equipped = activeVoice === v.id;
              return (
                <div
                  key={v.id}
                  className={`unlock-card ${equipped ? 'unlock-card--equipped' : ''} ${
                    !owned ? 'unlock-card--locked' : ''
                  }`}
                >
                  <div className="unlock-card__top">
                    <strong>{v.name}</strong>
                    <span className={`rarity-tag rarity-tag--${v.rarity}`}>{v.rarity}</span>
                  </div>
                  <p className="song-cell-sub" style={{ margin: 0 }}>
                    {v.desc}
                  </p>
                  <div className="unlock-card__actions">
                    <button
                      type="button"
                      className="btn btn--sm btn--quiet"
                      onClick={() => previewVoice(v.id)}
                      title="Odsłuchaj próbny akord"
                    >
                      <Volume2 size={12} aria-hidden="true" />
                      Próbka
                    </button>
                    {owned ? (
                      <button
                        type="button"
                        className={`btn btn--sm ${equipped ? 'btn--primary' : ''}`}
                        onClick={() => onSelectVoice?.(v.id)}
                      >
                        {equipped ? (
                          <>
                            <Check size={12} aria-hidden="true" />
                            Aktywne
                          </>
                        ) : (
                          'Wybierz'
                        )}
                      </button>
                    ) : (
                      <span className="song-cell-sub mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Lock size={12} aria-hidden="true" /> Z dropu PRD
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unlockable Canvas Stage Themes */}
        <div className="field">
          <span className="field__label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Palette size={14} aria-hidden="true" />
            Motywy wizualne sceny Canvas ({unlockedThemes.size}/{STAGE_THEMES.length})
          </span>
          <div className="unlock-grid">
            {STAGE_THEMES.map((t) => {
              const owned = unlockedThemes.has(t.id);
              const equipped = activeTheme === t.id;
              const swBg = t.palette?.bgTop || '#0d1320';
              const swRh = t.palette?.rhFill || '#e2b47c';
              const swLh = t.palette?.lhFill || '#72b5c4';
              return (
                <div
                  key={t.id}
                  className={`unlock-card ${equipped ? 'unlock-card--equipped' : ''} ${
                    !owned ? 'unlock-card--locked' : ''
                  }`}
                >
                  <div className="unlock-card__top">
                    <span className="theme-swatches" aria-hidden="true">
                      <span style={{ background: swBg }} />
                      <span style={{ background: swRh }} />
                      <span style={{ background: swLh }} />
                    </span>
                    <strong style={{ flex: 1 }}>{t.name}</strong>
                    <span className={`rarity-tag rarity-tag--${t.rarity}`}>{t.rarity}</span>
                  </div>
                  <p className="song-cell-sub" style={{ margin: 0 }}>
                    {t.desc}
                  </p>
                  <div className="unlock-card__actions">
                    {owned ? (
                      <button
                        type="button"
                        className={`btn btn--sm ${equipped ? 'btn--primary' : ''}`}
                        onClick={() => onSelectTheme?.(t.id)}
                      >
                        {equipped ? (
                          <>
                            <Check size={12} aria-hidden="true" />
                            Aktywny
                          </>
                        ) : (
                          'Zastosuj'
                        )}
                      </button>
                    ) : (
                      <span className="song-cell-sub mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Lock size={12} aria-hidden="true" /> Z dropu PRD
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Collectible Achievement Badges */}
        <div className="field">
          <span className="field__label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Award size={14} aria-hidden="true" />
            Odznaki Mistrzowskie ({unlockedBadges.size}/{REWARD_BADGES.length})
          </span>
          <div className="badge-grid">
            {REWARD_BADGES.map((b) => {
              const earned = unlockedBadges.has(b.id);
              return (
                <div key={b.id} className={`badge-chip ${earned ? 'badge-chip--earned' : ''}`}>
                  <Award size={15} aria-hidden="true" style={{ color: earned ? 'var(--color-accent)' : 'var(--color-muted)', flexShrink: 0 }} />
                  <div>
                    <div className="badge-chip__name">{b.name}</div>
                    <div className="song-cell-sub">{b.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="midi-dialog__foot">
        <span className="song-cell-sub mono">Łącznie zdobytych dropów: {rewards?.totalDrops || 0}</span>
        <button type="button" className="btn" onClick={onClose}>
          Zamknij
        </button>
      </div>
    </dialog>
  );
}
