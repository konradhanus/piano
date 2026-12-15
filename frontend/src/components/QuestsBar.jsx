/**
 * Daily Quests (Zeigarnik Effect + Endowed Progress) & Level XP Progress Strip.
 */

import React from 'react';
import { CheckCircle2, Target, Sparkles } from 'lucide-react';
import { getLevelInfo } from '../retention/questEngine.js';

function formatQuestValue(q) {
  if (q.metric === 'todaySeconds') {
    const curMin = Math.floor((q.progress || 0) / 60);
    const tgtMin = Math.round(q.target / 60);
    return `${curMin}/${tgtMin} min`;
  }
  if (q.metric === 'dailyGoalMet') {
    return q.completed ? '100%' : 'W toku';
  }
  if (q.metric === 'bestScoreToday') {
    return `${Math.round((q.progress || 0) / 1000)}k / ${Math.round(q.target / 1000)}k`;
  }
  return `${q.progress || 0}/${q.target}${q.unit ? ` ${q.unit}` : ''}`;
}

export default function QuestsBar({ questsState, compact = false }) {
  if (!questsState) return null;
  const quests = questsState.quests || [];
  const doneCount = quests.filter((q) => q.completed).length;
  const level = getLevelInfo(questsState.totalXp || 0);

  return (
    <div className={`quests-panel ${compact ? 'quests-panel--compact' : ''}`}>
      <div className="quests-panel__head">
        <div className="quests-panel__title">
          <Target size={14} aria-hidden="true" style={{ color: 'var(--color-accent)' }} />
          <strong>Codzienne misje ({doneCount}/3)</strong>
          {doneCount === 3 && (
            <span className="mem-pill mem-pill--fresh">
              <Sparkles size={11} aria-hidden="true" /> Komplet + Złoty Drop!
            </span>
          )}
        </div>
        <div className="level-chip mono num" title={`${level.currentLevelXp} / ${level.nextLevelXp} XP`}>
          <span>Lv.{level.level}</span>
          <span className="song-cell-sub">{level.title}</span>
          <span className="level-chip__xp">({level.xpToNext} XP do Lv.{level.level + 1})</span>
        </div>
      </div>

      <div className="quests-grid">
        {quests.map((q) => {
          const pct = Math.min(100, Math.round(((q.progress || 0) / Math.max(1, q.target)) * 100));
          return (
            <div key={q.id} className={`quest-card ${q.completed ? 'quest-card--done' : ''}`}>
              <div className="quest-card__top">
                <span className="quest-card__name">
                  {q.completed && <CheckCircle2 size={13} style={{ color: 'var(--color-success)' }} aria-hidden="true" />}
                  {q.title}
                </span>
                <span className="quest-card__xp mono num">+{q.xp} XP</span>
              </div>
              {!compact && <div className="song-cell-sub">{q.desc}</div>}
              <div className="quest-card__bar-row">
                <div className="mem-bar" style={{ flex: 1 }} aria-hidden="true">
                  <div
                    className={`mem-bar__fill ${q.completed ? 'mem-bar__fill--fresh' : 'mem-bar__fill--rusting'}`}
                    style={{ transform: `scaleX(${Math.max(pct > 0 ? 0.04 : 0, pct / 100)})` }}
                  />
                </div>
                <span className="song-cell-sub mono num">{formatQuestValue(q)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
