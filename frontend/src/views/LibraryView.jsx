/**
 * Curated Song Library (26 famous piano pieces) + User YouTube/Uploaded Songs + Drag & Drop .mid Importer.
 */

import React, { useState, useMemo, useRef } from 'react';
import { Play, Upload, Download, Trash2, Search, Music } from 'lucide-react';
import { SONG_CATEGORIES } from '../data/songs.js';
import { formatTime } from '../utils/musicTheory.js';
import { parseMidiArrayBuffer } from '../midi/midiParser.js';

const DIFFICULTY_LABELS = {
  1: 'Początkujący',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
};

export default function LibraryView({
  curatedSongs,
  customSongs,
  localMidis,
  loadingCustom,
  progress,
  onSelectSong,
  onAddLocalMidi,
  onDeleteCustomSong,
  onGoToYouTube,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Wszystkie');
  const [diffFilter, setDiffFilter] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef(null);

  const allSongs = useMemo(() => {
    return [...customSongs, ...localMidis, ...curatedSongs];
  }, [customSongs, localMidis, curatedSongs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allSongs.filter((s) => {
      if (category !== 'Wszystkie' && s.category !== category) return false;
      if (diffFilter > 0 && s.difficulty !== diffFilter) return false;
      if (q) {
        const hay = `${s.title} ${s.artist} ${s.category} ${s.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allSongs, category, diffFilter, query]);

  const handleMidiFile = async (file) => {
    if (!file) return;
    setImportError('');
    try {
      const buf = await file.arrayBuffer();
      const parsed = parseMidiArrayBuffer(buf, file.name, { fitTo61: true });
      onAddLocalMidi(parsed);
      onSelectSong(parsed);
    } catch (err) {
      setImportError(err?.message || 'Nie udało się wczytać pliku MIDI.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const f = e.dataTransfer?.files?.[0];
    if (f) handleMidiFile(f);
  };

  const scores = progress?.songScores || {};

  return (
    <>
      <div className="view-header">
        <div className="view-header__text">
          <h1>Biblioteka utworów na pianino</h1>
          <p className="view-header__sub">
            {curatedSongs.length} najpopularniejszych melodii i klasyków dopasowanych do 61 klawiszy Casio LK-280, plus Twoje utwory
            z YouTube i import dowolnych plików MIDI.
          </p>
        </div>

        <button type="button" className="btn btn--primary" onClick={onGoToYouTube}>
          <Music size={15} aria-hidden="true" />
          Konwerter YouTube
        </button>
      </div>

      {/* Inline Drag & Drop MIDI Importer */}
      <div
        className={`dropzone-inline ${dragActive ? 'dropzone-inline--active' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        <div>
          <strong>Masz własny plik MIDI (.mid)?</strong>{' '}
          <span className="song-cell-sub">
            Upuść plik tutaj lub wybierz z dysku. Automatycznie rozdzielimy ręce i dopasujemy zakres do Casio LK-280.
          </span>
        </div>
        <div className="transport-group">
          <input
            ref={fileInputRef}
            type="file"
            accept=".mid,.midi"
            className="visually-hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleMidiFile(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={14} aria-hidden="true" />
            Wczytaj plik .mid
          </button>
        </div>
      </div>

      {importError && (
        <div className="status-banner status-banner--error" role="alert">
          <span>{importError}</span>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="library-toolbar">
        <div className="library-search">
          <label className="visually-hidden" htmlFor="song-search-input">
            Szukaj utworu lub kompozytora
          </label>
          <Search size={16} aria-hidden="true" />
          <input
            id="song-search-input"
            type="search"
            className="input"
            placeholder="Szukaj np. Dla Elizy, Chopin, Tetris, Sto Lat…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="seg-group" role="group" aria-label="Filtruj po kategorii">
          {SONG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="seg-btn"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="visually-hidden" htmlFor="diff-filter-sel">
          Poziom trudności
        </label>
        <select
          id="diff-filter-sel"
          className="select"
          value={diffFilter}
          onChange={(e) => setDiffFilter(Number(e.target.value))}
        >
          <option value={0}>Wszystkie poziomy</option>
          <option value={1}>Poziom 1 (Początkujący)</option>
          <option value={2}>Poziom 2 (Podstawowy)</option>
          <option value={3}>Poziom 3 (Średni)</option>
          <option value={4}>Poziom 4 (Zaawansowany)</option>
        </select>
      </div>

      {/* Loading skeleton when fetching YouTube library */}
      {loadingCustom && customSongs.length === 0 && category === 'YouTube i własne' ? (
        <div className="module-list" aria-busy="true" aria-label="Ładowanie biblioteki">
          <div className="skeleton-row" />
          <div className="skeleton-row" />
          <div className="skeleton-row" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <p>Brak utworów pasujących do wybranych filtrów.</p>
          <p className="song-cell-sub">
            Wyczyść wyszukiwanie albo przygotuj dowolną piosenkę z YouTube w zakładce konwertera.
          </p>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => {
              setQuery('');
              setCategory('Wszystkie');
              setDiffFilter(0);
            }}
          >
            Pokaż wszystkie utwory
          </button>
        </div>
      ) : (
        <div className="song-table-wrap">
          <table className="song-table">
            <thead>
              <tr>
                <th>Utwór i autor</th>
                <th>Kategoria</th>
                <th>Poziom</th>
                <th>Tempo</th>
                <th>Czas</th>
                <th>Wynik</th>
                <th aria-label="Akcje">Akcje</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => {
                const sc = scores[s.id];
                const isBackendSong = s.source === 'youtube' || s.source === 'upload';
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="song-cell-title">{s.title}</div>
                      <div className="song-cell-sub">
                        {s.artist}
                        {s.keySignature ? `, ${s.keySignature}` : ''}
                      </div>
                    </td>
                    <td className="song-cell-sub">{s.category}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="diff-bars" aria-hidden="true">
                          {[1, 2, 3, 4].map((lv) => (
                            <span
                              key={lv}
                              className={`diff-bar ${lv <= (s.difficulty || 1) ? 'diff-bar--on' : ''}`}
                            />
                          ))}
                        </div>
                        <span className="song-cell-sub">{DIFFICULTY_LABELS[s.difficulty] || 'Średni'}</span>
                      </div>
                    </td>
                    <td className="mono num">{s.bpm} BPM</td>
                    <td className="mono num">{formatTime(s.duration)}</td>
                    <td className="mono num song-cell-sub">
                      {sc ? `${sc.bestAccuracy}% (${sc.stars}/3)` : 'Nowy'}
                    </td>
                    <td>
                      <div className="row-actions">
                        {isBackendSong && (
                          <a
                            className="btn btn--sm btn--quiet btn--icon"
                            href={`/api/library/${encodeURIComponent(s.id)}/midi?difficulty=${encodeURIComponent(s.arrangementPreset || 'medium')}`}
                            download
                            aria-label={`Pobierz plik MIDI dla ${s.title}`}
                            title="Pobierz .mid dla Casio LK-280 (Ch 3 / Ch 4)"
                          >
                            <Download size={14} aria-hidden="true" />
                          </a>
                        )}
                        {(isBackendSong || s.source === 'midi') && (
                          <button
                            type="button"
                            className="btn btn--sm btn--quiet btn--icon"
                            onClick={() => onDeleteCustomSong(s)}
                            aria-label={`Usuń ${s.title}`}
                            title="Usuń z biblioteki"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn--sm"
                          onClick={() => onSelectSong(s)}
                        >
                          <Play size={13} aria-hidden="true" />
                          Graj
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
