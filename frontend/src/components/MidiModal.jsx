/**
 * Screen 10: Precision Hardware USB MIDI & LED Sheet for Casio LK-280 (1:1 Piano Studio Atelier v2).
 * Dieter Rams functional honesty: hairline-bounded routing schematic (zero nested cards),
 * clean port selectors, toggle switches, and lookahead control.
 */

import React, { useEffect, useRef, useState } from 'react';
import { casioMidi } from '../midi/casioMidi.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { midiToNoteName } from '../utils/musicTheory.js';
import { DEFAULT_CASIO_TONE } from '../data/casioTones.js';
import { IS_STORE_BUILD } from '../data/storeEdition.js';
import { isNativeApp } from '../services/nativePlatform.js';
import { LiveToneModeControl } from './SongTonePicker.jsx';

export default function MidiModal({
  open,
  onClose,
  midiState,
  synthMuted,
  onToggleSynthMuted,
  notation,
  activeTone = null,
  onPreviewTone = null,
  onSelectLiveToneMode = null,
  cheaterMode = false,
}) {
  const dialogRef = useRef(null);
  const [testingLed, setTestingLed] = useState(false);
  const [testNoteLabel, setTestNoteLabel] = useState('');

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  const settings = midiState.settings;
  const hasOutput = Boolean(midiState.activeOutputId && midiState.activeOutputId !== '__none__');
  const currentTone = midiState.activeTone || activeTone || DEFAULT_CASIO_TONE;
  const isMobileOrStore = IS_STORE_BUILD || isNativeApp();

  const handleTestLeds = async () => {
    if (testingLed) return;
    if (!hasOutput) {
      pianoSynth.unlock();
      casioMidi.connect();
      return;
    }
    pianoSynth.unlock();
    setTestingLed(true);
    setTestNoteLabel('Testowanie diod…');
    try {
      await casioMidi.runLedTest((step) => {
        if (!step) {
          setTestNoteLabel('');
        } else {
          const handLbl = step.hand === 'left' ? 'Lewa (Ch 3)' : 'Prawa (Ch 4)';
          setTestNoteLabel(`${midiToNoteName(step.pitch, notation)} ${handLbl}`);
        }
      });
    } finally {
      setTestingLed(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  const statusTone = !midiState.supported || midiState.errorMessage
    ? 'err'
    : midiState.isConnected
    ? 'ok'
    : 'idle';

  const statusText = !midiState.supported
    ? isMobileOrStore
      ? 'Połączenie z klawiaturą MIDI wymaga urządzenia z obsługą USB-C / Lightning OTG lub Bluetooth MIDI. Możesz ćwiczyć bezpośrednio na ekranowej klawiaturze dotykowej.'
      : 'Ta przeglądarka nie obsługuje Web MIDI API. Użyj Chrome, Edge lub Opery.'
    : midiState.errorMessage
    ? midiState.errorMessage
    : midiState.isConnected
    ? `Połączono z ${midiState.connectedName}${midiState.casioModelName ? ` (${midiState.casioModelName})` : ''} — kanały diod ${settings.leftChannel}/${settings.rightChannel}${midiState.sysexEnabled ? ', SysEx aktywny' : ''}.`
    : isMobileOrStore
    ? 'Gotowe do połączenia — podłącz klawiaturę kablem USB-C / Lightning OTG lub przez Bluetooth MIDI i kliknij Odśwież urządzenia MIDI.'
    : 'Gotowe do połączenia — podłącz Casio LK-280 kablem USB i kliknij Odśwież porty USB.';

  return (
    <dialog
      ref={dialogRef}
      className="midi-dialog"
      aria-labelledby="midi-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="midi-sheet">
        <div className="midi-sheet__head">
          <div>
            <h2 id="midi-dialog-title" className="midi-sheet__title">
              {isMobileOrStore
                ? 'Klawiatura MIDI — połączenie USB i Bluetooth'
                : 'Casio LK-280 — połączenie USB MIDI i diody LED'}
            </h2>
            <div
              className={`midi-sheet__status ${
                statusTone === 'ok'
                  ? 'midi-sheet__status--ok'
                  : statusTone === 'err'
                  ? 'midi-sheet__status--err'
                  : ''
              }`}
              role="status"
            >
              <span
                className={`status-dot ${
                  statusTone === 'ok'
                    ? 'status-dot--sage'
                    : statusTone === 'err'
                    ? 'status-dot--vermilion'
                    : ''
                }`}
                aria-hidden="true"
              />
              <span>{statusText}</span>
            </div>
          </div>
          <button type="button" className="btn btn--sm" onClick={onClose}>
            Zamknij
          </button>
        </div>

        <hr className="hrule" />

        {/* Hairline-Bounded Acoustic Channel Routing Schematic (ZERO nested card box!) */}
        <div className="midi-schematic">
          <div className="midi-ch">
            <span className="midi-ch__label midi-ch__label--steel">
              Kanał {settings.leftChannel} — lewa ręka
            </span>
            <span className="midi-ch__desc">Diody akompaniamentu basowego (CC7 = 0)</span>
          </div>

          <span className="vrule" aria-hidden="true" />

          <button
            type="button"
            className="btn btn--primary"
            onClick={handleTestLeds}
            disabled={!midiState.supported || testingLed}
            aria-busy={testingLed}
          >
            {testingLed ? testNoteLabel || 'Testowanie…' : 'Testuj diody LED'}
          </button>

          <span className="vrule" aria-hidden="true" />

          <div className="midi-ch midi-ch--right">
            <span className="midi-ch__label midi-ch__label--brass">
              Kanał {settings.rightChannel} — prawa ręka
            </span>
            <span className="midi-ch__desc">Diody melodii wiodącej (CC11 = 0)</span>
          </div>
        </div>

        <hr className="hrule" />

        {/* Active Casio LK-280 Tone Bank Readout (flat, hairline-bounded, zero nested cards) */}
        <div className="midi-tone-section" data-testid="midi-active-tone">
          <div className="midi-tone-row">
            <div className="midi-tone-info">
              <span className="midi-ch__label midi-ch__label--brass">
                {isMobileOrStore
                  ? 'Aktywne brzmienie MIDI (kanał 1 · opcjonalna zgodność z Casio LK-280)'
                  : 'Aktywne brzmienie Casio LK-280 (MIDI Ch 1)'}
              </span>
              <div className="midi-tone-value">
                <span className="midi-tone-num">{currentTone.casioNumber}</span>
                <span className="midi-tone-name">{currentTone.name}</span>
                <span className="midi-tone-panel">{currentTone.casioName}</span>
                <span className="midi-tone-midi">
                  CC0 {currentTone.bankMsb} / PC {currentTone.program}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => {
                if (onPreviewTone) {
                  onPreviewTone(currentTone);
                } else {
                  pianoSynth.unlock();
                  casioMidi.selectTone(currentTone);
                  pianoSynth.setToneProfile(currentTone.synthProfile);
                  pianoSynth.playPreviewChord(currentTone.synthProfile);
                }
              }}
            >
              Wyślij i odsłuchaj
            </button>
          </div>
          <LiveToneModeControl
            midiState={midiState}
            activeTone={currentTone}
            onSelectLiveToneMode={onSelectLiveToneMode}
          />
          {cheaterMode && (
            <div className="midi-cheater-hint" data-testid="midi-cheater-hint">
              <span
                className={`status-dot ${
                  midiState.cheaterMutedA01 ||
                  settings.liveToneMode === 'casio_thru' ||
                  settings.liveToneMode === 'browser_synth'
                    ? 'status-dot--sage'
                    : 'status-dot--brass'
                }`}
                aria-hidden="true"
              />
              <span>
                {midiState.cheaterMutedA01
                  ? 'Tryb CHEATER aktywny — kanał lokalny wyciszony przez SysEx, głośniki grają wyłącznie poprawne nuty.'
                  : settings.liveToneMode === 'casio_thru'
                  ? 'Tryb CHEATER aktywny (MIDI Thru) — przy Local = Off na klawiaturze błędne klawisze są wyciszone.'
                  : settings.liveToneMode === 'browser_synth'
                  ? isMobileOrStore
                    ? 'Tryb CHEATER aktywny (Głośniki urządzenia) — aplikacja gra wyłącznie poprawne nuty (ścisz klawiaturę).'
                    : 'Tryb CHEATER aktywny (Głośniki komputera) — przeglądarka gra wyłącznie poprawne nuty (ścisz Casio).'
                  : isMobileOrStore
                  ? 'Tryb CHEATER: aby klawiatura nie grała błędnego klawisza, włącz SysEx, ustaw Local = Off (MIDI Thru) lub użyj głośników urządzenia.'
                  : 'Tryb CHEATER: aby Casio nie grało błędnego klawisza, włącz SysEx, ustaw Local = Off (MIDI Thru) lub wybierz Głośniki komputera.'}
              </span>
            </div>
          )}
          <p className="midi-tone-note">
            Odsłuch i próbki wysyłają Bank Select (CC0) + Program Change na kanale 1.{' '}
            {isMobileOrStore
              ? 'Na kompatybilnych klawiaturach (np. Casio LK-280) możesz też wybrać barwę ręcznie:'
              : 'Ręcznie na panelu Casio LK-280 możesz też zawsze wpisać'}{' '}
            <span className="mono">TONE {currentTone.casioNumber}</span>.
          </p>
        </div>

        <hr className="hrule" />

        {/* Port Selectors */}
        <div className="midi-ports-grid">
          <div className="field-group" style={{ gap: 6 }}>
            <label className="field-label field-label--sub" htmlFor="midi-in-select">
              Wejście MIDI (gra z klawiszy)
            </label>
            <select
              id="midi-in-select"
              className="select select--ebony"
              style={{ height: 40, fontSize: 14 }}
              value={midiState.activeInputId}
              onChange={(e) => casioMidi.selectInput(e.target.value)}
            >
              {midiState.inputs.length === 0 ? (
                <option value="">Brak wykrytych portów wejściowych</option>
              ) : (
                midiState.inputs.map((inp) => (
                  <option key={inp.id} value={inp.id}>
                    {inp.name}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="field-group" style={{ gap: 6 }}>
            <label className="field-label field-label--sub" htmlFor="midi-out-select">
              Wyjście MIDI (podświetlanie klawiszy)
            </label>
            <select
              id="midi-out-select"
              className="select select--ebony"
              style={{ height: 40, fontSize: 14 }}
              value={midiState.activeOutputId}
              onChange={(e) => casioMidi.selectOutput(e.target.value)}
            >
              <option value="__none__">Wyłączone (tylko odbiór gry)</option>
              {midiState.outputs.map((out) => (
                <option key={out.id} value={out.id}>
                  {out.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Hairline-Separated Toggle Switches */}
        <div className="midi-toggles">
          <div className="midi-toggle-row">
            <span>
              {isMobileOrStore
                ? 'Odtwarzaj odsłuch przez głośniki klawiatury MIDI (kanał 1 zamiast głośników urządzenia)'
                : 'Odtwarzaj odsłuch przez głośniki keyboarda (MIDI kanał 1 zamiast laptopa)'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(settings.sendAudioToCasio)}
              className="toggle-switch"
              onClick={() => casioMidi.updateSettings({ sendAudioToCasio: !settings.sendAudioToCasio })}
            >
              <span className="toggle-switch__knob" aria-hidden="true" />
            </button>
          </div>

          <hr className="hrule" />

          <div className="midi-toggle-row">
            <span>
              {isMobileOrStore
                ? 'MIDI Thru — kieruj fizyczne klawisze przez wybrane brzmienie MIDI (przy Local Control = Off na instrumencie)'
                : 'MIDI Thru — kieruj fizyczne klawisze przez wybrane brzmienie MIDI (tylko przy Local Control = Off na Casio)'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(settings.midiThruEnabled)}
              className="toggle-switch"
              data-testid="midi-thru-toggle"
              onClick={() => casioMidi.updateSettings({ midiThruEnabled: !settings.midiThruEnabled })}
            >
              <span className="toggle-switch__knob" aria-hidden="true" />
            </button>
          </div>

          <hr className="hrule" />

          <div className="midi-toggle-row">
            <span>
              {isMobileOrStore
                ? 'Zapalaj diody LED klawiszy (opcjonalnie dla kompatybilnych klawiatur podświetlanych)'
                : 'Zapalaj fizyczne diody LED klawiszy podczas gry'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(settings.keyLightingEnabled)}
              className="toggle-switch"
              onClick={() => casioMidi.updateSettings({ keyLightingEnabled: !settings.keyLightingEnabled })}
            >
              <span className="toggle-switch__knob" aria-hidden="true" />
            </button>
          </div>

          <hr className="hrule" />

          <div className="midi-toggle-row">
            <span>
              {isMobileOrStore
                ? 'Ciche diody LED (wycisza automatyczny dźwięk na kanałach 3 i 4 w klawiaturach podświetlanych)'
                : 'Ciche diody (wycisza automatyczny dźwięk z Casio na kanałach 3 i 4)'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(settings.silentLights)}
              className="toggle-switch"
              onClick={() => casioMidi.updateSettings({ silentLights: !settings.silentLights })}
            >
              <span className="toggle-switch__knob" aria-hidden="true" />
            </button>
          </div>

          <hr className="hrule" />

          <div className="midi-toggle-row midi-toggle-row--muted">
            <span>
              {isMobileOrStore
                ? 'Wycisz wbudowany syntezator (używaj wyłącznie głośników podłączonej klawiatury MIDI)'
                : 'Wycisz syntezator przeglądarki (używaj wyłącznie głośników Casio)'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(synthMuted)}
              className="toggle-switch"
              onClick={() => onToggleSynthMuted(!synthMuted)}
            >
              <span className="toggle-switch__knob" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Lookahead Slider */}
        <div className="midi-lookahead">
          <div className="midi-lookahead__head">
            <label htmlFor="lookahead-range">Wyprzedzenie podświetlania LED w trybie rytmicznym</label>
            <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: 'var(--at-brass)' }}>
              {settings.lookaheadMs} ms
            </span>
          </div>
          <input
            id="lookahead-range"
            type="range"
            min={0}
            max={250}
            step={25}
            className="atelier-range"
            style={{
              width: '100%',
              background: `linear-gradient(to right, var(--at-brass) ${Math.round(((settings.lookaheadMs || 0) / 250) * 100)}%, var(--at-active) ${Math.round(((settings.lookaheadMs || 0) / 250) * 100)}%)`,
            }}
            value={settings.lookaheadMs}
            onChange={(e) => casioMidi.updateSettings({ lookaheadMs: Number(e.target.value) })}
          />
        </div>

        {/* Footer Actions & Connection Fallback Hint */}
        <div className="midi-sheet__foot">
          <div className="midi-sheet__foot-left">
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => {
                pianoSynth.unlock();
                casioMidi.connect();
              }}
              disabled={!midiState.supported}
            >
              {isMobileOrStore ? 'Odśwież urządzenia MIDI' : 'Odśwież porty USB'}
            </button>
            <button
              type="button"
              className="btn btn--danger-ghost btn--sm"
              onClick={() => casioMidi.allLightsOff()}
            >
              Zgaś wszystkie diody
            </button>
          </div>
          <span className="midi-sheet__hint">
            {isMobileOrStore
              ? 'Podłącz klawiaturę przez USB-C / Lightning OTG lub Bluetooth MIDI albo graj na klawiaturze dotykowej.'
              : 'Bez kabla możesz grać myszką lub klawiaturą komputera (Z–M, Q–P).'}
          </span>
        </div>

        <p className="midi-sheet__disclaimer">
          Nazwy marek instrumentów (np. Casio) służą wyłącznie wskazaniu kompatybilności MIDI i należą do ich właścicieli.
        </p>
      </div>
    </dialog>
  );
}
