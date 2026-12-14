/**
 * Native <dialog> for configuring Casio LK-280 USB MIDI & Physical LED Key Lighting.
 */

import React, { useEffect, useRef, useState } from 'react';
import { Usb, Sparkles, X, VolumeX, Radio, RefreshCw } from 'lucide-react';
import { casioMidi } from '../midi/casioMidi.js';
import { pianoSynth } from '../audio/pianoSynth.js';
import { midiToNoteName } from '../utils/musicTheory.js';

export default function MidiModal({
  open,
  onClose,
  midiState,
  synthMuted,
  onToggleSynthMuted,
  notation,
}) {
  const dialogRef = useRef(null);
  const [testingLed, setTestingLed] = useState(false);
  const [testNoteLabel, setTestNoteLabel] = useState('');

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const settings = midiState.settings;

  const handleTestLeds = async () => {
    if (testingLed || !midiState.activeOutputId) return;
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
      <div className="midi-dialog__head">
        <h2 id="midi-dialog-title">Konfiguracja Casio LK-280 (USB MIDI)</h2>
        <button
          type="button"
          className="btn btn--quiet btn--icon"
          onClick={onClose}
          aria-label="Zamknij konfigurację MIDI"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="midi-dialog__body">
        {!midiState.supported ? (
          <div className="status-banner status-banner--error" role="alert">
            <span>
              Ta przeglądarka nie obsługuje Web MIDI API. Aby podłączyć Casio LK-280 przez USB i zapalać klawisze,
              otwórz stronę w Google Chrome, Microsoft Edge lub Operze.
            </span>
          </div>
        ) : midiState.errorMessage ? (
          <div className="status-banner status-banner--error" role="alert">
            <span>{midiState.errorMessage}</span>
          </div>
        ) : midiState.isConnected ? (
          <div className="status-banner status-banner--ok" role="status">
            <Usb size={18} aria-hidden="true" />
            <span>
              Połączono: <strong>{midiState.connectedName}</strong>
              {midiState.isCasio ? ' (wykryto sprzęt Casio)' : ''}
            </span>
          </div>
        ) : (
          <div className="status-banner" role="status">
            <Radio size={18} aria-hidden="true" />
            <span>
              {midiState.permissionState === 'granted'
                ? 'Nie wykryto podłączonego keyboardu USB MIDI. Podłącz kabel USB i włącz Casio LK-280.'
                : 'Kliknij przycisk poniżej, aby zezwolić przeglądarce na komunikację z Casio LK-280.'}
            </span>
          </div>
        )}

        <div className="transport-group">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              pianoSynth.unlock();
              casioMidi.connect();
            }}
            disabled={!midiState.supported}
          >
            <RefreshCw size={16} aria-hidden="true" />
            {midiState.permissionState === 'granted' ? 'Odśwież porty USB MIDI' : 'Połącz Casio LK-280 przez USB'}
          </button>

          <button
            type="button"
            className="btn"
            onClick={handleTestLeds}
            disabled={!midiState.activeOutputId || testingLed}
            aria-busy={testingLed}
          >
            <Sparkles size={16} aria-hidden="true" />
            {testingLed ? testNoteLabel || 'Testowanie…' : 'Testuj diody LED'}
          </button>

          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => casioMidi.allLightsOff()}
            disabled={!midiState.activeOutputId}
          >
            <VolumeX size={16} aria-hidden="true" />
            Zgaś diody
          </button>
        </div>

        <div className="midi-dialog__grid">
          <div className="field">
            <label className="field__label" htmlFor="midi-in-select">
              Wejście MIDI (gra z klawiszy)
            </label>
            <select
              id="midi-in-select"
              className="select"
              value={midiState.activeInputId}
              onChange={(e) => casioMidi.selectInput(e.target.value)}
              disabled={midiState.inputs.length === 0}
            >
              {midiState.inputs.length === 0 ? (
                <option value="">Brak wykrytych wejść</option>
              ) : (
                midiState.inputs.map((inp) => (
                  <option key={inp.id} value={inp.id}>
                    {inp.name}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="field">
            <label className="field__label" htmlFor="midi-out-select">
              Wyjście MIDI (podświetlanie diod LED)
            </label>
            <select
              id="midi-out-select"
              className="select"
              value={midiState.activeOutputId}
              onChange={(e) => casioMidi.selectOutput(e.target.value)}
              disabled={midiState.outputs.length === 0}
            >
              {midiState.outputs.length === 0 ? (
                <option value="">Brak wykrytych wyjść</option>
              ) : (
                midiState.outputs.map((out) => (
                  <option key={out.id} value={out.id}>
                    {out.name}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="casio-preset-select">
            Profil kanałów podświetlania klawiszy (Navigate Channels)
          </label>
          <select
            id="casio-preset-select"
            className="select"
            value={settings.preset}
            onChange={(e) => casioMidi.updateSettings({ preset: e.target.value })}
          >
            <option value="casio_lk280">Casio LK-280 zalecany (Lewa Ch 3, Prawa Ch 4)</option>
            <option value="channel_1">Kanał 1 (wszystkie diody na jednym kanale)</option>
            <option value="custom">Własne kanały (wybór ręczny 1 do 16)</option>
          </select>
          <span className="field__help">
            Fabrycznie Casio LK-280 zapala diody prawej ręki na kanale 4 i lewej na kanale 3.
          </span>
        </div>

        {settings.preset === 'custom' && (
          <div className="midi-dialog__grid">
            <div className="field">
              <label className="field__label" htmlFor="ch-left">
                Kanał lewej ręki (1 do 16)
              </label>
              <input
                id="ch-left"
                type="number"
                min={1}
                max={16}
                className="input mono"
                value={settings.leftChannel}
                onChange={(e) => casioMidi.updateSettings({ leftChannel: Number(e.target.value) || 3 })}
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ch-right">
                Kanał prawej ręki (1 do 16)
              </label>
              <input
                id="ch-right"
                type="number"
                min={1}
                max={16}
                className="input mono"
                value={settings.rightChannel}
                onChange={(e) => casioMidi.updateSettings({ rightChannel: Number(e.target.value) || 4 })}
              />
            </div>
          </div>
        )}

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.keyLightingEnabled}
            onChange={(e) => casioMidi.updateSettings({ keyLightingEnabled: e.target.checked })}
          />
          <span>Zapalaj fizyczne diody LED klawiszy na Casio LK-280</span>
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.silentLights}
            onChange={(e) => casioMidi.updateSettings({ silentLights: e.target.checked })}
          />
          <span>
            Ciche diody (CC7=0 na kanałach 3 i 4; jeśli diody na Casio rzadziej świecą, zostaw wyłączone i ścisz
            pokrętło Volume na klawiaturze)
          </span>
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.sendAudioToCasio}
            onChange={(e) => casioMidi.updateSettings({ sendAudioToCasio: e.target.checked })}
          />
          <span>Odtwarzaj dźwięk demonstracyjny i akompaniament przez głośniki Casio (Kanał 1)</span>
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={synthMuted}
            onChange={(e) => onToggleSynthMuted(e.target.checked)}
          />
          <span>Wycisz syntezator w przeglądarce (używaj wyłącznie wbudowanego brzmienia Casio)</span>
        </label>

        <div className="field">
          <label className="field__label" htmlFor="lookahead-range">
            Wyprzedzenie podświetlania w trybie rytmicznym: <span className="mono">{settings.lookaheadMs} ms</span>
          </label>
          <input
            id="lookahead-range"
            type="range"
            min={0}
            max={250}
            step={25}
            className="range-input"
            value={settings.lookaheadMs}
            onChange={(e) => casioMidi.updateSettings({ lookaheadMs: Number(e.target.value) })}
          />
        </div>

        <ol className="midi-dialog__steps">
          <li>Podłącz kabel USB-B (drukarkowy) z gniazda USB-HOST Casio LK-280 do komputera i włącz klawiaturę.</li>
          <li>Upewnij się, że na panelu Casio LK-280 włączona jest funkcja podświetlania klawiszy (przycisk KEY LIGHTING).</li>
          <li>Jeśli wolisz brzmienie fortepianu z przeglądarki bez podwójnego dźwięku, wyłącz Local Control w menu FUNCTION na Casio lub ścisz pokrętło Volume na klawiaturze.</li>
        </ol>
      </div>

      <div className="midi-dialog__foot">
        <span className="song-cell-sub">
          Możesz też ćwiczyć bez kabla myszką lub klawiaturą komputera (klawisze Z do M oraz Q do P).
        </span>
        <button type="button" className="btn" onClick={onClose}>
          Gotowe
        </button>
      </div>
    </dialog>
  );
}
