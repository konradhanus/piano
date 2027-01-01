/**
 * Screen 03: Unified Repertoire Catalog (1:1 Piano Studio Atelier v2).
 * Calm hairline-separated Today's 3 picks + editorial Genre & Decade/Year filters +
 * clean grouped horizontal-rule Song Table (grouped by Years/Decades, Genres, or Flat List).
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { formatTime } from '../utils/musicTheory.js';
import { getMemoryStatus, getRustingSongs } from '../retention/fsrsEngine.js';
import { rankRecommendedSongs } from '../retention/recommenderBandit.js';
import { SONG_GENRES, SONG_DECADES, DECADE_HEADINGS } from '../data/songs.js';
import { IS_STORE_BUILD } from '../data/storeEdition.js';
import {
  DIFFICULTY_LABELS,
  getSongArrangement,
  getTierMeta,
} from '../data/arrangementEngine.js';
import {
  analyzeTierProgress,
  formatRelativeDatePl,
  getArrangementScore,
  getSongTierStatusMap,
  recommendTierForSong,
} from '../retention/skillAnalytics.js';
import { SongDetailPanel, TierLadderControl } from '../components/SongTierLadder.jsx';
import { LibraryToneQuickPicker } from '../components/SongTonePicker.jsx';
import { TrendIndicator } from '../components/ProgressCharts.jsx';

const FAVORITES_FILTER_ID = '__favorites__';
const OWN_FILTER_ID = '__own__';

function formatSongCount(n) {
  if (n === 1) return '1 utwór';
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} utwory`;
  return `${n} utworów`;
}

function getSongGenre(song) {
  const isCustomOrMidi = song.source === 'youtube' || song.source === 'upload' || song.source === 'midi';
  if (isCustomOrMidi) return 'Własne';
  return song.genre || song.category || 'Klasyka';
}

function getSongDecade(song) {
  const isCustomOrMidi = song.source === 'youtube' || song.source === 'upload' || song.source === 'midi';
  if (isCustomOrMidi) return 'Własne';
  return song.decade || 'Klasyka i tradycja';
}

export default function LibraryView({
  curatedSongs,
  customSongs,
  localMidis,
  progress,
  attempts = [],
  pianistProfile = null,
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
  selectedToneBySong = {},
  onSelectSongTone = null,
  midiConnected = false,
  midiState = null,
  onSelectLiveToneMode = null,
}) {
  const [subTab, setSubTab] = useState('today'); // 'today' | 'refresh'
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Wszystkie');
  const [decadeFilter, setDecadeFilter] = useState('Wszystkie lata');
  const [diffFilter, setDiffFilter] = useState(0); // 0 = auto matched, 1..5 = preview tier
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'played' | 'mastered' | 'unplayed'
  const [groupBy, setGroupBy] = useState('decade'); // 'decade' | 'genre' | 'flat'
  const [collapsedGroups, setCollapsedGroups] = useState(() => new Set());
  const [selectedTierBySong, setSelectedTierBySong] = useState({});
  const [expandedSongId, setExpandedSongId] = useState(null);

  const [creatingCat, setCreatingCat] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [catMenuSongId, setCatMenuSongId] = useState(null);
  const [toneMenuSongId, setToneMenuSongId] = useState(null);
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

  // Clear collapsed state when user actively isolates a single decade or genre
  useEffect(() => {
    if (decadeFilter !== 'Wszystkie lata' || category !== 'Wszystkie' || query.trim()) {
      setCollapsedGroups(new Set());
    }
  }, [decadeFilter, category, query]);

  const getSongStatusMap = (s) =>
    getSongTierStatusMap(progress, s.id, s.defaultTier || s.difficulty || 2);

  const recMap = useMemo(() => {
    const map = new Map();
    for (const s of allSongs) {
      if (!s.source || s.source === 'curated') {
        map.set(s.id, recommendTierForSong(s, { pianistProfile, progress, attempts }));
      }
    }
    return map;
  }, [allSongs, pianistProfile, progress, attempts]);

  const resolvePreviewTier = (s) => {
    if (s.source && s.source !== 'curated') return s.difficulty || 2;
    if (selectedTierBySong[s.id]) return selectedTierBySong[s.id];
    if (diffFilter >= 1 && diffFilter <= 5) return diffFilter;
    return recMap.get(s.id)?.tier || s.defaultTier || s.difficulty || 2;
  };

  const handleSetRowTier = (songId, tier) => {
    setSelectedTierBySong((prev) => ({ ...prev, [songId]: tier }));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeCustomCat = category.startsWith('custom:')
      ? customCategories.find((c) => c.id === category.slice(7))
      : null;
    const activeCustomSet = activeCustomCat ? new Set(activeCustomCat.songIds) : null;

    const list = allSongs.filter((s) => {
      const sGenre = getSongGenre(s);
      const sDecade = getSongDecade(s);

      if (category === FAVORITES_FILTER_ID) {
        if (!favoriteSet.has(s.id)) return false;
      } else if (category === OWN_FILTER_ID) {
        if (sGenre !== 'Własne') return false;
      } else if (activeCustomSet) {
        if (!activeCustomSet.has(s.id)) return false;
      } else if (category !== 'Wszystkie' && sGenre !== category) {
        return false;
      }

      if (decadeFilter !== 'Wszystkie lata' && sDecade !== decadeFilter) {
        return false;
      }

      if (statusFilter !== 'all') {
        const stMap = getSongTierStatusMap(progress, s.id, s.defaultTier || s.difficulty || 2);
        const statuses = Object.values(stMap).map((x) => x.status);
        const anyPlayed = statuses.some((st) => st !== 'unplayed');
        const anyMastered = statuses.some((st) => st === 'mastered' || st === 'passed');
        if (statusFilter === 'played' && !anyPlayed) return false;
        if (statusFilter === 'mastered' && !anyMastered) return false;
        if (statusFilter === 'unplayed' && anyPlayed) return false;
      }

      if (q) {
        const customNames = (songCustomCatsMap.get(s.id) || []).map((c) => c.name).join(' ');
        const hay = `${s.title} ${s.artist} ${s.year || ''} ${sGenre} ${sDecade} ${customNames} ${s.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.slice().sort((a, b) => {
      const aFav = favoriteSet.has(a.id) ? 1 : 0;
      const bFav = favoriteSet.has(b.id) ? 1 : 0;
      return bFav - aFav;
    });
  }, [allSongs, category, decadeFilter, customCategories, statusFilter, progress, favoriteSet, query, songCustomCatsMap]);

  // Build ordered groups when groupBy is 'decade' or 'genre'
  const groupedSections = useMemo(() => {
    if (groupBy === 'flat') {
      return [{ key: '__all__', heading: null, songs: filtered }];
    }

    const bucketMap = new Map();
    for (const s of filtered) {
      const key = groupBy === 'decade' ? getSongDecade(s) : getSongGenre(s);
      if (!bucketMap.has(key)) bucketMap.set(key, []);
      bucketMap.get(key).push(s);
    }

    const canonicalOrder =
      groupBy === 'decade'
        ? [...SONG_DECADES.filter((d) => d !== 'Wszystkie lata'), 'Własne']
        : [...SONG_GENRES.filter((g) => g !== 'Wszystkie'), 'Własne'];

    const ordered = [];
    for (const key of canonicalOrder) {
      const songs = bucketMap.get(key);
      if (songs && songs.length > 0) {
        ordered.push({
          key,
          heading: groupBy === 'decade' ? DECADE_HEADINGS[key] || key : key,
          songs,
        });
        bucketMap.delete(key);
      }
    }
    // Any remaining unexpected bucket
    for (const [key, songs] of bucketMap.entries()) {
      ordered.push({ key, heading: key, songs });
    }
    return ordered;
  }, [filtered, groupBy]);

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

  const ownCount = useMemo(
    () => allSongs.filter((s) => getSongGenre(s) === 'Własne').length,
    [allSongs]
  );

  const toggleGroupCollapsed = (key) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const allCollapsed =
    groupedSections.length > 1 && groupedSections.every((g) => collapsedGroups.has(g.key));

  const handleToggleAllGroups = () => {
    if (allCollapsed) {
      setCollapsedGroups(new Set());
    } else {
      setCollapsedGroups(new Set(groupedSections.map((g) => g.key)));
    }
  };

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

  const hasActiveFilters =
    category !== 'Wszystkie' ||
    decadeFilter !== 'Wszystkie lata' ||
    diffFilter > 0 ||
    statusFilter !== 'all' ||
    query.trim() !== '';

  // Pick 3 calm items for the top recessed Walnut well (depending on subTab)
  const shelfItems = useMemo(() => {
    if (subTab === 'refresh') {
      return rustingSongs.slice(0, 3).map(({ song: rs, mem }) => {
        const recTier = recMap.get(rs.id)?.tier || rs.defaultTier || rs.difficulty || 2;
        const arr = getSongArrangement(rs, recTier) || rs;
        return {
          song: rs,
          tier: recTier,
          duration: arr.duration,
          scopeLabel: arr.scopeLabel || getTierMeta(recTier).defaultScopeLabel,
          reason: `Pamięć spada do ${mem.percent}%`,
          tone: mem.status === 'critical' ? 'brass' : 'steel',
        };
      });
    }
    const tones = ['brass', 'steel', 'sage'];
    return recommendedSongs.slice(0, 3).map((rec, idx) => {
      const recInfo = recMap.get(rec.song.id);
      const recTier = recInfo?.tier || rec.song.defaultTier || rec.song.difficulty || 2;
      const arr = getSongArrangement(rec.song, recTier) || rec.song;
      const why =
        recInfo?.kind === 'advance'
          ? `Gotowy na poziom ${recTier}`
          : recInfo?.kind === 'continue'
          ? recInfo.reason
          : rec.reason;
      return {
        song: rec.song,
        tier: recTier,
        duration: arr.duration,
        scopeLabel: arr.scopeLabel || getTierMeta(recTier).defaultScopeLabel,
        reason: why,
        tone: tones[idx % 3],
      };
    });
  }, [subTab, rustingSongs, recommendedSongs, recMap]);

  const secondaryMetaHeader = groupBy === 'genre' ? 'Lata' : 'Gatunek';

  const renderSongTable = (songsList) => (
    <div className="song-table-wrap">
      <table className="song-table">
        <thead>
          <tr>
            <th style={{ width: 32 }} aria-label="Ulubione" />
            <th>Utwór</th>
            <th style={{ width: 54 }}>Rok</th>
            <th style={{ width: 118 }}>{secondaryMetaHeader}</th>
            <th style={{ width: 176 }}>{IS_STORE_BUILD ? 'Brzmienie' : 'Brzmienie Casio'}</th>
            <th style={{ width: 202 }}>Poziom (1–5) i zakres</th>
            <th style={{ width: 84 }}>Tempo / Czas</th>
            <th style={{ width: 138 }}>Ostatnio / trend</th>
            <th style={{ width: 86 }}>Najlepszy</th>
            <th style={{ width: 146, textAlign: 'right' }} aria-label="Akcja" />
          </tr>
        </thead>
        <tbody>
          {songsList.map((s, rowIdx) => {
            const isCustomOrMidi = s.source === 'youtube' || s.source === 'upload' || s.source === 'midi';
            const defT = s.defaultTier || s.difficulty || 2;
            const previewTier = resolvePreviewTier(s);
            const recInfo = recMap.get(s.id);
            const statusMap = isCustomOrMidi ? {} : getSongStatusMap(s);
            const arr = isCustomOrMidi ? s : getSongArrangement(s, previewTier) || s;
            const tierMeta = getTierMeta(previewTier);
            const sc = isCustomOrMidi
              ? scores[s.id]
              : getArrangementScore(progress, s.id, previewTier, defT);
            const tierAnalysis =
              !isCustomOrMidi && (sc?.plays > 0 || attempts.some((a) => a.songId === s.id))
                ? analyzeTierProgress(attempts, s.id, previewTier, progress, defT)
                : null;
            const fsrsCard = fsrsCards[`song:${s.id}::t${previewTier}`] || fsrsCards[`song:${s.id}`];
            const mem = getMemoryStatus(fsrsCard);
            const isFav = favoriteSet.has(s.id);
            const isMenuOpen = catMenuSongId === s.id;
            const isExpanded = expandedSongId === s.id;
            const openUpward = songsList.length > 4 && rowIdx >= songsList.length - 3;

            const scopeShort =
              arr.scope === 'full'
                ? 'całość'
                : arr.scope === 'extended'
                ? 'rozszerzony'
                : 'fragment';

            return (
              <React.Fragment key={s.id}>
                <tr className={isExpanded ? 'song-row--expanded' : ''}>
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
                    {!isCustomOrMidi ? (
                      <button
                        type="button"
                        className="song-title-btn"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedSongId(isExpanded ? null : s.id)}
                      >
                        <span className="song-title-cell">{s.title}</span>
                        <span className="song-artist-cell">{s.artist}</span>
                      </button>
                    ) : (
                      <>
                        <div className="song-title-cell">{s.title}</div>
                        <div className="song-artist-cell">{s.artist}</div>
                      </>
                    )}
                  </td>
                  <td className="song-year-cell">{s.year || '—'}</td>
                  <td className="song-meta-cell">
                    {groupBy === 'genre' ? getSongDecade(s) : getSongGenre(s)}
                  </td>
                  <td>
                    <LibraryToneQuickPicker
                      song={s}
                      selectedToneId={selectedToneBySong[s.id] || null}
                      onSelectTone={onSelectSongTone}
                      midiConnected={midiConnected}
                      midiState={midiState}
                      onSelectLiveToneMode={onSelectLiveToneMode}
                      isOpen={toneMenuSongId === s.id}
                      openUpward={openUpward}
                      onToggleOpen={() => {
                        setCatMenuSongId(null);
                        setToneMenuSongId((prev) => (prev === s.id ? null : s.id));
                      }}
                      onClose={() => setToneMenuSongId(null)}
                    />
                  </td>
                  <td>
                    {!isCustomOrMidi ? (
                      <div className="song-tier-cell">
                        <TierLadderControl
                          size="sm"
                          selectedTier={previewTier}
                          recommendedTier={recInfo?.tier || 0}
                          statusMap={statusMap}
                          onSelectTier={(t) => handleSetRowTier(s.id, t)}
                          ariaLabel={`Poziom trudności dla ${s.title}`}
                        />
                        <div className="song-tier-caption">
                          <span>{tierMeta.shortLabel}</span>
                          <span className={`scope-tag scope-tag--${arr.scope || 'fragment'}`}>
                            {scopeShort}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="song-meta-cell">{DIFFICULTY_LABELS[s.difficulty] || 'Własny'}</span>
                    )}
                  </td>
                  <td className="song-mono-cell">
                    <div className="song-tempo-stack">
                      <span>{arr.bpm} BPM</span>
                      <span className="song-tempo-stack__dur">{formatTime(arr.duration)}</span>
                    </div>
                  </td>
                  <td>
                    {tierAnalysis?.latest ? (
                      <div className="song-last-cell">
                        <span className="song-last-cell__top">
                          {tierAnalysis.latest.grade} {tierAnalysis.latest.accuracy}%
                          <span className="song-last-cell__when">
                            {formatRelativeDatePl(tierAnalysis.latest.ts)}
                          </span>
                        </span>
                        <TrendIndicator
                          compact
                          trend={tierAnalysis.trend}
                          label={tierAnalysis.count >= 2 ? tierAnalysis.trendShort : '1. próba'}
                        />
                      </div>
                    ) : sc && sc.plays > 0 ? (
                      <div className="song-last-cell">
                        <span className="song-last-cell__top">
                          {sc.lastGrade || sc.bestGrade} {sc.lastAccuracy ?? sc.bestAccuracy}%
                        </span>
                        <span className="song-last-cell__when">
                          {mem.percent !== null ? `FSRS ${mem.percent}%` : `${sc.plays}×`}
                        </span>
                      </div>
                    ) : (
                      <span className="song-last-cell__empty">
                        {recInfo && recInfo.tier === previewTier ? 'Polecany' : 'Nowy'}
                      </span>
                    )}
                  </td>
                  <td>
                    {sc && sc.plays > 0 ? (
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
                      {!isCustomOrMidi && (
                        <button
                          type="button"
                          className="btn btn--ghost"
                          style={{ padding: '4px 6px', fontSize: 12 }}
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedSongId(isExpanded ? null : s.id)}
                          title="Zobacz wszystkie 5 poziomów i wykres postępu"
                        >
                          {isExpanded ? 'Zwiń' : 'Szczegóły'}
                        </button>
                      )}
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
                        onClick={() => onSelectSong(s, isCustomOrMidi ? null : previewTier)}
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
                {isExpanded && !isCustomOrMidi && (
                  <tr className="song-detail-row">
                    <td colSpan={10}>
                      <SongDetailPanel
                        song={s}
                        selectedTier={previewTier}
                        onSelectTier={(t) => handleSetRowTier(s.id, t)}
                        onPlayTier={(songObj, t) => onSelectSong(songObj, t)}
                        progress={progress}
                        attempts={attempts}
                        pianistProfile={pianistProfile}
                        selectedToneId={selectedToneBySong[s.id] || null}
                        onSelectTone={onSelectSongTone}
                        midiConnected={midiConnected}
                        midiState={midiState}
                        onSelectLiveToneMode={onSelectLiveToneMode}
                        onClose={() => setExpandedSongId(null)}
                      />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );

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

        <div className="page-head__right">
          {pianistProfile && (
            <span className="page-caption">
              Twój poziom: <strong>{pianistProfile.rankLabel}</strong> ({pianistProfile.skillTier.toFixed(1).replace('.', ',')}/5)
            </span>
          )}
          <button type="button" className="btn btn--primary" onClick={onOpenImport}>
            {IS_STORE_BUILD ? 'Importuj plik MIDI / audio' : 'Dodaj z YouTube lub MIDI'}
          </button>
        </div>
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
                  <span className="pick-col__dur">{formatTime(item.duration ?? item.song.duration)}</span>
                </div>
                <div className="pick-col__bot">
                  <div style={{ minWidth: 0 }}>
                    <div className="pick-col__title">{item.song.title}</div>
                    <div className="pick-col__sub">
                      {item.song.artist}
                      {item.tier ? ` · Poz. ${item.tier} (${item.scopeLabel})` : ''}
                      {item.song.keySignature ? `, ${item.song.keySignature}` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => onSelectSong(item.song, item.tier)}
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

      {/* Structured Two-Row Editorial Filter Bar (Gatunek + Lata + Grupuj + Szukaj) */}
      <div className="repertoire-filters repertoire-filters--stacked">
        {/* Row 1: Genres */}
        <div className="repertoire-filter-row">
          <span className="filter-axis-label">Gatunek</span>
          <div className="cat-links" role="group" aria-label="Filtruj według gatunku">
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
            {SONG_GENRES.filter((g) => g !== 'Wszystkie').map((genre) => (
              <button
                key={genre}
                type="button"
                className={`cat-link ${category === genre ? 'cat-link--active' : ''}`}
                onClick={() => setCategory(genre)}
              >
                {genre}
              </button>
            ))}
            <button
              type="button"
              className={`cat-link ${category === OWN_FILTER_ID ? 'cat-link--active' : ''}`}
              onClick={() => setCategory(OWN_FILTER_ID)}
            >
              Własne{ownCount > 0 ? ` (${ownCount})` : ''}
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
        </div>

        {/* Row 2: Years / Decades + Grouping + Search & Difficulty */}
        <div className="repertoire-filter-row repertoire-filter-row--split">
          <div className="repertoire-decade-wrap">
            <span className="filter-axis-label">Lata</span>
            <div className="cat-links cat-links--decades" role="group" aria-label="Filtruj według lat">
              {SONG_DECADES.map((dec) => (
                <button
                  key={dec}
                  type="button"
                  className={`cat-link ${decadeFilter === dec ? 'cat-link--active' : ''}`}
                  onClick={() => setDecadeFilter(dec)}
                >
                  {dec === 'Wszystkie lata' ? 'Wszystkie' : dec}
                </button>
              ))}
            </div>
          </div>

          <div className="repertoire-controls">
            <div className="seg-group" role="group" aria-label="Sposób grupowania listy">
              {[
                ['decade', 'Wg lat'],
                ['genre', 'Wg gatunku'],
                ['flat', 'Lista'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className="seg-btn"
                  aria-pressed={groupBy === key}
                  onClick={() => setGroupBy(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="input repertoire-search"
              aria-label="Szukaj tytułu, artysty lub roku"
              placeholder="Szukaj tytułu, artysty lub roku…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="select repertoire-diff"
              aria-label="Wybierz domyślny poziom podglądu wszystkich utworów"
              value={diffFilter}
              onChange={(e) => {
                const next = Number(e.target.value);
                setDiffFilter(next);
                setSelectedTierBySong({});
              }}
            >
              <option value={0}>Poziom: Dopasowany</option>
              <option value={1}>1 · Początkujący (fragment)</option>
              <option value={2}>2 · Podstawowy (fragment)</option>
              <option value={3}>3 · Średni (rozszerzony)</option>
              <option value={4}>4 · Zaawansowany (całość)</option>
              <option value={5}>5 · Mistrzowski (całość · koncert)</option>
            </select>
            <select
              className="select repertoire-status"
              aria-label="Filtruj według postępu"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Wszystkie statusy</option>
              <option value="played">Grane</option>
              <option value="mastered">Opanowane</option>
              <option value="unplayed">Nowe (niegrane)</option>
            </select>
          </div>
        </div>

        {/* Subtle Result Count & Expand/Collapse Bar */}
        <div className="repertoire-summary-bar">
          <span className="repertoire-summary-text">
            Wyświetlono <strong className="repertoire-summary-num">{formatSongCount(filtered.length)}</strong>
            {groupBy !== 'flat' && groupedSections.length > 1
              ? ` w ${groupedSections.length} grupach`
              : ''}
            {` · ${curatedSongs.length * 5} aranżacji (poziomy 1–5)`}
            {hasActiveFilters && (
              <button
                type="button"
                className="repertoire-reset-link"
                onClick={() => {
                  setQuery('');
                  setCategory('Wszystkie');
                  setDecadeFilter('Wszystkie lata');
                  setDiffFilter(0);
                  setStatusFilter('all');
                  setSelectedTierBySong({});
                }}
              >
                Wyczyść filtry
              </button>
            )}
          </span>
          {groupBy !== 'flat' && groupedSections.length > 1 && (
            <button
              type="button"
              className="repertoire-collapse-all"
              onClick={handleToggleAllGroups}
            >
              {allCollapsed ? 'Rozwiń wszystkie grupy' : 'Zwiń wszystkie grupy'}
            </button>
          )}
        </div>
      </div>

      {/* Grouped or Flat Horizontal-Rule Song Tables */}
      {filtered.length === 0 ? (
        <div className="empty-atelier">
          <p>Brak utworów spełniających wybrane kryteria.</p>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => {
              setQuery('');
              setCategory('Wszystkie');
              setDecadeFilter('Wszystkie lata');
              setDiffFilter(0);
              setStatusFilter('all');
              setSelectedTierBySong({});
            }}
          >
            Pokaż wszystkie utwory
          </button>
        </div>
      ) : groupBy === 'flat' ? (
        renderSongTable(filtered)
      ) : (
        <div className="song-groups-stack">
          {groupedSections.map((group) => {
            const isCollapsed = collapsedGroups.has(group.key);
            return (
              <section key={group.key} className="song-group-section" aria-label={group.heading}>
                <button
                  type="button"
                  className="song-group-head"
                  aria-expanded={!isCollapsed}
                  onClick={() => toggleGroupCollapsed(group.key)}
                >
                  <span className="song-group-title">{group.heading}</span>
                  <span className="song-group-meta">
                    <span className="song-group-count">{formatSongCount(group.songs.length)}</span>
                    <span className="song-group-toggle" aria-hidden="true">
                      {isCollapsed ? '+' : '−'}
                    </span>
                  </span>
                </button>
                {!isCollapsed && renderSongTable(group.songs)}
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
