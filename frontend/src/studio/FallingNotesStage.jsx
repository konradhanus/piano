/**
 * Synthesia-style 60 FPS Falling Notes + Interactive 61-key Casio LK-280 Canvas Engine.
 *
 * Reliability upgrades:
 *  - Guaranteed 180ms minimum visual LED & key illumination on fast clicks/taps
 *  - Bright LED bar illuminated on EVERY clicked/pressed key (white & black), not only guide notes
 *  - Multi-pointer tracking (Map<pointerId, midi>) + generous hit-testing (no subpixel dead gaps)
 *  - Clicking/typing keys when paused/free-playing also lights the physical Casio LK-280 LEDs
 *  - Wait Mode accepts early hits within the 0.45s LED lookahead window (never forces double-presses)
 *  - Passes unique note IDs to casioMidi.syncTargetLights so consecutive identical notes (E4 -> E4)
 *    always re-trigger the physical Casio LK-280 LED cleanly
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  CASIO_61_MAX,
  CASIO_61_MIN,
  PIANO_88_MAX,
  PIANO_88_MIN,
  QWERTY_TO_MIDI,
  MIDI_TO_QWERTY_HINT,
  buildKeyboardLayout,
  midiToNoteName,
} from '../utils/musicTheory.js';
import { casioMidi } from '../midi/casioMidi.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { masteryTracker } from '../utils/masteryTracker.js';
import { computeScoreV2, getFeverState, judgeTimingOffset } from '../retention/rhythmScoring.js';
import { getStageThemePalette } from '../retention/rewardEngine.js';
import {
  needsEngineRewindOnPlay,
  resetEngineForRestart,
} from './playbackState.js';
import {
  collectCheaterCandidates,
  resolveCheaterNoteOff,
  resolveCheaterNoteOn,
} from './cheaterEngine.js';

function readStagePalette(themeId) {
  const override = getStageThemePalette(themeId);
  if (override) return override;
  const s = getComputedStyle(document.documentElement);
  const v = (name, fallback) => (s.getPropertyValue(name) || '').trim() || fallback;
  return {
    bgTop: v('--stage-bg-top', '#0d0c0a'),
    bgBottom: v('--stage-bg-bottom', '#0d0c0a'),
    gridOctave: v('--stage-grid-octave', '#1f1d19'),
    gridBlackLane: v('--stage-grid-black', 'rgba(13, 12, 10, 0.25)'),
    gridBeat: v('--stage-grid-beat', '#191714'),
    gridBar: v('--stage-grid-bar', '#22201c'),
    strikeLine: v('--stage-strike-line', '#d99b38'),
    rhFill: v('--note-rh', '#d99b38'),
    rhBorder: v('--note-rh-edge', '#e6ae50'),
    rhInk: v('--note-rh-ink', '#171108'),
    lhFill: v('--note-lh', '#5e97ab'),
    lhBorder: v('--note-lh-edge', '#7cb3c7'),
    lhInk: v('--note-lh-ink', '#0c171b'),
    hitOk: v('--note-hit-ok', '#5ea67d'),
    hitErr: v('--note-hit-err', '#cc5952'),
    ledGlow: v('--key-led', '#cc5952'),
    whiteKeyTop: v('--key-white-top', '#e8e4dc'),
    whiteKeyBottom: v('--key-white-bottom', '#e8e4dc'),
    blackKeyTop: v('--key-black-top', '#191714'),
    blackKeyBottom: v('--key-black-bottom', '#191714'),
  };
}

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const MIN_VISUAL_FLASH_MS = 180;

function computeKeyboardMetrics(width, height, whiteCount) {
  const whiteW = width / whiteCount;
  const maxAllowed = Math.max(76, Math.round(height * 0.28));
  const preferred = Math.round(Math.max(116, whiteW * 3.2));
  const keyH = Math.max(76, Math.min(200, Math.min(maxAllowed, preferred)));
  const strikeY = height - keyH;
  const blackH = Math.round(keyH * 0.61);
  return { whiteW, keyH, strikeY, blackH };
}

export default function FallingNotesStage({
  song,
  mode, // 'wait' | 'rhythm' | 'demo'
  handMode, // 'both' | 'right' | 'left'
  accompanyOtherHand,
  isPlaying,
  tempoScale,
  metronomeOn,
  notation, // 'pl' | 'intl' | 'solfege'
  keyLabelMode, // 'all' | 'c_only' | 'active' | 'qwerty'
  showFingers,
  keyRange, // '61' | '88'
  stageTheme = 'ribbon',
  loopRange, // { a: number|null, b: number|null }
  seekVersion,
  seekTargetSec,
  onTimeUpdate,
  onStatsUpdate,
  onSongComplete,
  onLoopPassComplete,
  onMistakesUpdate,
  onWaitPromptChange,
  onStopRequest,
  onPausedKeyPress,
  cheaterMode = false,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const minMidi = keyRange === '88' ? PIANO_88_MIN : CASIO_61_MIN;
  const maxMidi = keyRange === '88' ? PIANO_88_MAX : CASIO_61_MAX;
  const layoutRef = useRef(buildKeyboardLayout(minMidi, maxMidi));
  useEffect(() => {
    layoutRef.current = buildKeyboardLayout(minMidi, maxMidi);
  }, [minMidi, maxMidi]);

  const [countdown, setCountdown] = useState(0);

  const engineRef = useRef({
    songTime: -1.2,
    duration: 0,
    bpm: 100,
    timeSigTop: 4,
    notes: [],
    noteState: [], // 0=pending, 1=hit, 2=missed, 3=autoplayed
    autoPlayed: new Set(),
    // Currently physically held keys: midi -> { source, ts, matchStatus }
    pressedPitches: new Map(),
    // Minimum visual flash hold so even a 5ms click/tap ALWAYS lights up visibly on screen
    visualFlash: new Map(), // midi -> { untilTs, matchStatus }
    // Multi-pointer map for mouse/touch clicking & dragging without dropped events
    activePointers: new Map(), // pointerId -> midi
    waitClusterIndices: [],
    waitingNow: false,
    lastBeatIndex: -999,
    particles: [],
    sparks: [],
    floatingLabels: [],
    mistakeEvents: [],
    loopPassStats: { hits: 0, missed: 0, wrong: 0 },
    stats: {
      hits: 0,
      perfect: 0,
      good: 0,
      missed: 0,
      wrong: 0,
      streak: 0,
      maxStreak: 0,
      totalTarget: 0,
      score: 0,
      weightedHitSum: 0,
      comboWeightSum: 0,
      feverBonus: 0,
      feverTier: 0,
      feverLabel: '',
      multiplier: 1,
    },
    completedFired: false,
    lastFrameTs: 0,
    lastUiSyncTs: 0,
    lastWaitKeyStr: '',
  });

  const propsRef = useRef({});
  propsRef.current = {
    song,
    mode,
    handMode,
    accompanyOtherHand,
    isPlaying,
    tempoScale,
    metronomeOn,
    notation,
    keyLabelMode,
    showFingers,
    stageTheme,
    loopRange,
    cheaterMode,
    onTimeUpdate,
    onStatsUpdate,
    onSongComplete,
    onLoopPassComplete,
    onMistakesUpdate,
    onWaitPromptChange,
    onStopRequest,
    onPausedKeyPress,
  };

  // CHEATER Mode remap tables: rawPitch -> mappedPitch|null, rawPitch -> 'casio'|'synth'
  const cheaterRemapRef = useRef(new Map());
  const cheaterAudioRouteRef = useRef(new Map());

  const releaseAllCheaterNotes = useCallback(() => {
    const st = engineRef.current;
    for (const [rawPitch, mappedPitch] of Array.from(cheaterRemapRef.current.entries())) {
      const route = cheaterAudioRouteRef.current.get(rawPitch);
      if (typeof mappedPitch === 'number') {
        if (route === 'casio') {
          casioMidi.sendCheaterAudioNote(mappedPitch, 0, false);
        } else if (route === 'synth') {
          pianoSynth.noteOff(mappedPitch);
        }
        st.pressedPitches.delete(mappedPitch);
      }
    }
    cheaterRemapRef.current.clear();
    cheaterAudioRouteRef.current.clear();
  }, []);

  useEffect(() => {
    if (!cheaterMode) {
      releaseAllCheaterNotes();
    }
  }, [cheaterMode, releaseAllCheaterNotes]);

  useEffect(() => () => releaseAllCheaterNotes(), [releaseAllCheaterNotes]);

  const isTargetHand = useCallback((hand, currentHandMode) => {
    if (currentHandMode === 'both') return true;
    return hand === currentHandMode;
  }, []);

  // Reset engine whenever song changes
  useEffect(() => {
    const st = engineRef.current;
    const notes = (song?.notes || []).map((n, idx) => ({
      ...n,
      _idx: idx,
      end: n.end ?? n.start + (n.duration || 0.3),
      duration: n.duration ?? Math.max(0.08, (n.end ?? n.start + 0.3) - n.start),
      hand: n.hand || (n.pitch >= 60 ? 'right' : 'left'),
    }));
    notes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);

    st.notes = notes;
    st.noteState = new Array(notes.length).fill(0);
    st.autoPlayed = new Set();
    st.songTime = -0.35;
    st.duration = song?.duration || notes.reduce((mx, n) => Math.max(mx, n.end), 0) || 1;
    st.bpm = song?.bpm || 100;
    st.timeSigTop = song?.timeSignature?.[0] || 4;
    st.waitClusterIndices = [];
    st.waitingNow = false;
    st.lastBeatIndex = -999;
    st.particles = [];
    st.sparks = [];
    st.floatingLabels = [];
    st.mistakeEvents = [];
    st.loopPassStats = { hits: 0, missed: 0, wrong: 0 };
    st.completedFired = false;
    st.lastWaitKeyStr = '';

    const totalTarget = notes.filter((n) => isTargetHand(n.hand, propsRef.current.handMode)).length;
    st.stats = {
      hits: 0,
      perfect: 0,
      good: 0,
      missed: 0,
      wrong: 0,
      streak: 0,
      maxStreak: 0,
      totalTarget,
      score: 0,
      weightedHitSum: 0,
      comboWeightSum: 0,
      feverBonus: 0,
      feverTier: 0,
      feverLabel: '',
      multiplier: 1,
    };

    releaseAllCheaterNotes();
    casioMidi.allLightsOff();
    pianoSynth.allNotesOff();
    propsRef.current.onTimeUpdate?.(0, st.duration);
    propsRef.current.onStatsUpdate?.({ ...st.stats });
    propsRef.current.onMistakesUpdate?.([]);
    propsRef.current.onWaitPromptChange?.(null);
  }, [song, isTargetHand, releaseAllCheaterNotes]);

  useEffect(() => {
    const st = engineRef.current;
    st.stats.totalTarget = st.notes.filter((n) => isTargetHand(n.hand, handMode)).length;
    st.waitClusterIndices = [];
    st.waitingNow = false;
    casioMidi.allLightsOff();
    pianoSynth.allNotesOff();
    propsRef.current.onStatsUpdate?.({ ...st.stats });
  }, [handMode, mode, accompanyOtherHand, isTargetHand]);

  useEffect(() => {
    if (seekVersion === 0) return;
    const st = engineRef.current;
    const target = Math.max(0, Number(seekTargetSec) || 0);
    if (target === 0) {
      const totalTarget = st.notes.filter((n) => isTargetHand(n.hand, propsRef.current.handMode)).length;
      resetEngineForRestart(st, totalTarget);
      propsRef.current.onStatsUpdate?.({ ...st.stats });
      propsRef.current.onMistakesUpdate?.([]);
      propsRef.current.onWaitPromptChange?.(null);
    } else {
      st.songTime = target;
      st.completedFired = false;
      st.waitClusterIndices = [];
      st.waitingNow = false;
      st.lastBeatIndex = -999;
      st.autoPlayed.clear();
      for (let i = 0; i < st.notes.length; i++) {
        st.noteState[i] = st.notes[i].start < target - 0.05 ? 3 : 0;
      }
    }
    releaseAllCheaterNotes();
    casioMidi.allLightsOff();
    pianoSynth.allNotesOff();
    propsRef.current.onTimeUpdate?.(Math.max(0, st.songTime), st.duration);
  }, [seekVersion, seekTargetSec, isTargetHand, releaseAllCheaterNotes]);

  const prevIsPlayingRef = useRef(false);

  useEffect(() => {
    const justStarted = isPlaying && !prevIsPlayingRef.current;
    prevIsPlayingRef.current = isPlaying;

    masteryTracker.setActiveSong(song?.id || null);
    masteryTracker.setPlaybackState(isPlaying, mode, song?.id || null);
    if (justStarted) {
      const st = engineRef.current;
      const loopA = propsRef.current.loopRange?.a;
      const loopB = propsRef.current.loopRange?.b;
      const hasLoop = loopA !== null && loopB !== null && loopB > loopA + 0.5;
      if (
        st.notes.length > 0 &&
        needsEngineRewindOnPlay({
          songTime: st.songTime,
          duration: st.duration,
          completedFired: st.completedFired,
          hasLoop,
        })
      ) {
        const totalTarget = st.notes.filter((n) => isTargetHand(n.hand, propsRef.current.handMode)).length;
        resetEngineForRestart(st, totalTarget);
        casioMidi.allLightsOff();
        pianoSynth.allNotesOff();
        propsRef.current.onTimeUpdate?.(0, st.duration);
        propsRef.current.onStatsUpdate?.({ ...st.stats });
        propsRef.current.onMistakesUpdate?.([]);
        propsRef.current.onWaitPromptChange?.(null);
      }
    } else if (!isPlaying) {
      releaseAllCheaterNotes();
      casioMidi.allLightsOff();
      pianoSynth.allNotesOff();
      setCountdown(0);
    }
  }, [isPlaying, mode, song?.id, isTargetHand, releaseAllCheaterNotes]);

  // Freeze active mastery clock immediately only when leaving/unmounting Studio stage
  useEffect(() => () => masteryTracker.setPlaybackState(false, 'wait'), []);

  // Process a user key press (from Casio LK-280 USB MIDI, mouse/touch, or QWERTY)
  const handleUserNoteOn = useCallback(
    (rawPitch, velocity = 90, source = 'midi') => {
      const st = engineRef.current;
      const p = propsRef.current;
      const now = performance.now();

      let pitch = rawPitch;

      if (p.cheaterMode && p.mode !== 'demo') {
        // Release any stale mapping if the same raw key re-triggers before Note Off
        if (cheaterRemapRef.current.has(rawPitch)) {
          const prev = resolveCheaterNoteOff({
            rawPitch,
            activeRemap: cheaterRemapRef.current,
          });
          const prevRoute = cheaterAudioRouteRef.current.get(rawPitch);
          cheaterAudioRouteRef.current.delete(rawPitch);
          if (prev.mappedPitch !== null) {
            if (prevRoute === 'casio') casioMidi.sendCheaterAudioNote(prev.mappedPitch, 0, false);
            else pianoSynth.noteOff(prev.mappedPitch);
            st.pressedPitches.delete(prev.mappedPitch);
          }
        }

        if (p.isPlaying) {
          const candidates = collectCheaterCandidates(st.notes, st.songTime, {
            handFilter: p.handMode || 'both',
            noteState: st.noteState,
            waitClusterIndices: p.mode === 'wait' ? st.waitClusterIndices : null,
            lookaheadSec: p.mode === 'wait' ? 0.48 : 0.28,
            chordWindowSec: 0.14,
            waitModePaused: Boolean(p.mode === 'wait' && st.waitingNow),
            allowNextCluster: Boolean(p.mode === 'wait' && st.waitingNow),
          });
          const activeHeldMapped = new Set(
            Array.from(cheaterRemapRef.current.values()).filter((v) => typeof v === 'number')
          );
          const res = resolveCheaterNoteOn({
            rawPitch,
            candidateTargets: candidates,
            activeRemap: cheaterRemapRef.current,
            activeHeldMapped,
          });

          if (res.action === 'mute' || typeof res.mappedPitch !== 'number') {
            // Silence wrong key during rest/silence without scoring a miss or sounding a wrong note
            cheaterRemapRef.current.set(rawPitch, null);
            return;
          }

          pitch = res.mappedPitch;
          cheaterRemapRef.current.set(rawPitch, pitch);

          if (source === 'midi') {
            if (casioMidi.shouldRouteCheaterToCasio()) {
              casioMidi.sendCheaterAudioNote(pitch, velocity, true);
              cheaterAudioRouteRef.current.set(rawPitch, 'casio');
            } else {
              pianoSynth.unlock();
              pianoSynth.noteOn(pitch, velocity);
              cheaterAudioRouteRef.current.set(rawPitch, 'synth');
            }
          } else if (casioMidi.shouldRoutePlaybackToKeyboard()) {
            casioMidi.sendCheaterAudioNote(pitch, velocity, true);
            cheaterAudioRouteRef.current.set(rawPitch, 'casio');
          } else {
            pianoSynth.unlock();
            pianoSynth.noteOn(pitch, velocity);
            cheaterAudioRouteRef.current.set(rawPitch, 'synth');
          }
        } else {
          // Paused / pre-start: keep keys responsive (including hands-free lesson start)
          cheaterRemapRef.current.set(rawPitch, pitch);
          if (source === 'midi') {
            if (casioMidi.shouldRouteCheaterToCasio()) {
              casioMidi.sendCheaterAudioNote(pitch, velocity, true);
              cheaterAudioRouteRef.current.set(rawPitch, 'casio');
            } else {
              pianoSynth.unlock();
              pianoSynth.noteOn(pitch, velocity);
              cheaterAudioRouteRef.current.set(rawPitch, 'synth');
            }
          } else if (casioMidi.shouldRoutePlaybackToKeyboard()) {
            casioMidi.sendCheaterAudioNote(pitch, velocity, true);
            cheaterAudioRouteRef.current.set(rawPitch, 'casio');
          } else {
            pianoSynth.unlock();
            pianoSynth.noteOn(pitch, velocity);
            cheaterAudioRouteRef.current.set(rawPitch, 'synth');
          }
        }
      } else {
        pianoSynth.unlock();
        const playBrowserOnMidi = casioMidi.shouldPlayBrowserSynthOnMidiInput();
        const routeToKeyboard = casioMidi.shouldRoutePlaybackToKeyboard();
        if (source === 'midi') {
          // Play browser synth immediately when user chose 'browser_synth' mode (so physical Casio keys
          // sound with the selected Trumpets / Distortion Guitar / etc. through PC speakers/headphones),
          // or when playback isn't routed to the keyboard speakers.
          if (playBrowserOnMidi || !routeToKeyboard) {
            pianoSynth.noteOn(pitch, velocity);
          }
        } else {
          // Mouse click or QWERTY key press: route straight to connected keyboard if available, else laptop synth
          if (routeToKeyboard) {
            casioMidi.sendAudioNote(pitch, velocity, true);
          } else {
            pianoSynth.noteOn(pitch, velocity);
          }
        }
      }
      masteryTracker.recordPlayActivity();

      // When user clicks on screen or types QWERTY while paused (or free-playing),
      // mirror the press onto the physical Casio LK-280 LED key too!
      if (source !== 'midi' && !p.isPlaying) {
        casioMidi.lightKeyOn(pitch, pitch >= 60 ? 'right' : 'left');
      }

      let matchStatus = 'free';

      if (p.isPlaying && p.mode === 'wait') {
        // 1. Check active frozen Wait Mode cluster first
        let matchIdx = -1;
        if (st.waitClusterIndices.length > 0) {
          const found = st.waitClusterIndices.find(
            (idx) => st.noteState[idx] === 0 && st.notes[idx].pitch === pitch
          );
          if (found !== undefined) matchIdx = found;
        }

        // 2. Also accept early hits within the 0.48s LED lookahead window (even before bar freezes!)
        if (matchIdx === -1) {
          matchIdx = st.notes.findIndex(
            (n, i) =>
              st.noteState[i] === 0 &&
              n.pitch === pitch &&
              isTargetHand(n.hand, p.handMode) &&
              n.start - st.songTime <= 0.48 &&
              n.start - st.songTime >= -0.25
          );
        }

        if (matchIdx !== -1) {
          st.noteState[matchIdx] = 1;
          const judged = judgeTimingOffset(0, 'wait');
          st.stats.hits += 1;
          st.stats.perfect += 1;
          st.loopPassStats.hits += 1;
          st.stats.streak += 1;
          st.stats.maxStreak = Math.max(st.stats.maxStreak, st.stats.streak);
          const fever = getFeverState(st.stats.streak);
          st.stats.weightedHitSum += judged.weight;
          st.stats.comboWeightSum += st.stats.streak;
          if (fever.multiplier > 1) st.stats.feverBonus += 60 * fever.multiplier;
          st.stats.feverTier = fever.tier;
          st.stats.feverLabel = fever.label;
          st.stats.multiplier = fever.multiplier;
          st.stats.score = computeScoreV2({ ...st.stats, tempoScale: p.tempoScale }).score;

          masteryTracker.recordNoteHit(1);
          matchStatus = 'ok';
          st.particles.push({ pitch, color: fever.tier >= 2 ? 'fever' : 'ok', born: now });
          st.floatingLabels.push({ pitch, text: judged.label, color: fever.tier >= 2 ? fever.accent : judged.color, born: now });
          const sparkCount = fever.tier >= 2 ? 9 : fever.tier === 1 ? 6 : 3;
          for (let k = 0; k < sparkCount; k++) {
            const ang = -Math.PI * (0.15 + Math.random() * 0.7);
            const spd = 1.4 + Math.random() * (fever.tier >= 2 ? 3.8 : 2.2);
            st.sparks.push({ pitch, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, color: fever.tier >= 2 ? fever.accent : judged.color, born: now });
          }

          if (st.waitClusterIndices.length > 0) {
            const remaining = st.waitClusterIndices.filter((idx) => st.noteState[idx] === 0);
            if (remaining.length === 0) {
              st.waitClusterIndices = [];
              st.waitingNow = false;
            }
          }
          p.onStatsUpdate?.({ ...st.stats });
        } else if (st.waitClusterIndices.length > 0) {
          st.stats.wrong += 1;
          st.loopPassStats.wrong += 1;
          st.mistakeEvents.push({ time: Math.max(0, st.songTime), pitch, kind: 'wrong', weight: 1.0 });
          p.onMistakesUpdate?.([...st.mistakeEvents]);
          st.stats.streak = 0;
          st.stats.feverTier = 0;
          st.stats.feverLabel = '';
          st.stats.multiplier = 1;
          st.stats.score = computeScoreV2({ ...st.stats, tempoScale: p.tempoScale }).score;
          matchStatus = 'wrong';
          st.particles.push({ pitch, color: 'err', born: now });
          st.floatingLabels.push({ pitch, text: 'POMYŁKA', color: '#df766c', born: now });
          p.onStatsUpdate?.({ ...st.stats });
        } else {
          st.particles.push({ pitch, color: 'free', born: now });
        }
      } else if (p.isPlaying && p.mode === 'rhythm') {
        let bestIdx = -1;
        let bestDelta = 0.29;
        let signedDelta = 0;
        for (let i = 0; i < st.notes.length; i++) {
          if (st.noteState[i] !== 0) continue;
          const n = st.notes[i];
          if (n.pitch !== pitch || !isTargetHand(n.hand, p.handMode)) continue;
          const rawDelta = st.songTime - n.start;
          const d = Math.abs(rawDelta);
          if (d < bestDelta) {
            bestDelta = d;
            signedDelta = rawDelta;
            bestIdx = i;
          }
        }
        if (bestIdx !== -1) {
          st.noteState[bestIdx] = 1;
          const judged = judgeTimingOffset(signedDelta, 'rhythm');
          st.stats.hits += 1;
          st.loopPassStats.hits += 1;
          if (judged.tier === 'marvelous' || judged.tier === 'perfect') st.stats.perfect += 1;
          else st.stats.good += 1;
          st.stats.streak += 1;
          st.stats.maxStreak = Math.max(st.stats.maxStreak, st.stats.streak);
          const fever = getFeverState(st.stats.streak);
          st.stats.weightedHitSum += judged.weight;
          st.stats.comboWeightSum += st.stats.streak;
          if (fever.multiplier > 1) st.stats.feverBonus += 80 * fever.multiplier;
          st.stats.feverTier = fever.tier;
          st.stats.feverLabel = fever.label;
          st.stats.multiplier = fever.multiplier;
          st.stats.score = computeScoreV2({ ...st.stats, tempoScale: p.tempoScale }).score;

          masteryTracker.recordNoteHit(1);
          matchStatus = 'ok';
          st.particles.push({ pitch, color: fever.tier >= 2 ? 'fever' : 'ok', born: now });
          st.floatingLabels.push({ pitch, text: judged.label, color: fever.tier >= 2 ? fever.accent : judged.color, born: now });
          const sparkCount = fever.tier >= 2 ? 10 : fever.tier === 1 ? 6 : 4;
          for (let k = 0; k < sparkCount; k++) {
            const ang = -Math.PI * (0.12 + Math.random() * 0.76);
            const spd = 1.5 + Math.random() * (fever.tier >= 2 ? 4.0 : 2.4);
            st.sparks.push({ pitch, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, color: fever.tier >= 2 ? fever.accent : judged.color, born: now });
          }
          p.onStatsUpdate?.({ ...st.stats });
        } else {
          st.stats.wrong += 1;
          st.loopPassStats.wrong += 1;
          st.mistakeEvents.push({ time: Math.max(0, st.songTime), pitch, kind: 'wrong', weight: 1.0 });
          p.onMistakesUpdate?.([...st.mistakeEvents]);
          st.stats.streak = 0;
          st.stats.feverTier = 0;
          st.stats.feverLabel = '';
          st.stats.multiplier = 1;
          st.stats.score = computeScoreV2({ ...st.stats, tempoScale: p.tempoScale }).score;
          matchStatus = 'wrong';
          st.particles.push({ pitch, color: 'err', born: now });
          st.floatingLabels.push({ pitch, text: 'POMYŁKA', color: '#df766c', born: now });
          p.onStatsUpdate?.({ ...st.stats });
        }
      } else {
        // Free play / paused / demo: always give immediate tactile ripple
        st.particles.push({ pitch, color: 'free', born: now });
        if (!p.isPlaying) {
          p.onPausedKeyPress?.(pitch, source);
        }
      }

      st.pressedPitches.set(pitch, { source, ts: now, matchStatus });
      st.visualFlash.set(pitch, { untilTs: now + MIN_VISUAL_FLASH_MS, matchStatus });
    },
    [isTargetHand]
  );

  const handleUserNoteOff = useCallback((pitch, source = 'midi') => {
    const st = engineRef.current;
    const p = propsRef.current;

    if (cheaterRemapRef.current.has(pitch)) {
      const { mappedPitch } = resolveCheaterNoteOff({
        rawPitch: pitch,
        activeRemap: cheaterRemapRef.current,
      });
      const route = cheaterAudioRouteRef.current.get(pitch);
      cheaterAudioRouteRef.current.delete(pitch);

      if (mappedPitch !== null) {
        let stillHeldElsewhere = false;
        for (const otherMapped of cheaterRemapRef.current.values()) {
          if (otherMapped === mappedPitch) {
            stillHeldElsewhere = true;
            break;
          }
        }
        if (!stillHeldElsewhere) {
          if (route === 'casio') {
            casioMidi.sendCheaterAudioNote(mappedPitch, 0, false);
          } else {
            pianoSynth.noteOff(mappedPitch);
          }
          st.pressedPitches.delete(mappedPitch);
          if (source !== 'midi' && !p.isPlaying) {
            casioMidi.lightKeyOff(mappedPitch, mappedPitch >= 60 ? 'right' : 'left', 160);
          }
        }
      }
      return;
    }

    st.pressedPitches.delete(pitch);
    pianoSynth.noteOff(pitch);
    if (source !== 'midi') {
      if (casioMidi.shouldRoutePlaybackToKeyboard()) {
        casioMidi.sendAudioNote(pitch, 0, false);
      }
      if (!p.isPlaying) {
        casioMidi.lightKeyOff(pitch, pitch >= 60 ? 'right' : 'left', 160);
      }
    }
  }, []);

  // Subscribe to physical Casio LK-280 MIDI Input & Sustain Pedal
  useEffect(() => {
    const unsubNote = casioMidi.onNote((ev) => {
      if (ev.type === 'noteon') handleUserNoteOn(ev.pitch, ev.velocity, 'midi');
      else handleUserNoteOff(ev.pitch, 'midi');
    });
    const unsubSustain = casioMidi.onSustain((down) => pianoSynth.setSustain(down));
    return () => {
      unsubNote();
      unsubSustain();
    };
  }, [handleUserNoteOn, handleUserNoteOff]);

  // Subscribe to computer QWERTY keyboard fallback
  useEffect(() => {
    const downKeys = new Set();
    const onKeyDown = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const midi = QWERTY_TO_MIDI[e.code];
      if (midi !== undefined) {
        e.preventDefault();
        downKeys.add(e.code);
        handleUserNoteOn(midi, 88, 'qwerty');
      }
    };
    const onKeyUp = (e) => {
      const midi = QWERTY_TO_MIDI[e.code];
      if (midi !== undefined && downKeys.has(e.code)) {
        downKeys.delete(e.code);
        handleUserNoteOff(midi, 'qwerty');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleUserNoteOn, handleUserNoteOff]);

  // Main 60 FPS Simulation + Canvas Render Loop
  useEffect(() => {
    let rafId = 0;

    const tick = (nowTs) => {
      rafId = requestAnimationFrame(tick);
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const st = engineRef.current;
      const p = propsRef.current;
      const dtRaw = st.lastFrameTs ? Math.min(0.05, (nowTs - st.lastFrameTs) / 1000) : 0;
      st.lastFrameTs = nowTs;

      // Expire completed visual flashes
      for (const [m, flash] of Array.from(st.visualFlash.entries())) {
        if (nowTs >= flash.untilTs) st.visualFlash.delete(m);
      }

      const loopA = p.loopRange?.a;
      const loopB = p.loopRange?.b;
      const hasLoop = loopA !== null && loopB !== null && loopB > loopA + 0.5;

      // 1. Advance playback time & compute Casio LK-280 LED targets
      //    Keys stay continuously lit from note start (or cue) ALL THE WAY until note end (release moment)!
      const ledByPitch = new Map(); // pitch -> { pitch, hand, id, priority }
      const addLedTarget = (note, priority) => {
        const existing = ledByPitch.get(note.pitch);
        if (!existing || priority > existing.priority) {
          ledByPitch.set(note.pitch, {
            pitch: note.pitch,
            hand: note.hand,
            id: `n${note._idx}`,
            priority,
          });
        }
      };

      if (p.isPlaying && st.notes.length > 0) {
        const dtSong = dtRaw * (p.tempoScale || 1.0);
        let nextWaitCluster = [];

        if (p.mode === 'wait') {
          let nextIdx = -1;
          for (let i = 0; i < st.notes.length; i++) {
            const cand = st.notes[i];
            if (hasLoop && (cand.start < loopA - 0.04 || cand.start >= loopB - 0.04)) continue;
            if (st.noteState[i] === 0 && isTargetHand(cand.hand, p.handMode)) {
              nextIdx = i;
              break;
            }
          }

          if (nextIdx !== -1) {
            const nextNote = st.notes[nextIdx];
            const cluster = [];
            for (let j = nextIdx; j < st.notes.length; j++) {
              const cand = st.notes[j];
              if (cand.start - nextNote.start > 0.075) break;
              if (hasLoop && cand.start >= loopB - 0.04) break;
              if (st.noteState[j] === 0 && isTargetHand(cand.hand, p.handMode)) {
                cluster.push(j);
              }
            }
            nextWaitCluster = cluster;

            if (st.songTime + dtSong >= nextNote.start) {
              st.songTime = nextNote.start;
              st.waitClusterIndices = cluster;
              st.waitingNow = true;
            } else {
              st.songTime += dtSong;
              st.waitClusterIndices = [];
              st.waitingNow = false;
            }
          } else {
            st.songTime += dtSong;
            st.waitClusterIndices = [];
            st.waitingNow = false;
          }
        } else {
          st.songTime += dtSong;
          st.waitClusterIndices = [];
          st.waitingNow = false;
        }

        if (hasLoop && st.songTime >= loopB) {
          const passSummary = { ...st.loopPassStats };
          st.loopPassStats = { hits: 0, missed: 0, wrong: 0 };
          if (p.mode !== 'demo') {
            p.onLoopPassComplete?.(passSummary);
          }
          st.songTime = loopA;
          st.waitClusterIndices = [];
          st.waitingNow = false;
          st.autoPlayed.clear();
          st.lastBeatIndex = -999;
          for (let i = 0; i < st.notes.length; i++) {
            const ns = st.notes[i].start;
            if (ns >= loopA - 0.04 && ns < loopB - 0.04) {
              st.noteState[i] = 0;
            } else if (ns < loopA - 0.04) {
              st.noteState[i] = 3;
            }
          }
          casioMidi.allLightsOff();
        }

        if (st.songTime < 0) {
          const beatSec = 60 / Math.max(40, st.bpm);
          const beatsLeft = Math.ceil(Math.abs(st.songTime) / beatSec);
          setCountdown((prev) => (prev !== beatsLeft ? beatsLeft : prev));
        } else {
          setCountdown((prev) => (prev !== 0 ? 0 : prev));
        }

        if (p.metronomeOn && !st.waitingNow && st.songTime >= -0.02) {
          const beatSec = 60 / Math.max(40, st.bpm);
          const beatIdx = Math.floor(st.songTime / beatSec);
          if (beatIdx !== st.lastBeatIndex) {
            st.lastBeatIndex = beatIdx;
            pianoSynth.playMetronomeClick(beatIdx % st.timeSigTop === 0);
          }
        }

        const lookaheadSec = (casioMidi.settings.lookaheadMs || 0) / 1000;
        const recentlyEndedPitch = new Set();

        for (let i = 0; i < st.notes.length; i++) {
          const n = st.notes[i];
          const isTarget = isTargetHand(n.hand, p.handMode);
          const shouldAutoPlay =
            p.mode === 'demo' || (!isTarget && p.accompanyOtherHand && p.handMode !== 'both');
          // In Wait Mode, hold the automatic companion hand right until the player strikes the waiting beat
          // so the auto-accompaniment fires synchronously with the user's hand instead of prematurely while frozen.
          const blockedByWait = p.mode === 'wait' && st.waitingNow && !isTarget;

          if (
            shouldAutoPlay &&
            !blockedByWait &&
            !st.autoPlayed.has(i) &&
            st.songTime >= n.start - 0.01 &&
            st.songTime <= n.start + 0.22
          ) {
            st.autoPlayed.add(i);
            const scaledDur = Math.max(0.08, n.duration / (p.tempoScale || 1.0));
            const vel = Math.round((n.velocity || 86) * (isTarget ? 1.0 : 0.78));
            // In Odsłuch / auto-accompaniment: route sound directly to connected keyboard speakers (MIDI Ch 1)
            // instead of laptop speakers; fall back to Web Audio laptop synth only if no MIDI keyboard output is connected.
            const playedOnKeyboard = casioMidi.playAudioNote(n.pitch, vel, Math.round(scaledDur * 1000));
            if (!playedOnKeyboard) {
              pianoSynth.noteOn(n.pitch, vel, scaledDur);
            }
            // Show immediate visual press flash & ripple on the on-screen piano keys in sync with playback
            st.visualFlash.set(n.pitch, {
              untilTs: nowTs + Math.max(140, Math.min(450, scaledDur * 850)),
              matchStatus: n.hand === 'left' ? 'lh' : 'free',
            });
            st.particles.push({ pitch: n.pitch, color: isTarget ? 'free' : 'ok', born: nowTs });
          }

          if (p.mode === 'rhythm' && isTarget && st.noteState[i] === 0 && st.songTime > n.start + 0.29) {
            st.noteState[i] = 2;
            st.stats.missed += 1;
            st.loopPassStats.missed += 1;
            st.mistakeEvents.push({ time: n.start, pitch: n.pitch, kind: 'missed', weight: 1.2 });
            p.onMistakesUpdate?.([...st.mistakeEvents]);
            st.stats.streak = 0;
            st.stats.feverTier = 0;
            st.stats.feverLabel = '';
            st.stats.multiplier = 1;
            st.stats.score = computeScoreV2({ ...st.stats, tempoScale: p.tempoScale }).score;
            st.floatingLabels.push({ pitch: n.pitch, text: 'PUDŁO', color: '#df766c', born: nowTs });
            p.onStatsUpdate?.({ ...st.stats });
          }

          // Track pitches whose note JUST ended (< 70ms ago) so repeated notes show a crisp release blink
          if (st.songTime >= n.end - 0.015 && st.songTime - n.end <= 0.07) {
            recentlyEndedPitch.add(n.pitch);
          }

          // Light pending target notes on Casio LK-280 (and all notes in Demo mode).
          // Never re-light an already-hit note in interactive Wait/Rhythm mode so releasing
          // a key never re-triggers a Note On on the keyboard!
          const lightThis =
            p.mode === 'demo' || (isTarget && st.noteState[i] === 0 && p.mode === 'rhythm');
          if (lightThis && st.noteState[i] !== 2) {
            if (st.songTime >= n.start - 0.01 && st.songTime < n.end - 0.015) {
              addLedTarget(n, 3);
            } else if (
              p.mode !== 'wait' &&
              lookaheadSec > 0 &&
              st.songTime + lookaheadSec >= n.start &&
              st.songTime < n.start
            ) {
              addLedTarget(n, 1);
            }
          }
        }

        // In Wait Mode: ensure currently waiting keys (priority 4) stay solidly lit,
        // and cue upcoming keys up to 0.35s ahead (unless that exact pitch is still sustaining or just released)
        if (p.mode === 'wait' && nextWaitCluster.length > 0) {
          const firstWaitNote = st.notes[nextWaitCluster[0]];
          if (st.waitingNow) {
            for (const idx of nextWaitCluster) {
              addLedTarget(st.notes[idx], 4);
            }
          } else if (firstWaitNote.start - st.songTime <= 0.35) {
            for (const idx of nextWaitCluster) {
              const cn = st.notes[idx];
              if (!recentlyEndedPitch.has(cn.pitch)) {
                addLedTarget(cn, 1);
              }
            }
          }
        }

        casioMidi.syncTargetLights(Array.from(ledByPitch.values()));

        if (p.mode === 'wait' && st.waitingNow && st.waitClusterIndices.length > 0) {
          const waitingNotes = st.waitClusterIndices
            .filter((idx) => st.noteState[idx] === 0)
            .map((idx) => st.notes[idx]);
          const sig = waitingNotes.map((n) => `${n.pitch}:${n.finger}`).join(',');
          if (sig !== st.lastWaitKeyStr) {
            st.lastWaitKeyStr = sig;
            p.onWaitPromptChange?.(waitingNotes);
          }
        } else if (st.lastWaitKeyStr !== '') {
          st.lastWaitKeyStr = '';
          p.onWaitPromptChange?.(null);
        }

        if (!hasLoop && !st.completedFired && st.songTime > st.duration + 0.65) {
          st.completedFired = true;
          casioMidi.allLightsOff();
          p.onSongComplete?.({ ...st.stats, mistakeEvents: [...st.mistakeEvents] });
        }

        if (nowTs - st.lastUiSyncTs > 66) {
          st.lastUiSyncTs = nowTs;
          p.onTimeUpdate?.(Math.max(0, Math.min(st.duration, st.songTime)), st.duration);
        }
      } else if (st.lastWaitKeyStr !== '') {
        st.lastWaitKeyStr = '';
        p.onWaitPromptChange?.(null);
      }

      // 2. Render Falling Notes & 61-Key Piano Keyboard on High-DPI Canvas
      const rect = container.getBoundingClientRect();
      const width = Math.max(320, Math.floor(rect.width));
      const height = Math.max(160, Math.floor(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const pal = readStagePalette(p.stageTheme);
      const layout = layoutRef.current;
      const { whiteW, keyH, strikeY, blackH } = computeKeyboardMetrics(width, height, layout.whiteCount);
      const lookaheadVisibleSec = 3.2;
      const pxPerSec = strikeY / lookaheadVisibleSec;

      // A. Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, strikeY);
      bgGrad.addColorStop(0, pal.bgTop);
      bgGrad.addColorStop(1, pal.bgBottom);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, strikeY);

      // B. Vertical piano-lane shading
      for (const bk of layout.blackKeys) {
        const bx = bk.xUnit * whiteW;
        const bw = bk.widthUnit * whiteW;
        ctx.fillStyle = pal.gridBlackLane;
        ctx.fillRect(bx, 0, bw, strikeY);
      }
      for (const wk of layout.whiteKeys) {
        const semi = ((wk.midi % 12) + 12) % 12;
        if (semi === 0) {
          const x = Math.round(wk.xUnit * whiteW) + 0.5;
          ctx.strokeStyle = wk.midi === 60 ? 'rgba(226, 180, 124, 0.24)' : pal.gridOctave;
          ctx.lineWidth = wk.midi === 60 ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, strikeY);
          ctx.stroke();
        }
      }

      // C. Scrolling beat & bar lines
      const beatSec = 60 / Math.max(40, st.bpm);
      const minVisTime = st.songTime - 0.1;
      const maxVisTime = st.songTime + lookaheadVisibleSec + 0.2;
      const firstBeat = Math.max(0, Math.floor(minVisTime / beatSec));
      const lastBeat = Math.ceil(maxVisTime / beatSec);
      for (let b = firstBeat; b <= lastBeat; b++) {
        const bt = b * beatSec;
        const y = strikeY - (bt - st.songTime) * pxPerSec;
        if (y < 0 || y > strikeY) continue;
        const isBar = b % st.timeSigTop === 0;
        ctx.strokeStyle = isBar ? pal.gridBar : pal.gridBeat;
        ctx.lineWidth = isBar ? 1 : 0.75;
        ctx.beginPath();
        ctx.moveTo(0, Math.round(y) + 0.5);
        ctx.lineTo(width, Math.round(y) + 0.5);
        ctx.stroke();
      }

      if (hasLoop) {
        for (const [lt, lbl] of [
          [loopA, 'A'],
          [loopB, 'B'],
        ]) {
          const ly = strikeY - (lt - st.songTime) * pxPerSec;
          if (ly >= 0 && ly <= strikeY) {
            ctx.strokeStyle = 'rgba(226, 180, 124, 0.55)';
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(0, ly);
            ctx.lineTo(width, ly);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = pal.rhFill;
            ctx.font = '500 11px "Figtree", sans-serif';
            ctx.fillText(`Pętla ${lbl}`, 10, ly - 5);
          }
        }
      }

      // D. Draw falling notes
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, strikeY);
      ctx.clip();

      const guideKeyMap = new Map();
      let visibleNotesDrawn = 0;

      for (let i = 0; i < st.notes.length; i++) {
        const n = st.notes[i];
        if (n.end < st.songTime - 0.15) continue;
        if (n.start > maxVisTime) break;

        const keyGeo = layout.byMidi.get(n.pitch);
        if (!keyGeo) continue;
        visibleNotesDrawn += 1;

        const isTarget = isTargetHand(n.hand, p.handMode);
        const stateVal = st.noteState[i];
        const isWaitingNote = st.waitClusterIndices.includes(i) && stateVal === 0;

        const padX = keyGeo.black ? 1.5 : 2;
        const x = keyGeo.xUnit * whiteW + padX;
        const w = Math.max(6, keyGeo.widthUnit * whiteW - padX * 2);
        const yBottom = strikeY - (n.start - st.songTime) * pxPerSec;
        const rawH = Math.max(12, n.duration * pxPerSec - 2);
        const yTop = yBottom - rawH;

        const isRight = n.hand !== 'left';
        let fill = isRight ? pal.rhFill : pal.lhFill;
        let edge = isRight ? pal.rhBorder : pal.lhBorder;
        let textCol = isRight ? pal.rhInk : pal.lhInk;

        let alpha = isTarget ? 0.96 : p.accompanyOtherHand && p.handMode !== 'both' ? 0.62 : 0.28;
        if (stateVal === 1) {
          fill = pal.hitOk;
          edge = '#b9eccb';
          alpha = 0.85;
        } else if (stateVal === 2) {
          fill = pal.hitErr;
          edge = '#f2aba4';
          alpha = 0.55;
        }

        ctx.globalAlpha = alpha;
        roundRect(ctx, x, yTop, w, rawH, 5);
        ctx.fillStyle = fill;
        ctx.fill();

        ctx.strokeStyle = isWaitingNote ? '#fff5e4' : edge;
        ctx.lineWidth = isWaitingNote ? 2 : 1;
        ctx.stroke();

        if (rawH >= 20 && w >= 12) {
          ctx.fillStyle = textCol;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          if (p.showFingers && n.finger >= 1 && n.finger <= 5) {
            ctx.font = '700 11px "Nunito Sans", sans-serif';
            ctx.fillText(String(n.finger), x + w * 0.5, yBottom - 5);
          } else {
            const noteLabel = midiToNoteName(n.pitch, p.notation, false);
            ctx.font = '600 10px "Nunito Sans", sans-serif';
            ctx.fillText(noteLabel, x + w * 0.5, yBottom - 5);
          }
        }

        ctx.globalAlpha = 1;

        const isAtLine =
          isWaitingNote ||
          (st.songTime >= n.start - 0.02 &&
            st.songTime < n.end - 0.015 &&
            stateVal !== 2 &&
            (p.mode === 'demo' || isTarget));
        if (isAtLine) {
          guideKeyMap.set(n.pitch, {
            hand: n.hand,
            finger: n.finger,
            waiting: isWaitingNote,
            holding: stateVal === 1,
          });
        }
      }

      ctx.restore();

      // E. Hit-ripple pulse markers, Fever glow, multi-sparks & floating timing labels
      if (st.stats.feverTier >= 2 && p.isPlaying) {
        const pulse = 0.55 + 0.45 * Math.sin(nowTs * 0.007);
        const alpha = (st.stats.feverTier >= 3 ? 0.22 : 0.13) * pulse;
        const glowGrad = ctx.createLinearGradient(0, strikeY - 120, 0, strikeY);
        glowGrad.addColorStop(0, 'rgba(255, 209, 102, 0)');
        glowGrad.addColorStop(1, `rgba(255, 209, 102, ${alpha.toFixed(3)})`);
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, strikeY - 120, width, 120);
      }

      const aliveParticles = [];
      for (const pt of st.particles) {
        const age = (nowTs - pt.born) / 340;
        if (age >= 1) continue;
        aliveParticles.push(pt);
        const kg = layout.byMidi.get(pt.pitch);
        if (!kg) continue;
        const cx = (kg.xUnit + kg.widthUnit * 0.5) * whiteW;
        const r = 6 + age * (pt.color === 'fever' ? 28 : 18);
        ctx.save();
        ctx.globalAlpha = (1 - age) * 0.82;
        ctx.strokeStyle =
          pt.color === 'fever'
            ? '#ffd166'
            : pt.color === 'ok'
            ? pal.hitOk
            : pt.color === 'err'
            ? pal.hitErr
            : pal.rhFill;
        ctx.lineWidth = pt.color === 'fever' ? 2.6 : 2;
        ctx.beginPath();
        ctx.arc(cx, strikeY, r, Math.PI, 0);
        ctx.stroke();
        ctx.restore();
      }
      st.particles = aliveParticles;

      const aliveSparks = [];
      for (const sp of st.sparks) {
        const age = (nowTs - sp.born) / 460;
        if (age >= 1) continue;
        aliveSparks.push(sp);
        const kg = layout.byMidi.get(sp.pitch);
        if (!kg) continue;
        const baseX = (kg.xUnit + kg.widthUnit * 0.5) * whiteW;
        const t = age * 28;
        const sx = baseX + sp.vx * t;
        const sy = strikeY + sp.vy * t + 0.08 * t * t;
        ctx.save();
        ctx.globalAlpha = (1 - age) * 0.9;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.2, (1 - age) * 3.2), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      st.sparks = aliveSparks;

      const aliveLabels = [];
      for (const lb of st.floatingLabels) {
        const age = (nowTs - lb.born) / 620;
        if (age >= 1) continue;
        aliveLabels.push(lb);
        const kg = layout.byMidi.get(lb.pitch);
        if (!kg) continue;
        const cx = Math.max(36, Math.min(width - 36, (kg.xUnit + kg.widthUnit * 0.5) * whiteW));
        const ly = strikeY - 16 - age * 36;
        ctx.save();
        ctx.globalAlpha = age < 0.2 ? age / 0.2 : Math.max(0, 1 - (age - 0.2) / 0.8);
        ctx.font = '600 11px "Instrument Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(10, 14, 24, 0.72)';
        ctx.fillText(lb.text, cx + 1, ly + 1);
        ctx.fillStyle = lb.color;
        ctx.fillText(lb.text, cx, ly);
        ctx.restore();
      }
      st.floatingLabels = aliveLabels;

      // On-stage subtle Combo & Fever HUD badge
      if (st.stats.streak >= 5 && p.isPlaying && p.mode !== 'demo') {
        const fever = getFeverState(st.stats.streak);
        const badgeText = fever.label ? `${st.stats.streak}×  ·  ${fever.label}` : `${st.stats.streak}× COMBO`;
        ctx.save();
        ctx.font = '600 13px "JetBrains Mono", monospace';
        const tw = ctx.measureText(badgeText).width + 24;
        const bx = width - tw - 14;
        const by = 14;
        roundRect(ctx, bx, by, tw, 30, 15);
        ctx.fillStyle = fever.tier >= 2 ? 'rgba(42, 31, 14, 0.86)' : 'rgba(16, 22, 36, 0.82)';
        ctx.fill();
        ctx.strokeStyle = fever.tier >= 2 ? '#ffd166' : 'rgba(226, 180, 124, 0.45)';
        ctx.lineWidth = fever.tier >= 2 ? 1.5 : 1;
        ctx.stroke();
        ctx.fillStyle = fever.accent;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, bx + tw * 0.5, by + 15);
        ctx.restore();
      }

      // F. Clean 2px Hammer Brass strike line
      ctx.fillStyle = pal.bgTop;
      ctx.fillRect(0, strikeY - 2, width, 4);
      ctx.fillStyle = pal.strikeLine;
      ctx.fillRect(0, strikeY - 2, width, 2);

      // G. 61-Key (or 88-Key) Piano Keyboard — White keys then Black keys
      const getActivePress = (midi) => st.pressedPitches.get(midi) || st.visualFlash.get(midi) || null;

      // White keys
      for (const wk of layout.whiteKeys) {
        const x = wk.xUnit * whiteW;
        const w = whiteW;
        const pressed = getActivePress(wk.midi);
        const guide = guideKeyMap.get(wk.midi);

        let keyFill = pal.whiteKeyTop;
        if (pressed) {
          keyFill =
            pressed.matchStatus === 'wrong'
              ? pal.hitErr
              : pressed.matchStatus === 'ok'
              ? pal.hitOk
              : pressed.matchStatus === 'lh'
              ? pal.lhFill
              : pal.rhFill;
        } else if (guide) {
          keyFill = guide.hand !== 'left' ? pal.rhFill : pal.lhFill;
        }

        ctx.fillStyle = keyFill;
        roundRect(ctx, x + 0.5, strikeY, w - 1, keyH - 1, 4);
        ctx.fill();

        ctx.strokeStyle = pal.bgTop;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Crisp 8px physical Casio red LED dot at top of active/waiting keys
        if (pressed || guide) {
          const ledCol =
            pressed && pressed.matchStatus === 'ok'
              ? '#eeebe4'
              : pal.ledGlow;
          ctx.fillStyle = ledCol;
          ctx.beginPath();
          ctx.arc(x + w * 0.5, strikeY + 14, 4, 0, Math.PI * 2);
          ctx.fill();
        }

        const semi = ((wk.midi % 12) + 12) % 12;
        const showThisLabel =
          p.keyLabelMode === 'all' ||
          (p.keyLabelMode === 'c_only' && semi === 0) ||
          (p.keyLabelMode === 'active' && (guide || pressed)) ||
          (p.keyLabelMode === 'qwerty' && (MIDI_TO_QWERTY_HINT[wk.midi] || semi === 0));

        if (showThisLabel && w >= 14) {
          ctx.textAlign = semi === 0 && p.keyLabelMode === 'c_only' ? 'left' : 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillStyle = pressed || guide ? '#171108' : '#6d665c';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          const lbl =
            p.keyLabelMode === 'qwerty' && MIDI_TO_QWERTY_HINT[wk.midi]
              ? MIDI_TO_QWERTY_HINT[wk.midi]
              : midiToNoteName(wk.midi, p.notation, semi === 0);
          const lx = semi === 0 && p.keyLabelMode === 'c_only' ? x + 5 : x + w * 0.5;
          ctx.fillText(lbl, lx, height - 7);
        }
      }

      // Black keys
      for (const bk of layout.blackKeys) {
        const x = bk.xUnit * whiteW;
        const w = bk.widthUnit * whiteW;
        const pressed = getActivePress(bk.midi);
        const guide = guideKeyMap.get(bk.midi);

        let bFill = pal.blackKeyTop;
        if (pressed) {
          bFill =
            pressed.matchStatus === 'wrong'
              ? pal.hitErr
              : pressed.matchStatus === 'ok'
              ? pal.hitOk
              : pressed.matchStatus === 'lh'
              ? pal.lhFill
              : pal.rhFill;
        } else if (guide) {
          bFill = guide.hand !== 'left' ? pal.rhFill : pal.lhFill;
        }

        ctx.fillStyle = bFill;
        roundRect(ctx, x, strikeY, w, blackH, 3);
        ctx.fill();

        ctx.strokeStyle = '#131210';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Crisp Casio red LED dot on active black keys
        if (pressed || guide) {
          ctx.fillStyle = pal.ledGlow;
          ctx.beginPath();
          ctx.arc(x + w * 0.5, strikeY + 12, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (
          (guide && p.showFingers && guide.finger >= 1) ||
          (p.keyLabelMode === 'qwerty' && MIDI_TO_QWERTY_HINT[bk.midi])
        ) {
          ctx.fillStyle = '#f3f1eb';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.font = '500 10px "JetBrains Mono", monospace';
          const txt =
            guide && p.showFingers && guide.finger >= 1
              ? String(guide.finger)
              : MIDI_TO_QWERTY_HINT[bk.midi] || '';
          ctx.fillText(txt, x + w * 0.5, strikeY + blackH - 6);
        }
      }

      ctx.restore();

      const timeStr = st.songTime.toFixed(2);
      const visStr = String(visibleNotesDrawn);
      const doneStr = st.completedFired ? '1' : '0';
      if (canvas.dataset.songTime !== timeStr) canvas.dataset.songTime = timeStr;
      if (canvas.dataset.visibleNotes !== visStr) canvas.dataset.visibleNotes = visStr;
      if (canvas.dataset.completedFired !== doneStr) canvas.dataset.completedFired = doneStr;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isTargetHand]);

  // Accurate, gap-free hit-testing across all 61/88 keys
  const hitTestMidi = useCallback((clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width - 0.01, clientX - rect.left));
    const y = clientY - rect.top;
    const height = rect.height;
    const layout = layoutRef.current;
    const { whiteW, strikeY, blackH } = computeKeyboardMetrics(rect.width, height, layout.whiteCount);
    // Allow 6px generous tolerance right on top of the strike bar
    if (y < strikeY - 6 || y > height + 4) return null;

    // Check black keys first
    if (y <= strikeY + blackH + 5) {
      for (const bk of layout.blackKeys) {
        const bx = bk.xUnit * whiteW;
        const bw = bk.widthUnit * whiteW;
        if (x >= bx - 1 && x <= bx + bw + 1) return bk.midi;
      }
    }
    // White key by direct index (impossible to miss on subpixel boundary!)
    const wIdx = Math.max(0, Math.min(layout.whiteKeys.length - 1, Math.floor(x / whiteW)));
    return layout.whiteKeys[wIdx]?.midi ?? null;
  }, []);

  const onPointerDown = (e) => {
    const midi = hitTestMidi(e.clientX, e.clientY);
    if (midi === null) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore unsupported pointer capture
    }
    engineRef.current.activePointers.set(e.pointerId, midi);
    handleUserNoteOn(midi, 96, 'pointer');
  };

  const onPointerMove = (e) => {
    const prevMidi = engineRef.current.activePointers.get(e.pointerId);
    if (prevMidi === undefined) return;
    const midi = hitTestMidi(e.clientX, e.clientY);
    if (midi !== prevMidi) {
      handleUserNoteOff(prevMidi, 'pointer');
      if (midi !== null) {
        engineRef.current.activePointers.set(e.pointerId, midi);
        handleUserNoteOn(midi, 92, 'pointer');
      } else {
        engineRef.current.activePointers.delete(e.pointerId);
      }
    }
  };

  const releasePointer = (e) => {
    const prevMidi = engineRef.current.activePointers.get(e.pointerId);
    if (prevMidi !== undefined) {
      engineRef.current.activePointers.delete(e.pointerId);
      handleUserNoteOff(prevMidi, 'pointer');
    }
  };

  return (
    <div className="stage-canvas-wrap" ref={containerRef}>
      <canvas
        ref={canvasRef}
        className="stage-canvas"
        aria-label="Scena spadających nut i interaktywna klawiatura pianina Casio LK-280"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={releasePointer}
        onPointerCancel={releasePointer}
        onLostPointerCapture={releasePointer}
        onContextMenu={(e) => e.preventDefault()}
      />
      {countdown > 0 && isPlaying && (
        <div className="stage-countdown" role="status" aria-live="polite">
          {countdown}
        </div>
      )}
    </div>
  );
}
