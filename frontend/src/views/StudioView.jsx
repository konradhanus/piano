/**
 * Studio View: The Signature Synthesia-style 61-key Casio LK-280 Falling Notes Workbench.
 */

import React, { useState, useEffect, useCallback } from 'react';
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
} from 'lucide-react';
import FallingNotesStage from '../studio/FallingNotesStage.jsx';
import { formatTime, midiToNoteName } from '../utils/musicTheory.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { recordPracticeResult } from '../utils/storage.js';

export default function StudioView({
  song,
  activeLesson,
  nextLesson,
  prefs,
  onUpdatePrefs,
  midiState,
  onOpenMidiModal,
  onOpenLibrary,
  onSelectLesson,
  onChangeYouTubePreset,
  onProgressUpdated,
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
  });
  const [completion, setCompletion] = useState(null);
  const [rearranging, setRearranging] = useState(false);

  // Reset local studio controls when song or lesson changes
  useEffect(() => {
    setIsPlaying(false);
    setLoopRange({ a: null, b: null });
    setCurrentTime(0);
    setDuration(song?.duration || 1);
    setCompletion(null);
    setWaitNotes(null);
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
      const res = recordPracticeResult(song?.id, activeLesson?.id, finalStats);
      setCompletion({
        accuracy: res.accuracy,
        stars: res.stars,
        maxStreak: finalStats.maxStreak || 0,
        hits: finalStats.hits || 0,
        totalTarget: finalStats.totalTarget || 0,
      });
      onProgressUpdated?.(res.progress);
    },
    [mode, song?.id, activeLesson?.id, onProgressUpdated]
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
            <span className="tele-stat__label">Trafność</span>
            <span className="tele-stat__val">{liveAccuracy}%</span>
          </div>
          <div className="tele-stat">
            <span className="tele-stat__label">Seria</span>
            <span className="tele-stat__val">{stats.streak}</span>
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
          loopRange={loopRange}
          seekVersion={seekState.version}
          seekTargetSec={seekState.sec}
          onTimeUpdate={(t, d) => {
            setCurrentTime(t);
            if (d) setDuration(d);
          }}
          onStatsUpdate={setStats}
          onSongComplete={handleSongComplete}
          onWaitPromptChange={setWaitNotes}
          onStopRequest={() => setIsPlaying(false)}
        />

        {completion && (
          <div className="stage-complete" role="region" aria-label="Podsumowanie ćwiczenia">
            <div className="stage-complete__panel">
              <h2>Utwór ukończony</h2>
              <p className="view-header__sub">
                {completion.accuracy >= 90
                  ? 'Świetna płynność i celność. Możesz przyspieszyć tempo lub przejść dalej.'
                  : 'Dobra rozgrzewka. Spróbuj zagrać ten fragment jeszcze raz w wolniejszym tempie.'}
              </p>
              <div className="stage-complete__stats">
                <div className="stage-complete__metric">
                  <span className="stage-complete__num">{completion.accuracy}%</span>
                  <span className="stage-complete__label">Trafność</span>
                </div>
                <div className="stage-complete__metric">
                  <span className="stage-complete__num">{completion.maxStreak}</span>
                  <span className="stage-complete__label">Najdłuższa seria</span>
                </div>
                <div className="stage-complete__metric">
                  <span className="stage-complete__num">{completion.stars}/3</span>
                  <span className="stage-complete__label">Gwiazdki</span>
                </div>
              </div>
              <div className="stage-complete__actions">
                <button type="button" className="btn btn--primary" onClick={handleRestart}>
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
              <button
                type="button"
                className="section-chip"
                onClick={() => setLoopRange({ a: null, b: null })}
              >
                Wyczyść pętlę
              </button>
            )}
          </div>
        </div>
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
