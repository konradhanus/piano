/**
 * Casio LK-280 Tone Bank Picker & Instant Audio/MIDI Switcher.
 *
 * Strictly follows Piano Studio Atelier v2 (Steinway Ebony & Hammer Brass):
 *  - Zero purple, zero nested cards, zero pill soup, zero ALL-CAPS eyebrows
 *  - Exact verified 3-digit Casio LK-280 Tone numbers (`001`–`369`) in tabular mono
 *  - Clicking any tone IMMEDIATELY switches both Casio LK-280 over USB MIDI
 *    (CC0 Bank MSB + CC32 LSB + Program Change on Ch 1) and the Web Audio synth,
 *    and plays a tasteful preview chord/riff so the user hears the instrument right away.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CASIO_LK280_TONES,
  CASIO_TONE_CATEGORIES,
  DEFAULT_CASIO_TONE,
  getCasioToneById,
  getDefaultToneForSong,
  getRecommendedTonesForSong,
  getTonePreviewNotes,
} from '../data/casioTones.js';
import { casioMidi } from '../midi/casioMidi.js';
import { pianoSynth } from '../audio/pianoSynth.js';

let activePreviewTimers = [];

export function cancelCasioTonePreview() {
  for (const id of activePreviewTimers) {
    clearTimeout(id);
  }
  activePreviewTimers = [];
}

/**
 * Resolve the active Casio LK-280 tone object for any song (saved choice -> #1 recommendation -> default).
 */
export function resolveToneForSong(song, selectedToneBySong = {}) {
  const songId = song?.baseSongId || song?.id;
  if (songId && selectedToneBySong && selectedToneBySong[songId]) {
    const saved = getCasioToneById(selectedToneBySong[songId]);
    if (saved) return saved;
  }
  if (song) {
    return getDefaultToneForSong(song) || DEFAULT_CASIO_TONE;
  }
  return DEFAULT_CASIO_TONE;
}

/**
 * Immediately switch BOTH Casio LK-280 (USB MIDI Ch 1) and browser Web Audio synth
 * to the given Casio tone object, optionally playing a short tasteful preview chord.
 */
export function applyCasioTone(tone, { preview = false } = {}) {
  const target = typeof tone === 'string' ? getCasioToneById(tone) : tone;
  if (!target) return null;

  casioMidi.selectTone(target);
  if (target.synthProfile) {
    pianoSynth.setToneProfile(target.synthProfile);
  }

  if (preview) {
    cancelCasioTonePreview();
    if (casioMidi.shouldRoutePlaybackToKeyboard()) {
      casioMidi.stopAudioNotes();
      const notes = getTonePreviewNotes(target);
      for (const n of notes) {
        const tid = setTimeout(() => {
          casioMidi.playAudioNote(n.pitch, n.velocity, n.durationMs);
        }, Math.max(0, n.delayMs || 0));
        activePreviewTimers.push(tid);
      }
    } else {
      pianoSynth.unlock();
      pianoSynth.allNotesOff();
      pianoSynth.playPreviewChord(target.synthProfile);
    }
  }

  return target;
}

function useGroupedCasioTones() {
  return useMemo(() => {
    const byCat = new Map();
    for (const cat of CASIO_TONE_CATEGORIES) {
      byCat.set(cat, []);
    }
    for (const t of CASIO_LK280_TONES) {
      if (!byCat.has(t.category)) byCat.set(t.category, []);
      byCat.get(t.category).push(t);
    }
    return Array.from(byCat.entries()).filter(([, list]) => list.length > 0);
  }, []);
}

const LIVE_TONE_MODES = [
  { id: 'casio_sysex', label: 'Auto Casio (SysEx)' },
  { id: 'casio_thru', label: 'Casio MIDI Thru' },
  { id: 'browser_synth', label: 'Głośniki komputera' },
];

/**
 * Calm 3-mode Live Keyboard Sound Switcher (Steinway Ebony & Hammer Brass, zero nested cards).
 * Controls how physical Casio LK-280 key presses sound with the selected Tone Bank instrument.
 */
export function LiveToneModeControl({
  midiState = null,
  activeTone = DEFAULT_CASIO_TONE,
  onSelectLiveToneMode = null,
  compact = false,
}) {
  const [reconnecting, setReconnecting] = useState(false);

  const liveMode = midiState?.settings?.liveToneMode || 'casio_sysex';
  const isConnected = Boolean(midiState?.isConnected);
  const sysexEnabled = Boolean(midiState?.sysexEnabled);
  const syncStatus = midiState?.casioA01SyncStatus || 'idle';
  const modelName = midiState?.casioModelName || '';
  const toneNum = activeTone?.casioNumber || DEFAULT_CASIO_TONE.casioNumber;
  const toneName = activeTone?.name || DEFAULT_CASIO_TONE.name;

  const handleModeChange = (modeId) => {
    if (onSelectLiveToneMode) {
      onSelectLiveToneMode(modeId);
    } else {
      casioMidi.updateSettings({ liveToneMode: modeId });
      if (modeId === 'browser_synth') {
        pianoSynth.unlock();
        pianoSynth.setMuted(false);
      }
    }
  };

  const handleEnableSysEx = async (e) => {
    e.stopPropagation();
    if (reconnecting) return;
    setReconnecting(true);
    try {
      await casioMidi.reconnectWithSysEx();
    } finally {
      setReconnecting(false);
    }
  };

  let dotClass = '';
  let statusText = '';
  let showSysExButton = false;

  if (liveMode === 'casio_sysex') {
    if (!isConnected) {
      statusText = `Auto-synchronizacja klawiszy Casio A01 (SysEx) po podłączeniu USB. Panel LK-280: TONE ${toneNum}.`;
    } else if (!sysexEnabled || syncStatus === 'no_sysex') {
      dotClass = 'status-dot--brass';
      statusText = `Wymaga zgody SysEx w przeglądarce, aby automatycznie zmieniać brzmienie fizycznych klawiszy (ręcznie: TONE ${toneNum}).`;
      showSysExButton = Boolean(midiState?.supported);
    } else if (syncStatus === 'synced_a01') {
      dotClass = 'status-dot--sage';
      statusText = `Casio A01 aktywne${modelName ? ` (${modelName})` : ''} — klawisze grają: ${toneNum} ${toneName}.`;
    } else if (syncStatus === 'synced_soft_local') {
      dotClass = 'status-dot--sage';
      statusText = `Casio Soft-Local aktywne${modelName ? ` (${modelName})` : ''} — klawisze przez B01: ${toneNum} ${toneName}.`;
    } else if (syncStatus === 'syncing') {
      dotClass = 'status-dot--brass';
      statusText = `Synchronizacja brzmienia ${toneNum} z Casio LK-280…`;
    } else if (syncStatus === 'timeout') {
      dotClass = 'status-dot--brass';
      statusText = `Brak odpowiedzi SysEx z klawiatury — wybierz Casio MIDI Thru albo Głośniki komputera (panel: TONE ${toneNum}).`;
    } else {
      statusText = `Casio A01 gotowe (SysEx). Na panelu LK-280: TONE ${toneNum}.`;
    }
  } else if (liveMode === 'casio_thru') {
    dotClass = isConnected ? 'status-dot--sage' : '';
    statusText = `Na Casio ustaw raz: FUNCTION → [6] MIDI → [9] ENTER → [6][6] Local → [–] Off → FUNCTION (panel ręczny: TONE ${toneNum}).`;
  } else {
    dotClass = 'status-dot--sage';
    statusText = `Ścisz pokrętło na Casio, aby słyszeć samo wybrane brzmienie (${toneNum} ${toneName}) z głośników komputera lub słuchawek.`;
  }

  return (
    <div
      className={`live-mode-bar ${compact ? 'live-mode-bar--compact' : ''}`}
      data-testid={compact ? 'live-tone-mode-compact' : 'live-tone-mode-modal'}
    >
      <div className="live-mode-head">
        <span className="live-mode-label">
          {compact ? 'Dźwięk klawiszy' : 'Brzmienie fizycznych klawiszy Casio LK-280'}
        </span>
        <div
          className="seg-group live-mode-seg"
          role="radiogroup"
          aria-label="Tryb brzmienia fizycznych klawiszy Casio"
        >
          {LIVE_TONE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={liveMode === m.id}
              aria-pressed={liveMode === m.id}
              data-testid={`live-tone-mode-${m.id}`}
              className="seg-btn"
              onClick={() => handleModeChange(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="live-mode-status" data-testid="live-tone-mode-status">
        <span className="live-mode-status__text">
          {dotClass && <span className={`status-dot ${dotClass}`} aria-hidden="true" />}
          <span>{statusText}</span>
        </span>
        {showSysExButton && (
          <button
            type="button"
            className="btn btn--sm live-mode-sysex-btn"
            data-testid="enable-sysex-btn"
            disabled={reconnecting}
            onClick={handleEnableSysEx}
          >
            {reconnecting ? 'Łączenie…' : 'Włącz SysEx'}
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Tactile 5-tone recommended Casio LK-280 selector + full 41-tone grouped dropdown + preview button.
 *
 * Variants:
 *  - 'panel'   : Horizontal 5-slot machined row inside SongDetailPanel (Repertuar)
 *  - 'popover' : Calm 5-row vertical stack inside StudioView or LibraryView quick-picker popover
 */
export default function SongTonePicker({
  song,
  selectedToneId = null,
  onSelectTone,
  midiConnected = false,
  midiState = null,
  onSelectLiveToneMode = null,
  variant = 'panel', // 'panel' | 'popover'
  onClose = null,
}) {
  const [localToneId, setLocalToneId] = useState(null);
  const groupedTones = useGroupedCasioTones();

  const songId = song?.baseSongId || song?.id || null;
  const recommended = useMemo(() => getRecommendedTonesForSong(song), [song]);
  const effectiveToneId = selectedToneId || localToneId || recommended[0]?.id || DEFAULT_CASIO_TONE.id;
  const activeTone = useMemo(
    () => getCasioToneById(effectiveToneId) || recommended[0] || DEFAULT_CASIO_TONE,
    [effectiveToneId, recommended]
  );

  const isRecommendedSelected = recommended.some((t) => t.id === activeTone.id);
  const resolvedMidiState = midiState || {
    isConnected: Boolean(midiConnected),
    sysexEnabled: false,
    casioA01SyncStatus: 'idle',
    casioModelName: '',
    supported: typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function',
    settings: casioMidi.settings,
  };

  const handlePickTone = (tone) => {
    if (!tone) return;
    if (onSelectTone) {
      onSelectTone(songId, tone.id, tone);
    } else {
      setLocalToneId(tone.id);
      applyCasioTone(tone, { preview: true });
    }
  };

  const handlePreviewCurrent = (e) => {
    e.stopPropagation();
    applyCasioTone(activeTone, { preview: true });
  };

  const handleAllToneChange = (e) => {
    const nextTone = getCasioToneById(e.target.value);
    if (nextTone) {
      handlePickTone(nextTone);
    }
  };

  if (variant === 'popover') {
    return (
      <div
        className="tone-picker tone-picker--popover"
        data-testid={`song-tone-picker-${songId || 'active'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tone-picker__head">
          <div className="tone-picker__head-info">
            <span className="tone-picker__title">Brzmienie Casio LK-280</span>
            <span className="tone-picker__active-line">
              <span className="tone-picker__num">{activeTone.casioNumber}</span>
              <span className="tone-picker__active-name">{activeTone.name}</span>
              <span className="tone-picker__casio-name">{activeTone.casioName}</span>
            </span>
          </div>
          <div className="tone-picker__head-actions">
            <button
              type="button"
              className="btn btn--sm tone-picker__preview-btn"
              onClick={handlePreviewCurrent}
              title="Odtwórz krótką próbkę aktualnego brzmienia"
            >
              Odsłuch próbki
            </button>
            {onClose && (
              <button
                type="button"
                className="btn btn--ghost btn--sm tone-picker__close-btn"
                onClick={onClose}
                aria-label="Zamknij wybór brzmienia"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <div
          className="tone-picker__list"
          role="radiogroup"
          aria-label={`5 polecanych brzmień Casio LK-280 dla ${song?.title || 'utworu'}`}
        >
          {recommended.map((tone, idx) => {
            const isSelected = tone.id === activeTone.id;
            return (
              <button
                key={tone.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                data-tone-id={tone.id}
                data-casio-number={tone.casioNumber}
                className={`tone-option-row ${isSelected ? 'tone-option-row--active' : ''}`}
                onClick={() => handlePickTone(tone)}
              >
                <span className="tone-option-row__num">{tone.casioNumber}</span>
                <span className="tone-option-row__body">
                  <span className="tone-option-row__name">{tone.name}</span>
                  <span className="tone-option-row__meta">
                    {tone.casioName} — {tone.shortTag}
                  </span>
                </span>
                <span className="tone-option-row__right">
                  {idx === 0 && <span className="tone-rec-mark">Polecane</span>}
                  {isSelected && <span className="tone-active-dot" aria-hidden="true" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="tone-picker__all-row">
          <label className="tone-picker__all-label" htmlFor={`all-tones-pop-${songId || 'studio'}`}>
            Wszystkie brzmienia (Casio)
          </label>
          <select
            id={`all-tones-pop-${songId || 'studio'}`}
            className="select select--ebony tone-picker__select"
            value={activeTone.id}
            onChange={handleAllToneChange}
          >
            {groupedTones.map(([cat, list]) => (
              <optgroup key={cat} label={cat}>
                {list.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.casioNumber} {t.name} ({t.casioName})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <LiveToneModeControl
          midiState={resolvedMidiState}
          activeTone={activeTone}
          onSelectLiveToneMode={onSelectLiveToneMode}
          compact
        />

        {!isRecommendedSelected && recommended[0] && (
          <div className="tone-picker__foot">
            <span>Panel Casio LK-280: TONE {activeTone.casioNumber}</span>
            <button
              type="button"
              className="btn btn--brass-link tone-picker__reset-btn"
              onClick={() => handlePickTone(recommended[0])}
            >
              Domyślne ({recommended[0].casioNumber})
            </button>
          </div>
        )}
      </div>
    );
  }

  // Default 'panel' variant — flat hairline-separated section inside SongDetailPanel
  return (
    <section
      className="tone-picker tone-picker--panel"
      data-testid={`song-tone-picker-${songId || 'active'}`}
      aria-label={`Wybór brzmienia Casio LK-280 dla ${song?.title || 'utworu'}`}
    >
      <div className="tone-picker__panel-head">
        <div className="tone-picker__panel-left">
          <span className="song-detail-section-label tone-picker__section-title">
            Brzmienie Casio LK-280
          </span>
          <span className="tone-picker__panel-current">
            <span className="tone-picker__num">{activeTone.casioNumber}</span>
            <span className="tone-picker__active-name">{activeTone.name}</span>
            <span className="tone-picker__casio-name">{activeTone.casioName}</span>
          </span>
        </div>

        <div className="tone-picker__panel-controls">
          <button
            type="button"
            className="btn btn--sm tone-picker__preview-btn"
            onClick={handlePreviewCurrent}
          >
            Odsłuch próbki
          </button>
          <label className="tone-picker__inline-all">
            <span className="tone-picker__all-label">Wszystkie brzmienia (Casio)</span>
            <select
              aria-label="Wszystkie brzmienia (Casio)"
              className="select select--ebony tone-picker__select"
              value={activeTone.id}
              onChange={handleAllToneChange}
            >
              {groupedTones.map(([cat, list]) => (
                <optgroup key={cat} label={cat}>
                  {list.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.casioNumber} {t.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div
        className="tone-picker__grid"
        role="radiogroup"
        aria-label={`5 proponowanych brzmień Casio LK-280 dla ${song?.title || 'utworu'}`}
      >
        {recommended.map((tone, idx) => {
          const isSelected = tone.id === activeTone.id;
          return (
            <button
              key={tone.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              data-tone-id={tone.id}
              data-casio-number={tone.casioNumber}
              className={`tone-slot ${isSelected ? 'tone-slot--active' : ''}`}
              onClick={() => handlePickTone(tone)}
              title={`${tone.casioNumber} ${tone.name} (${tone.casioName}) — kliknij, aby natychmiast przełączyć brzmienie`}
            >
              <span className="tone-slot__top">
                <span className="tone-slot__num">{tone.casioNumber}</span>
                {idx === 0 ? (
                  <span className="tone-rec-mark">Polecane</span>
                ) : (
                  <span className="tone-slot__rank">#{idx + 1}</span>
                )}
              </span>
              <span className="tone-slot__name">{tone.name}</span>
              <span className="tone-slot__tag">{tone.shortTag}</span>
              <span className="tone-slot__bar" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="tone-picker__panel-foot">
        <LiveToneModeControl
          midiState={resolvedMidiState}
          activeTone={activeTone}
          onSelectLiveToneMode={onSelectLiveToneMode}
          compact
        />
        {!isRecommendedSelected && recommended[0] && (
          <div className="tone-picker__panel-hint">
            <span>Wybrano własne brzmienie ({activeTone.casioNumber} {activeTone.name}).</span>
            <button
              type="button"
              className="btn btn--brass-link tone-picker__reset-btn"
              onClick={() => handlePickTone(recommended[0])}
            >
              Przywróć polecane ({recommended[0].casioNumber})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Compact inline trigger + anchored quick-picker popover for Library table rows.
 * Allows switching among the 5 recommended Casio LK-280 tones directly while browsing songs.
 */
export function LibraryToneQuickPicker({
  song,
  selectedToneId = null,
  onSelectTone,
  midiConnected = false,
  midiState = null,
  onSelectLiveToneMode = null,
  isOpen = false,
  onToggleOpen,
  onClose,
  openUpward = false,
}) {
  const containerRef = useRef(null);
  const songId = song?.baseSongId || song?.id;
  const activeTone = useMemo(
    () =>
      (selectedToneId && getCasioToneById(selectedToneId)) ||
      getDefaultToneForSong(song) ||
      DEFAULT_CASIO_TONE,
    [song, selectedToneId]
  );

  useEffect(() => {
    if (!isOpen) return undefined;
    const onDocDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose?.();
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('pointerdown', onDocDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDocDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={containerRef} className="tone-cell-wrap">
      <button
        type="button"
        className={`tone-inline-trigger ${isOpen ? 'tone-inline-trigger--open' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        data-testid={`song-tone-trigger-${songId}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleOpen?.();
        }}
        title={`Casio LK-280 ${activeTone.casioNumber} ${activeTone.name} — kliknij, aby wybrać jedno z 5 proponowanych brzmień`}
      >
        <span className="tone-inline-trigger__num">{activeTone.casioNumber}</span>
        <span className="tone-inline-trigger__name">{activeTone.name}</span>
        <span className="tone-inline-trigger__chev" aria-hidden="true">▾</span>
      </button>

      {isOpen && (
        <div
          className={`tone-popover-shell ${openUpward ? 'tone-popover-shell--up' : ''}`}
          role="dialog"
          aria-label={`Wybierz brzmienie Casio LK-280 dla ${song.title}`}
        >
          <SongTonePicker
            song={song}
            selectedToneId={selectedToneId}
            onSelectTone={onSelectTone}
            midiConnected={midiConnected}
            midiState={midiState}
            onSelectLiveToneMode={onSelectLiveToneMode}
            variant="popover"
            onClose={onClose}
          />
        </div>
      )}
    </div>
  );
}
