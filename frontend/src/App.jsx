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
import { ALL_LESSONS } from './data/course.js';
import { casioMidi } from './midi/casioMidi.js';
import { pianoSynth } from './audio/pianoSynth.js';
import { masteryTracker } from './utils/masteryTracker.js';
import {
  getTodayKey,
  loadBanditState,
  loadCustomCategories,
  loadFavorites,
  loadFsrsCards,
  loadGlickoState,
  loadLocalMidis,
  loadPrefs,
  loadProgress,
  loadQuestsState,
  loadRewards,
  saveBanditState,
  saveCustomCategories,
  saveFavorites,
  saveGlickoState,
  saveLocalMidis,
  savePrefs,
  saveQuestsState,
  saveRewards,
} from './utils/storage.js';
import { applyQuestProgress } from './retention/questEngine.js';
import { rollMysteryDrop } from './retention/rewardEngine.js';
import { launchConfetti } from './retention/rhythmScoring.js';
import { selectRecoveringBanditTrigger } from './retention/recommenderBandit.js';
import StudioView from './views/StudioView.jsx';
import CourseView from './views/CourseView.jsx';
import LibraryView from './views/LibraryView.jsx';
import YouTubeView from './views/YouTubeView.jsx';
import ProgressView from './views/ProgressView.jsx';
import MidiModal from './components/MidiModal.jsx';

const NAV_ITEMS = [
  { id: 'studio', label: 'Ćwicz' },
  { id: 'utwory', label: 'Repertuar' },
  { id: 'kurs', label: 'Kurs i Trener' },
  { id: 'postep', label: 'Postęp' },
];

function parseRouteFromHash() {
  const raw = (window.location.hash || '#studio').replace('#', '').toLowerCase();
  if (raw === 'youtube' || raw === 'import') {
    return { tab: 'utwory', repertoireSub: 'import', progressTab: 'ritual' };
  }
  if (raw === 'postep-zegar' || raw === 'clock') {
    return { tab: 'postep', repertoireSub: 'catalog', progressTab: 'clock' };
  }
  if (raw === 'postep-brzmienia' || raw === 'collection') {
    return { tab: 'postep', repertoireSub: 'catalog', progressTab: 'collection' };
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

export default function App() {
  const initialRoute = useMemo(parseRouteFromHash, []);
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [repertoireSub, setRepertoireSub] = useState(initialRoute.repertoireSub);
  const [progressInitialTab, setProgressInitialTab] = useState(initialRoute.progressTab);

  const [prefs, setPrefs] = useState(loadPrefs);
  const [progress, setProgress] = useState(loadProgress);
  const [fsrsCards, setFsrsCards] = useState(loadFsrsCards);
  const [glicko, setGlicko] = useState(loadGlickoState);
  const [rewards, setRewards] = useState(loadRewards);
  const [questsState, setQuestsState] = useState(loadQuestsState);
  const questsStateRef = useRef(questsState);
  questsStateRef.current = questsState;
  const [banditState, setBanditState] = useState(loadBanditState);
  const [midiState, setMidiState] = useState(() => casioMidi.getSnapshot());
  const [midiModalOpen, setMidiModalOpen] = useState(false);
  const [mastery, setMastery] = useState(() => masteryTracker.getSnapshot());
  const [favorites, setFavorites] = useState(loadFavorites);
  const [customCategories, setCustomCategories] = useState(loadCustomCategories);

  const [activeSong, setActiveSong] = useState(
    () => CURATED_SONGS.find((s) => s.id === 'oda-do-radosci') || CURATED_SONGS[0]
  );
  const [activeLesson, setActiveLesson] = useState(null);

  const [backendHealth, setBackendHealth] = useState(null);
  const [customSongs, setCustomSongs] = useState([]);
  const [localMidis, setLocalMidis] = useState(loadLocalMidis);

  const navigateTo = useCallback((tabId, sub = null) => {
    setActiveTab(tabId);
    if (tabId === 'utwory') {
      const nextSub = sub || 'catalog';
      setRepertoireSub(nextSub);
      const nextHash = nextSub === 'import' ? '#youtube' : '#utwory';
      if (window.location.hash !== nextHash) window.history.replaceState(null, '', nextHash);
      return;
    }
    if (tabId === 'postep' && sub) {
      setProgressInitialTab(sub);
    }
    const nextHash = `#${tabId}`;
    if (window.location.hash !== nextHash) window.history.replaceState(null, '', nextHash);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const r = parseRouteFromHash();
      setActiveTab(r.tab);
      setRepertoireSub(r.repertoireSub);
      setProgressInitialTab(r.progressTab);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    pianoSynth.setMuted(Boolean(prefs.synthMuted));
    pianoSynth.setVolume(prefs.volume ?? 0.78);
    pianoSynth.setVoice(prefs.synthVoice || 'acoustic');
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

  useEffect(() => masteryTracker.onChange(setMastery), []);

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

  const refreshBackendLibrary = useCallback(async () => {
    const isStaticHost =
      typeof window !== 'undefined' &&
      (/\.github\.io$/i.test(window.location.hostname) || window.location.protocol === 'file:');
    if (isStaticHost) {
      setBackendHealth({ ok: false, staticMode: true });
      return;
    }

    try {
      const [hRes, lRes] = await Promise.all([
        fetch('/api/health').catch(() => null),
        fetch('/api/library').catch(() => null),
      ]);
      const hType = hRes?.headers?.get('content-type') || '';
      if (hRes && hRes.ok && hType.includes('application/json')) {
        setBackendHealth(await hRes.json());
      } else {
        setBackendHealth({ ok: false });
      }
      const lType = lRes?.headers?.get('content-type') || '';
      if (lRes && lRes.ok && lType.includes('application/json')) {
        const data = await lRes.json();
        setCustomSongs(data.songs || []);
      }
    } catch {
      setBackendHealth({ ok: false });
    }
  }, []);

  useEffect(() => {
    refreshBackendLibrary();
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

  const handleSelectSong = useCallback(
    (song) => {
      setActiveLesson(null);
      setActiveSong(song);
      navigateTo('studio');
    },
    [navigateTo]
  );

  const handleStartLesson = useCallback(
    (lesson) => {
      setActiveLesson(lesson);
      setActiveSong(lesson.exercise);
      navigateTo('studio');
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

  const handleDeleteCustomSong = useCallback(async (song) => {
    if (song.source === 'midi') {
      setLocalMidis((prev) => {
        const next = prev.filter((item) => item.id !== song.id);
        saveLocalMidis(next);
        return next;
      });
      return;
    }
    try {
      const res = await fetch(`/api/library/${encodeURIComponent(song.id)}`, { method: 'DELETE' });
      if (res.ok) {
        setCustomSongs((prev) => prev.filter((item) => item.id !== song.id));
      }
    } catch {
      // ignore network error
    }
  }, []);

  const handleChangeYouTubePreset = useCallback(async (songId, preset) => {
    try {
      const res = await fetch(
        `/api/library/${encodeURIComponent(songId)}?difficulty=${encodeURIComponent(preset)}`
      );
      if (res.ok) {
        const updated = await res.json();
        setActiveSong(updated);
        setCustomSongs((prev) => prev.map((s) => (s.id === songId ? updated : s)));
      }
    } catch {
      // ignore
    }
  }, []);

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
  }, [midiState.supported, midiState.permissionState]);

  const streakDays = mastery.habit?.currentStreak || 0;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>

      {/* 56px Calm Atelier Topbar — 1:1 with All 10 Designs */}
      <header className={`topbar ${activeTab === 'studio' ? 'topbar--studio' : ''}`}>
        <div className="topbar__inner">
          <a
            href="#studio"
            className="brand"
            aria-label="Piano Studio: strona główna studia gry"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('studio');
            }}
          >
            Piano Studio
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
              <span className="topbar__streak-lbl">dni serii</span>
            </button>

            <span className="vrule" aria-hidden="true" />

            <button
              type="button"
              className="topbar__midi"
              onClick={handleOpenMidiModal}
              aria-label="Ustawienia połączenia USB MIDI Casio LK-280"
            >
              <span
                className={`status-dot ${midiState.isConnected ? 'status-dot--sage' : ''}`}
                aria-hidden="true"
              />
              <span>
                {midiState.isConnected
                  ? midiState.isCasio
                    ? 'Casio LK-280'
                    : midiState.connectedName.slice(0, 20)
                  : 'Casio LK-280'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="main"
        className={`main-content ${
          activeTab === 'studio'
            ? 'main-content--studio'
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
            onSelectSong={handleSelectSong}
            allSongs={allAvailableSongs}
            glickoRating={glicko?.rating || 1200}
            favorites={favorites}
            onSelectLesson={handleStartLesson}
            onChangeYouTubePreset={handleChangeYouTubePreset}
            onProgressUpdated={setProgress}
            progress={progress}
            fsrsCards={fsrsCards}
            onFsrsUpdated={setFsrsCards}
            rewards={rewards}
            onRewardsUpdated={handleRewardsUpdated}
            questsState={questsState}
            onQuestEvent={handleQuestEvent}
            isFavorite={favorites.includes(activeSong?.id)}
            onToggleFavorite={() => handleToggleFavorite(activeSong?.id)}
            mastery={mastery}
          />
        )}

        {activeTab === 'utwory' && repertoireSub === 'catalog' && (
          <LibraryView
            curatedSongs={CURATED_SONGS}
            customSongs={customSongs}
            localMidis={localMidis}
            progress={progress}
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
            onPlaySong={handleSelectSong}
            onDeleteSong={handleDeleteCustomSong}
            onRefreshLibrary={refreshBackendLibrary}
            onBackToCatalog={() => navigateTo('utwory', 'catalog')}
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
            mastery={mastery}
            questsState={questsState}
            rewards={rewards}
            activeVoice={prefs.synthVoice || 'acoustic'}
            activeTheme={prefs.stageTheme || 'ribbon'}
            onSelectVoice={(voiceId) => handleUpdatePrefs({ synthVoice: voiceId })}
            onSelectTheme={(themeId) => handleUpdatePrefs({ stageTheme: themeId })}
            notificationsEnabled={Boolean(banditState?.notificationsEnabled)}
            onToggleNotifications={handleToggleBrowserReminders}
          />
        )}
      </main>

      <MidiModal
        open={midiModalOpen}
        onClose={() => setMidiModalOpen(false)}
        midiState={midiState}
        synthMuted={prefs.synthMuted}
        onToggleSynthMuted={(muted) => {
          pianoSynth.setMuted(muted);
          handleUpdatePrefs({ synthMuted: muted });
        }}
        notation={prefs.notation}
      />
    </div>
  );
}
