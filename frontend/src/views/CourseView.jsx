/**
 * Beginner-to-Intermediate Structured Piano Course (7 Modules, 21 Lessons)
 * plus Interactive Casio LK-280 Note & Chord Trainer.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2, Play, Sparkles, ArrowRight } from 'lucide-react';
import { COURSE_MODULES, ALL_LESSONS } from '../data/course.js';
import { TRAINER_CHORDS, midiToNoteName } from '../utils/musicTheory.js';
import { casioMidi } from '../midi/casioMidi.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { masteryTracker } from '../utils/masteryTracker.js';

const SINGLE_TRAINER_NOTES = [
  48, 50, 52, 53, 55, 57, 59, // C3..B3
  60, 62, 64, 65, 67, 69, 71, // C4..B4
  72, 74, 76,                 // C5..E5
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

function randomItem(arr, prev) {
  if (arr.length <= 1) return arr[0];
  let pick = arr[Math.floor(Math.random() * arr.length)];
  if (pick === prev) pick = arr[(arr.indexOf(pick) + 1) % arr.length];
  return pick;
}

export default function CourseView({ progress, notation, onStartLesson }) {
  const [trainerMode, setTrainerMode] = useState('notes'); // 'notes' | 'chords'
  const [targetNote, setTargetNote] = useState(60); // C4
  const [targetChord, setTargetChord] = useState(TRAINER_CHORDS[0]);
  const [trainerStreak, setTrainerStreak] = useState(0);
  const [feedback, setFeedback] = useState({ type: 'idle', text: 'Zagraj ten klawisz na Casio LK-280 lub kliknij poniżej.' });
  const [ledHintOn, setLedHintOn] = useState(false);
  const [pressedSet, setPressedSet] = useState(new Set());
  const [flashKey, setFlashKey] = useState(null); // { midi, kind: 'ok'|'err'|'hit' }

  const heldNotesRef = useRef(new Set());
  const flashTimerRef = useRef(null);

  const completedMap = progress?.completedLessons || {};
  const completedCount = ALL_LESSONS.filter((l) => Boolean(completedMap[l.id])).length;
  const totalStars = ALL_LESSONS.reduce((s, l) => s + (completedMap[l.id]?.stars || 0), 0);
  const nextRecommended = ALL_LESSONS.find((l) => !completedMap[l.id]) || ALL_LESSONS[0];

  const lightCurrentHint = useCallback(
    (forceShow) => {
      if (!forceShow) {
        casioMidi.allLightsOff();
        return;
      }
      if (trainerMode === 'notes') {
        casioMidi.syncTargetLights([{ pitch: targetNote, hand: targetNote >= 60 ? 'right' : 'left' }]);
      } else {
        casioMidi.syncTargetLights(targetChord.notes.map((p) => ({ pitch: p, hand: p >= 60 ? 'right' : 'left' })));
      }
    },
    [trainerMode, targetNote, targetChord]
  );

  // Clean up LEDs when unmounting CourseView
  useEffect(() => {
    return () => casioMidi.allLightsOff();
  }, []);

  const advanceChallenge = useCallback(
    (mode) => {
      setLedHintOn(false);
      casioMidi.allLightsOff();
      if (mode === 'notes') {
        setTargetNote((prev) => randomItem(SINGLE_TRAINER_NOTES, prev));
      } else {
        setTargetChord((prev) => randomItem(TRAINER_CHORDS, prev));
      }
    },
    []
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

      if (trainerMode === 'notes') {
        if (pitch === targetNote) {
          triggerFlash('ok');
          setTrainerStreak((s) => s + 1);
          setFeedback({ type: 'ok', text: `Dobrze! To dźwięk ${midiToNoteName(pitch, notation)}.` });
          setTimeout(() => advanceChallenge('notes'), 550);
        } else {
          triggerFlash('err');
          setTrainerStreak(0);
          setFeedback({
            type: 'err',
            text: `Nacisnąłeś ${midiToNoteName(pitch, notation)}, szukamy ${midiToNoteName(targetNote, notation)}.`,
          });
        }
      } else {
        heldNotesRef.current.add(pitch);
        setPressedSet(new Set(heldNotesRef.current));
        const needed = targetChord.notes;
        const allPressed = needed.every((n) => heldNotesRef.current.has(n));
        if (allPressed) {
          triggerFlash('ok');
          setTrainerStreak((s) => s + 1);
          setFeedback({ type: 'ok', text: `Znakomicie! Akord ${targetChord.name} zagrany czysto.` });
          heldNotesRef.current.clear();
          setPressedSet(new Set());
          setTimeout(() => advanceChallenge('chords'), 750);
        } else if (!needed.includes(pitch)) {
          triggerFlash('err');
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
    [trainerMode, targetNote, targetChord, notation, advanceChallenge]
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

  return (
    <>
      <div className="view-header">
        <div className="view-header__text">
          <h1>Kurs gry na pianinie od podstaw</h1>
          <p className="view-header__sub">
            Siedem uporządkowanych modułów od znalezienia środkowego C aż po grę obiema rękami z podświetlaniem
            klawiszy na Casio LK-280.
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
          <span className="stat-col__val">
            {Math.round((completedCount / Math.max(1, ALL_LESSONS.length)) * 100)}%
          </span>
          <span className="stat-col__lbl">Postęp całego kursu</span>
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

        {/* Live Casio LK-280 Interactive Note & Chord Trainer */}
        <aside className="trainer-panel" aria-label="Interaktywny trener klawiatury Casio LK-280">
          <div className="module-block__head">
            <h2>Trener klawiatury</h2>
            <span className="mono song-cell-sub">Seria: {trainerStreak}</span>
          </div>

          <div className="seg-group" role="group" aria-label="Tryb trenera">
            <button
              type="button"
              className="seg-btn"
              aria-pressed={trainerMode === 'notes'}
              onClick={() => {
                setTrainerMode('notes');
                setLedHintOn(false);
                casioMidi.allLightsOff();
                setFeedback({ type: 'idle', text: 'Naciśnij wskazany klawisz na Casio LK-280.' });
              }}
            >
              Znajdź klawisz
            </button>
            <button
              type="button"
              className="seg-btn"
              aria-pressed={trainerMode === 'chords'}
              onClick={() => {
                setTrainerMode('chords');
                setLedHintOn(false);
                heldNotesRef.current.clear();
                setPressedSet(new Set());
                casioMidi.allLightsOff();
                setFeedback({ type: 'idle', text: 'Zbuduj akord wciskając 3 dźwięki razem lub kolejno.' });
              }}
            >
              Zbuduj akord
            </button>
          </div>

          <div className="trainer-prompt">
            <span className="song-cell-sub">
              {trainerMode === 'notes' ? 'Zagraj dźwięk:' : 'Zagraj akord:'}
            </span>
            <div className="trainer-prompt__target">
              {trainerMode === 'notes' ? midiToNoteName(targetNote, notation) : targetChord.name}
            </div>
            <span className="trainer-prompt__hint">
              {trainerMode === 'notes'
                ? targetNote >= 60
                  ? 'Prawa połowa klawiatury (od C środkowego w górę)'
                  : 'Lewa połowa klawiatury (poniżej C środkowego)'
                : ledHintOn
                ? targetChord.hint
                : 'Włącz podpowiedź LED, aby zapalić akord na Casio LK-280'}
            </span>
          </div>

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
                (trainerMode === 'notes' ? targetNote === k.midi : targetChord.notes.includes(k.midi));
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
                (trainerMode === 'notes' ? targetNote === bk.midi : targetChord.notes.includes(bk.midi));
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
            >
              <Sparkles size={14} aria-hidden="true" />
              {ledHintOn ? 'Ukryj podpowiedź LED' : 'Podświetl na Casio'}
            </button>
            <button
              type="button"
              className="btn btn--sm btn--quiet"
              onClick={() => advanceChallenge(trainerMode)}
            >
              Losuj inne
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
