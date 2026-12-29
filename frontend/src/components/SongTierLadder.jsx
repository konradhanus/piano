/**
 * Editorial 5-Tier Difficulty Ladder selector & expandable Song Detail Panel.
 * Follows Piano Studio Atelier v2: zero nested bordered cards, hairline 1px dividers,
 * calm recessed Walnut well, clear `fragment` vs `całość` scope cues.
 */

import React, { useMemo, useState } from 'react';
import { formatTime } from '../utils/musicTheory.js';
import {
  DIFFICULTY_TIERS,
  getSongArrangementSummaries,
  getTierMeta,
} from '../data/arrangementEngine.js';
import {
  analyzeTierProgress,
  getSongTierStatusMap,
  recommendTierForSong,
} from '../retention/skillAnalytics.js';
import { PerformanceLineChart, TrendIndicator } from './ProgressCharts.jsx';
import SongTonePicker from './SongTonePicker.jsx';

/**
 * Compact 5-step tier switch (`1 2 3 4 5`) showing mastery status & recommended tier dot.
 */
export function TierLadderControl({
  selectedTier = 2,
  recommendedTier = 0,
  statusMap = {},
  onSelectTier,
  size = 'md', // 'sm' | 'md' | 'studio'
  ariaLabel = 'Wybierz poziom trudności utworu',
}) {
  return (
    <div
      className={`tier-ladder tier-ladder--${size}`}
      role="group"
      aria-label={ariaLabel}
    >
      {DIFFICULTY_TIERS.map((meta) => {
        const isSelected = selectedTier === meta.tier;
        const isRec = recommendedTier === meta.tier;
        const st = statusMap?.[meta.tier]?.status || 'unplayed';
        const bestAcc = statusMap?.[meta.tier]?.score?.bestAccuracy;
        const titleParts = [
          `Poziom ${meta.tier}: ${meta.label} (${meta.defaultScopeLabel})`,
          isRec ? 'Polecany dla Ciebie' : null,
          bestAcc ? `Najlepszy wynik: ${bestAcc}%` : 'Jeszcze niegrany',
        ].filter(Boolean);

        return (
          <button
            key={meta.tier}
            type="button"
            className={`tier-step tier-step--${st} ${isSelected ? 'tier-step--selected' : ''} ${
              isRec ? 'tier-step--rec' : ''
            }`}
            aria-pressed={isSelected}
            title={titleParts.join(' — ')}
            aria-label={titleParts.join(', ')}
            onClick={(e) => {
              e.stopPropagation();
              onSelectTier?.(meta.tier);
            }}
          >
            <span className="tier-step__num">{meta.tier}</span>
            <span className="tier-step__bar" aria-hidden="true" />
            {isRec && <span className="tier-step__rec-dot" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

function formatSectionsPl(n) {
  if (n === 1) return '1 sekcja';
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} sekcje`;
  return `${n} sekcji`;
}

/**
 * Full-width flat expandable Song Detail Panel (rendered in LibraryView or ProgressView).
 */
export function SongDetailPanel({
  song,
  selectedTier,
  onSelectTier,
  onPlayTier,
  progress,
  attempts = [],
  pianistProfile,
  selectedToneId = null,
  onSelectTone = null,
  midiConnected = false,
  midiState = null,
  onSelectLiveToneMode = null,
  onClose = null,
}) {
  const [metric, setMetric] = useState('accuracy'); // 'accuracy' | 'score' | 'tempo'
  const defT = song?.defaultTier || song?.difficulty || 2;

  const summaries = useMemo(() => getSongArrangementSummaries(song), [song]);
  const statusMap = useMemo(
    () => getSongTierStatusMap(progress, song.id, defT),
    [progress, song.id, defT]
  );
  const recommendation = useMemo(
    () => recommendTierForSong(song, { pianistProfile, progress, attempts }),
    [song, pianistProfile, progress, attempts]
  );
  const activeTier = selectedTier || recommendation.tier || defT;
  const activeSummary = summaries.find((s) => s.tier === activeTier) || summaries[0];
  const analysis = useMemo(
    () => analyzeTierProgress(attempts, song.id, activeTier, progress, defT),
    [attempts, song.id, activeTier, progress, defT]
  );

  const scopeBadgeText =
    activeSummary?.scope === 'full'
      ? activeTier === 5
        ? 'Całość utworu (wersja koncertowa)'
        : 'Całość utworu'
      : activeSummary?.scope === 'extended'
      ? 'Fragment rozszerzony'
      : 'Fragment utworu';

  const statusLabel = (st) => {
    if (st === 'mastered') return 'Opanowany';
    if (st === 'passed') return 'Zaliczony';
    if (st === 'in_progress') return 'W trakcie';
    return 'Nowy';
  };

  return (
    <div className="song-detail-panel" data-testid={`song-detail-${song.id}`}>
      <div className="song-detail-head">
        <div>
          <h3 className="song-detail-title">{song.title}</h3>
          <p className="song-detail-sub">
            {song.artist}
            {song.year ? `, ${song.year}` : ''}
            {song.keySignature ? `, ${song.keySignature}` : ''}
            {song.description ? ` — ${song.description}` : ''}
          </p>
        </div>
        <div className="song-detail-head__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onPlayTier?.(song, activeTier)}
          >
            Zagraj poziom {activeTier}
          </button>
          {onClose && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              Zwiń
            </button>
          )}
        </div>
      </div>

      <SongTonePicker
        song={song}
        selectedToneId={selectedToneId}
        onSelectTone={onSelectTone}
        midiConnected={midiConnected}
        midiState={midiState}
        onSelectLiveToneMode={onSelectLiveToneMode}
        variant="panel"
      />

      <div className="song-detail-grid">
        {/* Left: Graded 1..5 Tier Ladder */}
        <div className="song-detail-ladder">
          <div className="song-detail-section-label">
            Drabinka trudności (od fragmentu do pełnego utworu)
          </div>
          <div className="tier-list" role="radiogroup" aria-label="Poziomy trudności utworu">
            {summaries.map((sum) => {
              const isSelected = sum.tier === activeTier;
              const isRec = sum.tier === recommendation.tier;
              const stObj = statusMap[sum.tier] || { status: 'unplayed', score: null };
              const sc = stObj.score;
              return (
                <div
                  key={sum.tier}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  className={`tier-row ${isSelected ? 'tier-row--selected' : ''}`}
                  onClick={() => onSelectTier?.(sum.tier)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectTier?.(sum.tier);
                    }
                  }}
                >
                  <div className="tier-row__main">
                    <span className={`tier-row__num tier-row__num--${stObj.status}`}>
                      {sum.tier}
                    </span>
                    <div className="tier-row__info">
                      <div className="tier-row__title">
                        <span>{sum.label}</span>
                        <span className={`scope-tag scope-tag--${sum.scope}`}>
                          {sum.scope === 'full' ? 'całość' : sum.scope === 'extended' ? 'rozszerzony' : 'fragment'}
                        </span>
                        {isRec && <span className="rec-tag">Polecany</span>}
                      </div>
                      <div className="tier-row__meta">
                        {formatTime(sum.duration)} · {sum.bpm} BPM · {sum.noteCount} nut · {formatSectionsPl(sum.sectionLabels.length)}
                      </div>
                    </div>
                  </div>
                  <div className="tier-row__score">
                    {sc && sc.plays > 0 ? (
                      <>
                        <span className="tier-row__grade">
                          {sc.bestGrade} {sc.bestAccuracy}%
                        </span>
                        <span className="tier-row__plays">
                          {sc.plays}× · {statusLabel(stObj.status)}
                        </span>
                      </>
                    ) : (
                      <span className="tier-row__empty">—</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="song-detail-rec-note">
            Dobór systemu: {recommendation.reason}.
          </p>
        </div>

        {/* Right: Selected tier insights + SVG Progress Graph */}
        <div className="song-detail-analytics">
          <div className="song-detail-analytics__head">
            <div>
              <div className="song-detail-section-label">
                Poziom {activeTier}: {getTierMeta(activeTier).label} — {scopeBadgeText}
              </div>
              <p className="song-detail-tier-desc">{activeSummary?.description}</p>
            </div>
            <TrendIndicator trend={analysis.trend} label={analysis.trendLabel} />
          </div>

          {activeSummary?.sectionLabels?.length > 0 && (
            <div className="song-detail-structure">
              <span className="song-detail-structure__lbl">Struktura:</span>{' '}
              <span>{activeSummary.sectionLabels.join(' — ')}</span>
            </div>
          )}

          <div className="song-detail-last-run">
            <span>{analysis.lastRunHint}</span>
            {analysis.readiness.action === 'level_up' && (
              <button
                type="button"
                className="btn btn--brass-link"
                onClick={() => onSelectTier?.(analysis.readiness.targetTier)}
              >
                Przejdź na poziom {analysis.readiness.targetTier}
              </button>
            )}
            {analysis.readiness.action === 'step_down' && (
              <button
                type="button"
                className="btn btn--brass-link"
                onClick={() => onSelectTier?.(analysis.readiness.targetTier)}
              >
                Wróć do poziomu {analysis.readiness.targetTier}
              </button>
            )}
          </div>

          <div className="song-detail-kpis">
            <div className="song-detail-kpi">
              <span className="song-detail-kpi__lbl">Ostatnio</span>
              <span className="song-detail-kpi__val">
                {analysis.latest
                  ? `${analysis.latest.grade} ${analysis.latest.accuracy}%`
                  : analysis.scoreSummary?.plays
                  ? `${analysis.scoreSummary.lastGrade || analysis.scoreSummary.bestGrade} ${analysis.scoreSummary.lastAccuracy ?? analysis.scoreSummary.bestAccuracy}%`
                  : '—'}
              </span>
              {analysis.accuracyDelta !== null && (
                <TrendIndicator
                  compact
                  trend={analysis.accuracyDelta > 0 ? 'improving' : analysis.accuracyDelta < 0 ? 'declining' : 'steady'}
                  label={
                    analysis.accuracyDelta === 0
                      ? 'bez zmian vs poprzednio'
                      : `${analysis.accuracyDelta > 0 ? '+' : '−'}${Math.abs(analysis.accuracyDelta)}% vs poprzednio`
                  }
                />
              )}
            </div>
            <span className="vrule" style={{ height: 32 }} aria-hidden="true" />
            <div className="song-detail-kpi">
              <span className="song-detail-kpi__lbl">Rekord poziomu</span>
              <span className="song-detail-kpi__val song-detail-kpi__val--brass">
                {analysis.scoreSummary?.plays
                  ? `${analysis.scoreSummary.bestGrade} ${analysis.scoreSummary.bestAccuracy}%`
                  : '—'}
              </span>
              {analysis.scoreSummary?.bestScore > 0 && (
                <span className="song-detail-kpi__sub">
                  {analysis.scoreSummary.bestScore.toLocaleString('pl-PL')} pkt
                </span>
              )}
            </div>
            <span className="vrule" style={{ height: 32 }} aria-hidden="true" />
            <div className="song-detail-kpi">
              <span className="song-detail-kpi__lbl">Średnia (5 prób)</span>
              <span className="song-detail-kpi__val">
                {analysis.movingAvg5 !== null ? `${String(analysis.movingAvg5).replace('.', ',')}%` : '—'}
              </span>
              <span className="song-detail-kpi__sub">
                {analysis.count > 0
                  ? `${analysis.count} ${analysis.count === 1 ? 'podejście' : analysis.count < 5 ? 'podejścia' : 'podejść'}`
                  : 'Brak prób'}
              </span>
            </div>
          </div>

          <div className="song-detail-chart-head">
            <span className="song-detail-section-label">Historia zagrań na poziomie {activeTier}</span>
            <div className="seg-group" role="group" aria-label="Metryka wykresu">
              {[
                ['accuracy', 'Trafność'],
                ['score', 'Wynik'],
                ['tempo', 'Tempo'],
              ].map(([key, lbl]) => (
                <button
                  key={key}
                  type="button"
                  className="seg-btn"
                  aria-pressed={metric === key}
                  onClick={() => setMetric(key)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <PerformanceLineChart
            series={analysis.series}
            metric={metric}
            height={160}
            emptyText={`Poziom ${activeTier} (${getTierMeta(activeTier).label}) nie ma jeszcze zapisanych podejść.`}
          />
        </div>
      </div>
    </div>
  );
}
