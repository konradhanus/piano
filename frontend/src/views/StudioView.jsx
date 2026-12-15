/**
 * Studio View: The Signature Synthesia-style 61-key Casio LK-280 Falling Notes Workbench.
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Repeat,
  ListMusic,
  ChevronRight,
  Timer,
  Sparkles,
  Star,
  Gift,
  Crosshair,
  Gauge,
} from 'lucide-react';
import FallingNotesStage from '../studio/FallingNotesStage.jsx';
import { formatTime, midiToNoteName } from '../utils/musicTheory.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { casioMidi } from '../midi/casioMidi.js';
import { getTodayKey, recordPracticeResult } from '../utils/storage.js';
import { masteryTracker } from '../utils/masteryTracker.js';
import { computePbDelta, getNearMissMessage, launchConfetti } from '../retention/rhythmScoring.js';
import { getMemoryStatus } from '../retention/fsrsEngine.js';
import {
  STAGE_THEMES,
  SYNTH_VOICES,
  getNextDropChance,
  rollMysteryDrop,
} from '../retention/rewardEngine.js';
import {
  bucketMistakesForTimeline,
  detectWeakSpotRange,
  evaluateLoopDdaStep,
} from '../retention/practiceDdaEngine.js';
import QuestsBar from '../components/QuestsBar.jsx';
import { getZeigarnikHook } from '../retention/questEngine.js';
import { rankRecommendedSongs } from '../retention/recommenderBandit.js';

export default function StudioView({
  song,
  activeLesson,
  nextLesson,
  prefs,
  onUpdatePrefs,
  midiState,
  onOpenMidiModal,
  onOpenLibrary,
  onSelectSong,
  allSongs = [],
  glickoRating = 1200,
  favorites = [],
  onSelectLesson,
  onChangeYouTubePreset,
  progress,
  onProgressUpdated,
  fsrsCards = {},
  onFsrsUpdated,
  rewards,
  onRewardsUpdated,
  onOpenRewardsModal,
  questsState,
  onQuestEvent,
  mastery,
  isFavorite = false,
  onToggleFavorite,
}) {
  const [mode, setMode] = useState('wait'); // 'wait' | 'rhythm' | 'demo'
  const [handMode, setHandMode] = useState(activeLesson?.handMode || 'both');
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempoScale, setTempoScale] = useState(1.0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(song?.duration || 1);
  const [loopRange, setLoopRange] = useState({ a: null, b: null });
  const [seekState, setSeekState] = useState({ version: 0, sec: 0 });
  const [waitNotes, setWaitNotes] = useState(null);
  const [stats, setStats] = useState({
    hits: 0,
    perfect: 0,
    good: 0,
    missed: 0,
    wrong: 0,
    streak: 0,
    maxStreak: 0,
    totalTarget: song?.notes?.length || 0,
    score: 0,
    feverTier: 0,
    feverLabel: '',
    multiplier: 1,
  });
  const [completion, setCompletion] = useState(null);
  const [rearranging, setRearranging] = useState(false);
  const [mistakeEvents, setMistakeEvents] = useState([]);
  const [autoTempoFlow, setAutoTempoFlow] = useState(false);
  const [ddaToast, setDdaToast] = useState('');

  // Reset local studio controls when song or lesson changes
  useEffect(() => {
    setIsPlaying(false);
    setLoopRange({ a: null, b: null });
    setCurrentTime(0);
    setDuration(song?.duration || 1);
    setCompletion(null);
    setWaitNotes(null);
    setMistakeEvents([]);
    setAutoTempoFlow(false);
    setDdaToast('');
    if (activeLesson?.handMode) {
      setHandMode(activeLesson.handMode);
      setMode('wait');
    } else {
      setHandMode('both');
    }
  }, [song?.id, activeLesson?.id]);

  // Global keyboard shortcuts inside Studio (Space = Play/Pause, R = Restart)
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        pianoSynth.unlock();
        setCompletion(null);
        setIsPlaying((p) => !p);
      } else if (e.code === 'KeyR' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setCompletion(null);
        setSeekState((s) => ({ version: s.version + 1, sec: 0 }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleTogglePlay = () => {
    pianoSynth.unlock();
    if (completion) {
      setCompletion(null);
      setSeekState((s) => ({ version: s.version + 1, sec: 0 }));
      setIsPlaying(true);
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleRestart = () => {
    pianoSynth.unlock();
    setCompletion(null);
    setSeekState((s) => ({ version: s.version + 1, sec: 0 }));
    setIsPlaying(true);
  };

  const handleSeek = (sec) => {
    const clamped = Math.max(0, Math.min(duration || 1, sec));
    setCompletion(null);
    setCurrentTime(clamped);
    setSeekState((s) => ({ version: s.version + 1, sec: clamped }));
  };

  const handleTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    handleSeek(ratio * (duration || 1));
  };

  const handleSongComplete = useCallback(
    (finalStats) => {
      setIsPlaying(false);
      if (mode === 'demo') return;
      const prevMem = song?.id ? getMemoryStatus(fsrsCards[`song:${song.id}`]) : { status: 'new' };
      const wasRusting = prevMem.status === 'rusting' || prevMem.status === 'critical';

      const res = recordPracticeResult(song?.id, activeLesson?.id, finalStats, {
        tempoScale,
        mode,
      });
      masteryTracker.recordSongCompleted();

      // Update Daily Quests & award XP proportional to performance
      const directXp =
        res.gradeInfo.grade === 'SS'
          ? 85
          : res.gradeInfo.grade === 'S'
          ? 70
          : res.gradeInfo.grade === 'A'
          ? 50
          : 30;
      onQuestEvent?.({
        addNotesHit: finalStats.hits || 0,
        combo: finalStats.maxStreak || 0,
        accuracy: res.accuracy,
        score: res.score,
        addSongsCompleted: 1,
        todaySeconds: Math.floor(mastery?.todaySeconds || 0),
        dailyGoalMet: Boolean(mastery?.habit?.todayGoalMet),
        directXp,
      });

      // Roll PRD Variable Ratio Mystery Drop
      const dropRoll = rollMysteryDrop(rewards, {
        todayKey: getTodayKey(),
        accuracyPct: res.accuracy,
        grade: res.gradeInfo.grade,
        isNewPb: res.isNewPb,
        maxStreak: finalStats.maxStreak || 0,
        fullCombo: res.gradeInfo.fullCombo,
        wasRusting,
        difficulty: song?.difficulty || 1,
        currentFreezes: mastery?.habit?.streakFreezes ?? 1,
        currentStreakDays: mastery?.habit?.currentStreak || 0,
      });
      if (dropRoll.dropped && dropRoll.item?.kind === 'freeze') {
        masteryTracker.grantStreakFreeze(1);
      }
      onRewardsUpdated?.(dropRoll.state);

      const nearMiss = getNearMissMessage({
        accuracyPct: res.accuracy,
        grade: res.gradeInfo.grade,
        fullCombo: res.gradeInfo.fullCombo,
        isNewPb: res.isNewPb,
        scoreDelta: res.scoreDelta,
        missed: finalStats.missed || 0,
        wrong: finalStats.wrong || 0,
        remainingDailySec: mastery?.habit?.remainingTodaySec ?? 0,
      });

      const shouldCelebrate =
        dropRoll.dropped ||
        res.isNewPb ||
        res.gradeInfo.grade === 'SS' ||
        res.gradeInfo.grade === 'S' ||
        res.gradeInfo.fullCombo;
      if (shouldCelebrate) {
        launchConfetti({ count: dropRoll.dropped || res.gradeInfo.grade === 'SS' ? 125 : 85 });
        pianoSynth.playRewardChime(dropRoll.dropped ? 'drop' : 'victory');
        casioMidi.playVictoryLedWave('victory');
      }

      setCompletion({
        accuracy: res.accuracy,
        stars: res.stars,
        score: res.score,
        grade: res.gradeInfo.grade,
        gradeLabel: res.gradeInfo.label,
        gradeColor: res.gradeInfo.color,
        fullCombo: res.gradeInfo.fullCombo,
        isNewPb: res.isNewPb,
        scoreDelta: res.scoreDelta,
        nearMiss,
        maxStreak: finalStats.maxStreak || 0,
        hits: finalStats.hits || 0,
        totalTarget: finalStats.totalTarget || 0,
        nextReviewDays: res.songFsrsResult?.intervalDays ?? null,
        droppedItem: dropRoll.dropped ? dropRoll.item : null,
        newBadges: dropRoll.newBadges || [],
        nextDropPct: Math.round(getNextDropChance(dropRoll.state, {}) * 100),
        weakSpot: detectWeakSpotRange(
          finalStats.mistakeEvents || mistakeEvents,
          duration,
          song?.bpm || 100,
          song?.timeSignature?.[0] || 4
        ),
      });
      onProgressUpdated?.(res.progress);
      if (res.fsrsCards) onFsrsUpdated?.(res.fsrsCards);
    },
    [
      mode,
      tempoScale,
      song?.id,
      song?.difficulty,
      song?.bpm,
      song?.timeSignature,
      duration,
      mistakeEvents,
      activeLesson?.id,
      fsrsCards,
      rewards,
      mastery?.habit?.remainingTodaySec,
      mastery?.habit?.streakFreezes,
      mastery?.habit?.currentStreak,
      mastery?.todaySeconds,
      mastery?.habit?.todayGoalMet,
      onProgressUpdated,
      onFsrsUpdated,
      onRewardsUpdated,
      onQuestEvent,
    ]
  );

  // Dynamic Difficulty Adjustment (Auto-Tempo Ramp / Flow Channel) on every completed A-B loop pass
  const handleLoopPassComplete = useCallback(
    (passStats) => {
      if (!autoTempoFlow) return;
      const step = evaluateLoopDdaStep({
        currentTempo: tempoScale,
        hits: passStats.hits,
        missed: passStats.missed,
        wrong: passStats.wrong,
        targetTempo: 1.0,
      });
      setDdaToast(step.message);
      if (step.nextTempo !== tempoScale) {
        setTempoScale(step.nextTempo);
      }
      if (step.action === 'ramp_up') {
        pianoSynth.playRewardChime('ramp');
      }
      if (step.reachedTarget && rewards) {
        const badgeRoll = rollMysteryDrop(rewards, {
          todayKey: getTodayKey(),
          accuracyPct: 0, // badge-only grant without consuming drop cap
          flowRampCompleted: true,
        });
        onRewardsUpdated?.(badgeRoll.state);
        launchConfetti({ count: 70 });
      }
    },
    [autoTempoFlow, tempoScale, rewards, onRewardsUpdated]
  );

  const liveWeakSpot = useMemo(
    () => detectWeakSpotRange(mistakeEvents, duration, song?.bpm || 100, song?.timeSignature?.[0] || 4),
    [mistakeEvents, duration, song?.bpm, song?.timeSignature]
  );

  const timelineMistakeTicks = useMemo(
    () => bucketMistakesForTimeline(mistakeEvents, duration),
    [mistakeEvents, duration]
  );

  const nextRecommendedSong = useMemo(() => {
    const picks = rankRecommendedSongs(allSongs, {
      progress,
      fsrsCards,
      favorites,
      glickoRating,
      activeSongId: song?.id,
      limit: 1,
    });
    return picks[0] || null;
  }, [allSongs, progress, fsrsCards, favorites, glickoRating, song?.id]);

  const handlePracticeWeakSpot = useCallback(
    (spot) => {
      if (!spot) return;
      pianoSynth.unlock();
      setCompletion(null);
      setLoopRange({ a: spot.a, b: spot.b });
      setTempoScale(spot.recommendedTempo || 0.7);
      setAutoTempoFlow(true);
      setDdaToast(
        `Izolacja taktów ${spot.barFrom}–${spot.barTo} w tempie 70% z włączonym Auto-Tempo Flow (+5% za każde czyste przejście)!`
      );
      setSeekState((s) => ({ version: s.version + 1, sec: spot.a }));
      setIsPlaying(true);
    },
    []
  );

  const handlePresetSwitch = async (preset) => {
    if (!onChangeYouTubePreset || rearranging) return;
    setIsPlaying(false);
    setRearranging(true);
    try {
      await onChangeYouTubePreset(song.id, preset);
    } finally {
      setRearranging(false);
    }
  };

  const handleSetLoopA = () => {
    setLoopRange((prev) => ({
      a: Number(currentTime.toFixed(2)),
      b: prev.b !== null && prev.b > currentTime + 0.6 ? prev.b : null,
    }));
  };

  const handleSetLoopB = () => {
    setLoopRange((prev) => {
      const aVal = prev.a !== null ? prev.a : 0;
      if (currentTime <= aVal + 0.6) return prev;
      return { a: aVal, b: Number(currentTime.toFixed(2)) };
    });
  };

  const effBpm = Math.round((song?.bpm || 100) * tempoScale);
  const totalAttempted = stats.hits + stats.missed + stats.wrong;
  const liveAccuracy = totalAttempted > 0 ? Math.round((stats.hits / totalAttempted) * 100) : 100;
  const prevBestScore = progress?.songScores?.[song?.id]?.bestScore || 0;
  const pbDelta = computePbDelta(stats.score || 0, prevBestScore, stats.hits + stats.missed, stats.totalTarget || 1);
  const progressRatio = duration > 0 ? Math.max(0, Math.min(1, currentTime / duration)) : 0;
  const isBackendCustomSong = song?.source === 'youtube' || song?.source === 'upload';

  return (
    <>
      <div className="studio-header">
        <div className="studio-song-meta">
          {song?.id && onToggleFavorite && (
            <button
              type="button"
              className={`star-btn ${isFavorite ? 'star-btn--active' : ''}`}
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Usuń utwór z ulubionych' : 'Dodaj utwór do ulubionych'}
              title={isFavorite ? 'W ulubionych (przypięty na górze listy)' : 'Dodaj do ulubionych ★'}
            >
              <Star size={17} aria-hidden="true" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          )}
          <h1 className="studio-song-title">{song?.title || 'Wybierz utwór'}</h1>
          <span className="studio-song-artist">{song?.artist}</span>
          {song?.keySignature && <span className="studio-song-artist">{song.keySignature}</span>}
          {isBackendCustomSong && (
            <div className="seg-group" role="group" aria-label="Poziom aranżacji utworu z YouTube">
              {[
                ['easy', 'Łatwy'],
                ['medium', 'Średni'],
                ['full', 'Pełny'],
              ].map(([key, lbl]) => (
                <button
                  key={key}
                  type="button"
                  className="seg-btn"
                  aria-pressed={song.arrangementPreset === key}
                  disabled={rearranging}
                  onClick={() => handlePresetSwitch(key)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="studio-telemetry">
          <div className="tele-stat">
            <span className="tele-stat__label">Punkty (ScoreV2)</span>
            <span className="tele-stat__val mono num">
              {(stats.score || 0).toLocaleString('pl-PL')}
              {pbDelta && (
                <span className={`pb-delta ${pbDelta.ahead ? 'pb-delta--up' : 'pb-delta--down'}`}>
                  {pbDelta.ahead ? '▲' : '▼'} {pbDelta.formatted}
                </span>
              )}
            </span>
          </div>
          <div className="tele-stat">
            <span className="tele-stat__label">Trafność</span>
            <span className="tele-stat__val">{liveAccuracy}%</span>
          </div>
          <div className="tele-stat">
            <span className="tele-stat__label">Seria</span>
            <span className="tele-stat__val">
              {stats.streak}
              {stats.feverLabel && <span className="fever-chip">{stats.feverLabel}</span>}
            </span>
          </div>
          <div className="tele-stat">
            <span className="tele-stat__label">Czas</span>
            <span className="tele-stat__val">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
          <button type="button" className="btn btn--sm btn--quiet" onClick={onOpenLibrary}>
            <ListMusic size={15} aria-hidden="true" />
            Zmień utwór
          </button>
        </div>
      </div>

      {activeLesson?.tip && (
        <div className="lesson-tip-bar">
          <span>
            <strong>Wskazówka do lekcji:</strong> {activeLesson.tip}
          </span>
          {nextLesson && (
            <button
              type="button"
              className="btn btn--sm btn--quiet"
              onClick={() => onSelectLesson(nextLesson)}
            >
              Następna lekcja
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="wait-banner" role="status" aria-live="polite">
        <div className="wait-banner__text">
          {waitNotes && waitNotes.length > 0 ? (
            <>
              <span>Naciśnij podświetlone klawisze:</span>
              {waitNotes.map((n, idx) => (
                <span
                  key={`${n.pitch}-${idx}`}
                  className={`wait-key-chip ${n.hand === 'left' ? 'wait-key-chip--left' : 'wait-key-chip--right'}`}
                >
                  {midiToNoteName(n.pitch, prefs.notation)}
                  {prefs.showFingers && n.finger ? ` (palec ${n.finger})` : ''}
                </span>
              ))}
            </>
          ) : isPlaying ? (
            <span>
              {mode === 'wait'
                ? 'Tryb czekania aktywny: spadające nuty zatrzymają się na linii, aż zagrasz właściwy klawisz.'
                : mode === 'rhythm'
                ? 'Tryb rytmiczny: graj równo ze spadającymi blokami.'
                : 'Odsłuch demonstracyjny: obserwuj układ palców i zapalane diody na Casio LK-280.'}
            </span>
          ) : (
            <span>
              Naciśnij Spację lub przycisk Graj.{' '}
              {midiState.isConnected
                ? `Casio LK-280 gotowe do podświetlania klawiszy (Lewa Ch ${midiState.settings.leftChannel}, Prawa Ch ${midiState.settings.rightChannel}).`
                : 'Możesz podłączyć Casio LK-280 przez USB lub grać klawiaturą komputera (Z do M, Q do P) i myszką.'}
            </span>
          )}
        </div>

        {!midiState.isConnected && (
          <button type="button" className="btn btn--sm" onClick={onOpenMidiModal}>
            <Sparkles size={14} aria-hidden="true" />
            Podłącz Casio LK-280
          </button>
        )}
      </div>

      {/* Signature 61-Key Falling Notes Stage */}
      <div className="stage-shell">
        <FallingNotesStage
          song={song}
          mode={mode}
          handMode={handMode}
          accompanyOtherHand={prefs.accompanyOtherHand}
          isPlaying={isPlaying}
          tempoScale={tempoScale}
          metronomeOn={prefs.metronomeOn}
          notation={prefs.notation}
          keyLabelMode={prefs.keyLabelMode}
          showFingers={prefs.showFingers}
          keyRange={prefs.keyRange}
          stageTheme={prefs.stageTheme || 'ribbon'}
          loopRange={loopRange}
          seekVersion={seekState.version}
          seekTargetSec={seekState.sec}
          onTimeUpdate={(t, d) => {
            setCurrentTime(t);
            if (d) setDuration(d);
          }}
          onStatsUpdate={setStats}
          onSongComplete={handleSongComplete}
          onLoopPassComplete={handleLoopPassComplete}
          onMistakesUpdate={setMistakeEvents}
          onWaitPromptChange={setWaitNotes}
          onStopRequest={() => setIsPlaying(false)}
        />

        {completion && (
          <div className="stage-complete" role="region" aria-label="Podsumowanie ćwiczenia">
            <div className="stage-complete__panel stage-complete__panel--rich">
              <div className="grade-hero">
                <div
                  className={`grade-emblem grade-emblem--${completion.grade}`}
                  style={{ '--grade-col': completion.gradeColor }}
                >
                  {completion.grade}
                </div>
                <div className="grade-hero__meta">
                  <div className="grade-hero__badges">
                    {completion.isNewPb && <span className="pb-badge">NOWY REKORD PB</span>}
                    {completion.fullCombo && <span className="fc-badge">FULL COMBO</span>}
                    {completion.nextReviewDays && (
                      <span className="mem-pill mem-pill--fresh mono">
                        FSRS: kolejna powtórka za {completion.nextReviewDays} dni
                      </span>
                    )}
                  </div>
                  <h2>{completion.gradeLabel || 'Utwór ukończony'}</h2>
                  <p className="view-header__sub">{completion.nearMiss}</p>
                </div>
              </div>

              <div className="stage-complete__stats">
                <div className="stage-complete__metric">
                  <span className="stage-complete__num mono num">
                    {(completion.score || 0).toLocaleString('pl-PL')}
                  </span>
                  <span className="stage-complete__label">ScoreV2</span>
                </div>
                <div className="stage-complete__metric">
                  <span className="stage-complete__num">{completion.accuracy}%</span>
                  <span className="stage-complete__label">Trafność</span>
                </div>
                <div className="stage-complete__metric">
                  <span className="stage-complete__num">{completion.maxStreak}×</span>
                  <span className="stage-complete__label">Najdłuższa seria</span>
                </div>
                <div className="stage-complete__metric">
                  <span className="stage-complete__num">{completion.stars}/3 ★</span>
                  <span className="stage-complete__label">Gwiazdki</span>
                </div>
              </div>

              {completion.droppedItem ? (
                <div className="drop-reveal-card" role="status">
                  <Gift size={18} aria-hidden="true" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div className="drop-reveal-card__title">
                      ZŁOTY DROP (PRD): {completion.droppedItem.name}
                    </div>
                    <div className="song-cell-sub">{completion.droppedItem.desc}</div>
                  </div>
                  {(completion.droppedItem.kind === 'voice' || completion.droppedItem.kind === 'theme') && (
                    <button
                      type="button"
                      className="btn btn--sm btn--primary"
                      onClick={() => {
                        if (completion.droppedItem.kind === 'voice') {
                          onUpdatePrefs({ synthVoice: completion.droppedItem.id });
                        } else {
                          onUpdatePrefs({ stageTheme: completion.droppedItem.id });
                        }
                      }}
                    >
                      Załóż teraz
                    </button>
                  )}
                </div>
              ) : (
                <div className="drop-pity-hint song-cell-sub mono">
                  Szansa na kolejny Złoty Drop (PRD): <strong>{completion.nextDropPct}%</strong>
                  {completion.newBadges?.length > 0 && (
                    <span> · Nowa odznaka: {completion.newBadges.map((b) => b.name).join(', ')}!</span>
                  )}
                </div>
              )}

              {questsState && (
                <div style={{ width: '100%' }}>
                  <QuestsBar questsState={questsState} compact />
                  {(() => {
                    const hook = getZeigarnikHook(questsState);
                    return hook ? (
                      <div className="zeigarnik-hint mono">{hook.message}</div>
                    ) : null;
                  })()}
                </div>
              )}

              <div className="stage-complete__actions">
                {completion.weakSpot && (
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => handlePracticeWeakSpot(completion.weakSpot)}
                  >
                    <Crosshair size={15} aria-hidden="true" />
                    Przećwicz trudny fragment (takt {completion.weakSpot.barFrom}–{completion.weakSpot.barTo} · 70%)
                  </button>
                )}
                <button
                  type="button"
                  className={`btn ${completion.weakSpot ? '' : 'btn--primary'}`}
                  onClick={handleRestart}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Zagraj ponownie
                </button>
                {nextLesson ? (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setCompletion(null);
                      onSelectLesson(nextLesson);
                    }}
                  >
                    Następna lekcja
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                ) : nextRecommendedSong && onSelectSong ? (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setCompletion(null);
                      onSelectSong(nextRecommendedSong.song);
                    }}
                    title={`Ranker: ${nextRecommendedSong.reason}`}
                  >
                    Następny: {nextRecommendedSong.song.title.slice(0, 22)}
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setCompletion(null);
                      onOpenLibrary();
                    }}
                  >
                    Wybierz kolejny utwór
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Timeline Scrubber, Sections & A-B Loop */}
      <div className="timeline-bar">
        <div className="timeline-row">
          <span className="mono song-cell-sub">{formatTime(currentTime)}</span>
          <div
            className="timeline-track"
            role="slider"
            tabIndex={0}
            aria-label="Pozycja w utworze"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={handleTimelineClick}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') handleSeek(currentTime + 3);
              if (e.key === 'ArrowLeft') handleSeek(currentTime - 3);
            }}
          >
            <div className="timeline-rail">
              {loopRange.a !== null && loopRange.b !== null && duration > 0 && (
                <div
                  className="timeline-loop"
                  style={{
                    left: `${(loopRange.a / duration) * 100}%`,
                    width: `${((loopRange.b - loopRange.a) / duration) * 100}%`,
                  }}
                />
              )}
              {timelineMistakeTicks.map((mk, idx) => (
                <span
                  key={`${mk.pct}-${idx}`}
                  className="timeline-mistake-tick"
                  style={{ left: `${mk.pct}%` }}
                  title="Miejsce błędu (kliknij „Przećwicz trudny fragment”, aby zapętlić)"
                />
              ))}
              <div
                className="timeline-fill"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>
          <span className="mono song-cell-sub">{formatTime(duration)}</span>
        </div>

        <div className="timeline-sections">
          <div className="section-chips">
            {(song?.sections || []).map((sec, idx) => (
              <button
                key={`${sec.label}-${idx}`}
                type="button"
                className="section-chip"
                onClick={() => handleSeek(sec.time)}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="section-chips">
            <button
              type="button"
              className={`section-chip ${loopRange.a !== null ? 'section-chip--active' : ''}`}
              onClick={handleSetLoopA}
            >
              <Repeat size={12} aria-hidden="true" style={{ display: 'inline', marginRight: 4 }} />
              {loopRange.a !== null ? `A: ${formatTime(loopRange.a)}` : 'Pętla A'}
            </button>
            <button
              type="button"
              className={`section-chip ${loopRange.b !== null ? 'section-chip--active' : ''}`}
              onClick={handleSetLoopB}
            >
              {loopRange.b !== null ? `B: ${formatTime(loopRange.b)}` : 'Pętla B'}
            </button>
            {(loopRange.a !== null || loopRange.b !== null) && (
              <>
                <button
                  type="button"
                  className={`section-chip ${autoTempoFlow ? 'section-chip--flow' : ''}`}
                  aria-pressed={autoTempoFlow}
                  onClick={() => {
                    const next = !autoTempoFlow;
                    setAutoTempoFlow(next);
                    setDdaToast(
                      next
                        ? 'Auto-Tempo Flow aktywne: +5% tempa po każdym czystym przejściu pętli (≥95%)!'
                        : ''
                    );
                  }}
                  title="Dynamiczne dostosowanie tempa: +5% przy ≥95% trafności, -5% przy <75%"
                >
                  <Gauge size={12} aria-hidden="true" style={{ display: 'inline', marginRight: 4 }} />
                  Auto-Tempo Flow: {autoTempoFlow ? 'Wł.' : 'Wył.'}
                </button>
                <button
                  type="button"
                  className="section-chip"
                  onClick={() => {
                    setLoopRange({ a: null, b: null });
                    setAutoTempoFlow(false);
                    setDdaToast('');
                  }}
                >
                  Wyczyść pętlę
                </button>
              </>
            )}
            {liveWeakSpot && (
              <button
                type="button"
                className="section-chip section-chip--weak"
                onClick={() => handlePracticeWeakSpot(liveWeakSpot)}
                title="Monkeytype Weak-Spot Drill: automatycznie zapętla najsłabsze takty w tempie 70% z Auto-Tempo"
              >
                <Crosshair size={12} aria-hidden="true" style={{ display: 'inline', marginRight: 4 }} />
                Trudny fragment (takt {liveWeakSpot.barFrom}–{liveWeakSpot.barTo})
              </button>
            )}
          </div>
        </div>
        {ddaToast && (
          <div className="dda-toast mono" role="status" aria-live="polite">
            <Gauge size={13} aria-hidden="true" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
            <span>{ddaToast}</span>
          </div>
        )}
      </div>

      {/* Machined Transport & Practice Deck */}
      <div className="transport-deck">
        <div className="transport-group">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleTogglePlay}
          >
            {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {isPlaying ? 'Pauza' : 'Graj'}
          </button>

          <button
            type="button"
            className="btn btn--icon"
            onClick={handleRestart}
            aria-label="Od początku"
            title="Od początku (R)"
          >
            <RotateCcw size={16} aria-hidden="true" />
          </button>

          <div className="seg-group" role="group" aria-label="Tryb ćwiczenia">
            {[
              ['wait', 'Czekaj na mnie'],
              ['rhythm', 'W rytmie'],
              ['demo', 'Odsłuch'],
            ].map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className="seg-btn"
                aria-pressed={mode === val}
                onClick={() => setMode(val)}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="transport-group">
          <div className="seg-group" role="group" aria-label="Wybór ręki">
            {[
              ['both', 'Obie ręce'],
              ['right', 'Prawa'],
              ['left', 'Lewa'],
            ].map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                className="seg-btn"
                aria-pressed={handMode === val}
                onClick={() => setHandMode(val)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="tempo-control">
            <label htmlFor="tempo-slider" className="song-cell-sub">
              Tempo
            </label>
            <input
              id="tempo-slider"
              type="range"
              min={0.35}
              max={1.4}
              step={0.05}
              className="range-input"
              value={tempoScale}
              onChange={(e) => setTempoScale(Number(e.target.value))}
            />
            <span className="tempo-control__val">
              {Math.round(tempoScale * 100)}% ({effBpm} BPM)
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Secondary Preferences Strip */}
      <div className="studio-options-row">
        <div className="transport-group">
          <button
            type="button"
            className={`btn btn--sm ${prefs.metronomeOn ? '' : 'btn--quiet'}`}
            aria-pressed={prefs.metronomeOn}
            onClick={() => onUpdatePrefs({ metronomeOn: !prefs.metronomeOn })}
          >
            <Timer size={14} aria-hidden="true" />
            Metronom: {prefs.metronomeOn ? 'Wł.' : 'Wył.'}
          </button>

          <button
            type="button"
            className={`btn btn--sm ${prefs.showFingers ? '' : 'btn--quiet'}`}
            aria-pressed={prefs.showFingers}
            onClick={() => onUpdatePrefs({ showFingers: !prefs.showFingers })}
          >
            Palce (1-5): {prefs.showFingers ? 'Pokaż' : 'Ukryj'}
          </button>

          {handMode !== 'both' && (
            <button
              type="button"
              className={`btn btn--sm ${prefs.accompanyOtherHand ? '' : 'btn--quiet'}`}
              aria-pressed={prefs.accompanyOtherHand}
              onClick={() => onUpdatePrefs({ accompanyOtherHand: !prefs.accompanyOtherHand })}
            >
              Akompaniament: {prefs.accompanyOtherHand ? 'Tak' : 'Nie'}
            </button>
          )}
        </div>

        <div className="transport-group">
          <label className="visually-hidden" htmlFor="label-mode-sel">
            Etykiety klawiszy
          </label>
          <select
            id="label-mode-sel"
            className="inline-select"
            value={prefs.keyLabelMode}
            onChange={(e) => onUpdatePrefs({ keyLabelMode: e.target.value })}
          >
            <option value="c_only">Etykiety: tylko klawisze C</option>
            <option value="all">Etykiety: wszystkie klawisze</option>
            <option value="active">Etykiety: tylko aktywne</option>
            <option value="qwerty">Etykiety: skróty PC (Z-M, Q-P)</option>
          </select>

          <label className="visually-hidden" htmlFor="notation-sel">
            System nazw nut
          </label>
          <select
            id="notation-sel"
            className="inline-select"
            value={prefs.notation}
            onChange={(e) => onUpdatePrefs({ notation: e.target.value })}
          >
            <option value="pl">Polskie (C, D, E… H)</option>
            <option value="intl">Międzynarodowe (C, D, E… B)</option>
            <option value="solfege">Solmizacja (Do, Re, Mi…)</option>
          </select>

          <label className="visually-hidden" htmlFor="voice-sel">
            Brzmienie syntezatora
          </label>
          <select
            id="voice-sel"
            className="inline-select"
            value={prefs.synthVoice || 'acoustic'}
            onChange={(e) => onUpdatePrefs({ synthVoice: e.target.value })}
            title="Brzmienie syntezatora (odblokuj kolejne w dropach PRD)"
          >
            {SYNTH_VOICES.map((v) => {
              const owned = (rewards?.unlockedVoices || ['acoustic']).includes(v.id);
              return (
                <option key={v.id} value={v.id} disabled={!owned}>
                  {owned ? `♪ ${v.name}` : `🔒 ${v.name}`}
                </option>
              );
            })}
          </select>

          <label className="visually-hidden" htmlFor="theme-sel">
            Motyw sceny Canvas
          </label>
          <select
            id="theme-sel"
            className="inline-select"
            value={prefs.stageTheme || 'ribbon'}
            onChange={(e) => onUpdatePrefs({ stageTheme: e.target.value })}
            title="Motyw wizualny sceny (odblokuj kolejne w dropach PRD)"
          >
            {STAGE_THEMES.map((t) => {
              const owned = (rewards?.unlockedThemes || ['ribbon']).includes(t.id);
              return (
                <option key={t.id} value={t.id} disabled={!owned}>
                  {owned ? `◆ ${t.name}` : `🔒 ${t.name}`}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            className="btn btn--sm btn--quiet btn--icon"
            onClick={onOpenRewardsModal}
            aria-label="Otwórz kolekcję brzmień i motywów"
            title="Kolekcja brzmień, motywów i dropów PRD"
          >
            <Gift size={14} aria-hidden="true" style={{ color: 'var(--color-accent)' }} />
          </button>

          <label className="visually-hidden" htmlFor="range-sel">
            Zakres klawiatury
          </label>
          <select
            id="range-sel"
            className="inline-select"
            value={prefs.keyRange}
            onChange={(e) => onUpdatePrefs({ keyRange: e.target.value })}
          >
            <option value="61">61 klawiszy (Casio LK-280)</option>
            <option value="88">88 klawiszy (Fortepian)</option>
          </select>

          <button
            type="button"
            className="btn btn--sm btn--quiet btn--icon"
            onClick={() => {
              const nextMuted = !prefs.synthMuted;
              pianoSynth.setMuted(nextMuted);
              onUpdatePrefs({ synthMuted: nextMuted });
            }}
            aria-label={prefs.synthMuted ? 'Włącz dźwięk syntezatora' : 'Wycisz syntezator'}
          >
            {prefs.synthMuted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </>
  );
}
