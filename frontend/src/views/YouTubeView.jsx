/**
 * YouTube & Audio File to Casio LK-280 Piano MIDI Converter View.
 * Powered by local FastAPI backend: yt-dlp + ffmpeg + Spotify Basic Pitch ONNX + Smart 61-Key Arranger.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Sparkles,
  Upload,
  Play,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { formatTime } from '../utils/musicTheory.js';

export default function YouTubeView({
  backendHealth,
  customSongs,
  onSongCreated,
  onPlaySong,
  onDeleteSong,
  onRefreshLibrary,
}) {
  const [url, setUrl] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState('');

  const [difficulty, setDifficulty] = useState('medium');
  const [fit61Keys, setFit61Keys] = useState(true);
  const [startSec, setStartSec] = useState('0');
  const [endSec, setEndSec] = useState('');

  const [job, setJob] = useState(null); // { id, status, progress, message, song }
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
          if (data.song) {
            onSongCreated(data.song);
          }
          onRefreshLibrary();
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
      setFormError('Wklej pełny link z YouTube (zaczynający się od https://youtube.com lub https://youtu.be).');
      return;
    }

    const parsedStart = Math.max(0, Number(startSec) || 0);
    const parsedEnd = endSec.trim() ? Number(endSec) : null;
    if (parsedEnd !== null && parsedEnd <= parsedStart + 2) {
      setFormError('Koniec wycinka musi być co najmniej 3 sekundy późniejszy niż początek.');
      return;
    }

    setUploading(true);
    setJob({ status: 'queued', progress: 5, message: 'Wysyłanie linku do silnika transkrypcji…' });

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
      if (!res.ok) {
        throw new Error(data.detail || 'Nie udało się rozpocząć konwersji YouTube.');
      }
      startPollingJob(data.jobId);
    } catch (err) {
      setUploading(false);
      setJob(null);
      setFormError(err.message || 'Brak połączenia z lokalnym serwerem Python (port 8765).');
    }
  };

  const handleUploadAudio = async (file) => {
    if (!file) return;
    setFormError('');
    setUploading(true);
    setJob({ status: 'queued', progress: 8, message: `Przesyłanie pliku ${file.name}…` });

    const fd = new FormData();
    fd.append('file', file);
    fd.append('difficulty', difficulty);
    fd.append('start_sec', String(Math.max(0, Number(startSec) || 0)));
    fd.append('end_sec', endSec.trim());
    fd.append('fit_61_keys', String(fit61Keys));

    try {
      const res = await fetch('/api/transcribe/upload', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || 'Nie udało się przesłać pliku audio.');
      }
      startPollingJob(data.jobId);
    } catch (err) {
      setUploading(false);
      setJob(null);
      setFormError(err.message || 'Błąd połączenia z lokalnym serwerem konwersji.');
    }
  };

  const handleSearchYouTube = async (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q.length < 2) return;
    setSearching(true);
    setSearchError('');
    try {
      const res = await fetch(`/api/youtube/search?q=${encodeURIComponent(q)}&limit=6`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Błąd wyszukiwania na YouTube.');
      setSearchResults(data.results || []);
    } catch (err) {
      setSearchError(err.message || 'Wyszukiwanie wymaga uruchomionego serwera lokalnego.');
    } finally {
      setSearching(false);
    }
  };

  const handleQuickRearrangeAndPlay = async (song, nextPreset) => {
    try {
      const res = await fetch(
        `/api/library/${encodeURIComponent(song.id)}?difficulty=${encodeURIComponent(nextPreset)}&fit_61=${song.fit61 !== false}`
      );
      if (res.ok) {
        const updated = await res.json();
        onPlaySong(updated);
        return;
      }
    } catch {
      // fall back to existing object
    }
    onPlaySong(song);
  };

  const backendReady = Boolean(backendHealth?.ok);
  const caps = backendHealth?.capabilities || {};

  return (
    <>
      <div className="view-header">
        <div className="view-header__text">
          <h1>YouTube i audio na pianino (Casio LK-280)</h1>
          <p className="view-header__sub">
            Wklej link do dowolnego utworu z YouTube albo wybierz plik MP3/WAV. Lokalna sieć neuronowa Basic Pitch
            rozpozna nuty, rozdzieli prawą i lewą rękę i dopasuje je do 61 podświetlanych klawiszy Casio LK-280.
          </p>
        </div>
      </div>

      {backendReady ? (
        <div className="status-banner status-banner--ok" role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            Lokalny silnik transkrypcji gotowy: Basic Pitch ONNX ({caps.basicPitchModel ? 'aktywny' : 'pobieranie'}),
            yt-dlp ({caps.ytDlp ? 'aktywny' : 'brak'}), ffmpeg ({caps.ffmpeg ? 'aktywny' : 'brak'}).
          </span>
        </div>
      ) : backendHealth?.staticMode ? (
        <div className="status-banner" role="status">
          <AlertCircle size={18} aria-hidden="true" />
          <span>
            Korzystasz z wersji online na GitHub Pages — Studio gry, podłączenie keyboardu USB MIDI (z diodami LED),
            Kurs od podstaw, 26 utworów i import własnych plików .mid działają w 100% w przeglądarce. Konwersja AI z
            YouTube/MP3 wymaga uruchomienia lokalnego serwera Python (plik start.bat z repozytorium).
          </span>
        </div>
      ) : (
        <div className="status-banner status-banner--error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>
            Serwer konwersji YouTube nie odpowiada. Uruchom program plikiem start.bat (lub poleceniem python
            backend/server.py), aby korzystać z pobierania YouTube i transkrypcji AI.
          </span>
        </div>
      )}

      <div className="yt-layout">
        {/* Left Column: Converter Form & YouTube Search */}
        <div className="panel-surface">
          <h2>Konwertuj link z YouTube lub plik audio</h2>

          <form onSubmit={handleConvertYouTube} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="field">
              <label className="field__label" htmlFor="yt-url-input">
                Adres URL filmu z YouTube
              </label>
              <div className="yt-form-row">
                <input
                  id="yt-url-input"
                  type="url"
                  className="input"
                  placeholder="https://www.youtube.com/watch?v=…"
                  value={url}
                  aria-invalid={Boolean(formError)}
                  aria-describedby="yt-url-help"
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (formError) setFormError('');
                  }}
                />
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={!backendReady || uploading}
                  aria-busy={uploading}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  {uploading ? 'Przetwarzanie…' : 'Przygotuj na pianino'}
                </button>
              </div>
              <span
                id="yt-url-help"
                className={`field__help ${formError ? 'field__help--error' : ''}`}
              >
                {formError || 'Najlepsze rezultaty uzyskasz na nagraniach fortepianowych, coverach i czystych melodiach.'}
              </span>
            </div>

            <div className="field">
              <span className="field__label">Poziom trudności aranżacji</span>
              <div className="seg-group" role="group" aria-label="Poziom trudności aranżacji">
                {[
                  ['easy', 'Łatwy (melodia + bas)'],
                  ['medium', 'Średni (dwie ręce)'],
                  ['full', 'Pełny (polifonia AI)'],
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

            <div className="yt-options-grid">
              <div className="field">
                <label className="field__label" htmlFor="trim-start">
                  Początek fragmentu (sekundy)
                </label>
                <input
                  id="trim-start"
                  type="number"
                  min={0}
                  step={1}
                  className="input mono"
                  value={startSec}
                  onChange={(e) => setStartSec(e.target.value)}
                />
              </div>

              <div className="field">
                <label className="field__label" htmlFor="trim-end">
                  Koniec fragmentu (puste = cały utwór)
                </label>
                <input
                  id="trim-end"
                  type="number"
                  min={5}
                  step={1}
                  className="input mono"
                  placeholder="np. 90"
                  value={endSec}
                  onChange={(e) => setEndSec(e.target.value)}
                />
              </div>
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={fit61Keys}
                onChange={(e) => setFit61Keys(e.target.checked)}
              />
              <span>Dopasuj wszystkie nuty do zakresu 61 klawiszy Casio LK-280 (C2 do C7)</span>
            </label>
          </form>

          {/* Local Audio Upload Alternative */}
          <div className="dropzone-inline">
            <div>
              <strong>Lub wgraj plik z dysku</strong>{' '}
              <span className="song-cell-sub">MP3, WAV, M4A, OGG, FLAC (do 60 MB)</span>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".mp3,.wav,.ogg,.m4a,.flac,.webm,.aac,.opus"
              className="visually-hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleUploadAudio(f);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              className="btn btn--sm"
              disabled={!backendReady || uploading}
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={14} aria-hidden="true" />
              Wybierz plik audio
            </button>
          </div>

          {/* Live Job Progress */}
          {job && (
            <div className="progress-box" role="status" aria-live="polite">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <strong>{job.message}</strong>
                <span className="mono">{job.progress || 0}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-bar__fill"
                  style={{ transform: `scaleX(${Math.max(0.03, (job.progress || 0) / 100)})` }}
                />
              </div>
              {job.status === 'done' && job.song && (
                <div className="transport-group" style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onPlaySong(job.song)}
                  >
                    <Play size={14} aria-hidden="true" />
                    Zagraj w Studio
                  </button>
                  <a
                    className="btn btn--sm"
                    href={`/api/library/${encodeURIComponent(job.song.id)}/midi?difficulty=${encodeURIComponent(job.song.arrangementPreset || difficulty)}`}
                    download
                  >
                    <Download size={14} aria-hidden="true" />
                    Pobierz .mid
                  </a>
                </div>
              )}
              {job.status === 'error' && (
                <span className="field__help field__help--error">
                  Sprawdź link YouTube lub spróbuj krótszego wycinka albo pliku MP3 z dysku.
                </span>
              )}
            </div>
          )}

          {/* Built-in YouTube Search */}
          <form onSubmit={handleSearchYouTube} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 8, borderTop: '1px solid var(--color-rule)' }}>
            <label className="field__label" htmlFor="yt-search-input">
              Wyszukaj piosenkę bezpośrednio na YouTube
            </label>
            <div className="yt-form-row">
              <input
                id="yt-search-input"
                type="search"
                className="input"
                placeholder="np. River Flows in You piano, Interstellar piano cover…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="btn"
                disabled={!backendReady || searching || searchQuery.trim().length < 2}
                aria-busy={searching}
              >
                <Search size={15} aria-hidden="true" />
                {searching ? 'Szukam…' : 'Szukaj'}
              </button>
            </div>
            {searchError && <span className="field__help field__help--error">{searchError}</span>}
          </form>

          {searchResults.length > 0 && (
            <div className="yt-search-results">
              {searchResults.map((item) => (
                <div key={item.id || item.url} className="yt-result-row">
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt=""
                      width={96}
                      height={54}
                      className="yt-thumb"
                    />
                  ) : (
                    <div className="yt-thumb" aria-hidden="true" />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div className="song-cell-title" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.title}
                    </div>
                    <div className="song-cell-sub">
                      {item.channel} {item.duration ? `(${formatTime(item.duration)})` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => {
                      setUrl(item.url);
                      setFormError('');
                    }}
                  >
                    Wybierz
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Saved Converted Songs */}
        <section className="panel-surface" aria-labelledby="saved-yt-heading">
          <h2 id="saved-yt-heading">Twoje przygotowane utwory ({customSongs.length})</h2>
          <p className="song-cell-sub">
            Każdy skonwertowany utwór jest zapisywany lokalnie. Możesz błyskawicznie zmienić poziom trudności
            (Łatwy, Średni, Pełny) bez ponownego pobierania z YouTube.
          </p>

          {customSongs.length === 0 ? (
            <div className="empty-state">
              <p>Nie masz jeszcze własnych utworów z YouTube.</p>
              <p className="song-cell-sub">
                Wklej link po lewej stronie lub wyszukaj ulubioną piosenkę fortepianową, a pojawi się tutaj gotowa do
                gry na Casio LK-280.
              </p>
            </div>
          ) : (
            <div className="lesson-rows">
              {customSongs.map((s) => (
                <div key={s.id} className="lesson-row">
                  <div className="lesson-row__info">
                    <div className="song-cell-title">{s.title}</div>
                    <div className="song-cell-sub">
                      {s.artist}, {s.bpm} BPM, {formatTime(s.duration)}, {s.notes?.length || 0} nut
                    </div>
                    <div className="section-chips" style={{ marginTop: 4 }}>
                      {[
                        ['easy', 'Łatwy'],
                        ['medium', 'Średni'],
                        ['full', 'Pełny'],
                      ].map(([preset, lbl]) => (
                        <button
                          key={preset}
                          type="button"
                          className={`section-chip ${s.arrangementPreset === preset ? 'section-chip--active' : ''}`}
                          onClick={() => handleQuickRearrangeAndPlay(s, preset)}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="row-actions">
                    <a
                      className="btn btn--sm btn--quiet btn--icon"
                      href={`/api/library/${encodeURIComponent(s.id)}/midi?difficulty=${encodeURIComponent(s.arrangementPreset || 'medium')}`}
                      download
                      aria-label={`Pobierz MIDI ${s.title}`}
                      title="Pobierz .mid (Casio Ch 3/4)"
                    >
                      <Download size={14} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className="btn btn--sm btn--quiet btn--icon"
                      onClick={() => onDeleteSong(s)}
                      aria-label={`Usuń ${s.title}`}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn--sm"
                      onClick={() => onPlaySong(s)}
                    >
                      <Play size={13} aria-hidden="true" />
                      Graj
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
