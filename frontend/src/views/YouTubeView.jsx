/**
 * Screen 04: Zero-Purple Calm YouTube, Audio & Local MIDI Importer nested under Repertuar IA
 * (1:1 Piano Studio Atelier v2).
 */

import React, { useState, useEffect, useRef } from 'react';
import { formatTime } from '../utils/musicTheory.js';
import { parseMidiArrayBuffer } from '../midi/midiParser.js';

export default function YouTubeView({
  backendHealth,
  customSongs = [],
  localMidis = [],
  onSongCreated,
  onAddLocalMidi,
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

  const pollRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  const startPollingJob = (jobId) => {
    if (pollRef.current) clearInterval(pollRef.current);
    const poll = async () => {
      try {
        const res = await fetch(`/api/jobs/${encodeURIComponent(jobId)}`);
        if (!res.ok) throw new Error('Utracono połączenie z zadaniem konwersji.');
        const data = await res.json();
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

    setUploading(true);
    setJob({ status: 'queued', progress: 12, message: 'Transkrypcja polifoniczna Basic Pitch ONNX — krok 1 z 4' });

    try {
      const res = await fetch('/api/transcribe/youtube', {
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
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Nie udało się rozpocząć konwersji YouTube.');
      startPollingJob(data.jobId);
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
    // Local .mid / .midi files are parsed 100% client-side without requiring the Python server!
    if (lower.endsWith('.mid') || lower.endsWith('.midi')) {
      try {
        const buf = await file.arrayBuffer();
        const parsed = parseMidiArrayBuffer(buf, file.name, { fitTo61: fit61Keys });
        onAddLocalMidi?.(parsed);
        onPlaySong?.(parsed);
      } catch (err) {
        setFormError(err?.message || 'Nie udało się wczytać pliku MIDI.');
      }
      return;
    }

    // Audio files go to the local Basic Pitch ONNX backend
    setUploading(true);
    setJob({ status: 'queued', progress: 15, message: `Przesyłanie pliku ${file.name}…` });
    const fd = new FormData();
    fd.append('file', file);
    fd.append('difficulty', difficulty);
    fd.append('start_sec', String(Math.max(0, Number(startSec) || 0)));
    fd.append('end_sec', endSec.trim());
    fd.append('fit_61_keys', String(fit61Keys));

    try {
      const res = await fetch('/api/transcribe/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Nie udało się przesłać pliku audio.');
      startPollingJob(data.jobId);
    } catch (err) {
      setUploading(false);
      setJob(null);
      setFormError(err.message || 'Konwersja plików audio wymaga lokalnego serwera Python (port 8765).');
    }
  };

  const handleSearchYouTube = async (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q.length < 2) return;
    setSearching(true);
    setSearchError('');
    try {
      const res = await fetch(`/api/youtube/search?q=${encodeURIComponent(q)}&limit=5`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Błąd wyszukiwania na YouTube.');
      setSearchResults(data.results || []);
    } catch (err) {
      setSearchError(err.message || 'Wyszukiwanie wymaga uruchomionego serwera lokalnego (port 8765).');
    } finally {
      setSearching(false);
    }
  };

  const handleQuickRearrangeAndPlay = async (song, nextPreset) => {
    if (song.source === 'midi') {
      onPlaySong?.(song);
      return;
    }
    try {
      const res = await fetch(
        `/api/library/${encodeURIComponent(song.id)}?difficulty=${encodeURIComponent(nextPreset)}&fit_61=${song.fit61 !== false}`
      );
      if (res.ok) {
        onPlaySong?.(await res.json());
        return;
      }
    } catch {
      // fall back
    }
    onPlaySong?.(song);
  };

  const backendReady = Boolean(backendHealth?.ok);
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
          <form onSubmit={handleConvertYouTube} className="import-left" noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="yt-url-input">
                Adres nagrania z YouTube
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
                  className="btn btn--primary"
                  style={{ height: 42, padding: '0 20px' }}
                  disabled={uploading}
                >
                  {uploading ? 'Przetwarzanie…' : 'Przygotuj utwór'}
                </button>
              </div>
              <span className={`field-help ${formError ? 'field-help--error' : ''}`}>
                {formError ||
                  'Lokalny silnik Basic Pitch ONNX rozpozna nuty i rozdzieli ręce na kanały 3 i 4 klawiatury Casio LK-280.'}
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
                  : 'Potok transkrypcji polifonicznej Basic Pitch ONNX — gotowy do pracy'}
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
                [1, '1. Pobieranie audio'],
                [2, '2. Konwersja WAV'],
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
              <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                <button type="button" className="btn btn--sm" onClick={() => onPlaySong?.(job.song)}>
                  Zagraj w Studio
                </button>
              </div>
            )}
          </div>

          <hr className="hrule" />

          {/* Local Audio or MIDI File Row */}
          <div className="local-drop-row">
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--at-ivory)' }}>
                Masz własny plik audio lub MIDI na dysku?
              </div>
              <div style={{ fontSize: 13, color: 'var(--at-felt)', marginTop: 2 }}>
                Obsługiwane formaty: .mid, .midi, .mp3, .wav, .flac, .m4a (do 60 MB).
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".mid,.midi,.mp3,.wav,.ogg,.m4a,.flac,.webm,.aac,.opus"
              className="visually-hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleLocalDiskFile(f);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              className="btn"
              onClick={() => fileRef.current?.click()}
            >
              Wybierz plik z dysku
            </button>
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
                Wklej link z YouTube albo wczytaj plik .mid z dysku po lewej stronie. Przygotowane utwory pojawią się tutaj gotowe do gry na 61 klawiszach Casio LK-280.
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
                    {isBackend ? (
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
                              className={`preset-link ${s.arrangementPreset === preset ? 'preset-link--on' : ''}`}
                              onClick={() => handleQuickRearrangeAndPlay(s, preset)}
                            >
                              {lbl}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    ) : (
                      <span>Plik lokalny MIDI</span>
                    )}

                    <div style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
                      {isBackend && (
                        <a
                          href={`/api/library/${encodeURIComponent(s.id)}/midi?difficulty=${encodeURIComponent(s.arrangementPreset || 'medium')}`}
                          download
                          style={{ fontSize: 12, fontWeight: 600, color: 'var(--at-brass)' }}
                        >
                          Pobierz .mid
                        </a>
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

          <div className="backend-health-line">
            <span className={`status-dot ${backendReady ? 'status-dot--sage' : ''}`} aria-hidden="true" />
            <span>
              {backendReady
                ? 'Lokalny serwer Python (port 8765): Basic Pitch, yt-dlp i ffmpeg gotowe.'
                : 'Tryb przeglądarkowy: pliki .mid działają lokalnie. Dla YouTube uruchom start.bat (port 8765).'}
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
