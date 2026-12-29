/**
 * Screens 01 & 02: Studio Practice Workbench (642px 61-key Stage + Progressive-Disclosure Tools Popover)
 * and Serene Session Summary Overlay (1:1 Piano Studio Atelier v2).
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import FallingNotesStage from '../studio/FallingNotesStage.jsx';
import {
  SUMMARY_SPLIT_MIDI,
  resolveSpaceKeyAction,
  resolveSummaryKeyAction,
  shouldAutoStartLessonOnKey,
} from '../studio/playbackState.js';
import { getActiveLessonCue } from '../data/course.js';
import { QWERTY_TO_MIDI, formatTime, midiToNoteName } from '../utils/musicTheory.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { casioMidi } from '../midi/casioMidi.js';
import { getTodayKey, recordPracticeResult } from '../utils/storage.js';
import { masteryTracker } from '../utils/masteryTracker.js';
import {
  GRADE_SCALE,
  getGradeDetails,
  getNearMissMessage,
  launchConfetti,
} from '../retention/rhythmScoring.js';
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
import {
  DRILL_BAR_SIZES,
  DRILL_REP_TARGETS,
  computeSongBarBlocks,
  findBarBlockIndex,
  getDrillCountdownState,
} from '../retention/barDrillEngine.js';
import { buildPostSessionCarousel } from '../retention/recommenderBandit.js';
import { loadReelsProfile } from '../retention/reelsFeedEngine.js';
import { clampTier, getTierMeta } from '../data/arrangementEngine.js';
import {
  analyzeTierProgress,
  getSongTierStatusMap,
  recommendTierForSong,
} from '../retention/skillAnalytics.js';
import { TierLadderControl } from '../components/SongTierLadder.jsx';
import SongTonePicker, { resolveToneForSong } from '../components/SongTonePicker.jsx';
import { TrendIndicator, TrendSparkline } from '../components/ProgressCharts.jsx';

function formatCompactPractice(seconds) {
  const sec = Math.max(0, Math.floor(Number(seconds) || 0));
  if (sec < 60) return sec >= 15 ? `${sec} s` : '';
  const mins = Math.floor(sec / 60);
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${hrs} h ${rem} m` : `${hrs} h`;
}

export default function StudioView({
  song,
  activeLesson,
  nextLesson,
  prefs,
  onUpdatePrefs,
  midiState,
  onOpenLibrary,
  onOpenAnalytics,
  onSelectSong,
  onChangeSongTier,
  allSongs = [],
  glickoRating = 1200,
  favorites = [],
  onSelectLesson,
  onChangeYouTubePreset,
  progress,
  onProgressUpdated,
  attempts = [],
  onAttemptsUpdated,
  pianistProfile = null,
  fsrsCards = {},
  onFsrsUpdated,
  rewards,
  onRewardsUpdated,
  questsState,
  onQuestEvent,
  mastery,
  isFavorite = false,
  onToggleFavorite,
  selectedToneBySong = {},
  onSelectSongTone = null,
  onSelectLiveToneMode = null,
  cheaterMode = false,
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
  const [toolsOpen, setToolsOpen] = useState(false);
  const [toneOpen, setToneOpen] = useState(false);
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
  const [carouselFilter, setCarouselFilter] = useState('mix');
  const carouselTrackRef = useRef(null);
  const [rearranging, setRearranging] = useState(false);
  const [mistakeEvents, setMistakeEvents] = useState([]);
  const [autoTempoFlow, setAutoTempoFlow] = useState(false);
  const [barsPerDrill, setBarsPerDrill] = useState(2);
  const [drillBlockIdx, setDrillBlockIdx] = useState(null);
  const [loopTargetPasses, setLoopTargetPasses] = useState(5);
  const [loopPassesDone, setLoopPassesDone] = useState(0);
  const [autoAdvanceDrill, setAutoAdvanceDrill] = useState(true);
  const [drillBanner, setDrillBanner] = useState('');
  const [showBigLessonCues, setShowBigLessonCues] = useState(true);
  const loopPassesRef = useRef(0);
  const drillBannerTimerRef = useRef(null);
  const lessonLoadedAtRef = useRef(typeof performance !== 'undefined' ? performance.now() : 0);
  const toolsRef = useRef(null);
  const toneDeckRef = useRef(null);

  const showDrillBanner = useCallback((msg) => {
    setDrillBanner(msg);
    if (drillBannerTimerRef.current) clearTimeout(drillBannerTimerRef.current);
    drillBannerTimerRef.current = setTimeout(() => setDrillBanner(''), 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (drillBannerTimerRef.current) clearTimeout(drillBannerTimerRef.current);
    };
  }, []);

  const barBlocks = useMemo(
    () => computeSongBarBlocks(song, barsPerDrill),
    [song, barsPerDrill]
  );

  // Reset local studio state when song or lesson changes
  useEffect(() => {
    setIsPlaying(false);
    setLoopRange({ a: null, b: null });
    setDrillBlockIdx(null);
    loopPassesRef.current = 0;
    setLoopPassesDone(0);
    setDrillBanner('');
    setCurrentTime(0);
    setDuration(song?.duration || 1);
    setCompletion(null);
    setCarouselFilter('mix');
    setWaitNotes(null);
    setMistakeEvents([]);
    setAutoTempoFlow(false);
    lessonLoadedAtRef.current = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (activeLesson?.handMode) {
      setHandMode(activeLesson.handMode);
      setMode('wait');
    } else {
      setHandMode('both');
    }
  }, [song?.id, song?.tier, activeLesson?.id]);

  // Close Tools or Casio Tone popover on Escape / outside click
  useEffect(() => {
    if (!toolsOpen && !toneOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setToolsOpen(false);
        setToneOpen(false);
      }
    };
    const onDocDown = (e) => {
      if (toneOpen && toneDeckRef.current && !toneDeckRef.current.contains(e.target)) {
        setToneOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDocDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDocDown);
    };
  }, [toolsOpen, toneOpen]);

  // Close tone popover when song changes
  useEffect(() => {
    setToneOpen(false);
  }, [song?.id, activeLesson?.id]);

  const songBaseId = song?.baseSongId || song?.id || null;
  const activeTone = useMemo(
    () => resolveToneForSong(song, selectedToneBySong),
    [song, selectedToneBySong]
  );
  const liveToneMode = midiState?.settings?.liveToneMode || 'casio_sysex';
  const casioToneSynced =
    Boolean(midiState?.isConnected) &&
    ((liveToneMode === 'casio_sysex' &&
      (midiState?.casioA01SyncStatus === 'synced_a01' ||
        midiState?.casioA01SyncStatus === 'synced_soft_local')) ||
      liveToneMode === 'casio_thru');
  const cheaterNeedsCasioMuteTip =
    cheaterMode &&
    Boolean(midiState?.isConnected) &&
    liveToneMode === 'casio_sysex' &&
    !midiState?.sysexEnabled;

  const activeHandPreset =
    handMode === 'both'
      ? 'both'
      : handMode === 'right'
      ? prefs.accompanyOtherHand
        ? 'right_auto'
        : 'right'
      : prefs.accompanyOtherHand
      ? 'left_auto'
      : 'left';

  const applyHandPreset = useCallback(
    (preset) => {
      if (preset === 'both') {
        setHandMode('both');
        onUpdatePrefs({ accompanyOtherHand: false });
      } else if (preset === 'right') {
        setHandMode('right');
        onUpdatePrefs({ accompanyOtherHand: false });
      } else if (preset === 'right_auto') {
        setHandMode('right');
        onUpdatePrefs({ accompanyOtherHand: true });
      } else if (preset === 'left') {
        setHandMode('left');
        onUpdatePrefs({ accompanyOtherHand: false });
      } else if (preset === 'left_auto') {
        setHandMode('left');
        onUpdatePrefs({ accompanyOtherHand: true });
      }
    },
    [onUpdatePrefs]
  );

  const playbackSnapshotRef = useRef({
    hasActiveLesson: false,
    isCompletionOpen: false,
    isPlaying: false,
    mode: 'wait',
    currentTime: 0,
    duration: 1,
    hasActiveLoop: false,
  });
  playbackSnapshotRef.current = {
    hasActiveLesson: Boolean(activeLesson),
    isCompletionOpen: Boolean(completion),
    isPlaying,
    mode,
    currentTime,
    duration,
    hasActiveLoop:
      loopRange.a !== null && loopRange.b !== null && loopRange.b > loopRange.a + 0.5,
  };

  // Hands-free lesson start: pressing ANY piano key (Casio LK-280, QWERTY, or on-screen key)
  // immediately starts the lesson without needing Spacebar!
  const handlePausedKeyPress = useCallback(() => {
    const snap = playbackSnapshotRef.current;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (
      shouldAutoStartLessonOnKey({
        hasActiveLesson: snap.hasActiveLesson,
        isPlaying: snap.isPlaying,
        isCompletionOpen: snap.isCompletionOpen,
        mode: snap.mode,
        currentTime: snap.currentTime,
        elapsedSinceLoadedMs: now - lessonLoadedAtRef.current,
      })
    ) {
      pianoSynth.unlock();
      setIsPlaying(true);
    }
  }, []);

  const handleRestart = useCallback(() => {
    pianoSynth.unlock();
    setCompletion(null);
    setCurrentTime(0);
    setSeekState((s) => ({ version: s.version + 1, sec: 0 }));
    setIsPlaying(true);
  }, []);

  const handleTogglePlay = useCallback(() => {
    pianoSynth.unlock();
    const decision = resolveSpaceKeyAction(playbackSnapshotRef.current);
    if (decision.action === 'restart') {
      handleRestart();
      return;
    }
    setIsPlaying(decision.nextIsPlaying);
  }, [handleRestart]);

  // Global keyboard shortcuts inside Studio (Space = Play/Pause or Restart after completion, R = Restart)
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (
          document.activeElement instanceof HTMLElement &&
          document.activeElement.tagName === 'BUTTON'
        ) {
          document.activeElement.blur();
        }
        handleTogglePlay();
      } else if (e.code === 'KeyR' && !playbackSnapshotRef.current.isCompletionOpen) {
        e.preventDefault();
        handleRestart();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleTogglePlay, handleRestart]);

  // Keep live targets for right-hand summary advance (next lesson or top recommended song)
  const summaryNextTargetRef = useRef({ nextLesson: null, nextSong: null, onSelectLesson: null, onSelectSong: null });

  // When the Session Summary modal is open:
  //  - Any key LEFT of Middle C (C4, MIDI < 60, e.g. C2–H3 / QWERTY Z–M) replays the current lesson/song.
  //  - Middle C or any key RIGHT of center (MIDI >= 60, e.g. C4–C7 / QWERTY Q–P) starts the NEXT lesson (or next song)!
  useEffect(() => {
    if (!completion) return undefined;
    const shownAt = performance.now();
    const GRACE_MS = 850; // protect against trailing fingers from the song's final chord
    let acted = false;

    const triggerPitchAction = (pitch) => {
      if (acted) return;
      if (performance.now() - shownAt < GRACE_MS) return;
      acted = true;
      const targets = summaryNextTargetRef.current;
      const action = resolveSummaryKeyAction({
        pitch,
        hasNextLesson: Boolean(targets.nextLesson && targets.onSelectLesson),
        hasNextSong: Boolean(targets.nextSong && targets.onSelectSong),
        splitMidi: SUMMARY_SPLIT_MIDI,
      });

      if (action === 'next_lesson' && targets.nextLesson && targets.onSelectLesson) {
        pianoSynth.unlock();
        setCompletion(null);
        targets.onSelectLesson(targets.nextLesson);
      } else if (action === 'next_song' && targets.nextSong && targets.onSelectSong) {
        pianoSynth.unlock();
        setCompletion(null);
        targets.onSelectSong(targets.nextSong);
      } else {
        handleRestart();
      }
    };

    const unsubMidi = casioMidi.onNote((ev) => {
      if (ev.type === 'noteon') triggerPitchAction(ev.pitch);
    });

    const onKeyDown = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const midi = QWERTY_TO_MIDI[e.code];
      if (midi !== undefined) {
        e.preventDefault();
        triggerPitchAction(midi);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      unsubMidi();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [completion, handleRestart]);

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
      const activeTier = clampTier(song?.tier ?? song?.difficulty ?? 2);
      const activeScope = song?.scope || (activeTier <= 2 ? 'fragment' : activeTier === 3 ? 'extended' : 'full');
      const weakSpot = detectWeakSpotRange(
        finalStats.mistakeEvents || mistakeEvents,
        duration,
        song?.bpm || 100,
        song?.timeSignature?.[0] || 4
      );
      const prevMem = song?.id
        ? getMemoryStatus(fsrsCards[`song:${song.id}::t${activeTier}`] || fsrsCards[`song:${song.id}`])
        : { status: 'new' };
      const wasRusting = prevMem.status === 'rusting' || prevMem.status === 'critical';

      const res = recordPracticeResult(song?.id, activeLesson?.id, finalStats, {
        tempoScale,
        mode,
        handMode,
        tier: activeTier,
        scope: activeScope,
        durationSec: duration,
        weakSpotBar: weakSpot?.barFrom ?? null,
      });
      if (res.attempts && onAttemptsUpdated) {
        onAttemptsUpdated(res.attempts);
      }
      masteryTracker.recordSongCompleted();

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
        launchConfetti({ count: dropRoll.dropped || res.gradeInfo.grade === 'SS' ? 120 : 80 });
        pianoSynth.playRewardChime(dropRoll.dropped ? 'drop' : 'victory');
        casioMidi.playVictoryLedWave('victory');
      }

      const tierAnalysisAfter =
        !activeLesson && song?.id
          ? analyzeTierProgress(
              res.attempts || attempts,
              song.id,
              activeTier,
              res.progress,
              song.defaultTier || song.difficulty || 2
            )
          : null;

      setCarouselFilter('mix');
      setCompletion({
        tier: activeTier,
        tierLabel: getTierMeta(activeTier).label,
        scopeLabel: song?.scopeLabel || getTierMeta(activeTier).defaultScopeLabel,
        tempoPct: Math.round(tempoScale * 100),
        accuracy: res.accuracy,
        stars: res.stars,
        score: res.score,
        grade: res.gradeInfo.grade,
        gradeLabel: res.gradeInfo.label,
        gradeVerdict: res.gradeInfo.verdict,
        gradeMeaning: res.gradeInfo.meaning,
        gradeTone: res.gradeInfo.tone,
        fullCombo: res.gradeInfo.fullCombo,
        isNewPb: res.isNewPb,
        accuracyDeltaVsLast: res.accuracyDeltaVsLast,
        scoreDeltaVsLast: res.scoreDeltaVsLast,
        prevTierAccuracy: res.prevTierAccuracy,
        prevTierTempoPct: res.prevTierTempoPct,
        tierAnalysis: tierAnalysisAfter,
        nearMiss,
        maxStreak: finalStats.maxStreak || 0,
        nextReviewDays: res.songFsrsResult?.intervalDays ?? null,
        droppedItem: dropRoll.dropped ? dropRoll.item : null,
        newBadges: dropRoll.newBadges || [],
        nextDropPct: Math.round(getNextDropChance(dropRoll.state, {}) * 100),
        weakSpot,
      });
      onProgressUpdated?.(res.progress);
      if (res.fsrsCards) onFsrsUpdated?.(res.fsrsCards);
    },
    [
      mode,
      handMode,
      tempoScale,
      song?.id,
      song?.tier,
      song?.scope,
      song?.scopeLabel,
      song?.defaultTier,
      song?.difficulty,
      song?.bpm,
      song?.timeSignature,
      duration,
      mistakeEvents,
      attempts,
      activeLesson?.id,
      fsrsCards,
      rewards,
      mastery?.habit?.remainingTodaySec,
      mastery?.habit?.streakFreezes,
      mastery?.habit?.currentStreak,
      mastery?.todaySeconds,
      mastery?.habit?.todayGoalMet,
      onProgressUpdated,
      onAttemptsUpdated,
      onFsrsUpdated,
      onRewardsUpdated,
      onQuestEvent,
    ]
  );

  const hasActiveLoop =
    loopRange.a !== null && loopRange.b !== null && loopRange.b > loopRange.a + 0.5;
  const activeBarBlock =
    drillBlockIdx !== null && barBlocks[drillBlockIdx] ? barBlocks[drillBlockIdx] : null;
  const drillCountdown = useMemo(
    () => getDrillCountdownState(loopPassesDone, loopTargetPasses),
    [loopPassesDone, loopTargetPasses]
  );

  const handleStartBarDrill = useCallback(
    (explicitIdx = null, explicitBlocks = null) => {
      const list = explicitBlocks || barBlocks;
      if (!list || list.length === 0) return;
      const idx =
        explicitIdx !== null
          ? Math.max(0, Math.min(list.length - 1, explicitIdx))
          : findBarBlockIndex(list, currentTime);
      const blk = list[idx];
      if (!blk) return;
      pianoSynth.unlock();
      setCompletion(null);
      setDrillBlockIdx(idx);
      setLoopRange({ a: blk.a, b: blk.b });
      loopPassesRef.current = 0;
      setLoopPassesDone(0);
      setCurrentTime(blk.a);
      setSeekState((s) => ({ version: s.version + 1, sec: blk.a }));
      setIsPlaying(true);
    },
    [barBlocks, currentTime]
  );

  const handleClearLoop = useCallback(
    (continueFrom = null) => {
      setLoopRange({ a: null, b: null });
      setDrillBlockIdx(null);
      loopPassesRef.current = 0;
      setLoopPassesDone(0);
      setAutoTempoFlow(false);
      if (typeof continueFrom === 'number') {
        const clamped = Math.max(0, Math.min(duration || 1, continueFrom));
        setCurrentTime(clamped);
        setSeekState((s) => ({ version: s.version + 1, sec: clamped }));
        setIsPlaying(true);
      }
    },
    [duration]
  );

  const handleToggleBarDrill = useCallback(() => {
    if (hasActiveLoop) {
      handleClearLoop();
    } else {
      handleStartBarDrill();
    }
  }, [hasActiveLoop, handleClearLoop, handleStartBarDrill]);

  const handlePrevDrill = useCallback(() => {
    if (drillBlockIdx !== null && drillBlockIdx > 0) {
      handleStartBarDrill(drillBlockIdx - 1);
    }
  }, [drillBlockIdx, handleStartBarDrill]);

  const handleAdvanceDrill = useCallback(() => {
    if (drillBlockIdx !== null && drillBlockIdx + 1 < barBlocks.length) {
      handleStartBarDrill(drillBlockIdx + 1);
      return;
    }
    if (drillBlockIdx === null && loopRange.b !== null && loopRange.b < (duration || 0) - 1.2) {
      handleClearLoop(loopRange.b);
      return;
    }
    handleClearLoop(0);
  }, [drillBlockIdx, barBlocks.length, loopRange.b, duration, handleStartBarDrill, handleClearLoop]);

  const handleLoopPassComplete = useCallback(
    (passStats) => {
      const nextDone = loopPassesRef.current + 1;
      loopPassesRef.current = nextDone;
      setLoopPassesDone(nextDone);

      // Automatically advance to the next bar block once the target repetitions (e.g. 5/5) are completed!
      if (autoAdvanceDrill && nextDone >= loopTargetPasses) {
        pianoSynth.playRewardChime('ramp');
        if (drillBlockIdx !== null && drillBlockIdx + 1 < barBlocks.length) {
          const prevLabel = barBlocks[drillBlockIdx]?.label || 'Fragment';
          const nextBlock = barBlocks[drillBlockIdx + 1];
          showDrillBanner(`✓ ${prevLabel} zaliczone (${nextDone}/${loopTargetPasses}) → teraz ${nextBlock.label}`);
          handleStartBarDrill(drillBlockIdx + 1);
        } else if (drillBlockIdx === null && loopRange.b !== null && loopRange.b < (duration || 0) - 1.2) {
          showDrillBanner(`✓ Fragment zaliczony (${nextDone}/${loopTargetPasses}) — gramy dalej`);
          handleClearLoop(loopRange.b);
        } else {
          showDrillBanner('✓ Wszystkie takty zaliczone! Teraz zagraj cały utwór.');
          launchConfetti({ count: 70 });
          handleClearLoop(0);
        }
        return;
      }

      if (nextDone === loopTargetPasses) {
        pianoSynth.playRewardChime('ramp');
      }

      if (!autoTempoFlow) return;
      const step = evaluateLoopDdaStep({
        currentTempo: tempoScale,
        hits: passStats.hits,
        missed: passStats.missed,
        wrong: passStats.wrong,
        targetTempo: 1.0,
      });
      if (step.nextTempo !== tempoScale) {
        setTempoScale(step.nextTempo);
      }
      if (step.action === 'ramp_up') {
        pianoSynth.playRewardChime('ramp');
      }
      if (step.reachedTarget && rewards) {
        const badgeRoll = rollMysteryDrop(rewards, {
          todayKey: getTodayKey(),
          accuracyPct: 0,
          flowRampCompleted: true,
        });
        onRewardsUpdated?.(badgeRoll.state);
        launchConfetti({ count: 70 });
      }
    },
    [
      autoAdvanceDrill,
      loopTargetPasses,
      drillBlockIdx,
      barBlocks,
      loopRange.b,
      duration,
      showDrillBanner,
      handleStartBarDrill,
      handleClearLoop,
      autoTempoFlow,
      tempoScale,
      rewards,
      onRewardsUpdated,
    ]
  );

  const handleChangeBarsPerDrill = useCallback(
    (nextSize) => {
      setBarsPerDrill(nextSize);
      if (hasActiveLoop) {
        const nextBlocks = computeSongBarBlocks(song, nextSize);
        const targetTime = activeBarBlock ? activeBarBlock.a + 0.1 : currentTime;
        const nextIdx = findBarBlockIndex(nextBlocks, targetTime);
        handleStartBarDrill(nextIdx, nextBlocks);
      }
    },
    [hasActiveLoop, song, activeBarBlock, currentTime, handleStartBarDrill]
  );

  const timelineMistakeTicks = useMemo(
    () => bucketMistakesForTimeline(mistakeEvents, duration),
    [mistakeEvents, duration]
  );

  const carouselData = useMemo(() => {
    if (!completion) {
      return { items: [], counts: { mix: 0, favorites: 0, discover: 0 } };
    }
    const reelsProfile = loadReelsProfile();
    return buildPostSessionCarousel(allSongs, {
      activeSong: song,
      progress,
      fsrsCards,
      favorites,
      songPracticeSeconds: mastery?.songPracticeSeconds || {},
      reelsSongStats: reelsProfile?.songStats || {},
      glickoRating,
      mode: carouselFilter,
      limit: 16,
    });
  }, [
    completion,
    allSongs,
    song,
    progress,
    fsrsCards,
    favorites,
    mastery?.songPracticeSeconds,
    glickoRating,
    carouselFilter,
  ]);

  const handleCarouselScroll = useCallback((direction) => {
    const el = carouselTrackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.68));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  const handleCarouselWheel = useCallback((e) => {
    const el = carouselTrackRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth + 4) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }, []);

  const handleSelectCarouselSong = useCallback(
    (pickedSong) => {
      if (!pickedSong) return;
      pianoSynth.unlock();
      setCompletion(null);
      onSelectSong?.(pickedSong);
    },
    [onSelectSong]
  );

  const primaryNextCarouselSong = carouselData.items[0]?.song || null;
  summaryNextTargetRef.current = {
    nextLesson,
    nextSong: primaryNextCarouselSong,
    onSelectLesson,
    onSelectSong,
  };

  const handlePracticeWeakSpot = useCallback((spot) => {
    if (!spot) return;
    pianoSynth.unlock();
    setCompletion(null);
    setDrillBlockIdx(null);
    loopPassesRef.current = 0;
    setLoopPassesDone(0);
    setLoopRange({ a: spot.a, b: spot.b });
    setTempoScale(spot.recommendedTempo || 0.7);
    setAutoTempoFlow(true);
    setSeekState((s) => ({ version: s.version + 1, sec: spot.a }));
    setIsPlaying(true);
  }, []);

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
    setDrillBlockIdx(null);
    loopPassesRef.current = 0;
    setLoopPassesDone(0);
    setLoopRange((prev) => ({
      a: Number(currentTime.toFixed(2)),
      b: prev.b !== null && prev.b > currentTime + 0.6 ? prev.b : null,
    }));
  };

  const handleSetLoopB = () => {
    setDrillBlockIdx(null);
    loopPassesRef.current = 0;
    setLoopPassesDone(0);
    setLoopRange((prev) => {
      const aVal = prev.a !== null ? prev.a : 0;
      if (currentTime <= aVal + 0.6) return prev;
      return { a: aVal, b: Number(currentTime.toFixed(2)) };
    });
  };

  const effBpm = Math.round((song?.bpm || 100) * tempoScale);
  const totalAttempted = stats.hits + stats.missed + stats.wrong;
  const liveAccuracy = totalAttempted > 0 ? Math.round((stats.hits / totalAttempted) * 100) : 100;
  const progressPct = duration > 0 ? Math.max(0, Math.min(100, (currentTime / duration) * 100)) : 0;
  const isBackendCustomSong =
    song?.source === 'youtube' || song?.source === 'upload' || song?.source === 'midi';
  const isCuratedTieredSong = Boolean(
    song && !activeLesson && !isBackendCustomSong && onChangeSongTier
  );
  const currentTier = clampTier(song?.tier ?? song?.difficulty ?? 2);
  const currentTierMeta = getTierMeta(currentTier);
  const songStatusMap = useMemo(
    () =>
      isCuratedTieredSong
        ? getSongTierStatusMap(progress, song.id, song.defaultTier || song.difficulty || 2)
        : {},
    [isCuratedTieredSong, progress, song?.id, song?.defaultTier, song?.difficulty]
  );
  const songRec = useMemo(
    () =>
      isCuratedTieredSong
        ? recommendTierForSong(song, { pianistProfile, progress, attempts })
        : null,
    [isCuratedTieredSong, song, pianistProfile, progress, attempts]
  );
  const activeTierAnalysis = useMemo(
    () =>
      isCuratedTieredSong
        ? analyzeTierProgress(attempts, song.id, currentTier, progress, song.defaultTier || song.difficulty || 2)
        : null,
    [isCuratedTieredSong, attempts, song?.id, currentTier, progress, song?.defaultTier, song?.difficulty]
  );

  // Split active wait notes cleanly into right hand and left hand hints
  const rhWait = (waitNotes || []).filter((n) => n.hand !== 'left');
  const lhWait = (waitNotes || []).filter((n) => n.hand === 'left');
  const formatHandHint = (list, label) => {
    if (!list.length) return null;
    const names = list.map((n) => midiToNoteName(n.pitch, prefs.notation)).join(' + ');
    const fingers = prefs.showFingers ? list.map((n) => n.finger).filter(Boolean) : [];
    const fTxt =
      fingers.length > 1
        ? ` (palce ${fingers.join(', ')})`
        : fingers.length === 1
        ? ` (palec ${fingers[0]})`
        : '';
    return `${label} ${names}${fTxt}`;
  };

  const rhHintStr = formatHandHint(rhWait, 'Prawa');
  const lhHintStr = formatHandHint(lhWait, 'Lewa');
  const questsDoneCount = (questsState?.quests || []).filter((q) => q.completed).length;
  const activeLessonCue = useMemo(
    () => getActiveLessonCue(activeLesson, currentTime),
    [activeLesson, currentTime]
  );
  const showPreStartLessonBrief = Boolean(
    activeLesson && !isPlaying && !completion && mode !== 'demo' && currentTime <= 0.15
  );
  const showLiveBigLessonBanner = Boolean(
    activeLesson &&
      isPlaying &&
      !completion &&
      showBigLessonCues &&
      (activeLessonCue || (waitNotes && waitNotes.length > 0))
  );

  return (
    <>
      {/* Calm Editorial Song Header + Hairline Telemetry (1:1 Screen 01) */}
      <div className="studio-song-row">
        <div className="studio-song-left">
          <h1 className="studio-song-title">{song?.title || 'Wybierz utwór'}</h1>
          <span className="studio-song-meta">
            {song?.artist}
            {song?.year ? `, ${song.year}` : ''}
            {song?.keySignature ? `, ${song.keySignature}` : ''}
          </span>
          {song?.id && onToggleFavorite && (
            <button
              type="button"
              className={`studio-fav-btn ${isFavorite ? 'studio-fav-btn--on' : ''}`}
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Usuń utwór z ulubionych' : 'Dodaj utwór do ulubionych'}
              title={isFavorite ? 'W ulubionych' : 'Dodaj do ulubionych'}
            >
              {isFavorite ? '★' : '☆'}
            </button>
          )}
          {isCuratedTieredSong && (
            <div className="studio-tier-switch" data-testid="studio-tier-switcher">
              <TierLadderControl
                size="studio"
                selectedTier={currentTier}
                recommendedTier={songRec?.tier || 0}
                statusMap={songStatusMap}
                onSelectTier={(t) => {
                  setIsPlaying(false);
                  setCompletion(null);
                  onChangeSongTier(t);
                }}
                ariaLabel={`Zmień poziom trudności utworu ${song.title}`}
              />
              <span className="studio-tier-label">
                {currentTierMeta.shortLabel}
                <span className={`scope-tag scope-tag--${song.scope || currentTierMeta.defaultScope}`}>
                  {song.scope === 'full' ? 'całość' : song.scope === 'extended' ? 'rozszerzony' : 'fragment'}
                </span>
              </span>
            </div>
          )}
          {isBackendCustomSong && (
            <div className="seg-group seg-group--walnut" role="group" aria-label="Poziom aranżacji">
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
          <div ref={toneDeckRef} className="studio-tone-deck" data-testid="studio-tone-deck">
            <button
              type="button"
              className={`studio-tone-trigger ${toneOpen ? 'studio-tone-trigger--open' : ''}`}
              aria-expanded={toneOpen}
              aria-haspopup="dialog"
              data-testid="studio-tone-trigger"
              onClick={() => {
                setToolsOpen(false);
                setToneOpen((v) => !v);
              }}
              title={`Brzmienie Casio LK-280: ${activeTone.casioNumber} ${activeTone.name} (${activeTone.casioName}) — kliknij, aby przełączyć brzmienie`}
            >
              <span className="studio-tone-trigger__label">
                {liveToneMode === 'browser_synth' ? 'PC' : 'Casio'}
              </span>
              {(casioToneSynced || liveToneMode === 'browser_synth') && (
                <span className="status-dot status-dot--sage studio-tone-trigger__dot" aria-hidden="true" />
              )}
              <span className="studio-tone-trigger__num">{activeTone.casioNumber}</span>
              <span className="studio-tone-trigger__name">{activeTone.name}</span>
              <span className="studio-tone-trigger__chev" aria-hidden="true">▾</span>
            </button>

            {toneOpen && (
              <div
                className="studio-tone-popover"
                role="dialog"
                data-testid="studio-tone-popover"
                aria-label={`Wybór brzmienia Casio LK-280 dla ${song?.title || 'utworu'}`}
              >
                <SongTonePicker
                  song={song}
                  selectedToneId={songBaseId ? selectedToneBySong[songBaseId] || null : null}
                  onSelectTone={onSelectSongTone}
                  midiConnected={Boolean(midiState?.isConnected)}
                  midiState={midiState}
                  onSelectLiveToneMode={onSelectLiveToneMode}
                  variant="popover"
                  onClose={() => setToneOpen(false)}
                />
              </div>
            )}
          </div>
          <span className="vrule" style={{ height: 26 }} aria-hidden="true" />
          <div className="tele-col">
            <span className="tele-col__label">Punkty</span>
            <span className="tele-col__val">{(stats.score || 0).toLocaleString('pl-PL')}</span>
          </div>
          <span className="vrule" style={{ height: 26 }} aria-hidden="true" />
          <div className="tele-col">
            <span className="tele-col__label">Trafność</span>
            <span className="tele-col__val tele-col__val--sage">{liveAccuracy}%</span>
          </div>
          <span className="vrule" style={{ height: 26 }} aria-hidden="true" />
          <div className="tele-col">
            <span className="tele-col__label">Seria</span>
            <span className="tele-col__val tele-col__val--brass">{stats.streak}</span>
          </div>
          <span className="vrule" style={{ height: 26 }} aria-hidden="true" />
          <button type="button" className="btn btn--sm" onClick={onOpenLibrary}>
            Zmień utwór
          </button>
        </div>
      </div>

      {/* Full-Bleed 61-Key Synthesia Stage (~642px at 1440×900) */}
      <div className="studio-stage-shell">
        {!showPreStartLessonBrief && !showLiveBigLessonBanner && (
          <div className="wait-prompt-strip" role="status" aria-live="polite">
            {cheaterMode && (
              <>
                <span className="wait-prompt-strip__cheater" data-testid="studio-cheater-hint">
                  {cheaterNeedsCasioMuteTip
                    ? 'Tryb CHEATER: aby Casio nie grało błędnego klawisza, włącz SysEx, ustaw Local = Off (MIDI Thru) lub wybierz Głośniki komputera'
                    : 'Tryb CHEATER aktywny'}
                </span>
                <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
              </>
            )}
            {waitNotes && waitNotes.length > 0 ? (
              <>
                <span>Zagraj podświetlone klawisze</span>
                <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
                {rhHintStr && <span className="wait-prompt-strip__rh">{rhHintStr}</span>}
                {lhHintStr && <span className="wait-prompt-strip__lh">{lhHintStr}</span>}
              </>
            ) : activeLesson?.tip ? (
              <>
                <span>Wskazówka lekcji</span>
                <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
                <span style={{ color: 'var(--at-ivory)' }}>{activeLesson.tip}</span>
              </>
            ) : isPlaying ? (
              <span>
                {mode === 'wait'
                  ? activeHandPreset === 'right_auto'
                    ? 'Tryb czekania — grasz prawą ręką, lewa gra automatycznie'
                    : activeHandPreset === 'left_auto'
                    ? 'Tryb czekania — grasz lewą ręką, prawa gra automatycznie'
                    : 'Tryb czekania — nuty zatrzymają się na linii, aż zagrasz właściwy klawisz'
                  : mode === 'rhythm'
                  ? activeHandPreset === 'right_auto'
                    ? 'Tryb w rytmie — grasz prawą ręką, lewa akompaniuje automatycznie'
                    : activeHandPreset === 'left_auto'
                    ? 'Tryb w rytmie — grasz lewą ręką, prawa gra automatycznie'
                    : 'Tryb w rytmie — graj równo ze spadającymi nutami'
                  : midiState.activeOutputId && midiState.activeOutputId !== '__none__' && midiState.settings?.sendAudioToCasio
                  ? 'Odsłuch na keyboardzie — dźwięk gra bezpośrednio z klawiatury (MIDI Ch 1 + diody Ch 3 / 4)'
                  : 'Odsłuch demonstracyjny — podłącz keyboard przez USB MIDI, aby dźwięk grał prosto z klawiatury'}
              </span>
            ) : isCuratedTieredSong && activeTierAnalysis && (activeTierAnalysis.latest || activeTierAnalysis.scoreSummary?.plays > 0) && currentTime <= 0.15 ? (
              <>
                <span style={{ color: 'var(--at-ivory)' }}>{activeTierAnalysis.lastRunHint}</span>
                {activeTierAnalysis.readiness.action === 'level_up' && (
                  <>
                    <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
                    <button
                      type="button"
                      className="btn btn--brass-link"
                      style={{ fontSize: 12.5, padding: 0 }}
                      onClick={() => onChangeSongTier?.(activeTierAnalysis.readiness.targetTier)}
                    >
                      Wypróbuj poziom {activeTierAnalysis.readiness.targetTier}
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <span>Zagraj podświetlone klawisze</span>
                <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
                <span className="wait-prompt-strip__rh">
                  {midiState.isConnected ? 'Casio LK-280 gotowe (Ch 3 / 4)' : 'Spacja — start gry (lub Z–M, Q–P)'}
                </span>
              </>
            )}
          </div>
        )}

        {/* BIG Centered Pre-Start Lesson Briefing: Press ANY piano key to begin hands-free */}
        {showPreStartLessonBrief && (
          <div
            className="lesson-start-card"
            data-testid="lesson-start-prompt"
            role="status"
            aria-live="polite"
          >
            <div className="lesson-start-card__eyebrow">
              {activeLesson.stageShortLabel || `Moduł ${activeLesson.moduleNumber}`}
              {activeLesson.moduleNumber ? ` · Moduł ${activeLesson.moduleNumber}` : ''}
              {activeLesson.bookRef ? ` · ${activeLesson.bookRef}` : ''}
            </div>
            <div className="lesson-start-card__headline">
              {activeLesson.startPrompt || activeLesson.title}
            </div>
            {activeLesson.handSetup && (
              <div className="lesson-start-card__setup">{activeLesson.handSetup}</div>
            )}
            {activeLesson.tip && (
              <p className="lesson-start-card__tip">{activeLesson.tip}</p>
            )}
            <div className="lesson-start-card__cta">
              NACIŚNIJ DOWOLNY KLAWISZ NA PIANINIE, ABY ROZPOCZĄĆ
            </div>
            <div className="lesson-start-card__subcta">
              Casio LK-280 · klawiatura ekranowa · klawisze Z–M / Q–P (nie trzeba klikać Spacji)
            </div>
          </div>
        )}

        {/* BIG Centered Live Pedagogical Coaching Banner during active lesson playback */}
        {showLiveBigLessonBanner && (
          <div
            className="lesson-live-cue"
            data-testid="lesson-live-cue"
            role="status"
            aria-live="polite"
          >
            {activeLessonCue && (
              <>
                <div className="lesson-live-cue__headline">{activeLessonCue.headline}</div>
                {activeLessonCue.detail && (
                  <div className="lesson-live-cue__detail">{activeLessonCue.detail}</div>
                )}
              </>
            )}
            {waitNotes && waitNotes.length > 0 && (
              <div className="lesson-live-cue__target">
                <span className="lesson-live-cue__target-lbl">ZAGRAJ:</span>
                {rhHintStr && <span className="lesson-live-cue__rh">{rhHintStr}</span>}
                {rhHintStr && lhHintStr && <span className="lesson-live-cue__sep">·</span>}
                {lhHintStr && <span className="lesson-live-cue__lh">{lhHintStr}</span>}
              </div>
            )}
          </div>
        )}

        {/* Live Bar-Drill Repetition Countdown HUD (top-right inside stage when training bars/loops) */}
        {hasActiveLoop && (
          <div
            className={`drill-hud ${drillCountdown.completed ? 'drill-hud--done' : ''}`}
            role="region"
            aria-label="Licznik powtórzeń trenowanych taktów"
          >
            {drillBanner && (
              <div className="drill-hud__banner" role="status" aria-live="polite">
                {drillBanner}
              </div>
            )}
            <div className="drill-hud__top">
              <div className="drill-hud__title-wrap">
                <span className="drill-hud__bars">
                  {activeBarBlock
                    ? `${activeBarBlock.label} z ${activeBarBlock.totalBars}`
                    : `Fragment ${formatTime(loopRange.a)}–${formatTime(loopRange.b)}`}
                </span>
                <span className="drill-hud__status">{drillCountdown.statusText}</span>
              </div>

              <div className="drill-hud__pips" aria-hidden="true">
                {Array.from({ length: drillCountdown.target }).map((_, i) => (
                  <span
                    key={i}
                    className={`drill-hud__pip ${
                      i < drillCountdown.done
                        ? drillCountdown.completed
                          ? 'drill-hud__pip--done'
                          : 'drill-hud__pip--hit'
                        : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="drill-hud__controls">
              <div className="drill-hud__config">
                <span className="drill-hud__cfg-lbl">Cel</span>
                {DRILL_REP_TARGETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`drill-hud__chip ${loopTargetPasses === n ? 'drill-hud__chip--on' : ''}`}
                    onClick={() => setLoopTargetPasses(n)}
                  >
                    {n}×
                  </button>
                ))}
                {activeBarBlock && (
                  <>
                    <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
                    {DRILL_BAR_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`drill-hud__chip ${barsPerDrill === sz ? 'drill-hud__chip--on' : ''}`}
                        onClick={() => handleChangeBarsPerDrill(sz)}
                        title={`Ćwicz po ${sz} ${sz === 1 ? 'takt' : 'takty'}`}
                      >
                        {sz}t
                      </button>
                    ))}
                  </>
                )}
                <span className="vrule" style={{ height: 14 }} aria-hidden="true" />
                <button
                  type="button"
                  className={`drill-hud__chip ${autoAdvanceDrill ? 'drill-hud__chip--auto' : ''}`}
                  aria-pressed={autoAdvanceDrill}
                  onClick={() => setAutoAdvanceDrill((v) => !v)}
                  title="Automatycznie przejdź do następnego fragmentu po zaliczeniu celu powtórzeń"
                >
                  Auto-dalej
                </button>
              </div>

              <div className="drill-hud__actions">
                {activeBarBlock && (
                  <button
                    type="button"
                    className="btn btn--sm"
                    style={{ padding: '4px 9px' }}
                    disabled={drillBlockIdx === 0}
                    onClick={handlePrevDrill}
                    title="Poprzednie takty"
                    aria-label="Poprzednie takty"
                  >
                    ←
                  </button>
                )}
                <button
                  type="button"
                  className={`btn btn--sm ${drillCountdown.completed ? 'btn--primary' : ''}`}
                  style={{ padding: '4px 12px' }}
                  onClick={handleAdvanceDrill}
                >
                  {activeBarBlock && drillBlockIdx + 1 < barBlocks.length
                    ? 'Przejdź dalej →'
                    : drillBlockIdx === null && loopRange.b < (duration || 0) - 1.2
                    ? 'Graj dalej →'
                    : 'Zagraj całość →'}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  style={{ padding: '4px 7px' }}
                  onClick={() => handleClearLoop()}
                  title="Zakończ pętlę taktów"
                  aria-label="Zakończ pętlę taktów"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        )}

        {!hasActiveLoop && drillBanner && (
          <div className="drill-toast" role="status" aria-live="polite">
            {drillBanner}
          </div>
        )}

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
          onPausedKeyPress={handlePausedKeyPress}
          cheaterMode={cheaterMode}
        />

        {/* Progressive-Disclosure Studio Tools Popover (1:1 Screen 01) */}
        {toolsOpen && (
          <div ref={toolsRef} className="tools-popover" role="dialog" aria-label="Narzędzia ćwiczenia">
            <div className="tools-popover__title">Narzędzia ćwiczenia</div>
            <hr className="hrule" />

            <div className="tools-popover__row">
              <span>Trening taktów (pętla)</span>
              <div className="tools-popover__loop-actions">
                <button
                  type="button"
                  className={`tools-popover__mini-btn ${activeBarBlock ? 'tools-popover__mini-btn--on' : ''}`}
                  onClick={() => {
                    handleToggleBarDrill();
                    setToolsOpen(false);
                  }}
                >
                  {activeBarBlock ? `${activeBarBlock.label} (${loopPassesDone}/${loopTargetPasses})` : 'Trenuj takty'}
                </button>
              </div>
            </div>

            <div className="tools-popover__row">
              <span>Pętla fragmentu A–B</span>
              <div className="tools-popover__loop-actions">
                {loopRange.a !== null && loopRange.b !== null ? (
                  <>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--at-steel)' }}>
                      {formatTime(loopRange.a)} – {formatTime(loopRange.b)}
                    </span>
                    <button
                      type="button"
                      className="tools-popover__mini-btn"
                      onClick={() => handleClearLoop()}
                      title="Wyczyść pętlę"
                    >
                      ×
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className={`tools-popover__mini-btn ${loopRange.a !== null ? 'tools-popover__mini-btn--on' : ''}`}
                      onClick={handleSetLoopA}
                    >
                      {loopRange.a !== null ? `A ${formatTime(loopRange.a)}` : 'Punkt A'}
                    </button>
                    <button
                      type="button"
                      className={`tools-popover__mini-btn ${loopRange.b !== null ? 'tools-popover__mini-btn--on' : ''}`}
                      onClick={handleSetLoopB}
                    >
                      Punkt B
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="tools-popover__row">
              <span>Duże komunikaty na środku (lekcje)</span>
              <button
                type="button"
                role="switch"
                aria-checked={showBigLessonCues}
                className="toggle-switch"
                onClick={() => setShowBigLessonCues((v) => !v)}
              >
                <span className="toggle-switch__knob" aria-hidden="true" />
              </button>
            </div>

            <div className="tools-popover__row">
              <span>Auto-Tempo Flow (+5%)</span>
              <button
                type="button"
                role="switch"
                aria-checked={autoTempoFlow}
                className="toggle-switch"
                onClick={() => setAutoTempoFlow((v) => !v)}
              >
                <span className="toggle-switch__knob" aria-hidden="true" />
              </button>
            </div>

            <div className="tools-popover__row">
              <span>Numeracja palców (1–5)</span>
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(prefs.showFingers)}
                className="toggle-switch"
                onClick={() => onUpdatePrefs({ showFingers: !prefs.showFingers })}
              >
                <span className="toggle-switch__knob" aria-hidden="true" />
              </button>
            </div>

            <div className="tools-popover__row tools-popover__row--muted">
              <span>Metronom</span>
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(prefs.metronomeOn)}
                className="toggle-switch"
                onClick={() => onUpdatePrefs({ metronomeOn: !prefs.metronomeOn })}
              >
                <span className="toggle-switch__knob" aria-hidden="true" />
              </button>
            </div>

            <hr className="hrule" />

            <div className="tools-popover__row tools-popover__row--muted">
              <label htmlFor="tool-voice">Brzmienie</label>
              <select
                id="tool-voice"
                className="tools-popover__select"
                value={prefs.synthVoice || 'acoustic'}
                onChange={(e) => onUpdatePrefs({ synthVoice: e.target.value })}
              >
                {SYNTH_VOICES.map((v) => {
                  const owned = (rewards?.unlockedVoices || ['acoustic']).includes(v.id);
                  return (
                    <option key={v.id} value={v.id} disabled={!owned}>
                      {v.name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="tools-popover__row tools-popover__row--muted">
              <label htmlFor="tool-range">Zakres i notacja</label>
              <div style={{ display: 'inline-flex', gap: 8 }}>
                <select
                  id="tool-range"
                  className="tools-popover__select"
                  style={{ fontWeight: 400 }}
                  value={prefs.keyRange}
                  onChange={(e) => onUpdatePrefs({ keyRange: e.target.value })}
                >
                  <option value="61">61 klawiszy</option>
                  <option value="88">88 klawiszy</option>
                </select>
                <select
                  aria-label="Notacja nut"
                  className="tools-popover__select"
                  style={{ fontWeight: 400 }}
                  value={prefs.notation}
                  onChange={(e) => onUpdatePrefs({ notation: e.target.value })}
                >
                  <option value="pl">polska</option>
                  <option value="intl">intl</option>
                  <option value="solfege">solfeż</option>
                </select>
              </div>
            </div>

            <div className="tools-popover__row tools-popover__row--muted">
              <label htmlFor="tool-theme">Paleta sceny</label>
              <select
                id="tool-theme"
                className="tools-popover__select"
                style={{ fontWeight: 400 }}
                value={prefs.stageTheme || 'ribbon'}
                onChange={(e) => onUpdatePrefs({ stageTheme: e.target.value })}
              >
                {STAGE_THEMES.map((t) => {
                  const owned = (rewards?.unlockedThemes || ['ribbon']).includes(t.id);
                  return (
                    <option key={t.id} value={t.id} disabled={!owned}>
                      {t.name}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Calm Unified Bottom Transport Bar (1:1 Screen 01) */}
      <div className="transport-bar">
        <div className="transport-timeline">
          <span className="transport-time">{formatTime(currentTime)}</span>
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
              <div className="timeline-fill" style={{ width: `${progressPct}%` }} />
              {timelineMistakeTicks.map((mk, idx) => (
                <span
                  key={`${mk.pct}-${idx}`}
                  className="timeline-mistake"
                  style={{ left: `${mk.pct}%` }}
                  title="Miejsce potknięcia"
                />
              ))}
              <span className="timeline-thumb" style={{ left: `${progressPct}%` }} />
            </div>
          </div>
          <span className="transport-time transport-time--end">{formatTime(duration)}</span>
        </div>

        <div className="transport-controls">
          <div className="transport-left">
            <button type="button" className="btn btn--primary" style={{ padding: '7px 20px' }} onClick={handleTogglePlay}>
              {isPlaying ? 'Pauza' : 'Graj'}
            </button>
            <button type="button" className="btn btn--ghost" style={{ padding: '7px 10px' }} onClick={handleRestart}>
              Od początku
            </button>
            <span className="vrule" style={{ height: 18 }} aria-hidden="true" />
            <div className="seg-group" role="group" aria-label="Tryb gry">
              {[
                ['wait', 'Czekaj'],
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
            <div className="seg-group" role="group" aria-label="Wybór ręki i automatu">
              {[
                ['both', 'Obie ręce', 'Grasz obiema rękami'],
                ['right', 'Prawa', 'Ćwiczysz samą prawą rękę'],
                ['right_auto', 'Prawa + Lewa auto', 'Grasz prawą ręką, lewa gra automatycznie'],
                ['left', 'Lewa', 'Ćwiczysz samą lewą rękę'],
                ['left_auto', 'Lewa + Prawa auto', 'Grasz lewą ręką, prawa gra automatycznie'],
              ].map(([val, lbl, hint]) => (
                <button
                  key={val}
                  type="button"
                  className="seg-btn"
                  aria-pressed={activeHandPreset === val}
                  title={hint}
                  onClick={() => applyHandPreset(val)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="transport-right">
            <label htmlFor="tempo-slider" style={{ fontSize: 13, color: 'var(--at-felt)' }}>
              Tempo
            </label>
            <input
              id="tempo-slider"
              type="range"
              min={0.35}
              max={1.4}
              step={0.05}
              className="atelier-range"
              style={{
                width: 82,
                background: `linear-gradient(to right, var(--at-brass) ${Math.round(((tempoScale - 0.35) / 1.05) * 100)}%, var(--at-active) ${Math.round(((tempoScale - 0.35) / 1.05) * 100)}%)`,
              }}
              value={tempoScale}
              onChange={(e) => setTempoScale(Number(e.target.value))}
            />
            <span className="tempo-readout">
              {Math.round(tempoScale * 100)}% &nbsp;{effBpm} BPM
            </span>
            <span className="vrule" style={{ height: 18 }} aria-hidden="true" />
            <button
              type="button"
              className={`btn btn--sm ${hasActiveLoop ? 'btn--active-tool' : ''}`}
              aria-pressed={hasActiveLoop}
              onClick={handleToggleBarDrill}
              title="Trenuj wybrane takty w pętli z odliczaniem powtórzeń"
            >
              {hasActiveLoop
                ? activeBarBlock
                  ? `${activeBarBlock.label} (${loopPassesDone}/${loopTargetPasses})`
                  : `Pętla (${loopPassesDone}/${loopTargetPasses})`
                : 'Takty'}
            </button>
            <button
              type="button"
              className={`btn btn--sm ${toolsOpen ? 'btn--active-tool' : ''}`}
              aria-expanded={toolsOpen}
              onClick={() => setToolsOpen((o) => !o)}
            >
              Narzędzia
            </button>
          </div>
        </div>
      </div>

      {/* Screen 02: Single-Screen Editorial Session Summary Overlay with Grade Legend & Next-Song Carousel */}
      {completion && (() => {
        const gradeMeta = getGradeDetails(completion.grade);
        return (
          <div className="summary-overlay" role="dialog" aria-modal="true" aria-label="Podsumowanie sesji">
            <div className="summary-sheet">
              <div className="summary-head">
                <div className="summary-head__main">
                  <div className="summary-kicker">
                    {completion.isNewPb ? 'Utwór ukończony — nowy rekord osobisty' : 'Utwór ukończony'}
                    {!activeLesson && completion.tier
                      ? ` — Poziom ${completion.tier} (${completion.tierLabel}, ${completion.scopeLabel})`
                      : ''}
                  </div>
                  <h2 className="summary-title">{song?.title}</h2>
                  <p className="summary-sub">
                    {completion.nearMiss}
                    {completion.nextReviewDays
                      ? completion.nextReviewDays < 1
                        ? ' Kolejna powtórka FSRS już jutro.'
                        : ` Kolejna powtórka FSRS za ${Math.round(completion.nextReviewDays)} ${
                            Math.round(completion.nextReviewDays) === 1 ? 'dzień' : 'dni'
                          }.`
                      : ''}
                  </p>
                </div>

                <div
                  className={`summary-grade-card summary-grade-card--${gradeMeta.tone}`}
                  aria-label={`Ocena ${gradeMeta.grade}: ${gradeMeta.verdict} — ${gradeMeta.meaning}`}
                >
                  <div className="summary-grade-card__top">
                    <div className="summary-grade-letter">{gradeMeta.grade}</div>
                    <div className="summary-grade-copy">
                      <span className="summary-grade-kicker">Ocena wykonania</span>
                      <span className="summary-grade-verdict">{gradeMeta.verdict}</span>
                      <span className="summary-grade-meaning">{gradeMeta.meaning}</span>
                    </div>
                  </div>
                  <div
                    className="summary-grade-scale"
                    aria-label="Skala ocen od najsłabszej C do najwyższej SS"
                  >
                    <span className="summary-grade-scale__lbl">Skala:</span>
                    {GRADE_SCALE.map((tier) => {
                      const active = tier.grade === gradeMeta.grade;
                      return (
                        <span
                          key={tier.grade}
                          className={`summary-grade-scale__step ${
                            active ? 'summary-grade-scale__step--active' : ''
                          }`}
                          title={`${tier.grade} — ${tier.verdict} (${tier.shortRange})`}
                        >
                          {tier.grade}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <hr className="hrule" />

              <div className="summary-metrics">
                <div className="summary-metric">
                  <span className="summary-metric__label">Wynik ScoreV2</span>
                  <span className="summary-metric__val">
                    {(completion.score || 0).toLocaleString('pl-PL')}
                  </span>
                </div>
                <span className="vrule" style={{ height: 38 }} aria-hidden="true" />
                <div className="summary-metric">
                  <span className="summary-metric__label">Trafność</span>
                  <span className="summary-metric__val summary-metric__val--sage">
                    {String(completion.accuracy).replace('.', ',')}%
                  </span>
                  {completion.accuracyDeltaVsLast !== null && completion.accuracyDeltaVsLast !== undefined && (
                    <TrendIndicator
                      compact
                      trend={
                        completion.accuracyDeltaVsLast > 0
                          ? 'improving'
                          : completion.accuracyDeltaVsLast < 0
                          ? 'declining'
                          : 'steady'
                      }
                      label={
                        completion.accuracyDeltaVsLast === 0
                          ? 'tak samo jak ostatnio'
                          : `${completion.accuracyDeltaVsLast > 0 ? '+' : '−'}${Math.abs(completion.accuracyDeltaVsLast)}% vs ostatnio`
                      }
                    />
                  )}
                </div>
                <span className="vrule" style={{ height: 38 }} aria-hidden="true" />
                <div className="summary-metric">
                  <span className="summary-metric__label">Najdłuższa seria</span>
                  <span className="summary-metric__val">
                    <span>{completion.maxStreak}</span>
                    <span className="summary-metric__unit">nuty</span>
                  </span>
                </div>
                <span className="vrule" style={{ height: 38 }} aria-hidden="true" />
                <div className="summary-metric">
                  <span className="summary-metric__label">Gwiazdki</span>
                  <span className="summary-metric__val summary-metric__val--brass">
                    {completion.stars} / 3
                  </span>
                </div>
              </div>

              <hr className="hrule" />

              <div className="summary-insights">
                <div className="summary-insight">
                  <span className="summary-insight__title summary-insight__title--vermilion">
                    {completion.weakSpot ? 'Wykryty trudny fragment' : 'Równomierne wykonanie'}
                  </span>
                  <p className="summary-insight__body">
                    {completion.weakSpot
                      ? `W taktach ${completion.weakSpot.barFrom}–${completion.weakSpot.barTo} pojawiły się ${completion.weakSpot.count || 3} potknięcia — możesz je od razu zapętlić w 70% tempa.`
                      : 'Bez wyraźnych skupisk błędów w całym utworze. Możesz przyspieszyć tempo albo wybrać kolejny utwór poniżej.'}
                  </p>
                </div>

                <div className="summary-insight">
                  <span className="summary-insight__title summary-insight__title--brass">
                    {completion.droppedItem
                      ? 'Nowe brzmienie z puli nagród'
                      : completion.tierAnalysis
                      ? `Porównanie postępu (poziom ${completion.tier})`
                      : 'Pula nagród i misje dnia'}
                  </span>
                  {completion.droppedItem ? (
                    <p className="summary-insight__body">
                      Odblokowano {completion.droppedItem.name}. Dzisiejsze misje: {questsDoneCount} z 3.
                    </p>
                  ) : completion.tierAnalysis ? (
                    <div className="summary-trend-row">
                      <p className="summary-insight__body">
                        {completion.tierAnalysis.readiness.reason}{' '}
                        {completion.scoreDeltaVsLast !== null && completion.scoreDeltaVsLast !== undefined
                          ? `Wynik względem ostatniej próby: ${completion.scoreDeltaVsLast >= 0 ? '+' : '−'}${Math.abs(completion.scoreDeltaVsLast).toLocaleString('pl-PL')} pkt.`
                          : ''}
                      </p>
                      <TrendSparkline
                        values={completion.tierAnalysis.series.slice(-10).map((p) => p.accuracy)}
                        trend={completion.tierAnalysis.trend}
                        width={92}
                        height={26}
                      />
                    </div>
                  ) : (
                    <p className="summary-insight__body">
                      Szansa na kolejną nagrodę PRD: {completion.nextDropPct}%. Ukończone dzisiejsze misje: {questsDoneCount} z 3.
                    </p>
                  )}
                </div>
              </div>

              <div className="summary-actions">
                <div className="summary-actions__left">
                  {completion.weakSpot ? (
                    <>
                      <button
                        type="button"
                        className="btn btn--primary"
                        style={{ padding: '9px 18px' }}
                        onClick={() => handlePracticeWeakSpot(completion.weakSpot)}
                      >
                        Ćwicz takty {completion.weakSpot.barFrom}–{completion.weakSpot.barTo} w 70%
                      </button>
                      <button
                        type="button"
                        className="btn"
                        style={{ padding: '9px 16px', fontSize: 13.5 }}
                        onClick={handleRestart}
                      >
                        Zagraj ponownie
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--primary"
                      style={{ padding: '9px 18px' }}
                      onClick={handleRestart}
                    >
                      Zagraj ponownie
                    </button>
                  )}
                  {!activeLesson &&
                    completion.tierAnalysis?.readiness?.action === 'level_up' &&
                    onChangeSongTier && (
                      <button
                        type="button"
                        className="btn"
                        style={{ padding: '9px 16px', fontSize: 13.5 }}
                        onClick={() => {
                          setCompletion(null);
                          onChangeSongTier(completion.tierAnalysis.readiness.targetTier);
                        }}
                      >
                        Poziom {completion.tierAnalysis.readiness.targetTier}:{' '}
                        {getTierMeta(completion.tierAnalysis.readiness.targetTier).label}
                      </button>
                    )}
                </div>

                <div className="summary-actions__right">
                  {nextLesson ? (
                    <button
                      type="button"
                      className="btn btn--ghost"
                      style={{ fontSize: 13.5 }}
                      onClick={() => {
                        setCompletion(null);
                        onSelectLesson(nextLesson);
                      }}
                    >
                      Następna lekcja: {nextLesson.title} →
                    </button>
                  ) : (
                    <>
                      {onOpenAnalytics && (
                        <button
                          type="button"
                          className="btn btn--ghost"
                          style={{ fontSize: 13.5 }}
                          onClick={() => {
                            setCompletion(null);
                            onOpenAnalytics();
                          }}
                        >
                          Wykresy postępu
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn--ghost"
                        style={{ fontSize: 13.5 }}
                        onClick={() => {
                          setCompletion(null);
                          onOpenLibrary();
                        }}
                      >
                        Pełny repertuar
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="summary-piano-split" data-testid="summary-keyboard-split-hint">
                <span className="summary-piano-split__left">
                  ← Lewa strona klawiatury (poniżej C4 / Z–M): <strong>Zagraj ponownie</strong>
                </span>
                <span className="summary-piano-split__sep" aria-hidden="true">|</span>
                <span className="summary-piano-split__right">
                  Prawa strona klawiatury (od C4 / Q–P):{' '}
                  <strong>
                    {nextLesson
                      ? `Następna lekcja (${nextLesson.title}) →`
                      : primaryNextCarouselSong
                      ? `Następny utwór (${primaryNextCarouselSong.title}) →`
                      : 'Zagraj ponownie'}
                  </strong>
                </span>
              </div>

              {/* Bottom In-Screen Carousel: Favorites/Frequent + Tailored Proposals */}
              {allSongs.length > 1 && onSelectSong && (
                <section className="summary-carousel" aria-label="Inne utwory do zagrania">
                  <div className="summary-carousel__head">
                    <div className="summary-carousel__head-left">
                      <span className="summary-carousel__title">Zagraj kolejny utwór</span>
                      <div className="seg-group" role="group" aria-label="Filtr propozycji utworów">
                        <button
                          type="button"
                          className="seg-btn"
                          aria-pressed={carouselFilter === 'mix'}
                          onClick={() => {
                            setCarouselFilter('mix');
                            carouselTrackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
                          }}
                        >
                          Dla Ciebie
                        </button>
                        <button
                          type="button"
                          className="seg-btn"
                          aria-pressed={carouselFilter === 'favorites'}
                          onClick={() => {
                            setCarouselFilter('favorites');
                            carouselTrackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
                          }}
                        >
                          Ulubione i częste
                          {carouselData.counts.favorites > 0 ? ` (${carouselData.counts.favorites})` : ''}
                        </button>
                        <button
                          type="button"
                          className="seg-btn"
                          aria-pressed={carouselFilter === 'discover'}
                          onClick={() => {
                            setCarouselFilter('discover');
                            carouselTrackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
                          }}
                        >
                          Propozycje
                        </button>
                      </div>
                    </div>

                    <div className="summary-carousel__nav">
                      <button
                        type="button"
                        className="summary-carousel__arrow"
                        aria-label="Przewiń utwory w lewo"
                        onClick={() => handleCarouselScroll(-1)}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="summary-carousel__arrow"
                        aria-label="Przewiń utwory w prawo"
                        onClick={() => handleCarouselScroll(1)}
                      >
                        →
                      </button>
                    </div>
                  </div>

                  {carouselData.items.length === 0 ? (
                    <div className="summary-carousel__empty">
                      <span>Nie masz jeszcze ulubionych ani często granych utworów — zacznij od propozycji dla Ciebie.</span>
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => setCarouselFilter('mix')}
                      >
                        Pokaż propozycje
                      </button>
                    </div>
                  ) : (
                    <div
                      ref={carouselTrackRef}
                      className="summary-carousel__track"
                      onWheel={handleCarouselWheel}
                    >
                      {carouselData.items.map((item) => {
                        const pracText = formatCompactPractice(item.practiceSec);
                        const playsText =
                          item.plays > 0
                            ? `Grany ${item.plays}×${pracText ? ` · ${pracText}` : ''}`
                            : `${item.difficultyLabel} · ${formatTime(item.song.duration)}`;
                        return (
                          <button
                            key={item.song.id}
                            type="button"
                            className="summary-song-card"
                            onClick={() => handleSelectCarouselSong(item.song)}
                          >
                            <div className="summary-song-card__top">
                              <span
                                className={`summary-song-card__tag summary-song-card__tag--${item.tone}`}
                              >
                                {item.reason}
                              </span>
                              {item.bestGrade ? (
                                <span
                                  className="summary-song-card__best"
                                  title={`Najlepsza ocena: ${item.bestGrade}`}
                                >
                                  {item.bestGrade}
                                </span>
                              ) : (
                                <span className="summary-song-card__diff">{item.difficultyLabel}</span>
                              )}
                            </div>

                            <div className="summary-song-card__title">{item.song.title}</div>
                            <div className="summary-song-card__artist">
                              {item.song.artist}
                              {item.song.year ? ` · ${item.song.year}` : ''}
                            </div>

                            <div className="summary-song-card__foot">
                              <span className="summary-song-card__meta">{playsText}</span>
                              <span className="summary-song-card__cta">Zagraj →</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>
        );
      })()}
    </>
  );
}
