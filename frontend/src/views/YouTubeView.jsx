/**
 * Screen 04: Zero-Purple Calm YouTube, Audio & Local MIDI Importer nested under Repertuar IA
 * (1:1 Piano Studio Atelier v2).
 *
 * - Store Edition (`IS_STORE_BUILD === true`): 100% client-side MIDI & user-owned audio
 *   importer only (`midiParser.js` + `audioTranscriber.js`). Zero YouTube UI, zero desktop
 *   `start.bat` bridge copy, and zero `probeBackendHealth()` calls (tree-shaken by Vite!).
 * - Default Web / GitHub Pages build (`IS_STORE_BUILD === false`): full YouTube, local
 *   Basic Pitch ONNX backend bridge, and in-browser MIDI/audio conversion untouched.
 */

import React, { useState, useEffect, useRef } from 'react';
import { formatTime } from '../utils/musicTheory.js';
import { parseMidiArrayBuffer, rearrangeLocalSong } from '../midi/midiParser.js';
import { transcribeAudioFileInBrowser } from '../midi/audioTranscriber.js';
import { downloadSongAsCasioMidi } from '../midi/midiWriter.js';
import { IS_STORE_BUILD } from '../data/storeEdition.js';
import {
  DEFAULT_LOCAL_BACKEND_URL,
  buildApiUrl,
  loadSavedBackendUrl,
  parseApiJson,
  saveBackendUrl,
} from '../utils/apiClient.js';

const AUDIO_EXTENSIONS = ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.webm', '.aac', '.opus'];
const MIDI_EXTENSIONS = ['.mid', '.midi', '.rmi'];

function StoreMidiImporterView({
  localMidis = [],
  onAddLocalMidi,
  onUpdateLocalMidi,
  onPlaySong,
  onDeleteSong,
  onBackToCatalog,
}) {
  const [difficulty, setDifficulty] = useState('medium');
  const [fit61Keys, setFit61Keys] = useState(true);
  const [startSec, setStartSec] = useState('0');
  const [endSec, setEndSec] = useState('90');
  const [job, setJob] = useState(null);
  const [formError, setFormError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileRef = useRef(null);

  const handleLocalDiskFile = async (file) => {
    if (!file) return;
    setFormError('');
    const lower = file.name.toLowerCase();

    if (MIDI_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      try {
        setUploading(true);
        setJob({ status: 'running', progress: 45, message: `Wczytywanie pliku MIDI ${file.name}…` });
        const buf = await file.arrayBuffer();
        const parsed = parseMidiArrayBuffer(buf, file.name, {
          fitTo61: fit61Keys,
          difficulty,
        });
        setJob({
          status: 'done',
          progress: 100,
          message: `Gotowe! Wczytano ${parsed.notes.length} nut (${parsed.bpm} BPM).`,
          song: parsed,
        });
        onAddLocalMidi?.(parsed);
        onPlaySong?.(parsed);
      } catch (err) {
        setJob(null);
        setFormError(err?.message || 'Nie udało się wczytać pliku MIDI.');
      } finally {
        setUploading(false);
      }
      return;
    }

    if (!AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      setFormError(
        'Nieobsługiwany format pliku. Wybierz plik MIDI (.mid, .midi) lub audio (.mp3, .wav, .m4a, .ogg, .flac).'
      );
      return;
    }

    const parsedStart = Math.max(0, Number(startSec) || 0);
    const parsedEnd = endSec.trim() ? Number(endSec) : null;
    if (parsedEnd !== null && parsedEnd <= parsedStart + 2) {
      setFormError('Koniec fragmentu musi być co najmniej 3 sekundy późniejszy niż początek.');
      return;
    }

    setUploading(true);
    setJob({ status: 'running', progress: 10, message: `Dekodowanie pliku audio ${file.name} lokalnie…` });
    try {
      const song = await transcribeAudioFileInBrowser(file, {
        difficulty,
        fit61: fit61Keys,
        startSec: parsedStart,
        endSec: parsedEnd,
        onProgress: (frac, message) => {
          setJob({ status: 'running', progress: Math.round(frac * 100), message });
        },
      });
      setJob({
        status: 'done',
        progress: 100,
        message: `Gotowe! Rozpoznano ${song.notes.length} nut (${song.bpm} BPM) — gotowe do gry!`,
        song,
      });
      onAddLocalMidi?.(song);
    } catch (err) {
      setJob(null);
      setFormError(err?.message || 'Nie udało się przekonwertować pliku audio na urządzeniu.');
    } finally {
      setUploading(false);
    }
  };

  const handleQuickRearrangeAndPlay = (song, nextPreset) => {
    const updated = rearrangeLocalSong(song, nextPreset);
    onUpdateLocalMidi?.(updated);
    onPlaySong?.(updated);
  };

  const savedAll = [...localMidis];
  const jobPct = job ? Math.max(0, Math.min(100, Math.round(job.progress || 0))) : 0;
  const activeStep = jobPct >= 88 ? 4 : jobPct >= 50 ? 3 : jobPct >= 25 ? 2 : job ? 1 : 0;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="breadcrumb">Repertuar / Import MIDI</div>
          <h1 className="page-title">Importuj własny plik MIDI lub audio (.mid, .mp3, .wav)</h1>
        </div>
        <button type="button" className="btn btn--sm" onClick={onBackToCatalog}>
          Wróć do katalogu
        </button>
      </div>

      <div className="import-grid">
        <div className="import-left">
          <div
            className="local-drop-row"
            style={
              dragActive
                ? {
                    borderColor: 'var(--at-brass)',
                    background: 'color-mix(in oklab, var(--at-brass) 10%, transparent)',
                  }
                : undefined
            }
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const f = e.dataTransfer?.files?.[0];
              if (f) handleLocalDiskFile(f);
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--at-ivory)' }}>
                Wczytaj własny plik MIDI lub nagranie audio
              </div>
              <div style={{ fontSize: 13, color: 'var(--at-felt)', marginTop: 2 }}>
                Obsługiwane formaty: .mid, .midi, .mp3, .wav, .m4a, .ogg, .flac. Analiza działa lokalnie na urządzeniu, bez wysyłania plików na serwer.
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".mid,.midi,.rmi,.mp3,.wav,.ogg,.m4a,.flac,.aac,.opus"
              className="visually-hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleLocalDiskFile(f);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              className="btn btn--primary"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
            >
              {uploading ? 'Przetwarzanie…' : 'Wybierz plik'}
            </button>
          </div>

          {formError && <span className="field-help field-help--error">{formError}</span>}

          <div className="import-settings-row">
            <div className="field-group">
              <span className="field-label field-label--sub">Gęstość aranżacji</span>
              <div className="seg-group seg-group--walnut" role="group" aria-label="Gęstość aranżacji">
                {[
                  ['easy', 'Łatwy'],
                  ['medium', 'Średni (obie ręce)'],
                  ['full', 'Pełny'],
                ].map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className="seg-btn"
                    aria-pressed={difficulty === val}
                    onClick={() => setDifficulty(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="trim-pair">
              <div className="field-group">
                <label className="field-label field-label--sub" htmlFor="trim-start">
                  Początek (s)
                </label>
                <input
                  id="trim-start"
                  type="number"
                  min={0}
                  className="input trim-input"
                  value={startSec}
                  onChange={(e) => setStartSec(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label field-label--sub" htmlFor="trim-end">
                  Koniec (s)
                </label>
                <input
                  id="trim-end"
                  type="number"
                  min={5}
                  className="input trim-input"
                  placeholder="90"
                  value={endSec}
                  onChange={(e) => setEndSec(e.target.value)}
                />
              </div>
            </div>

            <div className="fit61-row">
              <button
                type="button"
                role="switch"
                aria-checked={fit61Keys}
                className="toggle-switch"
                onClick={() => setFit61Keys((v) => !v)}
              >
                <span className="toggle-switch__knob" aria-hidden="true" />
              </button>
              <span>Zakres 61 klawiszy</span>
            </div>
          </div>

          <div className="job-well" role="status" aria-live="polite">
            <div className="job-well__head">
              <span>
                {job
                  ? job.message
                  : 'Lokalny importer MIDI i audio (.mid, .mp3, .wav) — gotowy do pracy'}
              </span>
              <span className="mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--at-brass)' }}>
                {job ? `${jobPct}%` : 'Gotowy'}
              </span>
            </div>
            <div className="meter-track">
              <div
                className="meter-fill"
                style={{ transform: `scaleX(${job ? Math.max(0.03, jobPct / 100) : 0})` }}
              />
            </div>
            <div className="job-steps">
              {[
                [1, '1. Wczytanie pliku'],
                [2, '2. Dekodowanie MIDI / audio'],
                [3, '3. Rozpoznawanie nut'],
                [4, '4. Podział na 2 ręce'],
              ].map(([idx, lbl]) => (
                <span
                  key={idx}
                  className={
                    activeStep > idx
                      ? 'job-step--done'
                      : activeStep === idx
                      ? 'job-step--active'
                      : ''
                  }
                >
                  {lbl}
                  {activeStep > idx ? ' (gotowe)' : ''}
                </span>
              ))}
            </div>
            {job?.status === 'done' && job.song && (
              <div style={{ display: 'flex', gap: 12, marginTop: 4, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn--primary btn--sm" onClick={() => onPlaySong?.(job.song)}>
                  Zagraj w Studio
                </button>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => downloadSongAsCasioMidi(job.song)}
                >
                  Eksportuj .mid
                </button>
              </div>
            )}
          </div>
        </div>

        <aside className="saved-well" aria-label="Zaimportowane utwory">
          <div className="saved-well__head">
            <h2 className="saved-well__title">Twoje pliki MIDI i audio</h2>
            <span style={{ fontSize: 13, color: 'var(--at-muted)' }}>
              {savedAll.length} zapisane lokalnie
            </span>
          </div>

          <hr className="hrule" />

          {savedAll.length === 0 ? (
            <div style={{ fontSize: 13, color: 'var(--at-felt)', lineHeight: 1.5 }}>
              Wybierz własny plik .mid, .mp3 lub .wav po lewej stronie. Rozpoznany utwór zapisze się na urządzeniu z podziałem na prawą i lewą rękę oraz gotowym palcowaniem.
            </div>
          ) : (
            savedAll.map((s) => (
              <div key={s.id} className="saved-song">
                <div className="saved-song__top">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--at-ivory)' }}>{s.title}</div>
                    <div className="saved-song__meta">
                      <span className="mono">{s.bpm} BPM</span>
                      <span className="mono">{formatTime(s.duration)}</span>
                      <span>{s.notes?.length || 0} nut</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => onPlaySong?.(s)}
                  >
                    Zagraj
                  </button>
                </div>
                <div className="saved-song__bot">
                  <div className="preset-links">
                    <span>Aranżacja:</span>
                    {[
                      ['easy', 'Łatwy'],
                      ['medium', 'Średni'],
                      ['full', 'Pełny'],
                    ].map(([preset, lbl], idx) => (
                      <React.Fragment key={preset}>
                        {idx > 0 && <span>/</span>}
                        <button
                          type="button"
                          className={`preset-link ${(s.arrangementPreset || 'medium') === preset ? 'preset-link--on' : ''}`}
                          onClick={() => handleQuickRearrangeAndPlay(s, preset)}
                        >
                          {lbl}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>

                  <div style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      style={{ padding: 0, fontSize: 12, fontWeight: 600, color: 'var(--at-brass)' }}
                      onClick={() => downloadSongAsCasioMidi(s)}
                    >
                      Pobierz .mid
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      style={{ padding: 0, fontSize: 12, color: 'var(--at-muted)' }}
                      onClick={() => onDeleteSong?.(s)}
                    >
                      Usuń
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </aside>
      </div>
    </>
  );
}

function WebYouTubeImporterView({
  backendHealth,
  customSongs = [],
  localMidis = [],
  onSongCreated,
  onAddLocalMidi,
  onUpdateLocalMidi,
  onPlaySong,
  onDeleteSong,
  onRefreshLibrary,
  onBackToCatalog,
}) {
  const [url, setUrl] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState('');

  const [difficulty, setDifficulty] = useState('medium');
  const [fit61Keys, setFit61Keys] = useState(true);
  const [startSec, setStartSec] = useState('0');
  const [endSec, setEndSec] = useState('90');

  const [job, setJob] = useState(null);
  const [formError, setFormError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const [checkingServer, setCheckingServer] = useState(false);
  const [showServerConfig, setShowServerConfig] = useState(false);
  const [serverUrlInput, setServerUrlInput] = useState(
    () => loadSavedBackendUrl() || DEFAULT_LOCAL_BACKEND_URL
  );

  const pollRef = useRef(null);
  const fileRef = useRef(null);

  const backendReady = Boolean(backendHealth?.ok);
  const apiBase = backendReady ? backendHealth?.baseUrl || '' : '';

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  const handleReconnectServer = async (explicitUrl = null) => {
    setCheckingServer(true);
    setFormError('');
    setSearchError('');
    try {
      const target = explicitUrl !== null ? saveBackendUrl(explicitUrl) : null;
      const health = await onRefreshLibrary?.(target);
      if (health?.ok) {
        setShowServerConfig(false);
      } else if (explicitUrl !== null) {
        setFormError(
          `Nie udało się połączyć z serwerem (${target || DEFAULT_LOCAL_BACKEND_URL}). Upewnij się, że okno start.bat jest uruchomione.`
        );
      }
    } finally {
      setCheckingServer(false);
    }
  };

  const startPollingJob = (jobId, base) => {
    if (pollRef.current) clearInterval(pollRef.current);
    const poll = async () => {
      try {
        const res = await fetch(buildApiUrl(base, `/api/jobs/${encodeURIComponent(jobId)}`));
        const data = await parseApiJson(res, 'Utracono połączenie z zadaniem konwersji.');
        setJob(data);
        if (data.status === 'done') {
          clearInterval(pollRef.current);
          pollRef.current = null;
          setUploading(false);
          if (data.song) onSongCreated?.(data.song);
          onRefreshLibrary?.();
        } else if (data.status === 'error') {
          clearInterval(pollRef.current);
          pollRef.current = null;
          setUploading(false);
        }
      } catch (err) {
        clearInterval(pollRef.current);
        pollRef.current = null;
        setUploading(false);
        setJob({ status: 'error', progress: 0, message: err.message });
      }
    };
    poll();
    pollRef.current = setInterval(poll, 750);
  };

  const handleConvertYouTube = async (e) => {
    e.preventDefault();
    setFormError('');
    const trimmed = url.trim();
    if (!trimmed || !/^https?:\/\//i.test(trimmed)) {
      setFormError('Wklej pełny link z YouTube zaczynający się od https://youtube.com lub https://youtu.be.');
      return;
    }

    const parsedStart = Math.max(0, Number(startSec) || 0);
    const parsedEnd = endSec.trim() ? Number(endSec) : null;
    if (parsedEnd !== null && parsedEnd <= parsedStart + 2) {
      setFormError('Koniec fragmentu musi być co najmniej 3 sekundy późniejszy niż początek.');
      return;
    }

    // Re-check local server once automatically if currently offline (e.g. user just launched start.bat)
    let activeBase = apiBase;
    if (!backendReady) {
      setUploading(true);
      setJob({ status: 'queued', progress: 8, message: 'Łączenie z lokalnym serwerem konwersji YouTube…' });
      const fresh = await onRefreshLibrary?.();
      if (!fresh?.ok) {
        setUploading(false);
        setJob(null);
        setFormError(
          'Konwersja bezpośrednio z linku YouTube wymaga uruchomionego lokalnego serwera (kliknij start.bat w folderze projektu i spróbuj ponownie). Pliki .mid oraz audio .mp3/.wav/.m4a/.flac możesz konwertować od razu poniżej bez serwera!'
        );
        return;
      }
      activeBase = fresh.baseUrl || '';
    }

    setUploading(true);
    setJob({ status: 'queued', progress: 12, message: 'Transkrypcja polifoniczna Basic Pitch ONNX — krok 1 z 4' });

    try {
      const res = await fetch(buildApiUrl(activeBase, '/api/transcribe/youtube'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: trimmed,
          difficulty,
          start_sec: parsedStart,
          end_sec: parsedEnd,
          fit_61_keys: fit61Keys,
        }),
      });
      const data = await parseApiJson(res, 'Nie udało się rozpocząć konwersji YouTube.');
      startPollingJob(data.jobId, activeBase);
    } catch (err) {
      setUploading(false);
      setJob(null);
      setFormError(err.message || 'Brak połączenia z lokalnym serwerem Python (port 8765).');
    }
  };

  const handleLocalDiskFile = async (file) => {
    if (!file) return;
    setFormError('');
    const lower = file.name.toLowerCase();

    // 1. Local .mid / .midi / .rmi files: 100% client-side, instant, works everywhere
    if (MIDI_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      try {
        setUploading(true);
        setJob({ status: 'running', progress: 45, message: `Wczytywanie pliku MIDI ${file.name}…` });
        const buf = await file.arrayBuffer();
        const parsed = parseMidiArrayBuffer(buf, file.name, {
          fitTo61: fit61Keys,
          difficulty,
        });
        setJob({
          status: 'done',
          progress: 100,
          message: `Gotowe! Wczytano ${parsed.notes.length} nut (${parsed.bpm} BPM).`,
          song: parsed,
        });
        onAddLocalMidi?.(parsed);
        onPlaySong?.(parsed);
      } catch (err) {
        setJob(null);
        setFormError(err?.message || 'Nie udało się wczytać pliku MIDI.');
      } finally {
        setUploading(false);
      }
      return;
    }

    if (!AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      setFormError('Nieobsługiwany format pliku. Wybierz plik MIDI (.mid, .midi) lub audio (.mp3, .wav, .m4a, .ogg, .flac).');
      return;
    }

    const parsedStart = Math.max(0, Number(startSec) || 0);
    const parsedEnd = endSec.trim() ? Number(endSec) : null;
    if (parsedEnd !== null && parsedEnd <= parsedStart + 2) {
      setFormError('Koniec fragmentu musi być co najmniej 3 sekundy późniejszy niż początek.');
      return;
    }

    // 2. Audio files: use local Basic Pitch ONNX backend if connected, otherwise transcribe 100% in browser!
    if (backendReady) {
      setUploading(true);
      setJob({ status: 'queued', progress: 15, message: `Przesyłanie pliku ${file.name} do Basic Pitch ONNX…` });
      const fd = new FormData();
      fd.append('file', file);
      fd.append('difficulty', difficulty);
      fd.append('start_sec', String(parsedStart));
      fd.append('end_sec', endSec.trim());
      fd.append('fit_61_keys', String(fit61Keys));

      try {
        const res = await fetch(buildApiUrl(apiBase, '/api/transcribe/upload'), { method: 'POST', body: fd });
        const data = await parseApiJson(res, 'Nie udało się przesłać pliku audio.');
        startPollingJob(data.jobId, apiBase);
        return;
      } catch {
        // Fall through cleanly to client-side browser transcription!
      }
    }

    // 100% in-browser audio-to-piano conversion (works directly on GitHub Pages with zero server!)
    setUploading(true);
    setJob({ status: 'running', progress: 10, message: `Dekodowanie pliku audio ${file.name} w przeglądarce…` });
    try {
      const song = await transcribeAudioFileInBrowser(file, {
        difficulty,
        fit61: fit61Keys,
        startSec: parsedStart,
        endSec: parsedEnd,
        onProgress: (frac, message) => {
          setJob({ status: 'running', progress: Math.round(frac * 100), message });
        },
      });
      setJob({
        status: 'done',
        progress: 100,
        message: `Gotowe! Rozpoznano ${song.notes.length} nut (${song.bpm} BPM) — gotowe do gry!`,
        song,
      });
      onAddLocalMidi?.(song);
    } catch (err) {
      setJob(null);
      setFormError(err?.message || 'Nie udało się przekonwertować pliku audio w przeglądarce.');
    } finally {
      setUploading(false);
    }
  };

  const handleSearchYouTube = async (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q.length < 2) return;
    setSearching(true);
    setSearchError('');
    try {
      let activeBase = apiBase;
      if (!backendReady) {
        const fresh = await onRefreshLibrary?.();
        if (!fresh?.ok) {
          setSearchError(
            'Wyszukiwanie na YouTube wymaga uruchomionego lokalnego serwera (plik start.bat w repozytorium). Po uruchomieniu kliknij „Sprawdź serwer” po prawej.'
          );
          return;
        }
        activeBase = fresh.baseUrl || '';
      }
      const res = await fetch(buildApiUrl(activeBase, `/api/youtube/search?q=${encodeURIComponent(q)}&limit=5`));
      const data = await parseApiJson(res, 'Błąd wyszukiwania na YouTube.');
      setSearchResults(data.results || []);
      if (!data.results?.length) {
        setSearchError('Nie znaleziono nagrań dla podanej frazy.');
      }
    } catch (err) {
      setSearchError(err.message || 'Wyszukiwanie wymaga uruchomionego serwera lokalnego (port 8765).');
    } finally {
      setSearching(false);
    }
  };

  const handleQuickRearrangeAndPlay = async (song, nextPreset) => {
    if (song.source === 'midi') {
      const updated = rearrangeLocalSong(song, nextPreset);
      onUpdateLocalMidi?.(updated);
      onPlaySong?.(updated);
      return;
    }
    try {
      const res = await fetch(
        buildApiUrl(
          apiBase,
          `/api/library/${encodeURIComponent(song.id)}?difficulty=${encodeURIComponent(nextPreset)}&fit_61=${song.fit61 !== false}`
        )
      );
      const updated = await parseApiJson(res, 'Nie udało się przeliczyć aranżacji.');
      onPlaySong?.(updated);
      return;
    } catch {
      // fall back to local rearrangement
    }
    onPlaySong?.(rearrangeLocalSong(song, nextPreset));
  };

  const savedAll = [...customSongs, ...localMidis];
  const jobPct = job ? Math.max(0, Math.min(100, Math.round(job.progress || 0))) : 0;
  const activeStep = jobPct >= 88 ? 4 : jobPct >= 50 ? 3 : jobPct >= 25 ? 2 : job ? 1 : 0;

  return (
    <>
      {/* Calm Header with Breadcrumb & Quiet Back Action (1:1 Screen 04) */}
      <div className="page-head">
        <div>
          <div className="breadcrumb">Repertuar / Dodaj własny utwór</div>
          <h1 className="page-title">Konwersja YouTube, audio i plików MIDI</h1>
        </div>
        <button type="button" className="btn btn--sm" onClick={onBackToCatalog}>
          Wróć do katalogu
        </button>
      </div>

      <div className="import-grid">
        {/* Left Form Column */}
        <div className="import-left">
          {/* Local Audio or MIDI File Row (Prominent & Drag-and-Drop enabled — works 100% on GitHub Pages!) */}
          <div
            className="local-drop-row"
            style={
              dragActive
                ? {
                    borderColor: 'var(--at-brass)',
                    background: 'color-mix(in oklab, var(--at-brass) 10%, transparent)',
                  }
                : undefined
            }
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const f = e.dataTransfer?.files?.[0];
              if (f) handleLocalDiskFile(f);
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--at-ivory)' }}>
                Wczytaj plik MIDI lub audio (działa od razu w przeglądarce!)
              </div>
              <div style={{ fontSize: 13, color: 'var(--at-felt)', marginTop: 2 }}>
                Przeciągnij i upuść tutaj albo wybierz z dysku: .mid, .midi, .mp3, .wav, .m4a, .ogg, .flac (do 60 MB).
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".mid,.midi,.rmi,.mp3,.wav,.ogg,.m4a,.flac,.webm,.aac,.opus"
              className="visually-hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleLocalDiskFile(f);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              className="btn btn--primary"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
            >
              {uploading ? 'Konwertowanie…' : 'Wybierz plik z dysku'}
            </button>
          </div>

          <hr className="hrule" />

          <form onSubmit={handleConvertYouTube} className="import-left" noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="yt-url-input">
                Adres nagrania z YouTube {!backendReady ? '(wymaga lokalnego start.bat)' : ''}
              </label>
              <div className="field-row">
                <input
                  id="yt-url-input"
                  type="url"
                  className="input input--lg"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (formError) setFormError('');
                  }}
                />
                <button
                  type="submit"
                  className={`btn ${backendReady ? 'btn--primary' : ''}`}
                  style={{ height: 42, padding: '0 20px' }}
                  disabled={uploading}
                >
                  {uploading ? 'Przetwarzanie…' : 'Przygotuj utwór'}
                </button>
              </div>
              <span className={`field-help ${formError ? 'field-help--error' : ''}`}>
                {formError ||
                  (backendReady
                    ? 'Połączono z lokalnym silnikiem Basic Pitch ONNX — linki YouTube i pliki audio zostaną rozpoznane na 2 ręce (Casio Ch 3/4).'
                    : 'Na GitHub Pages pliki .mid oraz .mp3/.wav/.m4a/.flac działają bez serwera. Dla linków YouTube uruchom lokalnie start.bat (port 8765).')}
              </span>
            </div>

            <div className="import-settings-row">
              <div className="field-group">
                <span className="field-label field-label--sub">Gęstość aranżacji</span>
                <div className="seg-group seg-group--walnut" role="group" aria-label="Gęstość aranżacji">
                  {[
                    ['easy', 'Łatwy'],
                    ['medium', 'Średni (obie ręce)'],
                    ['full', 'Pełny'],
                  ].map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      className="seg-btn"
                      aria-pressed={difficulty === val}
                      onClick={() => setDifficulty(val)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="trim-pair">
                <div className="field-group">
                  <label className="field-label field-label--sub" htmlFor="trim-start">
                    Początek (s)
                  </label>
                  <input
                    id="trim-start"
                    type="number"
                    min={0}
                    className="input trim-input"
                    value={startSec}
                    onChange={(e) => setStartSec(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label field-label--sub" htmlFor="trim-end">
                    Koniec (s)
                  </label>
                  <input
                    id="trim-end"
                    type="number"
                    min={5}
                    className="input trim-input"
                    placeholder="90"
                    value={endSec}
                    onChange={(e) => setEndSec(e.target.value)}
                  />
                </div>
              </div>

              <div className="fit61-row">
                <button
                  type="button"
                  role="switch"
                  aria-checked={fit61Keys}
                  className="toggle-switch"
                  onClick={() => setFit61Keys((v) => !v)}
                >
                  <span className="toggle-switch__knob" aria-hidden="true" />
                </button>
                <span>Zakres 61 klawiszy</span>
              </div>
            </div>
          </form>

          {/* Calm Linear Progress Well (zero violet!) */}
          <div className="job-well" role="status" aria-live="polite">
            <div className="job-well__head">
              <span>
                {job
                  ? job.message
                  : backendReady
                  ? 'Potok transkrypcji polifonicznej Basic Pitch ONNX — gotowy do pracy'
                  : 'Przeglądarkowy konwerter MIDI i audio (MP3/WAV/M4A/FLAC) — gotowy do pracy'}
              </span>
              <span className="mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--at-brass)' }}>
                {job ? `${jobPct}%` : 'Gotowy'}
              </span>
            </div>
            <div className="meter-track">
              <div
                className="meter-fill"
                style={{ transform: `scaleX(${job ? Math.max(0.03, jobPct / 100) : 0})` }}
              />
            </div>
            <div className="job-steps">
              {[
                [1, '1. Wczytanie źródła'],
                [2, '2. Dekodowanie audio/MIDI'],
                [3, '3. Rozpoznawanie nut'],
                [4, '4. Aranżacja na 2 ręce'],
              ].map(([idx, lbl]) => (
                <span
                  key={idx}
                  className={
                    activeStep > idx
                      ? 'job-step--done'
                      : activeStep === idx
                      ? 'job-step--active'
                      : ''
                  }
                >
                  {lbl}
                  {activeStep > idx ? ' (gotowe)' : ''}
                </span>
              ))}
            </div>
            {job?.status === 'done' && job.song && (
              <div style={{ display: 'flex', gap: 12, marginTop: 4, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn--primary btn--sm" onClick={() => onPlaySong?.(job.song)}>
                  Zagraj w Studio
                </button>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={() => downloadSongAsCasioMidi(job.song)}
                >
                  Pobierz .mid (Casio Ch 3/4)
                </button>
              </div>
            )}
          </div>

          <hr className="hrule" />

          {/* Quick YouTube Search */}
          <div className="field-group" style={{ gap: 12 }}>
            <form onSubmit={handleSearchYouTube} className="field-row">
              <input
                type="search"
                className="input"
                aria-label="Wyszukaj nagranie fortepianowe na YouTube"
                placeholder="Wyszukaj nagranie fortepianowe na YouTube: Interstellar piano…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="btn"
                disabled={searching || searchQuery.trim().length < 2}
              >
                {searching ? 'Szukam…' : 'Szukaj'}
              </button>
            </form>
            {searchError && <span className="field-help field-help--error">{searchError}</span>}

            {searchResults.length > 0 && (
              <div className="yt-search-list">
                {searchResults.map((item) => (
                  <div key={item.id || item.url} className="yt-search-item">
                    <div style={{ minWidth: 0 }}>
                      <div className="song-title-cell">{item.title}</div>
                      <div className="song-artist-cell">
                        {item.channel}
                        {item.duration ? `, czas ${formatTime(item.duration)}` : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn--brass-link"
                      onClick={() => {
                        setUrl(item.url);
                        setFormError('');
                      }}
                    >
                      Użyj tego nagrania
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Recessed Walnut Saved Songs Column (1:1 Screen 04) */}
        <aside className="saved-well" aria-label="Przygotowane utwory">
          <div className="saved-well__head">
            <h2 className="saved-well__title">Przygotowane utwory</h2>
            <span style={{ fontSize: 13, color: 'var(--at-muted)' }}>
              {savedAll.length} zapisane lokalnie
            </span>
          </div>

          <hr className="hrule" />

          {savedAll.length === 0 ? (
            <>
              <div style={{ fontSize: 13, color: 'var(--at-felt)', lineHeight: 1.5 }}>
                Wrzuć plik .mid albo .mp3/.wav/.m4a po lewej stronie (działa w 100% w przeglądarce) lub wklej link z
                YouTube przy uruchomionym start.bat. Przygotowane utwory pojawią się tutaj gotowe do gry na 61
                klawiszach Casio LK-280.
              </div>
              <hr className="hrule" />
            </>
          ) : (
            savedAll.map((s) => {
              const isBackend = s.source === 'youtube' || s.source === 'upload';
              return (
                <div key={s.id} className="saved-song">
                  <div className="saved-song__top">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--at-ivory)' }}>{s.title}</div>
                      <div className="saved-song__meta">
                        <span className="mono">{s.bpm} BPM</span>
                        <span className="mono">{formatTime(s.duration)}</span>
                        <span>{s.notes?.length || 0} nut</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn--sm"
                      onClick={() => onPlaySong?.(s)}
                    >
                      Zagraj
                    </button>
                  </div>
                  <div className="saved-song__bot">
                    <div className="preset-links">
                      <span>Aranżacja:</span>
                      {[
                        ['easy', 'Łatwy'],
                        ['medium', 'Średni'],
                        ['full', 'Pełny'],
                      ].map(([preset, lbl], idx) => (
                        <React.Fragment key={preset}>
                          {idx > 0 && <span>/</span>}
                          <button
                            type="button"
                            className={`preset-link ${(s.arrangementPreset || 'medium') === preset ? 'preset-link--on' : ''}`}
                            onClick={() => handleQuickRearrangeAndPlay(s, preset)}
                          >
                            {lbl}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>

                    <div style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
                      {isBackend ? (
                        <a
                          href={buildApiUrl(
                            apiBase,
                            `/api/library/${encodeURIComponent(s.id)}/midi?difficulty=${encodeURIComponent(s.arrangementPreset || 'medium')}`
                          )}
                          download
                          style={{ fontSize: 12, fontWeight: 600, color: 'var(--at-brass)' }}
                        >
                          Pobierz .mid
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="btn btn--ghost"
                          style={{ padding: 0, fontSize: 12, fontWeight: 600, color: 'var(--at-brass)' }}
                          onClick={() => downloadSongAsCasioMidi(s)}
                        >
                          Pobierz .mid
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn--ghost"
                        style={{ padding: 0, fontSize: 12, color: 'var(--at-muted)' }}
                        onClick={() => onDeleteSong?.(s)}
                      >
                        Usuń
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          <div className="backend-health-line" style={{ flexWrap: 'wrap', gap: 8 }}>
            <span className={`status-dot ${backendReady ? 'status-dot--sage' : ''}`} aria-hidden="true" />
            <span style={{ flex: '1 1 200px' }}>
              {backendReady
                ? `Serwer YouTube AI (${apiBase || 'localhost:8765'}): Basic Pitch, yt-dlp i ffmpeg gotowe.`
                : 'Tryb przeglądarkowy: pliki .mid oraz .mp3/.wav/.m4a/.flac działają bez serwera. Dla linków YouTube uruchom start.bat.'}
            </span>
            <div style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn--sm"
                disabled={checkingServer}
                onClick={() => handleReconnectServer(null)}
              >
                {checkingServer ? 'Sprawdzam…' : 'Sprawdź serwer'}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                style={{ padding: '4px 6px', fontSize: 12 }}
                onClick={() => setShowServerConfig((v) => !v)}
              >
                Adres
              </button>
            </div>
          </div>

          {showServerConfig && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleReconnectServer(serverUrlInput);
              }}
              className="field-row"
              style={{ marginTop: 6 }}
            >
              <input
                type="url"
                className="input"
                aria-label="Adres serwera konwersji YouTube"
                placeholder="http://127.0.0.1:8765"
                value={serverUrlInput}
                onChange={(e) => setServerUrlInput(e.target.value)}
              />
              <button type="submit" className="btn btn--sm" disabled={checkingServer}>
                Połącz
              </button>
            </form>
          )}
        </aside>
      </div>
    </>
  );
}

export default function YouTubeView(props) {
  if (IS_STORE_BUILD) {
    return <StoreMidiImporterView {...props} />;
  }
  return <WebYouTubeImporterView {...props} />;
}
