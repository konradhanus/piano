/**
 * Screen 11: "Odkrywaj" — Instagram Reels / TikTok Style Infinite-Scroll Discovery Feed
 * crafted in Piano Studio Atelier v2 aesthetic (Steinway Ebony + Hammer Brass).
 *
 * Features:
 *  - Vertical snap-scroll infinite stream of square live falling-notes + piano keyboard cards
 *  - Real-time TikTok Monolith + Instagram Reels 3-stage algorithm (watch time, completion,
 *    rewatches, fast skips, favorites, Studio launches, 75/25 exploitation/exploration, diversity)
 *  - Displays Title, Artist, Difficulty (1–4), Practiced Time on this song, and FSRS/Best score
 *  - Auto-plays audio directly to connected Casio LK-280 USB MIDI speakers + physical LEDs (or laptop synth)
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import ReelPreviewCanvas from '../components/ReelPreviewCanvas.jsx';
import { pianoSynth } from '../audio/pianoSynth.js';
import { casioMidi } from '../midi/casioMidi.js';
import { getMemoryStatus } from '../retention/fsrsEngine.js';
import {
  createDefaultReelsProfile,
  loadReelsProfile,
  saveReelsProfile,
  recordReelSignal,
  generateReelsBatch,
  summarizeAlgorithmProfile,
} from '../retention/reelsFeedEngine.js';

import {
  DIFFICULTY_LABELS,
  getSongArrangement,
  getTierMeta,
} from '../data/arrangementEngine.js';
import {
  getArrangementScore,
  getSongTierStatusMap,
  recommendTierForSong,
} from '../retention/skillAnalytics.js';
import { TierLadderControl } from '../components/SongTierLadder.jsx';
import { applyCasioTone, resolveToneForSong } from '../components/SongTonePicker.jsx';

function formatSongInvestedTime(seconds, fallbackScore, songDuration) {
  let sec = Math.max(0, Math.floor(Number(seconds) || 0));
  if (sec === 0 && fallbackScore?.plays > 0) {
    sec = Math.round(fallbackScore.plays * (songDuration || 25));
  }
  if (sec <= 0) return '0 min';
  if (sec < 60) return `${sec} s`;
  const mins = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (mins < 60) {
    return remSec > 0 && mins < 10 ? `${mins} min ${remSec} s` : `${mins} min`;
  }
  const hrs = Math.floor(mins / 60);
  const remMin = mins % 60;
  return `${hrs} h ${remMin} min`;
}

export default function ReelsFeedView({
  songs = [],
  progress = {},
  attempts = [],
  pianistProfile = null,
  fsrsCards = {},
  favorites = [],
  mastery = {},
  glickoRating = 1200,
  stageTheme = 'ribbon',
  notation = 'pl',
  midiState = {},
  selectedToneBySong = {},
  onSelectSong,
  onToggleFavorite,
}) {
  const [feedMode, setFeedMode] = useState('for_you'); // 'for_you' | 'favorites' | 'discover'
  const [tierBySong, setTierBySong] = useState({});
  const [profile, setProfile] = useState(loadReelsProfile);
  const profileRef = useRef(profile);
  profileRef.current = profile;

  const [sessionSeed] = useState(() => Math.floor(Date.now() / 1000) % 100000);
  const [items, setItems] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(() => {
    try {
      return Boolean(pianoSynth.ctx && pianoSynth.ctx.state === 'running');
    } catch {
      return false;
    }
  });
  const [activeProgress, setActiveProgress] = useState(0);
  const [activeLoops, setActiveLoops] = useState(0);
  const [showAlgoPanel, setShowAlgoPanel] = useState(false);

  const scrollerRef = useRef(null);
  const slideRefs = useRef(new Map());

  const favoriteSet = useMemo(() => new Set(favorites || []), [favorites]);
  const activeReelSong = items[activeIndex]?.song || null;

  // Apply the active reel card's Casio LK-280 tone & Web Audio synth profile on scroll
  useEffect(() => {
    if (!activeReelSong) return;
    const tone = resolveToneForSong(activeReelSong, selectedToneBySong);
    applyCasioTone(tone, { preview: false });
  }, [activeReelSong?.id, selectedToneBySong]);
  const songScores = progress?.songScores || {};
  const songPracticeSeconds = mastery?.songPracticeSeconds || {};
  const keyboardAudioActive = Boolean(
    midiState?.activeOutputId && midiState.activeOutputId !== '__none__' && midiState?.settings?.sendAudioToCasio
  );

  // Build fresh initial batch whenever feedMode or song catalog changes
  useEffect(() => {
    if (!songs || songs.length === 0) return;
    const firstBatch = generateReelsBatch(songs, {
      profile: profileRef.current,
      progress,
      fsrsCards,
      favorites,
      songPracticeSeconds,
      glickoRating,
      feedMode,
      excludeIds: [],
      recentHistory: [],
      startIndex: 0,
      batchSize: 8,
      sessionSeed,
    });
    setItems(firstBatch);
    setActiveIndex(0);
    setActiveProgress(0);
    setActiveLoops(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedMode, songs.length, sessionSeed]);

  // Infinite scroll batch appending whenever activeIndex nears the end of current queue
  useEffect(() => {
    if (items.length === 0 || songs.length === 0) return;
    if (activeIndex < items.length - 3) return;

    const excludeIds = items.map((it) => it.song.id);
    const recentHistory = items.slice(-6).map((it) => ({
      genre: it.song.genre || it.song.category,
      artist: it.song.artist,
      decade: it.song.decade,
    }));

    const nextBatch = generateReelsBatch(songs, {
      profile: profileRef.current,
      progress,
      fsrsCards,
      favorites,
      songPracticeSeconds,
      glickoRating,
      feedMode,
      excludeIds,
      recentHistory,
      startIndex: items.length,
      batchSize: 8,
      sessionSeed,
    });

    if (nextBatch.length > 0) {
      setItems((prev) => [...prev, ...nextBatch]);
    }
  }, [activeIndex, items, songs, progress, fsrsCards, favorites, songPracticeSeconds, glickoRating, feedMode, sessionSeed]);

  // Track whichever card is closest to the vertical center of the scroll viewport
  // (works reliably even when 3 cards — previous peek, active card, next peek — are visible at once)
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root || items.length === 0) return;

    let rafLock = 0;
    const syncCenteredCard = () => {
      rafLock = 0;
      const rootRect = root.getBoundingClientRect();
      const centerY = rootRect.top + rootRect.height * 0.5;
      let bestIdx = 0;
      let bestDist = Infinity;

      slideRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const elCenter = r.top + r.height * 0.5;
        const dist = Math.abs(elCenter - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex((prev) => {
        if (prev !== bestIdx) {
          setActiveProgress(0);
          setActiveLoops(0);
        }
        return bestIdx;
      });
    };

    const onScroll = () => {
      if (!rafLock) {
        rafLock = requestAnimationFrame(syncCenteredCard);
      }
    };

    root.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(
      () => onScroll(),
      { root, rootMargin: '-35% 0px -35% 0px', threshold: [0, 0.5] }
    );

    slideRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      root.removeEventListener('scroll', onScroll);
      observer.disconnect();
      if (rafLock) cancelAnimationFrame(rafLock);
    };
  }, [items.length]);

  const scrollToIndex = useCallback(
    (targetIdx) => {
      const clamped = Math.max(0, Math.min(items.length - 1, targetIdx));
      const el = slideRefs.current.get(clamped);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    [items.length]
  );

  // Unlock browser Web Audio cleanly on first user interaction inside the feed
  const handleUnlockAudio = useCallback(() => {
    pianoSynth.unlock();
    setAudioUnlocked(true);
    setMuted(false);
  }, []);

  // Keyboard shortcuts (ArrowDown / J -> next, ArrowUp / K -> prev, M -> mute)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        handleUnlockAudio();
        scrollToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        handleUnlockAudio();
        scrollToIndex(activeIndex - 1);
      } else if (e.key === 'm' || e.key === 'M') {
        setMuted((prev) => {
          const next = !prev;
          if (next) {
            casioMidi.allLightsOff();
            pianoSynth.allNotesOff();
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, scrollToIndex, handleUnlockAudio]);

  // Real-time online signal ingestion (Monolith pattern)
  const ingestSignal = useCallback((song, event) => {
    setProfile((prev) => {
      const next = recordReelSignal(prev, song, event, Date.now());
      saveReelsProfile(next);
      return next;
    });
  }, []);

  const handleDwellComplete = useCallback(
    ({ song, dwellMs, durationMs, loops }) => {
      ingestSignal(song, { type: 'dwell', dwellMs, durationMs, loops });
    },
    [ingestSignal]
  );

  const handlePlayInStudio = useCallback(
    (song, tier = null) => {
      casioMidi.allLightsOff();
      pianoSynth.allNotesOff();
      ingestSignal(song, { type: 'play_in_studio' });
      onSelectSong?.(song, tier);
    },
    [ingestSignal, onSelectSong]
  );

  const handleLikeToggle = useCallback(
    (song) => {
      handleUnlockAudio();
      const willAdd = !favoriteSet.has(song.id);
      ingestSignal(song, { type: 'favorite', added: willAdd });
      onToggleFavorite?.(song.id);
    },
    [favoriteSet, ingestSignal, onToggleFavorite, handleUnlockAudio]
  );

  const handleNotInterested = useCallback(
    (song, idx) => {
      handleUnlockAudio();
      ingestSignal(song, { type: 'not_interested' });
      scrollToIndex(idx + 1);
    },
    [ingestSignal, scrollToIndex, handleUnlockAudio]
  );

  const handleResetProfile = () => {
    const fresh = createDefaultReelsProfile(Date.now());
    saveReelsProfile(fresh);
    setProfile(fresh);
    setShowAlgoPanel(false);
  };

  const algoSummary = useMemo(
    () => summarizeAlgorithmProfile(profile, songs, favorites),
    [profile, songs, favorites]
  );

  return (
    <div className="reels-shell">
      {/* Calm Top Floating Mode Strip */}
      <div className="reels-topbar">
        <div className="reels-modes" role="tablist" aria-label="Tryb algorytmu Odkrywaj">
          {[
            ['for_you', 'Dla Ciebie'],
            ['favorites', `Ulubione (${favorites.length})`],
            ['discover', 'Odkrycia'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              className={`reels-mode-tab ${feedMode === id ? 'reels-mode-tab--active' : ''}`}
              aria-selected={feedMode === id}
              onClick={() => {
                handleUnlockAudio();
                setFeedMode(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="reels-topbar-right">
          <span className="reels-counter" aria-label="Pozycja w strumieniu">
            #{activeIndex + 1} · {songs.length} utworów
          </span>
          <button
            type="button"
            className={`reels-algo-btn ${showAlgoPanel ? 'reels-algo-btn--open' : ''}`}
            onClick={() => setShowAlgoPanel((v) => !v)}
            aria-expanded={showAlgoPanel}
          >
            {algoSummary.topGenres.length > 0
              ? `Algorytm: ${algoSummary.topGenres[0].name}`
              : 'Algorytm: 75/25'}
          </button>
        </div>
      </div>

      {/* Transparent Algorithm Popover (shows live learned TikTok/Reels taste vector) */}
      {showAlgoPanel && (
        <aside className="reels-algo-popover" aria-label="Profil algorytmu rekomendacji">
          <div className="reels-algo-popover__head">
            <span>Twój algorytm Odkrywaj (Reels / Monolith)</span>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShowAlgoPanel(false)}>
              ×
            </button>
          </div>
          <p className="reels-algo-popover__desc">
            Uczy się w czasie rzeczywistym z czasu oglądania, powtórzeń pętli, szybkich pominięć (&lt;2,4 s),
            ulubionych oraz otwieranych utworów. Co 4. kafelek to kontrolowane odkrycie (75% dopasowanie / 25% eksploracja).
          </p>
          <div className="reels-algo-metrics">
            <div className="reels-algo-row">
              <span>Top gatunki</span>
              <strong>
                {algoSummary.topGenres.length > 0
                  ? algoSummary.topGenres.map((g) => g.name).join(' · ')
                  : 'Dopiero zbieram sygnały'}
              </strong>
            </div>
            <div className="reels-algo-row">
              <span>Ulubiona epoka</span>
              <strong>{algoSummary.topDecade || 'Wszystkie dekady'}</strong>
            </div>
            <div className="reels-algo-row">
              <span>Przetworzone sygnały</span>
              <strong className="mono">{algoSummary.totalInteractions}</strong>
            </div>
          </div>
          <div className="reels-algo-popover__foot">
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleResetProfile}>
              Wyzeruj profil gustu
            </button>
          </div>
        </aside>
      )}

      {/* Vertical Infinite Snap-Scroll Stream */}
      <div className="reels-scroller" ref={scrollerRef} aria-label="Strumień utworów Odkrywaj">
        {items.map((item, idx) => {
          const s = item.song;
          const isActive = idx === activeIndex;
          const isNear = Math.abs(idx - activeIndex) <= 2;
          const isFav = favoriteSet.has(s.id);
          const isCurated = !s.source || s.source === 'curated';
          const defT = s.defaultTier || s.difficulty || 2;
          const recInfo = isCurated
            ? recommendTierForSong(s, { pianistProfile, progress, attempts })
            : null;
          const activeTier = isCurated ? tierBySong[s.id] || recInfo?.tier || defT : s.difficulty || 2;
          const previewSong = isCurated && isNear ? getSongArrangement(s, activeTier) || s : s;
          const tierMeta = getTierMeta(activeTier);
          const statusMap = isCurated ? getSongTierStatusMap(progress, s.id, defT) : {};
          const sc = isCurated ? getArrangementScore(progress, s.id, activeTier, defT) : songScores[s.id];
          const fsrsCard = fsrsCards[`song:${s.id}::t${activeTier}`] || fsrsCards[`song:${s.id}`];
          const mem = getMemoryStatus(fsrsCard);
          const investedLabel = formatSongInvestedTime(songPracticeSeconds[s.id], sc, previewSong.duration);
          const diff = activeTier;

          return (
            <article
              key={item.feedKey}
              data-reel-index={idx}
              ref={(el) => {
                if (el) slideRefs.current.set(idx, el);
                else slideRefs.current.delete(idx);
              }}
              className={`reel-slide ${isActive ? 'reel-slide--active' : ''}`}
            >
              <div className="reel-stage-row">
                {/* Main Instagram-Style Square Card */}
                <div
                  className="reel-card"
                  onClick={
                    !isActive
                      ? () => {
                          handleUnlockAudio();
                          scrollToIndex(idx);
                        }
                      : undefined
                  }
                >
                  {/* Top Editorial Strip */}
                  <div className="reel-card__head">
                    <span className={`reel-reason ${item.slotKind === 'explore' ? 'reel-reason--explore' : ''}`}>
                      {item.reason}
                    </span>
                    <span className="reel-head-meta">
                      {s.year ? `${s.year} · ` : ''}
                      {previewSong.bpm} BPM
                      {isCurated ? ` · ${tierMeta.defaultScope === 'full' ? 'całość' : tierMeta.defaultScopeLabel}` : ''}
                      {isActive && activeLoops > 0 ? ` · ${activeLoops + 1}×` : ''}
                    </span>
                  </div>

                  {/* Square Live Falling-Notes + Piano Keyboard Frame */}
                  <div className="reel-card__square">
                    {isNear ? (
                      <ReelPreviewCanvas
                        song={previewSong}
                        isActive={isActive}
                        renderPreview={isNear}
                        muted={muted}
                        audioUnlocked={audioUnlocked}
                        onRequestUnlockAudio={handleUnlockAudio}
                        stageTheme={stageTheme}
                        notation={notation}
                        onDwellComplete={handleDwellComplete}
                        onProgressTick={
                          isActive
                            ? (pct, loops) => {
                                setActiveProgress(pct);
                                setActiveLoops(loops);
                              }
                            : undefined
                        }
                      />
                    ) : (
                      <div className="reel-stage-placeholder" aria-hidden="true" />
                    )}

                    {/* Crisp 2px Hammer Brass Progress Rail */}
                    <div className="reel-progress-track" aria-hidden="true">
                      <div
                        className="reel-progress-fill"
                        style={{ transform: `scaleX(${isActive ? activeProgress : 0})` }}
                      />
                    </div>
                  </div>

                  {/* Card Footer: Title, Difficulty, Time Dedicated, Best/FSRS + Primary CTA */}
                  <div className="reel-card__foot">
                    <div className="reel-card__title-row">
                      <div className="reel-card__titles">
                        <h2 className="reel-card__title">{s.title}</h2>
                        <div className="reel-card__artist">
                          {s.artist}
                          {s.keySignature ? ` · ${s.keySignature}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => handlePlayInStudio(s, isCurated ? activeTier : null)}
                      >
                        Zagraj w Studiu
                      </button>
                    </div>

                    <div className="reel-stats-bar">
                      <div className="reel-stat">
                        <span className="reel-stat__label">Poziom ({DIFFICULTY_LABELS[diff] || 'Podstawowy'})</span>
                        <span className="reel-stat__val">
                          {isCurated ? (
                            <TierLadderControl
                              size="sm"
                              selectedTier={activeTier}
                              recommendedTier={recInfo?.tier || 0}
                              statusMap={statusMap}
                              onSelectTier={(t) => setTierBySong((prev) => ({ ...prev, [s.id]: t }))}
                              ariaLabel={`Poziom trudności dla ${s.title}`}
                            />
                          ) : (
                            <span className="reel-diff-pips" aria-hidden="true">
                              {[1, 2, 3, 4, 5].map((lvl) => (
                                <span key={lvl} className={`reel-pip ${lvl <= diff ? 'reel-pip--on' : ''}`} />
                              ))}
                            </span>
                          )}
                        </span>
                      </div>

                      <span className="vrule" style={{ height: 26 }} aria-hidden="true" />

                      <div className="reel-stat">
                        <span className="reel-stat__label">Poświęcony czas</span>
                        <span className="reel-stat__val reel-stat__val--mono">{investedLabel}</span>
                      </div>

                      <span className="vrule" style={{ height: 26 }} aria-hidden="true" />

                      <div className="reel-stat">
                        <span className="reel-stat__label">Postęp</span>
                        <span className="reel-stat__val reel-stat__val--mono">
                          {sc
                            ? `${sc.bestGrade || ''} ${sc.bestAccuracy}%`
                            : mem.percent !== null
                            ? `FSRS ${mem.percent}%`
                            : 'Nowy utwór'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instagram / TikTok Style Minimal Right Action Rail */}
                <div className="reel-rail" aria-label="Akcje utworu">
                  <button
                    type="button"
                    className={`reel-rail-btn ${isFav ? 'reel-rail-btn--fav' : ''}`}
                    onClick={() => handleLikeToggle(s)}
                    aria-pressed={isFav}
                    title={isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych (wzmacnia ten styl)'}
                  >
                    <span className="reel-rail-btn__icon">{isFav ? '★' : '☆'}</span>
                    <span className="reel-rail-btn__lbl">{isFav ? 'Lubię' : 'Polub'}</span>
                  </button>

                  <button
                    type="button"
                    className={`reel-rail-btn ${!muted ? 'reel-rail-btn--on' : ''}`}
                    onClick={() => {
                      if (muted) {
                        handleUnlockAudio();
                      } else {
                        setMuted(true);
                        casioMidi.allLightsOff();
                        pianoSynth.allNotesOff();
                      }
                    }}
                    title={muted ? 'Włącz dźwięk' : 'Wycisz podgląd'}
                  >
                    <span className="reel-rail-btn__icon">{muted ? '✕' : '♪'}</span>
                    <span className="reel-rail-btn__lbl">
                      {muted ? 'Cisza' : keyboardAudioActive ? 'Casio' : 'Dźwięk'}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="reel-rail-btn"
                    onClick={() => handleNotInterested(s, idx)}
                    title="Pomiń — mniej utworów w tym stylu"
                  >
                    <span className="reel-rail-btn__icon">⊘</span>
                    <span className="reel-rail-btn__lbl">Mniej</span>
                  </button>

                  <span className="reel-rail-sep" aria-hidden="true" />

                  <button
                    type="button"
                    className="reel-rail-btn"
                    disabled={idx === 0}
                    onClick={() => {
                      handleUnlockAudio();
                      scrollToIndex(idx - 1);
                    }}
                    aria-label="Poprzedni utwór"
                    title="Poprzedni (strzałka w górę)"
                  >
                    <span className="reel-rail-btn__icon">↑</span>
                  </button>

                  <button
                    type="button"
                    className="reel-rail-btn"
                    onClick={() => {
                      handleUnlockAudio();
                      scrollToIndex(idx + 1);
                    }}
                    aria-label="Następny utwór"
                    title="Następny (strzałka w dół)"
                  >
                    <span className="reel-rail-btn__icon">↓</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
