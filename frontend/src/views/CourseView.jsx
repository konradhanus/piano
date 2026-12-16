/**
 * Screens 05 & 06: Structured Piano Course Syllabus (7 Modules, 21 Lessons) + Recessed Walnut FSRS Trainer
 * and Full-Width Distraction-Free Piano Storm 2:00 / Glicko-2 Arena (1:1 Piano Studio Atelier v2).
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { COURSE_STAGES, COURSE_MODULES, ALL_LESSONS } from '../data/course.js';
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
  getLadderTargetRating,
  pickChallengeForRating,
  updateGlicko2,
} from '../retention/glicko2Engine.js';
import { launchConfetti } from '../retention/rhythmScoring.js';

const SINGLE_TRAINER_NOTES = [53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72];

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
  const [trainerMode, setTrainerMode] = useState('chords'); // 'notes' | 'chords' | 'storm' | 'streak'
  const [selectedStageId, setSelectedStageId] = useState('all'); // 'all' | 'stage-1' .. 'stage-6'
  const [lessonSearch, setLessonSearch] = useState('');
  const [targetNote, setTargetNote] = useState(60);
  const [targetChord, setTargetChord] = useState(TRAINER_CHORDS[0]);
  const [feedback, setFeedback] = useState({
    type: 'ok',
    text: 'Zagraj na Casio LK-280 lub kliknij klawisze.',
  });
  const [ledHintOn, setLedHintOn] = useState(true);
  const [pressedSet, setPressedSet] = useState(new Set());
  const [flashKey, setFlashKey] = useState(null);

  // Arcade Storm & Streak state (Screen 06)
  const [arcadeActive, setArcadeActive] = useState(false);
  const [arcadeFinished, setArcadeFinished] = useState(null);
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

  const filteredStages = useMemo(() => {
    const q = lessonSearch.trim().toLowerCase();
    return COURSE_STAGES.filter((st) => selectedStageId === 'all' || st.id === selectedStageId)
      .map((stage) => {
        const mods = COURSE_MODULES.filter((m) => m.stageId === stage.id)
          .map((mod) => {
            const lessons = q
              ? mod.lessons.filter((l) =>
                  `${l.title} ${l.bookRef || ''} ${l.techniqueFocus || ''} ${mod.title} ${mod.pedagogyRef || ''}`
                    .toLowerCase()
                    .includes(q)
                )
              : mod.lessons;
            return { ...mod, lessons };
          })
          .filter((mod) => mod.lessons.length > 0);
        return { ...stage, modules: mods };
      })
      .filter((st) => st.modules.length > 0);
  }, [selectedStageId, lessonSearch]);

  const lightCurrentHint = useCallback(
    (forceShow) => {
      if (!forceShow) {
        casioMidi.allLightsOff();
        return;
      }
      if (isArcadeMode) {
        casioMidi.syncTargetLights(
          arcadeChallenge.notes.map((p) => ({ pitch: p, hand: p >= 60 ? 'right' : 'left' }))
        );
      } else if (trainerMode === 'notes') {
        casioMidi.syncTargetLights([{ pitch: targetNote, hand: targetNote >= 60 ? 'right' : 'left' }]);
      } else {
        casioMidi.syncTargetLights(
          targetChord.notes.map((p) => ({ pitch: p, hand: p >= 60 ? 'right' : 'left' }))
        );
      }
    },
    [trainerMode, isArcadeMode, targetNote, targetChord, arcadeChallenge]
  );

  useEffect(() => () => casioMidi.allLightsOff(), []);

  // Countdown timer for Piano Storm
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
          setArcadeFinished({ mode: 'storm', solved: finalSolved, isNewBest, endReason: 'Czas dobiegł końca.' });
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
      const updated = updateGlicko2(cur, [{ rating: opponentRating, rd: opponentRd || 80, score: won ? 1 : 0 }]);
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
    setLedHintOn(true);
    casioMidi.allLightsOff();
    setArcadeSolved(0);
    setArcadeCombo(0);
    setArcadeFinished(null);
    setStormSecondsLeft(STORM_DURATION_SEC);
    const first =
      PIANO_CHALLENGES.find((c) => c.title === 'G-dur') ||
      pickChallengeForRating(getLadderTargetRating(0), null);
    setArcadeChallenge(first);
    setArcadeActive(true);
    promptShownAtRef.current = Date.now();
    setFeedback({
      type: 'ok',
      text:
        mode === 'storm'
          ? 'Każde 5 trafień bez błędu dodaje 5 sekund.'
          : 'Trudność rośnie z każdym ruchem — jedna pomyłka kończy podejście.',
    });
  }, []);

  const advanceChallenge = useCallback(
    (mode, cardsOverride = null) => {
      casioMidi.allLightsOff();
      promptShownAtRef.current = Date.now();
      const map = cardsOverride || fsrsCardsRef.current || {};
      if (mode === 'notes') {
        const picked = selectNextTrainerItem(SINGLE_TRAINER_NOTES, map, 'note:', `note:${targetNote}`);
        if (picked) setTargetNote(picked.item);
      } else if (mode === 'chords') {
        const picked = selectNextTrainerItem(TRAINER_CHORDS, map, 'chord:', `chord:${targetChord.symbol}`);
        if (picked) setTargetChord(picked.item);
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
      const secTxt = (responseMs / 1000).toFixed(2).replace('.', ',');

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
              endReason: `Pomyłka na wyzwaniu ${ch.title} (poziom ${ch.rating}).`,
            });
            setFeedback({
              type: 'err',
              text: `Koniec serii — naciśnięto ${midiToNoteName(pitch, notation)}, szukano ${ch.title}.`,
            });
          } else {
            setArcadeCombo(0);
            setStormSecondsLeft((s) => Math.max(0, s - 3));
            setFeedback({
              type: 'err',
              text: `Pomyłka (−3 s, seria wyzerowana). Szukamy: ${ch.title}.`,
            });
          }
          return;
        }

        heldNotesRef.current.add(pitch);
        setPressedSet(new Set(heldNotesRef.current));
        if (needed.every((n) => heldNotesRef.current.has(n))) {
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
            bonusNote = ' Dodano 5 sekund.';
          }

          setFeedback({ type: 'ok', text: `Poprzedni akord ${ch.title} w ${secTxt} s.${bonusNote}` });
          heldNotesRef.current.clear();
          setPressedSet(new Set());
          const nextCh = pickChallengeForRating(getLadderTargetRating(nextSolved), ch.id);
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
          setFeedback({ type: 'idle', text: `Dobrze — dołóż jeszcze: ${rem}` });
        }
        return;
      }

      if (trainerMode === 'notes') {
        const cardKey = `note:${targetNote}`;
        const noteRating = targetNote >= 60 ? 980 : 1080;
        if (pitch === targetNote) {
          triggerFlash('ok');
          const grade = gradeFromTrainer({ correct: true, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards, result } = recordFsrsReview(cardKey, 'note', grade);
          onFsrsUpdated?.(updatedCards);
          if (!ledHintOn) applyGlickoMatch(noteRating, 70, true);
          masteryTracker.recordNoteHit(1);
          onQuestEvent?.({ addNotesHit: 1, addTrainerSolved: 1, directXp: 5 });
          setFeedback({
            type: 'ok',
            text: `Poprzednia odpowiedź ${secTxt} s — stabilność ${Math.round(result?.stability || 4)} dni.`,
          });
          setTimeout(() => advanceChallenge('notes', updatedCards), 520);
        } else {
          triggerFlash('err');
          const grade = gradeFromTrainer({ correct: false, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards } = recordFsrsReview(cardKey, 'note', grade);
          onFsrsUpdated?.(updatedCards);
          applyGlickoMatch(noteRating, 70, false);
          setFeedback({
            type: 'err',
            text: `Naciśnięto ${midiToNoteName(pitch, notation)}, szukamy ${midiToNoteName(targetNote, notation)}.`,
          });
        }
      } else {
        const cardKey = `chord:${targetChord.symbol}`;
        const chordRating = 1320;
        heldNotesRef.current.add(pitch);
        setPressedSet(new Set(heldNotesRef.current));
        const needed = targetChord.notes;
        if (needed.every((n) => heldNotesRef.current.has(n))) {
          triggerFlash('ok');
          const grade = gradeFromTrainer({ correct: true, usedHint: ledHintOn, responseMs });
          const { fsrsCards: updatedCards, result } = recordFsrsReview(cardKey, 'chord', grade);
          onFsrsUpdated?.(updatedCards);
          if (!ledHintOn) applyGlickoMatch(chordRating, 75, true);
          masteryTracker.recordNoteHit(3);
          onQuestEvent?.({ addNotesHit: 3, addTrainerSolved: 1, directXp: 8 });
          setFeedback({
            type: 'ok',
            text: `Poprzednia odpowiedź ${secTxt} s — stabilność ${Math.round(result?.stability || 14)} dni.`,
          });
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
          setFeedback({ type: 'idle', text: `Dobry początek — dołóż jeszcze: ${remaining}` });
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

  useEffect(() => {
    const unsub = casioMidi.onNote((ev) => {
      if (ev.type === 'noteon') evaluatePress(ev.pitch, true);
      else if (ev.type === 'noteoff') {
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
    heldNotesRef.current.clear();
    setPressedSet(new Set());
    casioMidi.allLightsOff();
    if (nextMode === 'storm' || nextMode === 'streak') {
      startArcadeRun(nextMode);
    } else {
      setArcadeActive(false);
      setArcadeFinished(null);
      setLedHintOn(true);
      setFeedback({
        type: 'ok',
        text:
          nextMode === 'notes'
            ? 'Zagraj wskazany dźwięk na Casio lub poniżej.'
            : 'Zagraj na Casio LK-280 lub kliknij klawisze.',
      });
    }
  };

  const stormMins = String(Math.floor(stormSecondsLeft / 60)).padStart(2, '0');
  const stormSecs = String(stormSecondsLeft % 60).padStart(2, '0');

  // Shared Interactive Piano Keyboard Component (1:1 Atelier styling)
  const renderAtelierKeyboard = (large = false) => {
    const activeTargetNotes = isArcadeMode
      ? arcadeChallenge.notes
      : trainerMode === 'notes'
      ? [targetNote]
      : targetChord.notes;

    return (
      <div
        className={`atelier-kb ${large ? 'atelier-kb--large' : ''}`}
        role="group"
        aria-label="Klawiatura trenera F3 do C5"
      >
        {MINI_WHITE_KEYS.map((k) => {
          const isLit = ledHintOn && activeTargetNotes.includes(k.midi);
          const isHeld = pressedSet.has(k.midi);
          const isFlashed = flashKey?.midi === k.midi;
          const stateCls =
            isFlashed && flashKey.kind === 'err'
              ? 'atelier-kb__white--err'
              : isHeld || (isFlashed && flashKey.kind === 'ok')
              ? 'atelier-kb__white--hit'
              : isLit
              ? 'atelier-kb__white--lit'
              : '';
          return (
            <button
              key={k.midi}
              type="button"
              className={`atelier-kb__white ${stateCls}`}
              onPointerDown={(e) => {
                e.preventDefault();
                evaluatePress(k.midi, false);
              }}
            >
              {isLit && <span className="atelier-kb__led" aria-hidden="true" />}
              <span>{k.lbl}</span>
            </button>
          );
        })}
        {MINI_BLACK_KEYS.map((bk) => {
          const isLit = ledHintOn && activeTargetNotes.includes(bk.midi);
          const isHeld = pressedSet.has(bk.midi);
          const isFlashed = flashKey?.midi === bk.midi;
          const stateCls =
            isFlashed && flashKey.kind === 'err'
              ? 'atelier-kb__black--err'
              : isHeld || (isFlashed && flashKey.kind === 'ok')
              ? 'atelier-kb__black--hit'
              : isLit
              ? 'atelier-kb__black--lit'
              : '';
          return (
            <button
              key={bk.midi}
              type="button"
              aria-label={bk.lbl}
              style={{ left: `${bk.leftPct}%` }}
              className={`atelier-kb__black ${stateCls}`}
              onPointerDown={(e) => {
                e.preventDefault();
                evaluatePress(bk.midi, false);
              }}
            />
          );
        })}
      </div>
    );
  };

  // ── SCREEN 06: FOCUSED DISTRACTION-FREE PIANO STORM / GLICKO-2 ARENA ──
  if (isArcadeMode) {
    const chNoteNames = arcadeChallenge.notes.map((p) => midiToNoteName(p, notation)).join('   ');
    return (
      <div className="storm-wrap">
        <div className="page-head page-head--center">
          <div>
            <h1 className="page-title">
              {trainerMode === 'storm' ? 'Burza Akordów — 2 minuty' : 'Seria bez błędu — Glicko-2'}
            </h1>
            <p className="page-sub">
              {trainerMode === 'storm'
                ? 'Trudność rośnie wraz z serią. Każde 5 trafień bez błędu dodaje 5 sekund.'
                : 'Trudność rośnie wraz z kolejnymi wyzwaniami. Jedna pomyłka kończy podejście.'}
            </p>
          </div>
          <button type="button" className="btn btn--sm" onClick={() => switchMode('chords')}>
            Wróć do kursu
          </button>
        </div>

        <hr className="hrule" />

        {/* Monochrome OLED Telemetry Strip (1:1 Screen 06) */}
        <div className="storm-hud">
          <div className="storm-stat">
            <span className="storm-stat__label">
              {trainerMode === 'storm' ? 'Pozostały czas' : 'Rekord serii'}
            </span>
            <span className="storm-stat__val storm-stat__val--brass">
              {trainerMode === 'storm' ? `${stormMins}:${stormSecs}` : gState.streakBest || 0}
            </span>
          </div>
          <span className="vrule" aria-hidden="true" />
          <div className="storm-stat">
            <span className="storm-stat__label">Rozwiązane</span>
            <span className="storm-stat__val">{arcadeSolved}</span>
          </div>
          <span className="vrule" aria-hidden="true" />
          <div className="storm-stat">
            <span className="storm-stat__label">Seria (+5 s co 5)</span>
            <span className="storm-stat__val storm-stat__val--sage">{arcadeCombo}</span>
          </div>
          <span className="vrule" aria-hidden="true" />
          <div className="storm-stat">
            <span className="storm-stat__label">Ranking Glicko-2</span>
            <span className="storm-stat__val storm-stat__val--steel">
              {Math.round(gState.rating)}
              {lastRatingDelta !== 0 ? ` (${lastRatingDelta > 0 ? `+${lastRatingDelta}` : lastRatingDelta})` : ''}
            </span>
          </div>
        </div>

        {/* Recessed Walnut Target Stage */}
        <div className="storm-target-well">
          {arcadeFinished ? (
            <>
              <span style={{ fontSize: 13, color: 'var(--at-brass)' }}>
                {arcadeFinished.isNewBest ? 'Podejście zakończone — nowy rekord osobisty' : 'Podejście zakończone'}
              </span>
              <div className="storm-target__chord">{arcadeFinished.solved} rozwiązanych</div>
              <span style={{ fontSize: 14, color: 'var(--at-felt)' }}>{arcadeFinished.endReason}</span>
              <div style={{ marginTop: 8 }}>
                <button type="button" className="btn btn--primary" onClick={() => startArcadeRun(trainerMode)}>
                  Rozpocznij kolejne podejście
                </button>
              </div>
            </>
          ) : (
            <>
              <span style={{ fontSize: 13, color: 'var(--at-felt)' }}>
                Wyzwanie nr {arcadeSolved + 1} — poziom zadania {arcadeChallenge.rating}
              </span>
              <div className="storm-target__chord">{arcadeChallenge.title}</div>
              <div className="storm-target__notes">{chNoteNames}</div>
              <span
                className={`trainer-feedback ${
                  feedback.type === 'ok'
                    ? 'trainer-feedback--ok'
                    : feedback.type === 'err'
                    ? 'trainer-feedback--err'
                    : ''
                }`}
              >
                {feedback.text}
              </span>
            </>
          )}
        </div>

        {renderAtelierKeyboard(true)}

        <div className="storm-foot">
          <button type="button" className="btn" onClick={handleToggleHint}>
            {ledHintOn ? 'Podświetl akord na Casio LK-280' : 'Pokaż podpowiedź klawiszy'}
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            style={{ fontSize: 14 }}
            onClick={() => switchMode('chords')}
          >
            Zakończ podejście
          </button>
        </div>
      </div>
    );
  }

  // ── SCREEN 05: ASYMMETRIC COURSE SYLLABUS + RECESSED WALNUT TRAINER WELL ──
  const dueCount = countDueCards(fsrsCards, trainerMode === 'notes' ? 'note:' : 'chord:');
  const activeNotesStr =
    trainerMode === 'notes'
      ? midiToNoteName(targetNote, notation)
      : targetChord.notes.map((p) => midiToNoteName(p, notation)).join('   ');

  return (
    <>
      <div className="page-head page-head--center">
        <div>
          <h1 className="page-title">Akademia Pianistyczna</h1>
          <p className="page-sub">
            Kompletny 6-poziomowy program: {COURSE_MODULES.length} modułów i {ALL_LESSONS.length} lekcji — od zera po Bacha, Chopina, ABRSM i harmonię jazzową.
          </p>
        </div>

        <div className="course-kpis">
          <div className="tele-col">
            <span className="tele-col__label" style={{ fontSize: 12 }}>Lekcje</span>
            <span className="tele-col__val" style={{ fontSize: 16 }}>
              {completedCount} / {ALL_LESSONS.length}
            </span>
          </div>
          <span className="vrule" style={{ height: 28 }} aria-hidden="true" />
          <div className="tele-col">
            <span className="tele-col__label" style={{ fontSize: 12 }}>Gwiazdki</span>
            <span className="tele-col__val tele-col__val--brass" style={{ fontSize: 16 }}>
              {totalStars} / {ALL_LESSONS.length * 3}
            </span>
          </div>
          <span className="vrule" style={{ height: 28 }} aria-hidden="true" />
          <div className="tele-col">
            <span className="tele-col__label" style={{ fontSize: 12 }}>Rekord Burzy</span>
            <span className="tele-col__val" style={{ fontSize: 16, color: 'var(--at-steel)' }}>
              {gState.stormBest || 0}
            </span>
          </div>
          {nextRecommended && (
            <>
              <span className="vrule" style={{ height: 28 }} aria-hidden="true" />
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onStartLesson(nextRecommended)}
              >
                Następna lekcja →
              </button>
            </>
          )}
        </div>
      </div>

      {/* 6-Stage Level Filter Strip + Quick Search */}
      <div className="course-filter-bar">
        <div className="course-stage-tabs" role="tablist" aria-label="Poziom zaawansowania kursu">
          <button
            type="button"
            role="tab"
            className={`course-stage-tab ${selectedStageId === 'all' ? 'course-stage-tab--on' : ''}`}
            aria-selected={selectedStageId === 'all'}
            onClick={() => setSelectedStageId('all')}
          >
            Wszystkie ({ALL_LESSONS.length})
          </button>
          {COURSE_STAGES.map((st) => {
            const stLessons = ALL_LESSONS.filter((l) => l.stageId === st.id);
            const stDone = stLessons.filter((l) => Boolean(completedMap[l.id])).length;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                className={`course-stage-tab ${selectedStageId === st.id ? 'course-stage-tab--on' : ''}`}
                aria-selected={selectedStageId === st.id}
                onClick={() => setSelectedStageId(st.id)}
              >
                <span>{st.shortLabel}</span>
                <span className="course-stage-tab__count">
                  {stDone > 0 ? `${stDone}/${stLessons.length}` : stLessons.length}
                </span>
              </button>
            );
          })}
        </div>

        <input
          type="search"
          className="input course-search-input"
          placeholder="Szukaj lekcji (np. Bach, Chopin, Hanon, jazz, gama)..."
          aria-label="Szukaj lekcji w akademii"
          value={lessonSearch}
          onChange={(e) => setLessonSearch(e.target.value)}
        />
      </div>

      <div className="course-split">
        {/* Left Syllabus Column (6 Stages · 20 Modules · 80 Lessons) */}
        <div className="syllabus-col">
          {filteredStages.length === 0 && (
            <div className="course-empty-note">
              Brak lekcji pasujących do hasła „{lessonSearch}”. Wyczyść filtr, aby zobaczyć wszystkie 80 lekcji.
            </div>
          )}

          {filteredStages.map((stage) => {
            const stageLessons = ALL_LESSONS.filter((l) => l.stageId === stage.id);
            const stageDone = stageLessons.filter((l) => Boolean(completedMap[l.id])).length;
            return (
              <section key={stage.id} className="stage-section" aria-label={stage.title}>
                <div className="stage-banner">
                  <div>
                    <div className="stage-banner__ref">{stage.pedagogyRef}</div>
                    <h2 className="stage-banner__title">{stage.title}</h2>
                    <p className="stage-banner__sub">{stage.subtitle}</p>
                  </div>
                  <div className="stage-banner__progress">
                    {stageDone} / {stageLessons.length}
                  </div>
                </div>

                {stage.modules.map((mod) => {
                  const modDone = mod.lessons.filter((l) => Boolean(completedMap[l.id])).length;
                  return (
                    <React.Fragment key={mod.id}>
                      <div className="mod-head">
                        <div>
                          <h3 className="mod-head__title">
                            Moduł {mod.number} — {mod.title}
                          </h3>
                          {mod.goal && <div className="mod-head__goal">{mod.goal}</div>}
                        </div>
                        <span className="mod-head__count">
                          {modDone}/{mod.lessons.length}
                        </span>
                      </div>

                      {mod.lessons.map((lesson) => {
                        const done = completedMap[lesson.id];
                        const isNext = nextRecommended?.id === lesson.id;
                        const lessonMem = getMemoryStatus(fsrsCards[`lesson:${lesson.id}`]);
                        const handLabel =
                          lesson.handMode === 'right'
                            ? 'Prawa ręka'
                            : lesson.handMode === 'left'
                            ? 'Lewa ręka'
                            : 'Obie ręce';
                        const memNote =
                          done && (lessonMem.status === 'rusting' || lessonMem.status === 'critical')
                            ? ` · pamięć ${lessonMem.percent}%`
                            : '';
                        const subText = isNext
                          ? `${handLabel} · ${lesson.durationLabel} · następna zalecana lekcja`
                          : done
                          ? `${handLabel} · ${lesson.durationLabel} · wynik ${done.bestAccuracy}%${memNote}`
                          : `${handLabel} · ${lesson.durationLabel} · ${lesson.techniqueFocus || ''}`;

                        return (
                          <div key={lesson.id} className="lesson-item">
                            <div style={{ minWidth: 0 }}>
                              <div className={`lesson-item__title ${done ? 'lesson-item__title--done' : ''}`}>
                                {done ? `✓ ${lesson.title}` : lesson.title}
                              </div>
                              <div className={`lesson-item__sub ${isNext ? 'lesson-item__sub--next' : ''}`}>
                                {subText}
                              </div>
                              {lesson.bookRef && (
                                <div className="lesson-item__ref">{lesson.bookRef}</div>
                              )}
                            </div>
                            {isNext ? (
                              <button
                                type="button"
                                className="btn btn--primary btn--sm"
                                onClick={() => onStartLesson(lesson)}
                              >
                                Rozpocznij
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn btn--ghost btn--sm"
                                onClick={() => onStartLesson(lesson)}
                              >
                                Ćwicz
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </section>
            );
          })}
        </div>

        {/* Right Quiet Recessed Walnut Trainer Well (Sticky alongside 6-stage syllabus) */}
        <aside className="trainer-well trainer-well--sticky" aria-label="Trener FSRS i klawiatury">
          <div className="trainer-well__head">
            <h2 className="trainer-well__title">Trener FSRS i klawiatury</h2>
            <div className="trainer-elo">
              <span className="trainer-elo__num">{Math.round(gState.rating)}</span>
              <span className="trainer-elo__lbl">Glicko-2</span>
            </div>
          </div>

          <div className="sub-tabs" role="tablist" aria-label="Tryb trenera">
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={trainerMode === 'notes'}
              onClick={() => switchMode('notes')}
            >
              Nuty
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={trainerMode === 'chords'}
              onClick={() => switchMode('chords')}
            >
              Akordy
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={false}
              onClick={() => switchMode('storm')}
            >
              Burza 2:00
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={false}
              onClick={() => switchMode('streak')}
            >
              Seria bez błędu
            </button>
          </div>

          <hr className="hrule" />

          <div className="trainer-prompt">
            <span className="trainer-prompt__sub">
              {trainerMode === 'notes'
                ? `Zagraj nutę — do powtórki dziś ${dueCount} kart`
                : `Zagraj akord — do powtórki dziś ${dueCount} kart`}
            </span>
            <div className="trainer-prompt__target">
              {trainerMode === 'notes' ? midiToNoteName(targetNote, notation) : targetChord.name}
            </div>
            <div className="trainer-prompt__notes">{activeNotesStr}</div>
          </div>

          {renderAtelierKeyboard(false)}

          <div className="trainer-foot">
            <span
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
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <button type="button" className="btn btn--sm" onClick={handleToggleHint}>
                Podświetl na Casio
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => advanceChallenge(trainerMode)}
              >
                Następne
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
