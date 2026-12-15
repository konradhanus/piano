/**
 * Curated Song Library (37 famous pieces incl. 11 Polish carols) + User YouTube/Uploaded Songs
 * + Drag & Drop .mid Importer + Favorites (★ pinned to top of every list) + Custom Categories.
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Play,
  Upload,
  Download,
  Trash2,
  Search,
  Music,
  Star,
  FolderPlus,
  Folder,
  Plus,
  X,
  Check,
  Brain,
  RotateCw,
  Compass,
} from 'lucide-react';
import { SONG_CATEGORIES } from '../data/songs.js';
import { formatTime } from '../utils/musicTheory.js';
import { parseMidiArrayBuffer } from '../midi/midiParser.js';
import { getMemoryStatus, getRustingSongs } from '../retention/fsrsEngine.js';
import { rankRecommendedSongs } from '../retention/recommenderBandit.js';

const DIFFICULTY_LABELS = {
  1: 'Początkujący',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
};

const FAVORITES_FILTER_ID = '__favorites__';

export default function LibraryView({
  curatedSongs,
  customSongs,
  localMidis,
  loadingCustom,
  progress,
  fsrsCards = {},
  glickoRating = 1200,
  onSelectSong,
  onAddLocalMidi,
  onDeleteCustomSong,
  onGoToYouTube,
  favorites = [],
  onToggleFavorite,
  customCategories = [],
  onCreateCategory,
  onDeleteCategory,
  onToggleSongInCategory,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Wszystkie');
  const [diffFilter, setDiffFilter] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [importError, setImportError] = useState('');

  // Custom category creator state
  const [creatingCat, setCreatingCat] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  // Per-song category assignment popover state
  const [catMenuSongId, setCatMenuSongId] = useState(null);
  const [quickCatName, setQuickCatName] = useState('');

  const fileInputRef = useRef(null);
  const catMenuRef = useRef(null);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  // Close category assignment popover on outside click / Escape
  useEffect(() => {
    if (!catMenuSongId) return;
    const onDocDown = (e) => {
      if (catMenuRef.current && !catMenuRef.current.contains(e.target)) {
        setCatMenuSongId(null);
        setQuickCatName('');
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setCatMenuSongId(null);
        setQuickCatName('');
      }
    };
    document.addEventListener('pointerdown', onDocDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDocDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [catMenuSongId]);

  const allSongs = useMemo(() => {
    return [...customSongs, ...localMidis, ...curatedSongs];
  }, [customSongs, localMidis, curatedSongs]);

  // Map songId -> array of custom categories that contain it
  const songCustomCatsMap = useMemo(() => {
    const map = new Map();
    for (const c of customCategories) {
      for (const sid of c.songIds || []) {
        if (!map.has(sid)) map.set(sid, []);
        map.get(sid).push(c);
      }
    }
    return map;
  }, [customCategories]);

  // Reset active category if selected custom category was deleted
  useEffect(() => {
    if (category.startsWith('custom:')) {
      const cid = category.slice(7);
      if (!customCategories.some((c) => c.id === cid)) {
        setCategory('Wszystkie');
      }
    }
  }, [category, customCategories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeCustomCat = category.startsWith('custom:')
      ? customCategories.find((c) => c.id === category.slice(7))
      : null;
    const activeCustomSet = activeCustomCat ? new Set(activeCustomCat.songIds) : null;

    const list = allSongs.filter((s) => {
      if (category === FAVORITES_FILTER_ID) {
        if (!favoriteSet.has(s.id)) return false;
      } else if (activeCustomSet) {
        if (!activeCustomSet.has(s.id)) return false;
      } else if (category !== 'Wszystkie' && s.category !== category) {
        return false;
      }

      if (diffFilter > 0 && s.difficulty !== diffFilter) return false;
      if (q) {
        const customNames = (songCustomCatsMap.get(s.id) || []).map((c) => c.name).join(' ');
        const hay = `${s.title} ${s.artist} ${s.category} ${customNames} ${s.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Always pin starred (favorite ★) songs to the top of the list (preserving relative order)
    return list.slice().sort((a, b) => {
      const aFav = favoriteSet.has(a.id) ? 1 : 0;
      const bFav = favoriteSet.has(b.id) ? 1 : 0;
      return bFav - aFav;
    });
  }, [allSongs, category, customCategories, diffFilter, favoriteSet, query, songCustomCatsMap]);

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

  const handleCreateCategorySubmit = (e) => {
    e.preventDefault();
    const trimmed = newCatName.trim();
    if (!trimmed || !onCreateCategory) return;
    const created = onCreateCategory(trimmed);
    setNewCatName('');
    setCreatingCat(false);
    if (created?.id) {
      setCategory(`custom:${created.id}`);
    }
  };

  const handleQuickCreateAndAssign = (e, songId) => {
    e.preventDefault();
    const trimmed = quickCatName.trim();
    if (!trimmed || !onCreateCategory) return;
    onCreateCategory(trimmed, songId);
    setQuickCatName('');
  };

  const scores = progress?.songScores || {};
  const rustingSongs = useMemo(() => getRustingSongs(allSongs, fsrsCards, Date.now(), 4), [allSongs, fsrsCards]);
  const recommendedSongs = useMemo(
    () =>
      rankRecommendedSongs(allSongs, {
        progress,
        fsrsCards,
        favorites,
        glickoRating,
        limit: 3,
      }),
    [allSongs, progress, fsrsCards, favorites, glickoRating]
  );
  const favoritesCount = useMemo(
    () => allSongs.filter((s) => favoriteSet.has(s.id)).length,
    [allSongs, favoriteSet]
  );

  return (
    <>
      <div className="view-header">
        <div className="view-header__text">
          <h1>Biblioteka utworów na pianino</h1>
          <p className="view-header__sub">
            {curatedSongs.length} najpopularniejszych melodii, klasyków i polskich kolęd dopasowanych do 61 klawiszy
            Casio LK-280. Dodawaj gwiazdkę ★ (ulubione zawsze na górze listy) oraz twórz własne kategorie.
          </p>
        </div>

        <button type="button" className="btn btn--primary" onClick={onGoToYouTube}>
          <Music size={15} aria-hidden="true" />
          Konwerter YouTube
        </button>
      </div>

      {/* X-Algorithm Style Weighted Recommender + Category Diversity */}
      {recommendedSongs.length > 0 && (
        <section className="retention-shelf" aria-label="Polecane utwory dopasowane do Twojego poziomu Flow i FSRS">
          <div className="retention-shelf__head">
            <div className="retention-shelf__title">
              <Compass size={16} aria-hidden="true" style={{ color: 'var(--color-accent)' }} />
              <h2>Polecane dla Ciebie na teraz</h2>
            </div>
            <span className="song-cell-sub">
              Ranker Flow + FSRS + różnorodność kategorii (zero paraliżu wyboru)
            </span>
          </div>
          <div className="rec-grid">
            {recommendedSongs.map(({ song: rec, reason, badgeKind }) => (
              <div key={rec.id} className="rec-card">
                <div className="rec-card__top">
                  <span className={`rec-tag rec-tag--${badgeKind}`}>{reason}</span>
                  <span className="song-cell-sub mono num">{formatTime(rec.duration)}</span>
                </div>
                <div className="rusting-card__title">{rec.title}</div>
                <div className="rusting-card__foot">
                  <span className="song-cell-sub">
                    {rec.artist} · {rec.category}
                  </span>
                  <button
                    type="button"
                    className="btn btn--sm btn--primary"
                    onClick={() => onSelectSong(rec)}
                  >
                    <Play size={12} aria-hidden="true" />
                    Graj
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FSRS Spaced Repetition: Rusting Songs Alert Strip */}
      {rustingSongs.length > 0 && (
        <section className="retention-shelf" aria-label="Utwory do odświeżenia według algorytmu FSRS">
          <div className="retention-shelf__head">
            <div className="retention-shelf__title">
              <Brain size={16} aria-hidden="true" style={{ color: 'var(--color-accent)' }} />
              <h2>Do odświeżenia dziś (pamięć mięśniowa FSRS)</h2>
            </div>
            <span className="song-cell-sub">
              Zagraj teraz, aby podbić stabilność pamięci zanim utwór wyparuje z palców
            </span>
          </div>
          <div className="rusting-grid">
            {rustingSongs.map(({ song: rs, card, mem }) => (
              <div key={rs.id} className={`rusting-card rusting-card--${mem.status}`}>
                <div className="rusting-card__top">
                  <div>
                    <div className="rusting-card__title">{rs.title}</div>
                    <div className="song-cell-sub">{rs.artist}</div>
                  </div>
                  <span className={`mem-pill mem-pill--${mem.status} mono num`}>
                    {mem.percent}%
                  </span>
                </div>
                <div className="mem-bar" aria-hidden="true">
                  <div
                    className={`mem-bar__fill mem-bar__fill--${mem.status}`}
                    style={{ transform: `scaleX(${Math.max(0.05, mem.retrievability || 0)})` }}
                  />
                </div>
                <div className="rusting-card__foot">
                  <span className="song-cell-sub mono">
                    Stabilność: {card.stability.toFixed(1)} dni · {mem.label}
                  </span>
                  <button
                    type="button"
                    className="btn btn--sm btn--primary"
                    onClick={() => onSelectSong(rs)}
                  >
                    <RotateCw size={12} aria-hidden="true" />
                    Odśwież
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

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

      {/* Search & Difficulty Toolbar */}
      <div className="library-toolbar">
        <div className="library-search">
          <label className="visually-hidden" htmlFor="song-search-input">
            Szukaj utworu, kolędy lub kompozytora
          </label>
          <Search size={16} aria-hidden="true" />
          <input
            id="song-search-input"
            type="search"
            className="input"
            placeholder="Szukaj np. Lulajże, Pirate, Dla Elizy, Chopin, Sto Lat…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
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

      {/* Thematic Categories + Favorites + Custom Categories Bar */}
      <div className="categories-deck" aria-label="Kategorie tematyczne i własne">
        <div className="seg-group categories-scroll" role="group" aria-label="Kategorie tematyczne">
          <button
            type="button"
            className="seg-btn"
            aria-pressed={category === FAVORITES_FILTER_ID}
            onClick={() => setCategory(FAVORITES_FILTER_ID)}
          >
            <Star
              size={13}
              aria-hidden="true"
              fill={category === FAVORITES_FILTER_ID || favoritesCount > 0 ? 'currentColor' : 'none'}
              style={{ color: 'var(--color-accent)' }}
            />
            Ulubione ({favoritesCount})
          </button>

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

        <div className="custom-cats-bar">
          <span className="song-cell-sub" style={{ whiteSpace: 'nowrap' }}>
            Twoje kategorie:
          </span>

          {customCategories.map((cat) => {
            const key = `custom:${cat.id}`;
            const active = category === key;
            const count = cat.songIds.filter((id) => allSongs.some((s) => s.id === id)).length;
            return (
              <div key={cat.id} className={`cat-chip ${active ? 'cat-chip--active' : ''}`}>
                <button
                  type="button"
                  className="cat-chip__btn"
                  aria-pressed={active}
                  onClick={() => setCategory(key)}
                >
                  <Folder size={13} aria-hidden="true" />
                  <span>{cat.name}</span>
                  <span className="mono num cat-chip__count">{count}</span>
                </button>
                <button
                  type="button"
                  className="cat-chip__del"
                  onClick={() => onDeleteCategory?.(cat.id)}
                  aria-label={`Usuń kategorię ${cat.name}`}
                  title="Usuń własną kategorię"
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </div>
            );
          })}

          {!creatingCat ? (
            <button
              type="button"
              className="btn btn--sm btn--quiet"
              onClick={() => setCreatingCat(true)}
            >
              <Plus size={14} aria-hidden="true" />
              Nowa kategoria
            </button>
          ) : (
            <form onSubmit={handleCreateCategorySubmit} className="cat-create-form">
              <label className="visually-hidden" htmlFor="new-cat-name">
                Nazwa własnej kategorii
              </label>
              <input
                id="new-cat-name"
                type="text"
                className="input input--sm"
                placeholder="np. Na święta, Ćwiczę teraz…"
                value={newCatName}
                maxLength={36}
                autoFocus
                onChange={(e) => setNewCatName(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn--sm btn--primary"
                disabled={!newCatName.trim()}
              >
                Dodaj
              </button>
              <button
                type="button"
                className="btn btn--sm btn--quiet"
                onClick={() => {
                  setCreatingCat(false);
                  setNewCatName('');
                }}
              >
                Anuluj
              </button>
            </form>
          )}
        </div>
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
          <p>
            {category === FAVORITES_FILTER_ID
              ? 'Nie masz jeszcze ulubionych utworów.'
              : category.startsWith('custom:')
              ? 'Ta kategoria jest jeszcze pusta.'
              : 'Brak utworów pasujących do wybranych filtrów.'}
          </p>
          <p className="song-cell-sub">
            {category === FAVORITES_FILTER_ID
              ? 'Kliknij gwiazdkę ★ przy dowolnym utworze — przypnie się na górze listy i pojawi się tutaj.'
              : category.startsWith('custom:')
              ? 'Przejdź do „Wszystkie” i kliknij ikonę folderu przy dowolnym utworze, aby dodać go do tej kategorii.'
              : 'Wyczyść wyszukiwanie albo przygotuj dowolną piosenkę z YouTube w zakładce konwertera.'}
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
                <th style={{ width: 42 }} aria-label="Ulubione">★</th>
                <th>Utwór i autor</th>
                <th>Kategoria</th>
                <th>Poziom</th>
                <th>Tempo</th>
                <th>Czas</th>
                <th>Pamięć (FSRS)</th>
                <th>Wynik</th>
                <th aria-label="Akcje">Akcje</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, rowIdx) => {
                const sc = scores[s.id];
                const fsrsCard = fsrsCards[`song:${s.id}`];
                const mem = getMemoryStatus(fsrsCard);
                const isBackendSong = s.source === 'youtube' || s.source === 'upload';
                const isFav = favoriteSet.has(s.id);
                const assignedCats = songCustomCatsMap.get(s.id) || [];
                const isMenuOpen = catMenuSongId === s.id;
                const openUpward = filtered.length > 3 && rowIdx >= filtered.length - 3;

                return (
                  <tr key={s.id} className={isFav ? 'song-row--favorite' : ''}>
                    <td>
                      <button
                        type="button"
                        className={`star-btn ${isFav ? 'star-btn--active' : ''}`}
                        onClick={() => onToggleFavorite?.(s.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? `Usuń ${s.title} z ulubionych` : `Dodaj ${s.title} do ulubionych`}
                        title={isFav ? 'W ulubionych (przypięty na górze)' : 'Dodaj do ulubionych (przypnij na górze)'}
                      >
                        <Star size={16} aria-hidden="true" fill={isFav ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                    <td>
                      <div className="song-cell-title">{s.title}</div>
                      <div className="song-cell-sub">
                        {s.artist}
                        {s.keySignature ? `, ${s.keySignature}` : ''}
                      </div>
                      {assignedCats.length > 0 && (
                        <div className="song-cat-tags">
                          {assignedCats.map((c) => (
                            <span key={c.id} className="song-cat-tag">
                              <Folder size={10} aria-hidden="true" />
                              {c.name}
                            </span>
                          ))}
                        </div>
                      )}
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
                    <td>
                      {mem.percent !== null ? (
                        <span
                          className={`mem-pill mem-pill--${mem.status} mono num`}
                          title={`FSRS Retrievability: ${mem.percent}% · Stabilność: ${fsrsCard.stability} dni · Powtórek: ${fsrsCard.reps}`}
                        >
                          {mem.percent}% · {mem.label}
                        </span>
                      ) : (
                        <span className="song-cell-sub">—</span>
                      )}
                    </td>
                    <td className="mono num song-cell-sub">
                      {sc ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          {sc.bestGrade && (
                            <span className={`grade-chip grade-chip--${sc.bestGrade}`}>{sc.bestGrade}</span>
                          )}
                          <span>
                            {sc.bestAccuracy}% ({sc.stars}/3)
                          </span>
                        </span>
                      ) : (
                        'Nowy'
                      )}
                    </td>
                    <td>
                      <div className="row-actions" style={{ position: 'relative' }}>
                        <button
                          type="button"
                          className={`btn btn--sm btn--quiet btn--icon ${assignedCats.length > 0 ? 'btn--has-tags' : ''}`}
                          onClick={() => {
                            setCatMenuSongId(isMenuOpen ? null : s.id);
                            setQuickCatName('');
                          }}
                          aria-expanded={isMenuOpen}
                          aria-label={`Przypisz ${s.title} do własnej kategorii`}
                          title="Dodaj do własnej kategorii"
                        >
                          <FolderPlus size={14} aria-hidden="true" />
                        </button>

                        {isMenuOpen && (
                          <div
                            ref={catMenuRef}
                            className={`cat-popover ${openUpward ? 'cat-popover--up' : ''}`}
                            role="dialog"
                            aria-label={`Kategorie dla ${s.title}`}
                          >
                            <div className="cat-popover__title">Przypisz do kategorii</div>
                            {customCategories.length === 0 ? (
                              <p className="song-cell-sub" style={{ padding: '4px 0' }}>
                                Utwórz swoją pierwszą kategorię poniżej:
                              </p>
                            ) : (
                              <div className="cat-popover__list">
                                {customCategories.map((c) => {
                                  const checked = c.songIds.includes(s.id);
                                  return (
                                    <button
                                      key={c.id}
                                      type="button"
                                      className={`cat-popover__item ${checked ? 'cat-popover__item--on' : ''}`}
                                      onClick={() => onToggleSongInCategory?.(c.id, s.id)}
                                    >
                                      <span className="cat-popover__check" aria-hidden="true">
                                        {checked && <Check size={12} />}
                                      </span>
                                      <span className="cat-popover__name">{c.name}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            <form
                              onSubmit={(e) => handleQuickCreateAndAssign(e, s.id)}
                              className="cat-popover__form"
                            >
                              <input
                                type="text"
                                className="input input--sm"
                                placeholder="Nowa kategoria…"
                                value={quickCatName}
                                maxLength={36}
                                onChange={(e) => setQuickCatName(e.target.value)}
                              />
                              <button
                                type="submit"
                                className="btn btn--sm btn--primary"
                                disabled={!quickCatName.trim()}
                              >
                                <Plus size={13} aria-hidden="true" />
                              </button>
                            </form>
                          </div>
                        )}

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
