/**
 * Root Application Shell for Piano Studio (Atelier v2 — Ritual-First 4-Destination IA).
 * Destinations:
 *  - Ćwicz (#studio)
 *  - Repertuar (#utwory — Catalog + nested YouTube/Audio/MIDI Import #youtube)
 *  - Kurs i Trener (#kurs — 7-module Syllabus + FSRS Trainer + Focused Piano Storm / Glicko-2 Arena)
 *  - Postęp (#postep — Dedicated 3-tab Workspace: Rytuał i misje, Licznik 10 000 godzin, Brzmienia i motywy)
 * Plus Casio LK-280 Hardware MIDI Sheet triggered from right corner of the 56px Calm Topbar.
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { CURATED_SONGS } from './data/songs.js';
import { IS_STORE_BUILD } from './data/storeEdition.js';
import { clampTier, getSongArrangement } from './data/arrangementEngine.js';
import { ALL_LESSONS } from './data/course.js';
import { computePianistProfile, recommendTierForSong } from './retention/skillAnalytics.js';
import { casioMidi } from './midi/casioMidi.js';
import { pianoSynth } from './audio/pianoSynth.js';
import { getCasioToneById } from './data/casioTones.js';
import { applyCasioTone, resolveToneForSong } from './components/SongTonePicker.jsx';
import { rearrangeLocalSong } from './midi/midiParser.js';
import { buildApiUrl, parseApiJson, probeBackendHealth } from './utils/apiClient.js';
import {
  formatMasteryCountdown,
  masteryTracker,
} from './utils/masteryTracker.js';
import {
  getTodayKey,
  loadAttempts,
  loadBanditState,
  loadCheaterMode,
  loadCustomCategories,
  loadFavorites,
  loadFsrsCards,
  loadGlickoState,
  loadLocalMidis,
  loadPrefs,
  loadProgress,
  loadQuestsState,
  loadRewards,
  loadSongTones,
  saveBanditState,
  saveCheaterMode,
  saveCustomCategories,
  saveFavorites,
  saveGlickoState,
  saveLocalMidis,
  savePrefs,
  saveQuestsState,
  saveRewards,
  saveSongTones,
} from './utils/storage.js';
import { applyQuestProgress } from './retention/questEngine.js';
import { rollMysteryDrop } from './retention/rewardEngine.js';
import { launchConfetti } from './retention/rhythmScoring.js';
import { selectRecoveringBanditTrigger } from './retention/recommenderBandit.js';
import { monetization } from './services/monetization.js';
import {
  configureNativeShell,
  isNativeApp,
  scheduleDailyPracticeReminder,
} from './services/nativePlatform.js';
import StudioView from './views/StudioView.jsx';
import ReelsFeedView from './views/ReelsFeedView.jsx';
import CourseView from './views/CourseView.jsx';
import LibraryView from './views/LibraryView.jsx';
import YouTubeView from './views/YouTubeView.jsx';
import ProgressView from './views/ProgressView.jsx';
import MidiModal from './components/MidiModal.jsx';
import RemoveAdsModal from './components/RemoveAdsModal.jsx';
import AdBannerSlot, { shouldShowAdBannerSlot } from './components/AdBannerSlot.jsx';

const NAV_ITEMS = [
  { id: 'studio', label: 'Ćwicz' },
  { id: 'odkrywaj', label: 'Odkrywaj' },
  { id: 'utwory', label: 'Repertuar' },
  { id: 'kurs', label: 'Kurs i Trener' },
  { id: 'postep', label: 'Postęp' },
];

function routeToHash({ tab, repertoireSub = 'catalog', progressTab = 'ritual' }) {
  if (tab === 'odkrywaj') return '#odkrywaj';
  if (tab === 'utwory') {
    return repertoireSub === 'import' ? (IS_STORE_BUILD ? '#import' : '#youtube') : '#utwory';
  }
  if (tab === 'postep') {
    if (progressTab === 'clock') return '#postep-zegar';
    if (progressTab === 'collection') return '#postep-brzmienia';
    if (progressTab === 'analytics') return '#postep-analityka';
    return '#postep';
  }
  if (tab === 'kurs') return '#kurs';
  return '#studio';
}

function parseRouteFromHash() {
  const raw = (window.location.hash || '#studio').replace('#', '').toLowerCase();
  if (raw === 'odkrywaj' || raw === 'reels' || raw === 'feed') {
    return { tab: 'odkrywaj', repertoireSub: 'catalog', progressTab: 'ritual' };
  }
  if (raw === 'youtube' || raw === 'import') {
    return { tab: 'utwory', repertoireSub: 'import', progressTab: 'ritual' };
  }
  if (raw === 'postep-zegar' || raw === 'clock') {
    return { tab: 'postep', repertoireSub: 'catalog', progressTab: 'clock' };
  }
  if (raw === 'postep-brzmienia' || raw === 'collection') {
    return { tab: 'postep', repertoireSub: 'catalog', progressTab: 'collection' };
  }
  if (raw === 'postep-analityka' || raw === 'analytics') {
    return { tab: 'postep', repertoireSub: 'catalog', progressTab: 'analytics' };
  }
  if (raw === 'postep') {
    return { tab: 'postep', repertoireSub: 'catalog', progressTab: 'ritual' };
  }
  if (raw === 'kurs') {
    return { tab: 'kurs', repertoireSub: 'catalog', progressTab: 'ritual' };
  }
  if (raw === 'utwory' || raw === 'repertuar') {
    return { tab: 'utwory', repertoireSub: 'catalog', progressTab: 'ritual' };
  }
  return { tab: 'studio', repertoireSub: 'catalog', progressTab: 'ritual' };
}

function buildAncestorChain(route) {
  const root = { tab: 'studio', repertoireSub: 'catalog', progressTab: 'ritual' };
  if (route.tab === 'studio') return [root];
  if (route.tab === 'utwory' && route.repertoireSub === 'import') {
    return [root, { ...root, tab: 'utwory', repertoireSub: 'catalog' }, route];
  }
  if (route.tab === 'postep' && route.progressTab !== 'ritual') {
    return [root, { ...root, tab: 'postep', progressTab: 'ritual' }, route];
  }
  return [root, route];
}

export default function App() {
  const initialRoute = useMemo(parseRouteFromHash, []);
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [repertoireSub, setRepertoireSub] = useState(initialRoute.repertoireSub);
  const [progressInitialTab, setProgressInitialTab] = useState(initialRoute.progressTab);

  const [prefs, setPrefs] = useState(loadPrefs);
  const [progress, setProgress] = useState(loadProgress);
  const [attempts, setAttempts] = useState(loadAttempts);
  const [fsrsCards, setFsrsCards] = useState(loadFsrsCards);
  const [glicko, setGlicko] = useState(loadGlickoState);
  const [rewards, setRewards] = useState(loadRewards);
  const [questsState, setQuestsState] = useState(loadQuestsState);
  const questsStateRef = useRef(questsState);
  questsStateRef.current = questsState;
  const [banditState, setBanditState] = useState(loadBanditState);
  const [midiState, setMidiState] = useState(() => casioMidi.getSnapshot());
  const [midiModalOpen, setMidiModalOpen] = useState(false);
  const [monetizationState, setMonetizationState] = useState(() => monetization.getSnapshot());
  const [removeAdsModalOpen, setRemoveAdsModalOpen] = useState(false);
  const bannerRequestedRef = useRef(false);
  const [mastery, setMastery] = useState(() => masteryTracker.getSnapshot());
  const [favorites, setFavorites] = useState(loadFavorites);
  const [customCategories, setCustomCategories] = useState(loadCustomCategories);
  const [selectedToneBySong, setSelectedToneBySong] = useState(loadSongTones);
  const selectedToneBySongRef = useRef(selectedToneBySong);
  selectedToneBySongRef.current = selectedToneBySong;
  const [cheaterMode, setCheaterMode] = useState(loadCheaterMode);

  const [activeSong, setActiveSong] = useState(() => {
    const base = CURATED_SONGS.find((s) => s.id === 'oda-do-radosci') || CURATED_SONGS[0];
    return getSongArrangement(base, base?.defaultTier || 1) || base;
  });
  const [activeLesson, setActiveLesson] = useState(null);

  const [backendHealth, setBackendHealth] = useState(null);
  const [customSongs, setCustomSongs] = useState([]);
  const [localMidis, setLocalMidis] = useState(loadLocalMidis);

  const routeStateRef = useRef({
    tab: initialRoute.tab,
    repertoireSub: initialRoute.repertoireSub,
    progressTab: initialRoute.progressTab,
    songId: activeSong?.id || null,
    songTier: activeSong?.tier || null,
    lessonId: null,
    midiModalOpen: false,
  });
  routeStateRef.current = {
    tab: activeTab,
    repertoireSub,
    progressTab: progressInitialTab,
    songId: activeSong?.id || null,
    songTier: activeSong?.tier || null,
    lessonId: activeLesson?.id || null,
    midiModalOpen,
  };

  const allSongsRef = useRef(CURATED_SONGS);
  allSongsRef.current = [...customSongs, ...localMidis, ...CURATED_SONGS];

  const pushAppHistory = useCallback((nextState) => {
    const entry = { __pianoStudio: true, ...nextState };
    const nextHash = routeToHash(entry);
    const cur = window.history.state;
    const sameEntry =
      cur?.__pianoStudio &&
      cur.tab === entry.tab &&
      cur.repertoireSub === entry.repertoireSub &&
      cur.progressTab === entry.progressTab &&
      cur.songId === entry.songId &&
      cur.songTier === entry.songTier &&
      cur.lessonId === entry.lessonId &&
      Boolean(cur.midiModalOpen) === Boolean(entry.midiModalOpen);
    if (!sameEntry) {
      window.history.pushState(entry, '', nextHash);
    }
  }, []);

  const navigateTo = useCallback(
    (tabId, sub = null, extra = {}) => {
      const nextRepertoireSub =
        tabId === 'utwory' ? sub || 'catalog' : 'catalog';
      const nextProgressTab =
        tabId === 'postep' ? sub || 'ritual' : routeStateRef.current.progressTab;
      const nextSongId =
        'songId' in extra ? extra.songId : routeStateRef.current.songId;
      const nextSongTier =
        'songTier' in extra ? extra.songTier : routeStateRef.current.songTier;
      const nextLessonId =
        'lessonId' in extra ? extra.lessonId : tabId === 'studio' ? routeStateRef.current.lessonId : null;

      setActiveTab(tabId);
      if (tabId === 'utwory') setRepertoireSub(nextRepertoireSub);
      if (tabId === 'postep') setProgressInitialTab(nextProgressTab);
      setMidiModalOpen(false);
      setRemoveAdsModalOpen(false);

      pushAppHistory({
        tab: tabId,
        repertoireSub: nextRepertoireSub,
        progressTab: nextProgressTab,
        songId: nextSongId,
        songTier: nextSongTier,
        lessonId: nextLessonId,
        midiModalOpen: false,
      });
    },
    [pushAppHistory]
  );

  // Seed parent screen hierarchy on initial load & react cleanly to Browser Back / Forward (popstate)
  useEffect(() => {
    if (!window.history.state?.__pianoStudio) {
      const chain = buildAncestorChain(initialRoute);
      const baseMeta = {
        songId: routeStateRef.current.songId,
        lessonId: routeStateRef.current.lessonId,
        midiModalOpen: false,
      };
      window.history.replaceState({ __pianoStudio: true, ...chain[0], ...baseMeta }, '', routeToHash(chain[0]));
      for (let i = 1; i < chain.length; i++) {
        window.history.pushState({ __pianoStudio: true, ...chain[i], ...baseMeta }, '', routeToHash(chain[i]));
      }
    }

    const applyRouteFromState = (rawState) => {
      casioMidi.allLightsOff();
      pianoSynth.allNotesOff();

      const r = rawState?.__pianoStudio
        ? rawState
        : { ...parseRouteFromHash(), midiModalOpen: false };

      setActiveTab(r.tab);
      setRepertoireSub(r.repertoireSub || 'catalog');
      setProgressInitialTab(r.progressTab || 'ritual');
      setMidiModalOpen(Boolean(r.midiModalOpen));

      if (r.lessonId) {
        const foundLesson = ALL_LESSONS.find((l) => l.id === r.lessonId);
        if (foundLesson) {
          setActiveLesson(foundLesson);
          setActiveSong(foundLesson.exercise);
          return;
        }
      }
      setActiveLesson(null);
      if (r.songId) {
        const foundSong = allSongsRef.current.find((s) => s.id === r.songId);
        if (foundSong) {
          const resolved =
            r.songTier && (!foundSong.source || foundSong.source === 'curated')
              ? getSongArrangement(foundSong, clampTier(r.songTier))
              : foundSong;
          setActiveSong(resolved || foundSong);
        }
      }
    };

    const onPopState = (ev) => applyRouteFromState(ev.state);
    const onHashChange = () => {
      if (!window.history.state?.__pianoStudio) {
        applyRouteFromState(null);
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [initialRoute]);

  useEffect(() => {
    pianoSynth.setMuted(Boolean(prefs.synthMuted));
    pianoSynth.setVolume(prefs.volume ?? 0.78);
    pianoSynth.setVoice(prefs.synthVoice || 'acoustic');
    const initialTone = resolveToneForSong(activeSong, selectedToneBySongRef.current);
    applyCasioTone(initialTone, { preview: false });
    const unlockOnce = () => {
      pianoSynth.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  // Automatically sync Casio LK-280 & browser synth tone whenever activeSong changes or entering Studio
  useEffect(() => {
    if (activeTab !== 'studio' && activeTab !== 'kurs') return;
    const tone = resolveToneForSong(activeSong, selectedToneBySongRef.current);
    applyCasioTone(tone, { preview: false });
  }, [activeSong?.baseSongId, activeSong?.id, activeLesson?.id, activeTab]);

  // Keep Casio LK-280 CHEATER hardware intercept synchronized with toggle & MIDI state
  useEffect(() => {
    casioMidi.setCheaterIntercept(cheaterMode);
  }, [
    cheaterMode,
    midiState.isConnected,
    midiState.sysexEnabled,
    midiState.settings?.liveToneMode,
  ]);

  const handleToggleCheaterMode = useCallback(() => {
    setCheaterMode((prev) => {
      const next = !prev;
      saveCheaterMode(next);
      return next;
    });
  }, []);

  useEffect(() => masteryTracker.onChange(setMastery), []);

  useEffect(() => {
    const unsub = monetization.onStateChange(setMonetizationState);
    monetization.init().catch(() => {});
    configureNativeShell().catch(() => {});
    return unsub;
  }, []);

  useEffect(() => {
    if (monetizationState.isAdFree) {
      bannerRequestedRef.current = false;
      return;
    }
    if (
      monetizationState.initialized &&
      monetizationState.isNative &&
      !bannerRequestedRef.current
    ) {
      bannerRequestedRef.current = true;
      monetization.showBanner().catch(() => {
        bannerRequestedRef.current = false;
      });
    }
  }, [
    monetizationState.initialized,
    monetizationState.isNative,
    monetizationState.isAdFree,
  ]);

  useEffect(() => {
    const unsub = casioMidi.onStateChange(setMidiState);
    if (navigator.permissions && navigator.requestMIDIAccess) {
      navigator.permissions
        .query({ name: 'midi' })
        .then((res) => {
          if (res.state === 'granted') casioMidi.connect();
        })
        .catch(() => {});
    }
    return unsub;
  }, []);

  const refreshBackendLibrary = useCallback(async (explicitBaseUrl = null) => {
    if (IS_STORE_BUILD) return { ok: false, disabled: true };
    const health = await probeBackendHealth(explicitBaseUrl);
    setBackendHealth(health);
    if (!health.ok) return health;

    try {
      const lRes = await fetch(buildApiUrl(health.baseUrl || '', '/api/library'));
      const data = await parseApiJson(lRes, 'Nie udało się pobrać zapisanych utworów.');
      setCustomSongs(data.songs || []);
    } catch {
      // ignore library read error
    }
    return health;
  }, []);

  useEffect(() => {
    if (!IS_STORE_BUILD) {
      refreshBackendLibrary();
    }
  }, [refreshBackendLibrary]);

  const handleUpdatePrefs = useCallback((partial) => {
    setPrefs((prev) => {
      const next = { ...prev, ...partial };
      savePrefs(next);
      if (partial.synthVoice) pianoSynth.setVoice(partial.synthVoice);
      return next;
    });
  }, []);

  const handleRewardsUpdated = useCallback((nextRewards) => {
    setRewards(nextRewards);
    saveRewards(nextRewards);
  }, []);

  const handleGlickoUpdated = useCallback((nextGlicko) => {
    setGlicko(nextGlicko);
    saveGlickoState(nextGlicko);
  }, []);

  const handleQuestEvent = useCallback((delta) => {
    const todayKey = getTodayKey();
    const res = applyQuestProgress(questsStateRef.current, todayKey, delta);
    questsStateRef.current = res.state;
    setQuestsState(res.state);
    saveQuestsState(res.state);

    if (res.newlyCompleted.length > 0 && !res.allThreeJustFinished) {
      pianoSynth.playRewardChime('quest');
    }

    if (res.allThreeJustFinished) {
      setRewards((prevRew) => {
        const guaranteed = rollMysteryDrop(prevRew, {
          todayKey,
          guaranteed: true,
          currentFreezes: masteryTracker.streakFreezes,
        });
        if (guaranteed.dropped && guaranteed.item?.kind === 'freeze') {
          masteryTracker.grantStreakFreeze(1);
        }
        saveRewards(guaranteed.state);
        return guaranteed.state;
      });
      launchConfetti({ count: 120 });
      pianoSynth.playRewardChime('drop');
      casioMidi.playVictoryLedWave('victory');
    }

    // Trigger post-song interstitial strictly after clean song completion (NEVER mid-song)
    if (delta?.addSongsCompleted > 0) {
      monetization.maybeShowInterstitialAfterSong({ isPlaying: false }).catch(() => {});
    }
  }, []);

  const todayTenSecBucket = Math.floor((mastery.todaySeconds || 0) / 10);
  const todayGoalMetFlag = Boolean(mastery.habit?.todayGoalMet);
  useEffect(() => {
    if (todayTenSecBucket > 0 || todayGoalMetFlag) {
      handleQuestEvent({
        todaySeconds: Math.floor(mastery.todaySeconds || 0),
        dailyGoalMet: todayGoalMetFlag,
      });
    }
  }, [todayTenSecBucket, todayGoalMetFlag, handleQuestEvent]);

  const pianistProfile = useMemo(
    () =>
      computePianistProfile({
        songs: CURATED_SONGS,
        progress,
        attempts,
        glickoRating: glicko?.rating || 1200,
      }),
    [progress, attempts, glicko?.rating]
  );

  const handleSelectLiveToneMode = useCallback(
    (modeId) => {
      if (!modeId) return;
      casioMidi.updateSettings({ liveToneMode: modeId });
      if (modeId === 'browser_synth') {
        pianoSynth.unlock();
        pianoSynth.setMuted(false);
        handleUpdatePrefs({ synthMuted: false });
      }
      const currentTone =
        casioMidi.activeTone || resolveToneForSong(activeSong, selectedToneBySongRef.current);
      if (currentTone) {
        applyCasioTone(currentTone, { preview: false });
      }
    },
    [activeSong, handleUpdatePrefs]
  );

  const handleSelectSongTone = useCallback((songOrId, toneId, toneObj = null) => {
    const songId =
      typeof songOrId === 'string'
        ? songOrId
        : songOrId?.baseSongId || songOrId?.id || null;
    const tone = toneObj || getCasioToneById(toneId);
    if (!tone) return;

    if (songId) {
      setSelectedToneBySong((prev) => {
        const next = { ...prev, [songId]: tone.id };
        selectedToneBySongRef.current = next;
        saveSongTones(next);
        return next;
      });
    }

    // Immediately switch Casio LK-280 over USB MIDI + browser synth + tasteful preview chord
    applyCasioTone(tone, { preview: true });
  }, []);

  const handleSelectSong = useCallback(
    (song, requestedTier = null) => {
      if (!song) return;
      let resolved = song;
      let resolvedTier = song.tier || null;
      if (!song.source || song.source === 'curated') {
        const base = CURATED_SONGS.find((s) => s.id === (song.baseSongId || song.id)) || song;
        if (requestedTier !== null && requestedTier !== undefined) {
          resolvedTier = clampTier(requestedTier);
        } else if (song.tier && song.arrangementId && song.notes?.length) {
          resolvedTier = clampTier(song.tier);
        } else {
          resolvedTier = recommendTierForSong(base, { pianistProfile, progress, attempts }).tier;
        }
        resolved = getSongArrangement(base, resolvedTier) || base;
      }
      const songTone = resolveToneForSong(resolved, selectedToneBySongRef.current);
      applyCasioTone(songTone, { preview: false });
      setActiveLesson(null);
      setActiveSong(resolved);
      navigateTo('studio', null, { songId: resolved?.id || null, songTier: resolvedTier, lessonId: null });
    },
    [navigateTo, pianistProfile, progress, attempts]
  );

  const handleChangeSongTier = useCallback(
    (nextTier) => {
      if (!activeSong || activeLesson) return;
      if (activeSong.source && activeSong.source !== 'curated') return;
      const base = CURATED_SONGS.find((s) => s.id === (activeSong.baseSongId || activeSong.id)) || activeSong;
      const t = clampTier(nextTier);
      const resolved = getSongArrangement(base, t);
      if (!resolved) return;
      casioMidi.allLightsOff();
      pianoSynth.allNotesOff();
      setActiveSong(resolved);
      navigateTo('studio', null, { songId: resolved.id, songTier: t, lessonId: null });
    },
    [activeSong, activeLesson, navigateTo]
  );

  const handleStartLesson = useCallback(
    (lesson) => {
      setActiveLesson(lesson);
      setActiveSong(lesson.exercise);
      navigateTo('studio', null, { songId: lesson.exercise?.id || null, lessonId: lesson.id });
    },
    [navigateTo]
  );

  const handleAddLocalMidi = useCallback((midiSong) => {
    setLocalMidis((prev) => {
      const next = [midiSong, ...prev];
      saveLocalMidis(next);
      return next;
    });
  }, []);

  const handleUpdateLocalMidi = useCallback((updatedSong) => {
    if (!updatedSong?.id) return;
    setLocalMidis((prev) => {
      const next = prev.map((item) => (item.id === updatedSong.id ? updatedSong : item));
      saveLocalMidis(next);
      return next;
    });
  }, []);

  const handleDeleteCustomSong = useCallback(
    async (song) => {
      if (song.source === 'midi') {
        setLocalMidis((prev) => {
          const next = prev.filter((item) => item.id !== song.id);
          saveLocalMidis(next);
          return next;
        });
        return;
      }
      if (IS_STORE_BUILD) return;
      try {
        const baseUrl = backendHealth?.ok ? backendHealth.baseUrl || '' : '';
        const res = await fetch(buildApiUrl(baseUrl, `/api/library/${encodeURIComponent(song.id)}`), {
          method: 'DELETE',
        });
        if (res.ok) {
          setCustomSongs((prev) => prev.filter((item) => item.id !== song.id));
        }
      } catch {
        // ignore network error
      }
    },
    [backendHealth]
  );

  const handleChangeYouTubePreset = useCallback(
    async (songId, preset) => {
      const localMatch = localMidis.find((s) => s.id === songId);
      if (localMatch) {
        const updated = rearrangeLocalSong(localMatch, preset);
        setActiveSong(updated);
        setLocalMidis((prev) => {
          const next = prev.map((s) => (s.id === songId ? updated : s));
          saveLocalMidis(next);
          return next;
        });
        return;
      }
      if (IS_STORE_BUILD) return;
      try {
        const baseUrl = backendHealth?.ok ? backendHealth.baseUrl || '' : '';
        const res = await fetch(
          buildApiUrl(baseUrl, `/api/library/${encodeURIComponent(songId)}?difficulty=${encodeURIComponent(preset)}`)
        );
        const updated = await parseApiJson(res, 'Nie udało się zmienić gęstości aranżacji.');
        setActiveSong(updated);
        setCustomSongs((prev) => prev.map((s) => (s.id === songId ? updated : s)));
      } catch {
        // ignore
      }
    },
    [backendHealth, localMidis]
  );

  const handleToggleFavorite = useCallback((songId) => {
    if (!songId) return;
    setFavorites((prev) => {
      const exists = prev.includes(songId);
      const next = exists ? prev.filter((id) => id !== songId) : [songId, ...prev];
      saveFavorites(next);
      return next;
    });
  }, []);

  const handleCreateCategory = useCallback(
    (rawName, initialSongId = null) => {
      const name = String(rawName || '').trim().slice(0, 36);
      if (!name) return null;
      const existing = customCategories.find((c) => c.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        if (initialSongId && !existing.songIds.includes(initialSongId)) {
          const next = customCategories.map((c) =>
            c.id === existing.id ? { ...c, songIds: [...c.songIds, initialSongId] } : c
          );
          saveCustomCategories(next);
          setCustomCategories(next);
        }
        return existing;
      }
      const created = {
        id: `cat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        name,
        songIds: initialSongId ? [initialSongId] : [],
      };
      const next = [...customCategories, created];
      saveCustomCategories(next);
      setCustomCategories(next);
      return created;
    },
    [customCategories]
  );

  const handleDeleteCategory = useCallback((catId) => {
    setCustomCategories((prev) => {
      const next = prev.filter((c) => c.id !== catId);
      saveCustomCategories(next);
      return next;
    });
  }, []);

  const handleToggleSongInCategory = useCallback((catId, songId) => {
    setCustomCategories((prev) => {
      const next = prev.map((c) => {
        if (c.id !== catId) return c;
        const has = c.songIds.includes(songId);
        return {
          ...c,
          songIds: has ? c.songIds.filter((id) => id !== songId) : [...c.songIds, songId],
        };
      });
      saveCustomCategories(next);
      return next;
    });
  }, []);

  const allAvailableSongs = useMemo(
    () => [...customSongs, ...localMidis, ...CURATED_SONGS],
    [customSongs, localMidis]
  );

  const smartTrigger = useMemo(
    () =>
      selectRecoveringBanditTrigger(banditState, {
        songs: allAvailableSongs,
        progress,
        fsrsCards,
        mastery,
        questsState,
        glicko,
      }),
    [banditState, allAvailableSongs, progress, fsrsCards, mastery.habit?.todayGoalMet, mastery.habit?.currentStreak, questsState, glicko]
  );

  const handleToggleBrowserReminders = useCallback(async () => {
    if (isNativeApp()) {
      const nextEnabled = !banditState.notificationsEnabled;
      const res = await scheduleDailyPracticeReminder({
        enabled: nextEnabled,
        body: smartTrigger?.text || 'Codzienne 5 minut gry buduje trwałą pamięć mięśniową!',
      });
      const enabledState = nextEnabled ? Boolean(res?.scheduled) : false;
      const next = { ...banditState, notificationsEnabled: enabledState };
      setBanditState(next);
      saveBanditState(next);
      return;
    }
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (banditState.notificationsEnabled) {
      const next = { ...banditState, notificationsEnabled: false };
      setBanditState(next);
      saveBanditState(next);
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        const next = { ...banditState, notificationsEnabled: true };
        setBanditState(next);
        saveBanditState(next);
        new Notification('Piano Studio — Przypomnienia aktywne', {
          body: smartTrigger?.text || 'Codzienne 5 minut gry buduje trwałą pamięć mięśniową!',
        });
      }
    } catch {
      // ignore unsupported notification contexts
    }
  }, [banditState, smartTrigger]);

  const nextLesson = activeLesson
    ? ALL_LESSONS[ALL_LESSONS.findIndex((l) => l.id === activeLesson.id) + 1] || null
    : null;

  const handleOpenMidiModal = useCallback(() => {
    pianoSynth.unlock();
    if (midiState.supported && midiState.permissionState === 'idle') {
      casioMidi.connect();
    }
    setMidiModalOpen(true);
    pushAppHistory({
      ...routeStateRef.current,
      midiModalOpen: true,
    });
  }, [midiState.supported, midiState.permissionState, pushAppHistory]);

  const handleCloseMidiModal = useCallback(() => {
    if (window.history.state?.__pianoStudio && window.history.state?.midiModalOpen) {
      window.history.back();
    } else {
      setMidiModalOpen(false);
    }
  }, []);

  const streakDays = mastery.habit?.currentStreak || 0;
  const countdownText = formatMasteryCountdown(mastery.remainingSeconds);
  const isMobileOrStore = IS_STORE_BUILD || isNativeApp();
  const showAdBanner = shouldShowAdBannerSlot(monetizationState);
  const adBannerHeightPx = showAdBanner
    ? monetizationState.bannerVisible
      ? Math.max(52, Number(monetizationState.bannerHeightPx) || 56) + 26
      : 54
    : 0;

  return (
    <div
      className={`app-shell ${showAdBanner ? 'app-shell--with-ad-banner' : ''}`}
      style={showAdBanner ? { '--ad-banner-h': `${adBannerHeightPx}px` } : undefined}
    >
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>

      {/* Persistent Atelier Topbar with Permanent Large 10,000h Pianist Countdown in Top-Right Corner */}
      <header className={`topbar ${activeTab === 'studio' ? 'topbar--studio' : ''}`}>
        <div className="topbar__inner">
          <a
            href="#studio"
            className="brand"
            aria-label={
              IS_STORE_BUILD
                ? 'Klawisz — Studio Nauki Pianina'
                : 'Piano Studio: strona główna studia gry'
            }
            onClick={(e) => {
              e.preventDefault();
              navigateTo('studio');
            }}
          >
            {IS_STORE_BUILD ? 'Klawisz' : 'Piano Studio'}
          </a>

          <nav className="nav-links" aria-label="Główna nawigacja">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className="nav-link"
                aria-current={activeTab === id ? 'page' : undefined}
                onClick={() => navigateTo(id, id === 'utwory' ? 'catalog' : null)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="topbar__right">
            <button
              type="button"
              className="topbar__streak"
              onClick={() => navigateTo('postep', 'ritual')}
              aria-label={`Seria ${streakDays} dni — otwórz widok Postęp`}
            >
              <span className="topbar__streak-num">{streakDays}</span>
              <span className="topbar__streak-lbl">dni</span>
            </button>

            <span className="vrule topbar__vrule--streak" aria-hidden="true" />

            <button
              type="button"
              className="topbar__midi"
              onClick={handleOpenMidiModal}
              aria-label={
                isMobileOrStore
                  ? 'Ustawienia połączenia USB i Bluetooth MIDI'
                  : 'Ustawienia połączenia USB MIDI Casio LK-280'
              }
            >
              <span
                className={`status-dot ${midiState.isConnected ? 'status-dot--sage' : ''}`}
                aria-hidden="true"
              />
              <span className="topbar__midi-full">
                {midiState.isConnected
                  ? midiState.isCasio && !isMobileOrStore
                    ? 'Casio LK-280'
                    : (midiState.connectedName || 'USB MIDI').slice(0, 18)
                  : isMobileOrStore
                  ? 'Klawiatura MIDI'
                  : 'Casio LK-280'}
              </span>
              <span className="topbar__midi-short" aria-hidden="true">
                MIDI
              </span>
            </button>

            <span className="vrule topbar__vrule--midi" aria-hidden="true" />

            <button
              type="button"
              data-testid="remove-ads-open-btn"
              className={`topbar__remove-ads ${
                monetizationState.isAdFree ? 'topbar__remove-ads--pro' : ''
              }`}
              onClick={() => setRemoveAdsModalOpen(true)}
              aria-label={
                monetizationState.isAdFree
                  ? 'Status wersji Pro bez reklam'
                  : 'Usuń reklamy — jednorazowy zakup na zawsze'
              }
            >
              {monetizationState.isAdFree ? (
                <>
                  <span className="status-dot status-dot--sage" aria-hidden="true" />
                  <span>Pro</span>
                </>
              ) : (
                <span>Bez reklam</span>
              )}
            </button>

            <span className="vrule topbar__vrule--cheater" aria-hidden="true" />

            <button
              type="button"
              role="switch"
              aria-checked={cheaterMode}
              data-testid="cheater-mode-toggle"
              className={`topbar__cheater ${cheaterMode ? 'topbar__cheater--on' : ''}`}
              onClick={handleToggleCheaterMode}
              aria-label="Tryb CHEATER — automatyczna korekta błędnych nut"
              title={
                cheaterMode
                  ? 'Tryb CHEATER włączony — błędne klawisze są wyciszane, a w ich miejsce brzmi poprawna nuta (nadal czeka na naciśnięcie)'
                  : 'Włącz tryb CHEATER — automatyczna korekta błędnych nut'
              }
            >
              <span className="topbar__cheater-dot" aria-hidden="true" />
              <span className="topbar__cheater-lbl">CHEATER</span>
            </button>

            {/* PERMANENT INVARIANT (.agents/rules/mastery-countdown-invariant.md):
                Large always-visible 10,000h countdown in the top-right corner — counts ONLY while actively playing. */}
            <button
              type="button"
              data-testid="mastery-countdown-topbar"
              data-counting={mastery.isCounting ? 'true' : 'false'}
              data-remaining-sec={String(Math.max(0, Math.ceil(mastery.remainingSeconds)))}
              className={`topbar__mastery-clock ${
                mastery.isCounting ? 'topbar__mastery-clock--active' : ''
              }`}
              onClick={() => navigateTo('postep', 'clock')}
              aria-label={`Licznik 10 000 godzin do zostania pianistą: pozostało ${countdownText}. Status: ${
                mastery.isCounting ? 'aktywna gra, czas się odlicza' : 'pauza, czas zatrzymany'
              }. Kliknij, aby zobaczyć szczegóły.`}
              title={
                mastery.isCounting
                  ? 'Aktywna gra — licznik 10 000h odlicza czas'
                  : 'Licznik wstrzymany — zacznie odliczać, gdy zaczniesz grać'
              }
            >
              <span className="topbar__mastery-meta">
                <span className="topbar__mastery-dot" aria-hidden="true" />
                <span className="topbar__mastery-status">
                  {mastery.isCounting ? 'ODLICZA' : 'PAUZA'}
                </span>
                <span className="topbar__mastery-caption">· Do 10 000h pianisty</span>
              </span>
              <span className="topbar__mastery-time">{countdownText}</span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="main"
        className={`main-content ${
          activeTab === 'studio'
            ? 'main-content--studio'
            : activeTab === 'odkrywaj'
            ? 'main-content--reels'
            : activeTab === 'postep'
            ? 'main-content--progress'
            : ''
        }`}
      >
        {activeTab === 'studio' && (
          <StudioView
            song={activeSong}
            activeLesson={activeLesson}
            nextLesson={nextLesson}
            prefs={prefs}
            onUpdatePrefs={handleUpdatePrefs}
            midiState={midiState}
            onOpenLibrary={() => navigateTo('utwory', 'catalog')}
            onOpenAnalytics={() => navigateTo('postep', 'analytics')}
            onSelectSong={handleSelectSong}
            onChangeSongTier={handleChangeSongTier}
            allSongs={allAvailableSongs}
            glickoRating={glicko?.rating || 1200}
            favorites={favorites}
            onSelectLesson={handleStartLesson}
            onChangeYouTubePreset={handleChangeYouTubePreset}
            onProgressUpdated={setProgress}
            progress={progress}
            attempts={attempts}
            onAttemptsUpdated={setAttempts}
            pianistProfile={pianistProfile}
            fsrsCards={fsrsCards}
            onFsrsUpdated={setFsrsCards}
            rewards={rewards}
            onRewardsUpdated={handleRewardsUpdated}
            questsState={questsState}
            onQuestEvent={handleQuestEvent}
            isFavorite={favorites.includes(activeSong?.id)}
            onToggleFavorite={() => handleToggleFavorite(activeSong?.id)}
            mastery={mastery}
            selectedToneBySong={selectedToneBySong}
            onSelectSongTone={handleSelectSongTone}
            onSelectLiveToneMode={handleSelectLiveToneMode}
            cheaterMode={cheaterMode}
          />
        )}

        {activeTab === 'odkrywaj' && (
          <ReelsFeedView
            songs={allAvailableSongs}
            progress={progress}
            attempts={attempts}
            pianistProfile={pianistProfile}
            fsrsCards={fsrsCards}
            favorites={favorites}
            mastery={mastery}
            glickoRating={glicko?.rating || 1200}
            stageTheme={prefs.stageTheme || 'ribbon'}
            notation={prefs.notation || 'pl'}
            midiState={midiState}
            selectedToneBySong={selectedToneBySong}
            onSelectSong={handleSelectSong}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'utwory' && repertoireSub === 'catalog' && (
          <LibraryView
            curatedSongs={CURATED_SONGS}
            customSongs={customSongs}
            localMidis={localMidis}
            progress={progress}
            attempts={attempts}
            pianistProfile={pianistProfile}
            fsrsCards={fsrsCards}
            glickoRating={glicko?.rating || 1200}
            onSelectSong={handleSelectSong}
            onDeleteCustomSong={handleDeleteCustomSong}
            onOpenImport={() => navigateTo('utwory', 'import')}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            customCategories={customCategories}
            onCreateCategory={handleCreateCategory}
            onDeleteCategory={handleDeleteCategory}
            onToggleSongInCategory={handleToggleSongInCategory}
            selectedToneBySong={selectedToneBySong}
            onSelectSongTone={handleSelectSongTone}
            midiConnected={midiState.isConnected}
            midiState={midiState}
            onSelectLiveToneMode={handleSelectLiveToneMode}
          />
        )}

        {activeTab === 'utwory' && repertoireSub === 'import' && (
          <YouTubeView
            backendHealth={backendHealth}
            customSongs={customSongs}
            localMidis={localMidis}
            onSongCreated={(newSong) => {
              setCustomSongs((prev) => [newSong, ...prev.filter((s) => s.id !== newSong.id)]);
            }}
            onAddLocalMidi={handleAddLocalMidi}
            onUpdateLocalMidi={handleUpdateLocalMidi}
            onPlaySong={handleSelectSong}
            onDeleteSong={handleDeleteCustomSong}
            onRefreshLibrary={refreshBackendLibrary}
            onBackToCatalog={() => {
              if (window.history.state?.__pianoStudio && window.history.state?.repertoireSub === 'import') {
                window.history.back();
              } else {
                navigateTo('utwory', 'catalog');
              }
            }}
          />
        )}

        {activeTab === 'kurs' && (
          <CourseView
            progress={progress}
            fsrsCards={fsrsCards}
            onFsrsUpdated={setFsrsCards}
            glicko={glicko}
            onGlickoUpdated={handleGlickoUpdated}
            onQuestEvent={handleQuestEvent}
            notation={prefs.notation}
            onStartLesson={handleStartLesson}
          />
        )}

        {activeTab === 'postep' && (
          <ProgressView
            key={progressInitialTab}
            initialTab={progressInitialTab}
            onChangeSubTab={(nextSub) => navigateTo('postep', nextSub)}
            mastery={mastery}
            questsState={questsState}
            rewards={rewards}
            songs={CURATED_SONGS}
            progress={progress}
            attempts={attempts}
            pianistProfile={pianistProfile}
            onSelectSong={handleSelectSong}
            activeVoice={prefs.synthVoice || 'acoustic'}
            activeTheme={prefs.stageTheme || 'ribbon'}
            onSelectVoice={(voiceId) => handleUpdatePrefs({ synthVoice: voiceId })}
            onSelectTheme={(themeId) => handleUpdatePrefs({ stageTheme: themeId })}
            notificationsEnabled={Boolean(banditState?.notificationsEnabled)}
            onToggleNotifications={handleToggleBrowserReminders}
          />
        )}
      </main>

      <AdBannerSlot
        monetizationState={monetizationState}
        onOpenRemoveAds={() => setRemoveAdsModalOpen(true)}
      />

      <RemoveAdsModal
        open={removeAdsModalOpen}
        onClose={() => setRemoveAdsModalOpen(false)}
        monetizationState={monetizationState}
      />

      <MidiModal
        open={midiModalOpen}
        onClose={handleCloseMidiModal}
        midiState={midiState}
        synthMuted={prefs.synthMuted}
        onToggleSynthMuted={(muted) => {
          pianoSynth.setMuted(muted);
          handleUpdatePrefs({ synthMuted: muted });
        }}
        notation={prefs.notation}
        activeTone={midiState.activeTone || resolveToneForSong(activeSong, selectedToneBySong)}
        onPreviewTone={(tone) => applyCasioTone(tone, { preview: true })}
        onSelectLiveToneMode={handleSelectLiveToneMode}
        cheaterMode={cheaterMode}
      />
    </div>
  );
}
