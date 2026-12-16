/**
 * Screen 03: Unified Repertoire Catalog (1:1 Piano Studio Atelier v2).
 * Calm hairline-separated Today's 3 picks + full-width horizontal-rule Song Table immediately visible above the fold.
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { formatTime } from '../utils/musicTheory.js';
import { getMemoryStatus, getRustingSongs } from '../retention/fsrsEngine.js';
import { rankRecommendedSongs } from '../retention/recommenderBandit.js';

const DIFFICULTY_LABELS = {
  1: 'Początkujący',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
};

const FAVORITES_FILTER_ID = '__favorites__';
const OWN_FILTER_ID = '__own__';

export default function LibraryView({
  curatedSongs,
  customSongs,
  localMidis,
  progress,
  fsrsCards = {},
  glickoRating = 1200,
  onSelectSong,
  onDeleteCustomSong,
  onOpenImport,
  favorites = [],
  onToggleFavorite,
  customCategories = [],
  onCreateCategory,
  onDeleteCategory,
  onToggleSongInCategory,
}) {
  const [subTab, setSubTab] = useState('today'); // 'today' | 'refresh'
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Wszystkie');
  const [diffFilter, setDiffFilter] = useState(0);

  const [creatingCat, setCreatingCat] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [catMenuSongId, setCatMenuSongId] = useState(null);
  const [quickCatName, setQuickCatName] = useState('');
  const catMenuRef = useRef(null);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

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

  const allSongs = useMemo(
    () => [...customSongs, ...localMidis, ...curatedSongs],
    [customSongs, localMidis, curatedSongs]
  );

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

  useEffect(() => {
    if (category.startsWith('custom:')) {
      const cid = category.slice(7);
      if (!customCategories.some((c) => c.id === cid)) setCategory('Wszystkie');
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
      } else if (category === OWN_FILTER_ID) {
        if (s.source !== 'youtube' && s.source !== 'upload' && s.source !== 'midi') return false;
      } else if (activeCustomSet) {
        if (!activeCustomSet.has(s.id)) return false;
      } else if (category === 'Filmowa') {
        if (s.category !== 'Popularne i Filmowe' && s.category !== 'Filmowa') return false;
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

    return list.slice().sort((a, b) => {
      const aFav = favoriteSet.has(a.id) ? 1 : 0;
      const bFav = favoriteSet.has(b.id) ? 1 : 0;
      return bFav - aFav;
    });
  }, [allSongs, category, customCategories, diffFilter, favoriteSet, query, songCustomCatsMap]);

  const scores = progress?.songScores || {};
  const rustingSongs = useMemo(() => getRustingSongs(allSongs, fsrsCards, Date.now(), 6), [allSongs, fsrsCards]);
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

  const handleCreateCategorySubmit = (e) => {
    e.preventDefault();
    const trimmed = newCatName.trim();
    if (!trimmed || !onCreateCategory) return;
    const created = onCreateCategory(trimmed);
    setNewCatName('');
    setCreatingCat(false);
    if (created?.id) setCategory(`custom:${created.id}`);
  };

  const handleQuickCreateAndAssign = (e, songId) => {
    e.preventDefault();
    const trimmed = quickCatName.trim();
    if (!trimmed || !onCreateCategory) return;
    onCreateCategory(trimmed, songId);
    setQuickCatName('');
  };

  // Pick 3 calm items for the top recessed Walnut well (depending on subTab)
  const shelfItems = useMemo(() => {
    if (subTab === 'refresh') {
      return rustingSongs.slice(0, 3).map(({ song: rs, mem }) => ({
        song: rs,
        reason: `Pamięć spada do ${mem.percent}%`,
        tone: mem.status === 'critical' ? 'brass' : 'steel',
      }));
    }
    const tones = ['brass', 'steel', 'sage'];
    return recommendedSongs.slice(0, 3).map((rec, idx) => ({
      song: rec.song,
      reason: rec.reason,
      tone: tones[idx % 3],
    }));
  }, [subTab, rustingSongs, recommendedSongs]);

  return (
    <>
      {/* Calm Header + Inline Sub-Tabs + ONE Filled Brass Primary CTA (1:1 Screen 03) */}
      <div className="page-head">
        <div className="page-head__left">
          <h1 className="page-title">Repertuar</h1>
          <div className="sub-tabs" role="tablist" aria-label="Widok poleceń">
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={subTab === 'today'}
              onClick={() => setSubTab('today')}
            >
              Dzisiaj do zagrania
            </button>
            <button
              type="button"
              role="tab"
              className="sub-tab"
              aria-selected={subTab === 'refresh'}
              onClick={() => setSubTab('refresh')}
            >
              Do odświeżenia ({rustingSongs.length})
            </button>
          </div>
        </div>

        <button type="button" className="btn btn--primary" onClick={onOpenImport}>
          Dodaj z YouTube lub MIDI
        </button>
      </div>

      {/* Borderless Recessed Walnut Well — 3 Calm Hairline-Separated Picks */}
      {shelfItems.length > 0 ? (
        <section className="picks-well" aria-label="Dzisiaj do zagrania">
          {shelfItems.map((item, idx) => (
            <React.Fragment key={item.song.id}>
              {idx > 0 && <span className="vrule" aria-hidden="true" />}
              <div className="pick-col">
                <div className="pick-col__top">
                  <span className={`pick-col__why pick-col__why--${item.tone}`}>{item.reason}</span>
                  <span className="pick-col__dur">{formatTime(item.song.duration)}</span>
                </div>
                <div className="pick-col__bot">
                  <div style={{ minWidth: 0 }}>
                    <div className="pick-col__title">{item.song.title}</div>
                    <div className="pick-col__sub">
                      {item.song.artist}
                      {item.song.keySignature ? `, ${item.song.keySignature}` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => onSelectSong(item.song)}
                  >
                    Zagraj
                  </button>
                </div>
              </div>
            </React.Fragment>
          ))}
        </section>
      ) : (
        <section className="walnut-well" style={{ padding: '18px 24px' }}>
          <span style={{ fontSize: 14, color: 'var(--at-felt)' }}>
            Wszystkie Twoje zagrane utwory mają obecnie świeżą pamięć mięśniową FSRS. Wybierz dowolny utwór z tabeli poniżej.
          </span>
        </section>
      )}

      {/* Calm Text Filter Strip + Search + Difficulty Select */}
      <div className="repertoire-filters">
        <div className="cat-links" role="group" aria-label="Kategorie repertuaru">
          <button
            type="button"
            className={`cat-link ${category === 'Wszystkie' ? 'cat-link--active' : ''}`}
            onClick={() => setCategory('Wszystkie')}
          >
            Wszystkie ({allSongs.length})
          </button>
          <button
            type="button"
            className={`cat-link ${category === FAVORITES_FILTER_ID ? 'cat-link--active' : ''}`}
            onClick={() => setCategory(FAVORITES_FILTER_ID)}
          >
            Ulubione ({favoritesCount})
          </button>
          {['Kolędy polskie', 'Klasyka', 'Filmowa'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-link ${category === cat ? 'cat-link--active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            className={`cat-link ${category === OWN_FILTER_ID ? 'cat-link--active' : ''}`}
            onClick={() => setCategory(OWN_FILTER_ID)}
          >
            Własne
          </button>

          {customCategories.map((cat) => {
            const key = `custom:${cat.id}`;
            return (
              <span key={cat.id} className="cat-custom-wrap">
                <button
                  type="button"
                  className={`cat-link ${category === key ? 'cat-link--active' : ''}`}
                  onClick={() => setCategory(key)}
                >
                  {cat.name}
                </button>
                <button
                  type="button"
                  className="cat-custom-del"
                  onClick={() => onDeleteCategory?.(cat.id)}
                  aria-label={`Usuń kategorię ${cat.name}`}
                >
                  ×
                </button>
              </span>
            );
          })}

          {!creatingCat ? (
            <button
              type="button"
              className="cat-link cat-link--muted"
              onClick={() => setCreatingCat(true)}
            >
              + Nowa kategoria
            </button>
          ) : (
            <form onSubmit={handleCreateCategorySubmit} style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
              <input
                type="text"
                className="input"
                style={{ height: 30, width: 150 }}
                placeholder="Nazwa kategorii..."
                value={newCatName}
                maxLength={36}
                autoFocus
                onChange={(e) => setNewCatName(e.target.value)}
              />
              <button type="submit" className="btn btn--sm" disabled={!newCatName.trim()}>
                Dodaj
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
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

        <div className="repertoire-controls">
          <input
            type="search"
            className="input repertoire-search"
            aria-label="Szukaj tytułu lub kompozytora"
            placeholder="Szukaj tytułu lub kompozytora…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="select repertoire-diff"
            aria-label="Filtruj poziom trudności"
            value={diffFilter}
            onChange={(e) => setDiffFilter(Number(e.target.value))}
          >
            <option value={0}>Wszystkie poziomy</option>
            <option value={1}>Początkujący</option>
            <option value={2}>Podstawowy</option>
            <option value={3}>Średni</option>
            <option value={4}>Zaawansowany</option>
          </select>
        </div>
      </div>

      {/* Full-Width Clean Horizontal-Rule Song Table (1:1 Screen 03) */}
      {filtered.length === 0 ? (
        <div className="empty-atelier">
          <p>Brak utworów spełniających wybrane kryteria.</p>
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
                <th style={{ width: 32 }} aria-label="Ulubione" />
                <th>Utwór</th>
                <th style={{ width: 155 }}>Kategoria</th>
                <th style={{ width: 135 }}>Poziom</th>
                <th style={{ width: 95 }}>Tempo</th>
                <th style={{ width: 75 }}>Czas</th>
                <th style={{ width: 130 }}>Pamięć FSRS</th>
                <th style={{ width: 130 }}>Najlepszy wynik</th>
                <th style={{ width: 110, textAlign: 'right' }} aria-label="Akcja" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, rowIdx) => {
                const sc = scores[s.id];
                const fsrsCard = fsrsCards[`song:${s.id}`];
                const mem = getMemoryStatus(fsrsCard);
                const isFav = favoriteSet.has(s.id);
                const isCustomOrMidi = s.source === 'youtube' || s.source === 'upload' || s.source === 'midi';
                const isMenuOpen = catMenuSongId === s.id;
                const openUpward = filtered.length > 4 && rowIdx >= filtered.length - 3;

                const memTone =
                  mem.percent === null
                    ? 'muted'
                    : mem.percent >= 75
                    ? 'sage'
                    : mem.percent >= 60
                    ? 'brass'
                    : 'vermilion';

                return (
                  <tr key={s.id}>
                    <td>
                      <button
                        type="button"
                        className={`song-star ${isFav ? 'song-star--on' : ''}`}
                        onClick={() => onToggleFavorite?.(s.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? `Usuń ${s.title} z ulubionych` : `Dodaj ${s.title} do ulubionych`}
                      >
                        {isFav ? '★' : '☆'}
                      </button>
                    </td>
                    <td>
                      <div className="song-title-cell">{s.title}</div>
                      <div className="song-artist-cell">{s.artist}</div>
                    </td>
                    <td className="song-meta-cell">{isCustomOrMidi ? 'Własne' : s.category}</td>
                    <td className="song-meta-cell">{DIFFICULTY_LABELS[s.difficulty] || 'Średni'}</td>
                    <td className="song-mono-cell">{s.bpm} BPM</td>
                    <td className="song-mono-cell">{formatTime(s.duration)}</td>
                    <td>
                      <div className="fsrs-cell">
                        <span className={`fsrs-cell__pct fsrs-cell__pct--${memTone}`}>
                          {mem.percent !== null ? `${mem.percent}%` : 'Nowy'}
                        </span>
                        <div className="meter-track" style={{ height: 3 }}>
                          <div
                            className={`meter-fill ${
                              memTone === 'sage'
                                ? 'meter-fill--sage'
                                : memTone === 'vermilion'
                                ? 'meter-fill--vermilion'
                                : ''
                            }`}
                            style={{ transform: `scaleX(${mem.retrievability || 0})` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      {sc ? (
                        <span className="song-score-cell">
                          {sc.bestGrade ? `${sc.bestGrade}  ` : ''}
                          {sc.bestAccuracy}%
                        </span>
                      ) : (
                        <span className="song-score-cell song-score-cell--empty">—</span>
                      )}
                    </td>
                    <td className="song-actions-cell">
                      <div className="song-actions-inner" style={{ position: 'relative' }}>
                        {customCategories.length > 0 && (
                          <button
                            type="button"
                            className="btn btn--ghost"
                            style={{ padding: '4px 6px', fontSize: 12 }}
                            onClick={() => {
                              setCatMenuSongId(isMenuOpen ? null : s.id);
                              setQuickCatName('');
                            }}
                            title="Przypisz do kategorii"
                          >
                            +Kat.
                          </button>
                        )}
                        {isCustomOrMidi && (
                          <button
                            type="button"
                            className="btn btn--ghost"
                            style={{ padding: '4px 6px', fontSize: 12, color: 'var(--at-muted)' }}
                            onClick={() => onDeleteCustomSong?.(s)}
                            title="Usuń własny utwór"
                          >
                            Usuń
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn--brass-link"
                          onClick={() => onSelectSong(s)}
                        >
                          Zagraj
                        </button>

                        {isMenuOpen && (
                          <div
                            ref={catMenuRef}
                            className={`cat-popover ${openUpward ? 'cat-popover--up' : ''}`}
                            role="dialog"
                            aria-label={`Kategorie dla ${s.title}`}
                          >
                            <div className="cat-popover__title">Przypisz do kategorii</div>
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
                                    <span>{checked ? '✓' : '○'}</span>
                                    <span>{c.name}</span>
                                  </button>
                                );
                              })}
                            </div>
                            <form onSubmit={(e) => handleQuickCreateAndAssign(e, s.id)} className="cat-popover__form">
                              <input
                                type="text"
                                className="input"
                                placeholder="Nowa..."
                                value={quickCatName}
                                onChange={(e) => setQuickCatName(e.target.value)}
                              />
                              <button type="submit" className="btn btn--sm" disabled={!quickCatName.trim()}>
                                +
                              </button>
                            </form>
                          </div>
                        )}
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
