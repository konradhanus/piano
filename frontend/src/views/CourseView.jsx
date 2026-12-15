/**
 * Beginner-to-Intermediate Structured Piano Course (7 Modules, 21 Lessons)
 * plus Interactive Casio LK-280 Trainer powered by:
 *  - FSRS Spaced Repetition (Notes & Chords)
 *  - Mark Glickman Glicko-2 Live Skill Rating
 *  - Lichess-style "Burza 2 min" (Piano Storm) & "Seria bez błędu" (Piano Streak)
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2, Play, Sparkles, ArrowRight, Brain, Zap, Flame, RotateCcw, Trophy } from 'lucide-react';
import { COURSE_MODULES, ALL_LESSONS } from '../data/course.js';
import { TRAINER_CHORDS, midiToNoteName } from '../utils/musicTheory.js';
import { casioMidi } from '../midi/casioMidi.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { masteryTracker } from '../utils/masteryTracker.js';
import { recordFsrsReview } from '../utils/storage.js';
import {
  countDueCards,
  getMemoryStatus,
  gradeFromTrainer,
  selectNextTrainerItem,
} from '../retention/fsrsEngine.js';
import {
  PIANO_CHALLENGES,
  createDefaultGlickoState,
  getGlickoTier,
  getLadderTargetRating,
  pickChallengeForRating,
  updateGlicko2,
} from '../retention/glicko2Engine.js';
import { launchConfetti } from '../retention/rhythmScoring.js';

const SINGLE_TRAINER_NOTES = [
  53, 55, 57, 59,             // F3..B3 (inside mini-keys & Casio)
  60, 62, 64, 65, 67, 69, 71, // C4..B4
  72,                         // C5
];

const MINI_WHITE_KEYS = [
  { midi: 53, lbl: 'F3' },
  { midi: 55, lbl: 'G3' },
  { midi: 57, lbl: 'A3' },
  { midi: 59, lbl: 'H3' },
  { midi: 60, lbl: 'C4' },
  { midi: 62, lbl: 'D4' },
  { midi: 64, lbl: 'E4' },
  { midi: 65, lbl: 'F4' },
  { midi: 67, lbl: 'G4' },
  { midi: 69, lbl: 'A4' },
  { midi: 71, lbl: 'H4' },
  { midi: 72, lbl: 'C5' },
];

// Positioned accurately between white key boundaries (12 white keys -> each 8.333%)
const MINI_BLACK_KEYS = [
  { midi: 54, leftPct: 8.33, lbl: 'F#3' },
  { midi: 56, leftPct: 16.66, lbl: 'G#3' },
  { midi: 58, leftPct: 25.0, lbl: 'A#3' },
  { midi: 61, leftPct: 41.66, lbl: 'C#4' },
  { midi: 63, leftPct: 50.0, lbl: 'D#4' },
  { midi: 66, leftPct: 66.66, lbl: 'F#4' },
  { midi: 68, leftPct: 75.0, lbl: 'G#4' },
  { midi: 70, leftPct: 83.33, lbl: 'A#4' },
];

const STORM_DURATION_SEC = 120;

export default function CourseView({
  progress,
  fsrsCards = {},
  onFsrsUpdated,
  glicko,
  onGlickoUpdated,
  onQuestEvent,
  notation,
  onStartLesson,
}) {
  const gState = glicko || createDefaultGlickoState();
  const [trainerMode, setTrainerMode] = useState('notes'); // 'notes' | 'chords' | 'storm' | 'streak'
  const [targetNote, setTargetNote] = useState(60);
  const [targetChord, setTargetChord] = useState(TRAINER_CHORDS[0]);
  const [trainerReason, setTrainerReason] = useState('Start FSRS');
  const [trainerStreak, setTrainerStreak] = useState(0);
  const [feedback, setFeedback] = useState({ type: 'idle', text: 'Zagraj ten klawisz na Casio LK-280 lub kliknij poniżej.' });
  const [ledHintOn, setLedHintOn] = useState(false);
  const [pressedSet, setPressedSet] = useState(new Set());
  const [flashKey, setFlashKey] = useState(null);

  // Arcade Storm & Streak state (Lichess Puzzle Storm / Puzzle Streak + Glicko-2)
  const [arcadeActive, setArcadeActive] = useState(false);
  const [arcadeFinished, setArcadeFinished] = useState(null); // { mode, solved, isNewBest, endReason, peakRating }
  const [arcadeSolved, setArcadeSolved] = useState(0);
  const [arcadeCombo, setArcadeCombo] = useState(0);
  const [stormSecondsLeft, setStormSecondsLeft] = useState(STORM_DURATION_SEC);
  const [arcadeChallenge, setArcadeChallenge] = useState(() => PIANO_CHALLENGES[0]);
  const [lastRatingDelta, setLastRatingDelta] = useState(0);

  const heldNotesRef = useRef(new Set());
  const flashTimerRef = useRef(null);
  const promptShownAtRef = useRef(Date.now());
  const fsrsCardsRef = useRef(fsrsCards);
  fsrsCardsRef.current = fsrsCards;
  const glickoRef = useRef(gState);
  glickoRef.current = gState;
  const arcadeSolvedRef = useRef(arcadeSolved);
  arcadeSolvedRef.current = arcadeSolved;

  const completedMap = progress?.completedLessons || {};
  const completedCount = ALL_LESSONS.filter((l) => Boolean(completedMap[l.id])).length;
  const totalStars = ALL_LESSONS.reduce((s, l) => s + (completedMap[l.id]?.stars || 0), 0);
  const nextRecommended = ALL_LESSONS.find((l) => !completedMap[l.id]) || ALL_LESSONS[0];

  const isArcadeMode = trainerMode === 'storm' || trainerMode === 'streak';

  const lightCurrentHint = useCallback(
    (forceShow) => {
      if (!forceShow) {
        casioMidi.allLightsOff();
        return;
      }
      if (isArcadeMode) {
        casioMidi.syncTargetLights(arcadeChallenge.notes.map((p) => ({ pitch: p, hand: p >= 60 ? 'right' : 'left' })));
      } else if (trainerMode === 'notes') {
        casioMidi.syncTargetLights([{ pitch: targetNote, hand: targetNote >= 60 ? 'right' : 'left' }]);
      } else {
        casioMidi.syncTargetLights(targetChord.notes.map((p) => ({ pitch: p, hand: p >= 60 ? 'right' : 'left' })));
      }
    },
    [trainerMode, isArcadeMode, targetNote, targetChord, arcadeChallenge]
  );

  useEffect(() => {
    return () => casioMidi.allLightsOff();
  }, []);

  // Countdown timer for Piano Storm (2 min sprint)
  useEffect(() => {
    if (trainerMode !== 'storm' || !arcadeActive) return;
    const tid = setInterval(() => {
      setStormSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(tid);
          const finalSolved = arcadeSolvedRef.current;
          const prevBest = glickoRef.current.stormBest || 0;
          const isNewBest = finalSolved > prevBest && finalSolved > 0;
          if (isNewBest) {
            onGlickoUpdated?.({ ...glickoRef.current, stormBest: finalSolved });
            launchConfetti({ count: 95 });
            pianoSynth.playRewardChime('victory');
            casioMidi.playVictoryLedWave('victory');
          }
          setArcadeActive(false);
          setArcadeFinished({
            mode: 'storm',
            solved: finalSolved,
            isNewBest,
            endReason: 'Czas dobiegł końca!',
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(tid);
  }, [trainerMode, arcadeActive, onGlickoUpdated]);

  const applyGlickoMatch = useCallback(
    (opponentRating, opponentRd, won) => {
      const cur = glickoRef.current;
      const updated = updateGlicko2(cur, [
        { rating: opponentRating, rd: opponentRd || 80, score: won ? 1 : 0 },
      ]);
      const next = {
        ...cur,
        rating: Math.round(updated.rating),
        rd: updated.rd,
        volatility: updated.volatility,
        matches: (cur.matches || 0) + 1,
        peakRating: Math.max(cur.peakRating || 1200, Math.round(updated.rating)),
        lastDelta: updated.delta,
      };
      setLastRatingDelta(updated.delta);
      onGlickoUpdated?.(next);
      return next;
    },
    [onGlickoUpdated]
  );

  const startArcadeRun = useCallback((mode) => {
    heldNotesRef.current.clear();
    setPressedSet(new Set());
    setLedHintOn(false);
    casioMidi.allLightsOff();
    setArcadeSolved(0);
    setArcadeCombo(0);
    setArcadeFinished(null);
    setStormSecondsLeft(STORM_DURATION_SEC);
    const first = pickChallengeForRating(getLadderTargetRating(0), null);
    setArcadeChallenge(first);
    setArcadeActive(true);
    promptShownAtRef.current = Date.now();
    setFeedback({
      type: 'idle',
      text:
        mode === 'storm'
          ? 'Burza rozpoczęta! Rozwiąż jak najwięcej w 2 minuty (+5s za każde 5 trafień z rzędu).'
          : 'Seria bez błędu rozpoczęta! Trudność rośnie z każdym ruchem — 1 błąd kończy rundę.',
    });
  }, []);

  const advanceChallenge = useCallback(
    (mode, cardsOverride = null) => {
      setLedHintOn(false);
      casioMidi.allLightsOff();
      promptShownAtRef.current = Date.now();
      const map = cardsOverride || fsrsCardsRef.current || {};
      if (mode === 'notes') {
        const picked = selectNextTrainerItem(SINGLE_TRAINER_NOTES, map, 'note:', `note:${targetNote}`);
        if (picked) {
          setTargetNote(picked.item);
          setTrainerReason(picked.reason);
        }
      } else if (mode === 'chords') {
        const picked = selectNextTrainerItem(TRAINER_CHORDS, map, 'chord:', `chord:${targetChord.symbol}`);
        if (picked) {
          setTargetChord(picked.item);
          setTrainerReason(picked.reason);
        }
      }
    },
    [targetNote, targetChord]
  );

  const evaluatePress = useCallback(
    (pitch, fromHardware = false) => {
      pianoSynth.unlock();
      pianoSynth.noteOn(pitch, 88, 0.7);
      masteryTracker.recordPlayActivity();
      if (!fromHardware) {
        casioMidi.lightKeyOn(pitch, pitch >= 60 ? 'right' : 'left');
        casioMidi.lightKeyOff(pitch, pitch >= 60 ? 'right' : 'left', 220);
      }

      const triggerFlash = (kind) => {
        setFlashKey({ midi: pitch, kind });
        if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
        flashTimerRef.current = setTimeout(() => setFlashKey(null), 320);
      };

      const responseMs = Math.max(200, Date.now() - (promptShownAtRef.current || Date.now()));

      // --- Arcade Modes: Piano Storm & Piano Streak (Lichess Glicko-2 Buckets) ---
      if (trainerMode === 'storm' || trainerMode === 'streak') {
        if (!arcadeActive) {
          startArcadeRun(trainerMode);
          return;
        }
        const ch = arcadeChallenge;
        const needed = ch.notes;

        if (!needed.includes(pitch)) {
          triggerFlash('err');
          heldNotesRef.current.clear();
          setPressedSet(new Set());
          applyGlickoMatch(ch.rating, ch.rd, false);

          if (trainerMode === 'streak') {
            // One mistake ends Piano Streak!
            const finalSolved = arcadeSolvedRef.current;
            const prevBest = glickoRef.current.streakBest || 0;
            const isNewBest = finalSolved > prevBest && finalSolved > 0;
            if (isNewBest) {
              onGlickoUpdated?.({ ...glickoRef.current, streakBest: finalSolved });
              launchConfetti({ count: 90 });
              pianoSynth.playRewardChime('victory');
              casioMidi.playVictoryLedWave('victory');
            }
            setArcadeActive(false);
            setArcadeFinished({
              mode: 'streak',
              solved: finalSolved,
              isNewBest,
              endReason: `Pomyłka na wyzwaniu ${ch.title} (${ch.rating} ELO).`,
            });
            setFeedback({
              type: 'err',
              text: `Koniec serii! Nacisnąłeś ${midiToNoteName(pitch, notation)}, szukano ${ch.title}.`,
            });
          } else {
            // Storm: combo resets & -3s penalty
            setArcadeCombo(0);
            setStormSecondsLeft((s) => Math.max(0, s - 3));
            setFeedback({
              type: 'err',
              text: `Błąd (-3s, seria wyzerowana)! Szukamy: ${ch.title} (${ch.hint}).`,
            });
          }
          return;
        }

        // Pressed a valid note of the challenge
        heldNotesRef.current.add(pitch);
        setPressedSet(new Set(heldNotesRef.current));
        const allPressed = needed.every((n) => heldNotesRef.current.has(n));

        if (allPressed) {
          triggerFlash('ok');
          masteryTracker.recordNoteHit(needed.length);
          onQuestEvent?.({ addNotesHit: needed.length, addTrainerSolved: 1, directXp: 8 });
          const nextSolved = arcadeSolved + 1;
          const nextCombo = arcadeCombo + 1;
          setArcadeSolved(nextSolved);
          setArcadeCombo(nextCombo);
          applyGlickoMatch(ch.rating, ch.rd, true);

          let bonusNote = '';
          if (trainerMode === 'storm' && nextCombo % 5 === 0) {
            setStormSecondsLeft((s) => s + 5);
            pianoSynth.playRewardChime('ramp');
            bonusNote = ' (+5s bonus za serię!)';
          }

          setFeedback({
            type: 'ok',
            text: `Trafione! ${ch.title} (${ch.rating} ELO)${bonusNote}`,
          });
          heldNotesRef.current.clear();
          setPressedSet(new Set());
          const nextRating = getLadderTargetRating(nextSolved);
          const nextCh = pickChallengeForRating(nextRating, ch.id);
          setTimeout(() => {
            setArcadeChallenge(nextCh);
            promptShownAtRef.current = Date.now();
          }, 220);
        } else {
          triggerFlash('ok');
          const rem = needed
            .filter((n) => !heldNotesRef.current.has(n))
            .map((n) => midiToNoteName(n, notation))
            .join(', ');
          setFeedback({ type: 'idle', text: `Dobrze! Dołóż jeszcze: ${rem}` });
        }
        return;
      }

      // --- FSRS + Glicko-2 Rated Trainer Modes (Notes & Chords) ---
      if (trainerMode === 'notes') {
        const cardKey = `note:${targetNote}`;
        const noteRating = targetNote >= 60 ? 980 : 1080;
        if (pitch === targetNote) {
          triggerFlash('ok');
          const grade = gradeFromTrainer({ correct: true, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards } = recordFsrsReview(cardKey, 'note', grade);
          onFsrsUpdated?.(updatedCards);
          if (!ledHintOn) applyGlickoMatch(noteRating, 70, true);
          masteryTracker.recordNoteHit(1);
          onQuestEvent?.({ addNotesHit: 1, addTrainerSolved: 1, directXp: 5 });
          setTrainerStreak((s) => s + 1);
          setFeedback({ type: 'ok', text: `Dobrze! To dźwięk ${midiToNoteName(pitch, notation)}.` });
          setTimeout(() => advanceChallenge('notes', updatedCards), 520);
        } else {
          triggerFlash('err');
          const grade = gradeFromTrainer({ correct: false, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards } = recordFsrsReview(cardKey, 'note', grade);
          onFsrsUpdated?.(updatedCards);
          applyGlickoMatch(noteRating, 70, false);
          setTrainerStreak(0);
          setFeedback({
            type: 'err',
            text: `Nacisnąłeś ${midiToNoteName(pitch, notation)}, szukamy ${midiToNoteName(targetNote, notation)}.`,
          });
        }
      } else {
        const cardKey = `chord:${targetChord.symbol}`;
        const chordRating = 1320;
        heldNotesRef.current.add(pitch);
        setPressedSet(new Set(heldNotesRef.current));
        const needed = targetChord.notes;
        const allPressed = needed.every((n) => heldNotesRef.current.has(n));
        if (allPressed) {
          triggerFlash('ok');
          const grade = gradeFromTrainer({ correct: true, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards } = recordFsrsReview(cardKey, 'chord', grade);
          onFsrsUpdated?.(updatedCards);
          if (!ledHintOn) applyGlickoMatch(chordRating, 75, true);
          masteryTracker.recordNoteHit(3);
          onQuestEvent?.({ addNotesHit: 3, addTrainerSolved: 1, directXp: 8 });
          setTrainerStreak((s) => s + 1);
          setFeedback({ type: 'ok', text: `Znakomicie! Akord ${targetChord.name} zagrany czysto.` });
          heldNotesRef.current.clear();
          setPressedSet(new Set());
          setTimeout(() => advanceChallenge('chords', updatedCards), 680);
        } else if (!needed.includes(pitch)) {
          triggerFlash('err');
          const grade = gradeFromTrainer({ correct: false, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards } = recordFsrsReview(cardKey, 'chord', grade);
          onFsrsUpdated?.(updatedCards);
          applyGlickoMatch(chordRating, 75, false);
          heldNotesRef.current.delete(pitch);
          setPressedSet(new Set(heldNotesRef.current));
          setFeedback({
            type: 'err',
            text: `Dźwięk ${midiToNoteName(pitch, notation)} nie należy do akordu ${targetChord.name}.`,
          });
        } else {
          triggerFlash('ok');
          const remaining = needed
            .filter((n) => !heldNotesRef.current.has(n))
            .map((n) => midiToNoteName(n, notation))
            .join(', ');
          setFeedback({ type: 'idle', text: `Dobry początek, dołóż jeszcze: ${remaining}` });
        }
      }
    },
    [
      trainerMode,
      targetNote,
      targetChord,
      notation,
      ledHintOn,
      arcadeActive,
      arcadeChallenge,
      arcadeSolved,
      arcadeCombo,
      advanceChallenge,
      applyGlickoMatch,
      startArcadeRun,
      onFsrsUpdated,
      onGlickoUpdated,
      onQuestEvent,
    ]
  );

  // Listen to Casio LK-280 USB MIDI directly in the trainer
  useEffect(() => {
    const unsub = casioMidi.onNote((ev) => {
      if (ev.type === 'noteon') {
        evaluatePress(ev.pitch, true);
      } else if (ev.type === 'noteoff') {
        heldNotesRef.current.delete(ev.pitch);
        setPressedSet(new Set(heldNotesRef.current));
      }
    });
    return unsub;
  }, [evaluatePress]);

  const handleToggleHint = () => {
    const next = !ledHintOn;
    setLedHintOn(next);
    lightCurrentHint(next);
  };

  const switchMode = (nextMode) => {
    setTrainerMode(nextMode);
    setLedHintOn(false);
    setArcadeActive(false);
    setArcadeFinished(null);
    heldNotesRef.current.clear();
    setPressedSet(new Set());
    casioMidi.allLightsOff();
    if (nextMode === 'notes') {
      setFeedback({ type: 'idle', text: 'Naciśnij wskazany klawisz na Casio LK-280 lub poniżej.' });
    } else if (nextMode === 'chords') {
      setFeedback({ type: 'idle', text: 'Zbuduj akord wciskając 3 dźwięki razem lub kolejno.' });
    } else if (nextMode === 'storm') {
      setFeedback({ type: 'idle', text: 'Kliknij „Start Burzy” (2 minuty, +5s za serię 5 trafień)!' });
    } else {
      setFeedback({ type: 'idle', text: 'Kliknij „Start Serii” — rosnąca trudność Glicko-2, 1 błąd kończy bieg!' });
    }
  };

  const tier = getGlickoTier(gState.rating);
  const stormMins = Math.floor(stormSecondsLeft / 60);
  const stormSecs = stormSecondsLeft % 60;

  return (
    <>
      <div className="view-header">
        <div className="view-header__text">
          <h1>Kurs gry na pianinie od podstaw</h1>
          <p className="view-header__sub">
            Siedem uporządkowanych modułów od znalezienia środkowego C aż po grę obiema rękami z podświetlaniem
            klawiszy na Casio LK-280 oraz adaptacyjnym Trenerem FSRS + Glicko-2.
          </p>
        </div>

        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onStartLesson(nextRecommended)}
        >
          <Play size={15} aria-hidden="true" />
          {completedCount === 0 ? 'Rozpocznij lekcję 1.1' : `Kontynuuj: ${nextRecommended.title.slice(0, 28)}`}
        </button>
      </div>

      <div className="course-progress-strip">
        <div className="stat-col">
          <span className="stat-col__val">
            {completedCount} / {ALL_LESSONS.length}
          </span>
          <span className="stat-col__lbl">Ukończone lekcje</span>
        </div>
        <div className="stat-col">
          <span className="stat-col__val">
            {totalStars} / {ALL_LESSONS.length * 3}
          </span>
          <span className="stat-col__lbl">Zdobyte gwiazdki</span>
        </div>
        <div className="stat-col">
          <span className="stat-col__val mono num" style={{ color: tier.color }}>
            {Math.round(gState.rating)} ELO
          </span>
          <span className="stat-col__lbl">Ranking Glicko-2 ({tier.title})</span>
        </div>
        <div className="stat-col">
          <span className="stat-col__val mono num">
            ⚡ {gState.stormBest || 0} · 🔥 {gState.streakBest || 0}
          </span>
          <span className="stat-col__lbl">Rekordy Burza / Seria</span>
        </div>
      </div>

      <div className="course-layout">
        <div className="module-list">
          {COURSE_MODULES.map((mod) => {
            const modDone = mod.lessons.filter((l) => Boolean(completedMap[l.id])).length;
            return (
              <section key={mod.id} className="module-block" aria-labelledby={`mod-title-${mod.id}`}>
                <div className="module-block__head">
                  <h2 id={`mod-title-${mod.id}`}>
                    Moduł {mod.number}: {mod.title}
                  </h2>
                  <span className="mono song-cell-sub">
                    {modDone}/{mod.lessons.length}
                  </span>
                </div>
                <p className="module-block__goal">{mod.goal}</p>

                <div className="lesson-rows">
                  {mod.lessons.map((lesson) => {
                    const done = completedMap[lesson.id];
                    const lessonMem = getMemoryStatus(fsrsCards[`lesson:${lesson.id}`]);
                    const handLabel =
                      lesson.handMode === 'right'
                        ? 'Prawa ręka'
                        : lesson.handMode === 'left'
                        ? 'Lewa ręka'
                        : 'Obie ręce';
                    return (
                      <div key={lesson.id} className="lesson-row">
                        <div className="lesson-row__info">
                          <div className="lesson-row__title">
                            {done && <CheckCircle2 size={16} className="lesson-done-icon" aria-hidden="true" />}
                            <span>{lesson.title}</span>
                            {done && (lessonMem.status === 'rusting' || lessonMem.status === 'critical') && (
                              <span className={`mem-pill mem-pill--${lessonMem.status} mono num`}>
                                {lessonMem.percent}% · Odśwież
                              </span>
                            )}
                          </div>
                          <p className="lesson-row__tip">{lesson.tip}</p>
                          <span className="song-cell-sub">
                            {handLabel}, ok. {lesson.durationLabel}
                            {done ? ` (najlepszy wynik: ${done.bestAccuracy}%, ${done.stars}/3 gwiazdki)` : ''}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn btn--sm"
                          onClick={() => onStartLesson(lesson)}
                        >
                          Ćwicz
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Live Casio LK-280 Interactive FSRS + Glicko-2 Storm & Streak Trainer */}
        <aside className="trainer-panel" aria-label="Interaktywny trener klawiatury Casio LK-280">
          <div className="module-block__head">
            <h2>Trener FSRS + Glicko-2</h2>
            <span className="glicko-badge mono num" title={`Glicko-2 RD: ±${Math.round(gState.rd)}`}>
              {Math.round(gState.rating)} ELO
              {lastRatingDelta !== 0 && (
                <span className={lastRatingDelta > 0 ? 'pb-delta--up' : 'pb-delta--down'}>
                  {lastRatingDelta > 0 ? ` ▲+${lastRatingDelta}` : ` ▼${lastRatingDelta}`}
                </span>
              )}
            </span>
          </div>

          <div className="seg-group trainer-mode-tabs" role="group" aria-label="Tryb trenera">
            <button type="button" className="seg-btn" aria-pressed={trainerMode === 'notes'} onClick={() => switchMode('notes')}>
              Nuty
            </button>
            <button type="button" className="seg-btn" aria-pressed={trainerMode === 'chords'} onClick={() => switchMode('chords')}>
              Akordy
            </button>
            <button type="button" className="seg-btn" aria-pressed={trainerMode === 'storm'} onClick={() => switchMode('storm')}>
              <Zap size={12} aria-hidden="true" /> Burza 2m
            </button>
            <button type="button" className="seg-btn" aria-pressed={trainerMode === 'streak'} onClick={() => switchMode('streak')}>
              <Flame size={12} aria-hidden="true" /> Seria
            </button>
          </div>

          {!isArcadeMode ? (
            <div className="fsrs-trainer-meta">
              <Brain size={13} aria-hidden="true" style={{ color: 'var(--color-accent)' }} />
              <span>{trainerReason}</span>
              <span className="song-cell-sub mono">
                · Do powtórki: {countDueCards(fsrsCards, trainerMode === 'notes' ? 'note:' : 'chord:')}
              </span>
              {(() => {
                const curKey = trainerMode === 'notes' ? `note:${targetNote}` : `chord:${targetChord.symbol}`;
                const mem = getMemoryStatus(fsrsCards[curKey]);
                return mem.percent !== null ? (
                  <span className={`mem-pill mem-pill--${mem.status} mono num`}>Pamięć {mem.percent}%</span>
                ) : (
                  <span className="mem-pill mem-pill--new">Nowa</span>
                );
              })()}
            </div>
          ) : (
            <div className="arcade-hud mono num">
              {trainerMode === 'storm' && (
                <span className={`arcade-timer ${stormSecondsLeft <= 15 && arcadeActive ? 'arcade-timer--low' : ''}`}>
                  ⏱ {stormMins}:{String(stormSecs).padStart(2, '0')}
                </span>
              )}
              <span>Wynik: <strong>{arcadeSolved}</strong></span>
              <span>Combo: <strong>{arcadeCombo}×</strong></span>
              <span>Poziom: <strong>{arcadeChallenge.rating} ELO</strong></span>
            </div>
          )}

          {isArcadeMode && !arcadeActive ? (
            <div className="arcade-start-card">
              {arcadeFinished ? (
                <>
                  <div className="arcade-result-head">
                    <Trophy size={18} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
                    <strong>
                      Wynik: {arcadeFinished.solved}{' '}
                      {arcadeFinished.isNewBest && <span className="pb-badge">NOWY REKORD!</span>}
                    </strong>
                  </div>
                  <p className="song-cell-sub" style={{ margin: 0 }}>{arcadeFinished.endReason}</p>
                </>
              ) : (
                <p className="song-cell-sub" style={{ margin: 0 }}>
                  {trainerMode === 'storm'
                    ? 'Lichess Puzzle Storm dla pianina: 2 minuty, rosnące koszyki trudności Glicko-2 (950 → 2000 ELO) i +5s bonusu za każde 5 trafień bez błędu!'
                    : 'Lichess Puzzle Streak dla pianina: zaczynasz od białych klawiszy (950 ELO) i wspinasz się aż do akordów jazzowych (2000 ELO). Jeden błąd kończy podejście!'}
                </p>
              )}
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => startArcadeRun(trainerMode)}
              >
                {arcadeFinished ? <RotateCcw size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                {arcadeFinished
                  ? 'Jeszcze jedna runda!'
                  : trainerMode === 'storm'
                  ? 'Start Burzy (2:00)'
                  : 'Start Serii bez błędu'}
              </button>
            </div>
          ) : (
            <div className="trainer-prompt">
              <span className="song-cell-sub">
                {isArcadeMode
                  ? `Wyzwanie #${arcadeSolved + 1} (${arcadeChallenge.rating} ELO):`
                  : trainerMode === 'notes'
                  ? `Zagraj dźwięk (seria ${trainerStreak}):`
                  : `Zagraj akord (seria ${trainerStreak}):`}
              </span>
              <div className="trainer-prompt__target">
                {isArcadeMode
                  ? arcadeChallenge.title
                  : trainerMode === 'notes'
                  ? midiToNoteName(targetNote, notation)
                  : targetChord.name}
              </div>
              <span className="trainer-prompt__hint">
                {isArcadeMode
                  ? ledHintOn
                    ? arcadeChallenge.hint
                    : arcadeChallenge.kind === 'chord'
                    ? `Akord (${arcadeChallenge.notes.length} dźwięki) — zagraj na Casio lub poniżej`
                    : 'Pojedynczy klawisz — szybkość i celność!'
                  : trainerMode === 'notes'
                  ? targetNote >= 60
                    ? 'Prawa połowa klawiatury (od C środkowego w górę)'
                    : 'Lewa połowa klawiatury (poniżej C środkowego)'
                  : ledHintOn
                  ? targetChord.hint
                  : 'Włącz podpowiedź LED, aby zapalić akord na Casio LK-280'}
              </span>
            </div>
          )}

          <div
            className={`trainer-feedback ${
              feedback.type === 'ok'
                ? 'trainer-feedback--ok'
                : feedback.type === 'err'
                ? 'trainer-feedback--err'
                : ''
            }`}
            role="status"
            aria-live="polite"
          >
            {feedback.text}
          </div>

          {/* Clickable mini piano strip (white + black keys) for practicing without hardware */}
          <div className="mini-keys" role="group" aria-label="Podgląd klawiszy F3 do C5">
            {MINI_WHITE_KEYS.map((k) => {
              const isHint =
                ledHintOn &&
                (isArcadeMode
                  ? arcadeChallenge.notes.includes(k.midi)
                  : trainerMode === 'notes'
                  ? targetNote === k.midi
                  : targetChord.notes.includes(k.midi));
              const isHeld = pressedSet.has(k.midi);
              const isFlashed = flashKey?.midi === k.midi;
              const cls =
                isFlashed && flashKey.kind === 'err'
                  ? 'mini-white--err'
                  : isHeld || isFlashed
                  ? 'mini-white--pressed'
                  : isHint
                  ? 'mini-white--lit'
                  : '';
              return (
                <button
                  key={k.midi}
                  type="button"
                  className={`mini-white ${cls}`}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    evaluatePress(k.midi, false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      evaluatePress(k.midi, false);
                    }
                  }}
                >
                  {k.lbl}
                </button>
              );
            })}
            {MINI_BLACK_KEYS.map((bk) => {
              const isHint =
                ledHintOn &&
                (isArcadeMode
                  ? arcadeChallenge.notes.includes(bk.midi)
                  : trainerMode === 'notes'
                  ? targetNote === bk.midi
                  : targetChord.notes.includes(bk.midi));
              const isHeld = pressedSet.has(bk.midi);
              const isFlashed = flashKey?.midi === bk.midi;
              const cls =
                isFlashed && flashKey.kind === 'err'
                  ? 'mini-black--err'
                  : isHeld || isFlashed
                  ? 'mini-black--pressed'
                  : isHint
                  ? 'mini-black--lit'
                  : '';
              return (
                <button
                  key={bk.midi}
                  type="button"
                  aria-label={bk.lbl}
                  style={{ left: `${bk.leftPct}%` }}
                  className={`mini-black ${cls}`}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    evaluatePress(bk.midi, false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      evaluatePress(bk.midi, false);
                    }
                  }}
                />
              );
            })}
          </div>

          <div className="transport-group">
            <button
              type="button"
              className="btn btn--sm"
              aria-pressed={ledHintOn}
              onClick={handleToggleHint}
              disabled={isArcadeMode && !arcadeActive}
            >
              <Sparkles size={14} aria-hidden="true" />
              {ledHintOn ? 'Ukryj podpowiedź LED' : 'Podświetl na Casio'}
            </button>
            {!isArcadeMode && (
              <button
                type="button"
                className="btn btn--sm btn--quiet"
                onClick={() => advanceChallenge(trainerMode)}
              >
                Następne (FSRS)
              </button>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
