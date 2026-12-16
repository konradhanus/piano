/**
 * Live Square Falling-Notes + Interactive Piano Keybed Canvas for the "Odkrywaj" Reels Feed.
 *
 * - Auto-frames keyboard range cleanly around each song's actual pitch span (3 to 5 octaves)
 *   so falling notes & piano keys stay bold, legible, and tactile inside an Instagram-style square card.
 * - Starts right at the song's first musical phrase (zero dead intro pause) and loops seamlessly.
 * - Routes audio directly to connected Casio LK-280 USB MIDI (Ch 1 audio + Ch 3/4 physical LEDs)
 *   or falls back smoothly to Web Audio PianoSynth when no hardware keyboard is connected.
 * - Reports exact dwellMs + loop count on scroll-away to power real-time TikTok/Reels ranking.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  CASIO_61_MIN,
  CASIO_61_MAX,
  buildKeyboardLayout,
  midiToNoteName,
} from '../utils/musicTheory.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { casioMidi } from '../midi/casioMidi.js';
import { getStageThemePalette } from '../retention/rewardEngine.js';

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

function readPalette(themeId) {
  const override = getStageThemePalette(themeId);
  if (override) return override;
  return {
    bgTop: '#0d0c0a',
    bgBottom: '#11100d',
    gridOctave: '#23201c',
    gridBlackLane: 'rgba(13, 12, 10, 0.28)',
    gridBeat: '#191714',
    gridBar: '#24211c',
    strikeLine: '#d99b38',
    rhFill: '#d99b38',
    rhBorder: '#e6ae50',
    rhInk: '#171108',
    lhFill: '#5e97ab',
    lhBorder: '#7cb3c7',
    lhInk: '#0c171b',
    ledGlow: '#cc5952',
    whiteKeyTop: '#e8e4dc',
    blackKeyTop: '#191714',
  };
}

/**
 * Choose an optimal C-to-C octave window around the song's notes so keys are comfortably wide in a square tile.
 */
function computeSongKeyRange(notes = []) {
  if (!notes || notes.length === 0) return [48, 84]; // C3..C6 (3 octaves)
  let lo = 96;
  let hi = 36;
  for (const n of notes) {
    if (n.pitch < lo) lo = n.pitch;
    if (n.pitch > hi) hi = n.pitch;
  }
  let minC = Math.max(CASIO_61_MIN, Math.floor((lo - 2) / 12) * 12);
  let maxC = Math.min(CASIO_61_MAX, Math.ceil((hi + 2) / 12) * 12);
  // Guarantee at least 3 full octaves (36 semitones) for handsome grand-piano balance
  while (maxC - minC < 36) {
    if (minC > CASIO_61_MIN) minC = Math.max(CASIO_61_MIN, minC - 12);
    if (maxC - minC < 36 && maxC < CASIO_61_MAX) maxC = Math.min(CASIO_61_MAX, maxC + 12);
    if (minC === CASIO_61_MIN && maxC === CASIO_61_MAX) break;
  }
  return [minC, maxC];
}

export default function ReelPreviewCanvas({
  song,
  isActive,
  renderPreview = true,
  muted,
  audioUnlocked,
  onRequestUnlockAudio,
  stageTheme = 'ribbon',
  notation = 'pl',
  onDwellComplete,
  onProgressTick,
}) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const propsRef = useRef({
    song,
    isActive,
    muted,
    audioUnlocked,
    stageTheme,
    notation,
    paused,
    onDwellComplete,
    onProgressTick,
  });
  propsRef.current = {
    song,
    isActive,
    muted,
    audioUnlocked,
    stageTheme,
    notation,
    paused,
    onDwellComplete,
    onProgressTick,
  };

  // Reset pause state whenever this card becomes active
  useEffect(() => {
    if (isActive) setPaused(false);
  }, [isActive, song?.id]);

  // Draw a single static frame or run 60 FPS live playback when active
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || !song) return;
    if (!isActive && !renderPreview) return;

    const notes = song.notes || [];
    const duration = Math.max(4, song.duration || 16);
    const firstNoteStart = notes.length > 0 ? Math.max(0, notes[0].start) : 0;
    const startOffset = Math.max(0, firstNoteStart - 0.32);
    const [minMidi, maxMidi] = computeSongKeyRange(notes);
    const layout = buildKeyboardLayout(minMidi, maxMidi);
    const bpm = song.bpm || 100;
    const beatSec = 60 / Math.max(40, bpm);
    const timeSigTop = song.timeSignature?.[0] || 4;

    const drawFrame = (songTime, ripples, nowTs) => {
      const rect = wrap.getBoundingClientRect();
      const width = Math.max(240, Math.floor(rect.width));
      const height = Math.max(240, Math.floor(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const pal = readPalette(propsRef.current.stageTheme);
      const whiteW = width / layout.whiteCount;
      const keyH = Math.max(74, Math.min(118, Math.round(height * 0.21)));
      const strikeY = height - keyH;
      const blackH = Math.round(keyH * 0.61);
      const lookaheadSec = 2.6;
      const pxPerSec = strikeY / lookaheadSec;

      // 1. Ebony Stage Background
      const grad = ctx.createLinearGradient(0, 0, 0, strikeY);
      grad.addColorStop(0, pal.bgTop);
      grad.addColorStop(1, pal.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, strikeY);

      // 2. Subtle vertical octave & black-key lanes
      for (const bk of layout.blackKeys) {
        ctx.fillStyle = pal.gridBlackLane;
        ctx.fillRect(bk.xUnit * whiteW, 0, bk.widthUnit * whiteW, strikeY);
      }
      for (const wk of layout.whiteKeys) {
        if (wk.midi % 12 === 0) {
          const x = Math.round(wk.xUnit * whiteW) + 0.5;
          ctx.strokeStyle = pal.gridOctave;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, strikeY);
          ctx.stroke();
        }
      }

      // 3. Measure / Beat horizontal grid
      const firstBeat = Math.max(0, Math.floor(songTime / beatSec));
      const lastBeat = Math.ceil((songTime + lookaheadSec) / beatSec);
      for (let b = firstBeat; b <= lastBeat; b++) {
        const y = strikeY - (b * beatSec - songTime) * pxPerSec;
        if (y < 0 || y > strikeY) continue;
        const isBar = b % timeSigTop === 0;
        ctx.strokeStyle = isBar ? pal.gridBar : pal.gridBeat;
        ctx.lineWidth = isBar ? 1.2 : 0.7;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 4. Falling notes + collect currently sounding keys
      const activeKeys = new Map(); // midi -> { hand, finger }
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, strikeY);
      ctx.clip();

      for (let i = 0; i < notes.length; i++) {
        const n = notes[i];
        if (n.end < songTime - 0.08) continue;
        if (n.start > songTime + lookaheadSec + 0.1) break;

        const geo = layout.byMidi.get(n.pitch);
        if (!geo) continue;

        const padX = geo.isBlack ? 1.2 : 2.0;
        const x = geo.xUnit * whiteW + padX;
        const w = Math.max(5, geo.widthUnit * whiteW - padX * 2);
        const yBottom = strikeY - (n.start - songTime) * pxPerSec;
        const rawH = Math.max(10, n.duration * pxPerSec);
        const yTop = yBottom - rawH;

        const isLeft = n.hand === 'left';
        ctx.fillStyle = isLeft ? pal.lhFill : pal.rhFill;
        ctx.strokeStyle = isLeft ? pal.lhBorder : pal.rhBorder;
        ctx.lineWidth = 1;
        roundRect(ctx, x, yTop, w, rawH, Math.min(5, w * 0.35));
        ctx.fill();
        ctx.stroke();

        if (rawH >= 18 && w >= 12 && n.finger >= 1 && n.finger <= 5) {
          ctx.fillStyle = isLeft ? pal.lhInk : pal.rhInk;
          ctx.font = '700 10px "Nunito Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(n.finger), x + w * 0.5, yBottom - 4);
        }

        if (songTime >= n.start - 0.015 && songTime < n.end - 0.015) {
          activeKeys.set(n.pitch, { hand: n.hand, finger: n.finger });
        }
      }
      ctx.restore();

      // 5. Tactile hit ripples along the brass strike line
      if (ripples && ripples.length > 0) {
        const alive = [];
        for (const rp of ripples) {
          const age = (nowTs - rp.born) / 360;
          if (age >= 1) continue;
          alive.push(rp);
          const kg = layout.byMidi.get(rp.pitch);
          if (!kg) continue;
          const cx = (kg.xUnit + kg.widthUnit * 0.5) * whiteW;
          ctx.save();
          ctx.globalAlpha = (1 - age) * 0.78;
          ctx.strokeStyle = rp.isLeft ? pal.lhFill : pal.rhFill;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, strikeY, 5 + age * 18, Math.PI, 0);
          ctx.stroke();
          ctx.restore();
        }
        ripples.length = 0;
        for (const a of alive) ripples.push(a);
      }

      // 6. 2px Hammer Brass strike bar
      ctx.fillStyle = pal.strikeLine;
      ctx.fillRect(0, strikeY - 2, width, 2);

      // 7. White keys
      for (const wk of layout.whiteKeys) {
        const x = wk.xUnit * whiteW;
        const active = activeKeys.get(wk.midi);
        ctx.fillStyle = active ? (active.hand === 'left' ? pal.lhFill : pal.rhFill) : pal.whiteKeyTop;
        roundRect(ctx, x + 0.5, strikeY, whiteW - 1, keyH - 1, 3);
        ctx.fill();
        ctx.strokeStyle = pal.bgTop;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (active) {
          ctx.fillStyle = pal.ledGlow;
          ctx.beginPath();
          ctx.arc(x + whiteW * 0.5, strikeY + 12, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (wk.midi % 12 === 0 && whiteW >= 13) {
          ctx.fillStyle = active ? '#171108' : '#6d665c';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'bottom';
          ctx.fillText(midiToNoteName(wk.midi, propsRef.current.notation, true), x + 4, height - 6);
        }
      }

      // 8. Black keys
      for (const bk of layout.blackKeys) {
        const x = bk.xUnit * whiteW;
        const w = bk.widthUnit * whiteW;
        const active = activeKeys.get(bk.midi);
        ctx.fillStyle = active ? (active.hand === 'left' ? pal.lhFill : pal.rhFill) : pal.blackKeyTop;
        roundRect(ctx, x, strikeY, w, blackH, 3);
        ctx.fill();
        ctx.strokeStyle = '#131210';
        ctx.lineWidth = 1;
        ctx.stroke();

        if (active) {
          ctx.fillStyle = pal.ledGlow;
          ctx.beginPath();
          ctx.arc(x + w * 0.5, strikeY + 10, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    // Static preview for neighbor cards (zero RAF loop!)
    if (!isActive) {
      drawFrame(firstNoteStart + 0.25, null, performance.now());
      return undefined;
    }

    // Active card: full 60 FPS live preview + audio + Casio MIDI routing + dwell/loop telemetry!
    let songTime = startOffset;
    let lastTs = performance.now();
    const mountTs = lastTs;
    let accumulatedDwellMs = 0;
    let loops = 0;
    let lastProgressReport = 0;
    const playedInLoop = new Set();
    const ripples = [];
    let rafId = 0;

    const frame = (nowTs) => {
      rafId = requestAnimationFrame(frame);
      const dtSec = Math.min(0.05, Math.max(0, (nowTs - lastTs) / 1000));
      lastTs = nowTs;

      const p = propsRef.current;
      const isDocHidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';

      if (!p.paused && !isDocHidden) {
        songTime += dtSec;
        accumulatedDwellMs += dtSec * 1000;

        // Trigger notes + Casio LEDs + audio
        const ledTargets = [];
        for (let i = 0; i < notes.length; i++) {
          const n = notes[i];
          if (!playedInLoop.has(i) && songTime >= n.start && songTime <= n.start + 0.16) {
            playedInLoop.add(i);
            ripples.push({ pitch: n.pitch, isLeft: n.hand === 'left', born: nowTs });

            if (!p.muted) {
              const vel = Math.round((n.velocity || 84) * (n.hand === 'left' ? 0.78 : 0.96));
              const routed = casioMidi.playAudioNote(n.pitch, vel, Math.round(n.duration * 1000));
              if (!routed && p.audioUnlocked) {
                pianoSynth.noteOn(n.pitch, vel, Math.max(0.08, n.duration));
              }
            }
          }
          if (songTime >= n.start - 0.01 && songTime < n.end - 0.015) {
            ledTargets.push({ pitch: n.pitch, hand: n.hand, id: `reel:${i}:${loops}` });
          }
        }
        casioMidi.syncTargetLights(ledTargets);

        // Seamless loop at end of song (counts as a TikTok/Reels Rewatch!)
        if (songTime >= duration + 0.45) {
          songTime = startOffset;
          playedInLoop.clear();
          loops += 1;
          casioMidi.allLightsOff();
        }

        if (nowTs - lastProgressReport > 100) {
          lastProgressReport = nowTs;
          const pct = Math.max(0, Math.min(1, (songTime - startOffset) / Math.max(1, duration - startOffset)));
          p.onProgressTick?.(pct, loops);
        }
      } else {
        casioMidi.allLightsOff();
      }

      drawFrame(songTime, ripples, nowTs);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      casioMidi.allLightsOff();
      pianoSynth.allNotesOff();
      const totalDwell = Math.max(accumulatedDwellMs, performance.now() - mountTs);
      if (totalDwell >= 250) {
        propsRef.current.onDwellComplete?.({
          song,
          dwellMs: Math.round(totalDwell),
          durationMs: Math.round(duration * 1000),
          loops,
        });
      }
    };
  }, [song, isActive, renderPreview]);

  const handleCanvasClick = () => {
    if (!isActive) return;
    if (!audioUnlocked && !muted) {
      onRequestUnlockAudio?.();
      return;
    }
    setPaused((prev) => {
      const next = !prev;
      if (next) {
        casioMidi.allLightsOff();
        pianoSynth.allNotesOff();
      }
      return next;
    });
  };

  return (
    <div className="reel-stage-wrap" ref={wrapRef} onClick={handleCanvasClick} role="button" tabIndex={0}
      aria-label={paused ? `Wznów podgląd ${song.title}` : `Wstrzymaj podgląd ${song.title}`}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleCanvasClick();
        }
      }}
    >
      <canvas ref={canvasRef} className="reel-stage-canvas" />

      {isActive && !audioUnlocked && !muted && !casioMidi.shouldRoutePlaybackToKeyboard() && (
        <button
          type="button"
          className="reel-audio-prompt"
          onClick={(e) => {
            e.stopPropagation();
            onRequestUnlockAudio?.();
          }}
        >
          Kliknij, aby włączyć dźwięk podglądu
        </button>
      )}

      {isActive && paused && (
        <div className="reel-pause-indicator" aria-hidden="true">
          Pauza
        </div>
      )}
    </div>
  );
}
