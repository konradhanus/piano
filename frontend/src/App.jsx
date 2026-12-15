/**
 * Root Application Shell for Klawisz Piano Studio.
 * Synchronizes active view with URL hash (#studio, #kurs, #utwory, #youtube),
 * manages Casio LK-280 Web MIDI connection state, curated & YouTube song libraries,
 * and beginner course progression.
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Piano, GraduationCap, Library, AudioLines, Usb, Trophy, Flame, Snowflake, Gift, Sparkles, X } from 'lucide-react';
import { CURATED_SONGS } from './data/songs.js';
import { ALL_LESSONS } from './data/course.js';
import { casioMidi } from './midi/casioMidi.js';
import { pianoSynth } from './audio/pianoSynth.js';
import { formatMasteryCountdown, masteryTracker } from './utils/masteryTracker.js';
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
import {
  recordBanditFeedback,
  selectRecoveringBanditTrigger,
} from './retention/recommenderBandit.js';
import StudioView from './views/StudioView.jsx';
import CourseView from './views/CourseView.jsx';
import LibraryView from './views/LibraryView.jsx';
import YouTubeView from './views/YouTubeView.jsx';
import MidiModal from './components/MidiModal.jsx';
import MasteryModal from './components/MasteryModal.jsx';
import RewardsModal from './components/RewardsModal.jsx';

const TABS = [
  { id: 'studio', hash: '#studio', label: 'Studio gry', Icon: Piano },
  { id: 'kurs', hash: '#kurs', label: 'Kurs od podstaw', Icon: GraduationCap },
  { id: 'utwory', hash: '#utwory', label: 'Biblioteka utworów', Icon: Library },
  { id: 'youtube', hash: '#youtube', label: 'YouTube na pianino', Icon: AudioLines },
];

function readTabFromHash() {
  const h = (window.location.hash || '#studio').replace('#', '').toLowerCase();
  return TABS.some((t) => t.id === h) ? h : 'studio';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(readTabFromHash);
  const [prefs, setPrefs] = useState(loadPrefs);
  const [progress, setProgress] = useState(loadProgress);
  const [fsrsCards, setFsrsCards] = useState(loadFsrsCards);
  const [glicko, setGlicko] = useState(loadGlickoState);
  const [rewards, setRewards] = useState(loadRewards);
  const [questsState, setQuestsState] = useState(loadQuestsState);
  const questsStateRef = useRef(questsState);
  questsStateRef.current = questsState;
  const [banditState, setBanditState] = useState(loadBanditState);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [rewardsModalOpen, setRewardsModalOpen] = useState(false);
  const [midiState, setMidiState] = useState(() => casioMidi.getSnapshot());
  const [midiModalOpen, setMidiModalOpen] = useState(false);
  const [mastery, setMastery] = useState(() => masteryTracker.getSnapshot());
  const [masteryModalOpen, setMasteryModalOpen] = useState(false);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [customCategories, setCustomCategories] = useState(loadCustomCategories);

  // Default starting song: Ode to Joy (familiar, immediate joy for a beginner!)
  const [activeSong, setActiveSong] = useState(() => CURATED_SONGS.find((s) => s.id === 'oda-do-radosci') || CURATED_SONGS[0]);
  const [activeLesson, setActiveLesson] = useState(null);

  const [backendHealth, setBackendHealth] = useState(null);
  const [customSongs, setCustomSongs] = useState([]);
  const [loadingCustom, setLoadingCustom] = useState(false);
  const [localMidis, setLocalMidis] = useState(loadLocalMidis);

  // Sync URL hash navigation
  const navigateTo = useCallback((tabId) => {
    setActiveTab(tabId);
    const nextHash = `#${tabId}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  useEffect(() => {
    const onHash = () => setActiveTab(readTabFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Apply initial audio preferences & unlock Web Audio on first user interaction
  // (needed so physical USB MIDI keyboard produces sound immediately on GitHub Pages)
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

  // Subscribe to 10,000-hour Mastery Countdown Tracker
  useEffect(() => {
    return masteryTracker.onChange(setMastery);
  }, []);

  // Subscribe to Casio Web MIDI state and silently try connecting if browser already granted permission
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

  // Fetch backend health & saved YouTube library (skip on static hosts like GitHub Pages)
  const refreshBackendLibrary = useCallback(async () => {
    const isStaticHost =
      typeof window !== 'undefined' &&
      (/\.github\.io$/i.test(window.location.hostname) || window.location.protocol === 'file:');
    if (isStaticHost) {
      setBackendHealth({ ok: false, staticMode: true });
      return;
    }

    setLoadingCustom(true);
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
    } finally {
      setLoadingCustom(false);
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

  // Sync active playing time & daily micro-goal into Daily Quests every 10s bucket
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
      try {
        const res = await fetch(`/api/library/${encodeURIComponent(song.id)}`, { method: 'DELETE' });
        if (res.ok) {
          setCustomSongs((prev) => prev.filter((item) => item.id !== song.id));
        }
      } catch {
        // ignore network error
      }
    },
    []
  );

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

  // Select contextual Sleeping, Recovering Bandit re-engagement prompt once per session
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
    // Re-evaluate only when major context changes, not on every 1s clock tick
    [banditState, allAvailableSongs, progress, fsrsCards, mastery.habit?.todayGoalMet, mastery.habit?.currentStreak, questsState, glicko]
  );

  const handleBanditAction = useCallback(
    (trigger) => {
      if (!trigger) return;
      const next = recordBanditFeedback(banditState, trigger.armId, 'clicked');
      setBanditState(next);
      saveBanditState(next);
      setBannerDismissed(true);
      if (trigger.action?.type === 'play_song' && trigger.action.song) {
        handleSelectSong(trigger.action.song);
      } else if (trigger.action?.type === 'course') {
        navigateTo('kurs');
      } else {
        navigateTo('studio');
      }
    },
    [banditState, handleSelectSong, navigateTo]
  );

  const handleBanditDismiss = useCallback(
    (trigger) => {
      if (trigger) {
        const next = recordBanditFeedback(banditState, trigger.armId, 'dismissed');
        setBanditState(next);
        saveBanditState(next);
      }
      setBannerDismissed(true);
    },
    [banditState]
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
        new Notification('Klawisz — Przypomnienia aktywne', {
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

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>

      <header className="topbar">
        <div className="topbar__inner">
          <a
            href="#studio"
            className="brand"
            aria-label="Klawisz: strona główna studia gry"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('studio');
            }}
          >
            <span className="brand__mark" aria-hidden="true">
              <Piano size={16} aria-hidden="true" />
            </span>
            <span className="brand__name">Klawisz</span>
          </a>

          <nav className="nav-tabs" aria-label="Główna nawigacja">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className="nav-tab"
                aria-current={activeTab === id ? 'page' : undefined}
                onClick={() => navigateTo(id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="topbar__actions">
            <button
              type="button"
              className={`streak-pill ${
                mastery.habit?.todayGoalMet
                  ? 'streak-pill--done'
                  : mastery.habit?.streakAtRisk
                  ? 'streak-pill--risk'
                  : ''
              }`}
              onClick={() => setMasteryModalOpen(true)}
              aria-label={`Seria ${mastery.habit?.currentStreak || 0} dni, cel dzienny ${mastery.habit?.dailyGoalPct || 0}%`}
              title={`Seria: ${mastery.habit?.currentStreak || 0} dni · Siła nawyku EMA: ${mastery.habit?.habitStrength || 0}% · Cel dzienny: ${mastery.habit?.dailyGoalPct || 0}% · Zamrożenia: ${mastery.habit?.streakFreezes ?? 1}`}
            >
              <span className="goal-ring" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <circle className="goal-ring__bg" cx="12" cy="12" r="9.5" />
                  <circle
                    className="goal-ring__fill"
                    cx="12"
                    cy="12"
                    r="9.5"
                    strokeDasharray="59.69"
                    strokeDashoffset={59.69 * (1 - (mastery.habit?.dailyGoalPct || 0) / 100)}
                  />
                </svg>
                <Flame size={11} className="goal-ring__icon" />
              </span>
              <span className="streak-pill__val mono num">{mastery.habit?.currentStreak || 0}</span>
              {(mastery.habit?.streakFreezes || 0) > 0 && (
                <span className="streak-pill__freeze mono num" title="Dostępne Zamrożenia Serii">
                  <Snowflake size={11} aria-hidden="true" />
                  {mastery.habit.streakFreezes}
                </span>
              )}
            </button>

            <button
              type="button"
              className="btn btn--sm btn--quiet btn--icon"
              onClick={() => setRewardsModalOpen(true)}
              aria-label="Kolekcja brzmień, motywów i dropów PRD"
              title={`Kolekcja i Dropy PRD (${(rewards?.unlockedVoices?.length || 1) + (rewards?.unlockedThemes?.length || 1)}/11)`}
            >
              <Gift size={16} aria-hidden="true" style={{ color: 'var(--color-accent)' }} />
            </button>

            <button
              type="button"
              className={`mastery-pill ${mastery.isCounting ? 'mastery-pill--active' : ''}`}
              onClick={() => setMasteryModalOpen(true)}
              aria-label={`Licznik Mistrzowski 10 000 godzin: pozostało ${formatMasteryCountdown(mastery.remainingSeconds)}`}
              title="Licznik Mistrzowski 10 000 h — odlicza podczas gry, ile pozostało do zostania Mistrzem Pianina"
            >
              <span
                className={`mastery-dot ${mastery.isCounting ? 'mastery-dot--active' : ''}`}
                aria-hidden="true"
              />
              <Trophy size={14} aria-hidden="true" className="mastery-pill__icon" />
              <span className="mastery-pill__time mono num">
                {formatMasteryCountdown(mastery.remainingSeconds)}
              </span>
            </button>

            <button
              type="button"
              className={`midi-pill ${midiState.isConnected ? 'midi-pill--connected' : ''}`}
              onClick={handleOpenMidiModal}
              aria-label="Ustawienia połączenia USB MIDI Casio LK-280"
            >
              <span className="midi-led" aria-hidden="true" />
              <Usb size={15} aria-hidden="true" />
              <span className="midi-pill__text">
                {midiState.isConnected
                  ? midiState.isCasio
                    ? 'Casio LK-280 połączone'
                    : midiState.connectedName.slice(0, 22)
                  : 'Podłącz Casio LK-280'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="main"
        className={`main-content ${activeTab === 'studio' ? 'main-content--studio' : ''}`}
      >
        {!bannerDismissed && smartTrigger && (
          <div className="bandit-banner" role="region" aria-label="Inteligentna sugestia ćwiczenia">
            <div className="bandit-banner__body">
              <span className="bandit-tag">
                <Sparkles size={11} aria-hidden="true" />
                {smartTrigger.tag}
              </span>
              <span className="bandit-banner__text">{smartTrigger.text}</span>
            </div>
            <div className="bandit-banner__actions">
              <button
                type="button"
                className="btn btn--sm btn--primary"
                onClick={() => handleBanditAction(smartTrigger)}
              >
                {smartTrigger.ctaLabel}
              </button>
              <button
                type="button"
                className="btn btn--sm btn--quiet btn--icon"
                onClick={() => handleBanditDismiss(smartTrigger)}
                aria-label="Zamknij podpowiedź"
                title="Zamknij (algorytm Recovering Bandit da temu komunikatowi odpocząć)"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'studio' && (
          <StudioView
            song={activeSong}
            activeLesson={activeLesson}
            nextLesson={nextLesson}
            prefs={prefs}
            onUpdatePrefs={handleUpdatePrefs}
            midiState={midiState}
            onOpenMidiModal={handleOpenMidiModal}
            onOpenLibrary={() => navigateTo('utwory')}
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
            onOpenRewardsModal={() => setRewardsModalOpen(true)}
            questsState={questsState}
            onQuestEvent={handleQuestEvent}
            isFavorite={favorites.includes(activeSong?.id)}
            onToggleFavorite={() => handleToggleFavorite(activeSong?.id)}
            mastery={mastery}
            onOpenMasteryModal={() => setMasteryModalOpen(true)}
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

        {activeTab === 'utwory' && (
          <LibraryView
            curatedSongs={CURATED_SONGS}
            customSongs={customSongs}
            localMidis={localMidis}
            loadingCustom={loadingCustom}
            progress={progress}
            fsrsCards={fsrsCards}
            glickoRating={glicko?.rating || 1200}
            onSelectSong={handleSelectSong}
            onAddLocalMidi={handleAddLocalMidi}
            onDeleteCustomSong={handleDeleteCustomSong}
            onGoToYouTube={() => navigateTo('youtube')}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            customCategories={customCategories}
            onCreateCategory={handleCreateCategory}
            onDeleteCategory={handleDeleteCategory}
            onToggleSongInCategory={handleToggleSongInCategory}
          />
        )}

        {activeTab === 'youtube' && (
          <YouTubeView
            backendHealth={backendHealth}
            customSongs={customSongs}
            onSongCreated={(newSong) => {
              setCustomSongs((prev) => [newSong, ...prev.filter((s) => s.id !== newSong.id)]);
            }}
            onPlaySong={handleSelectSong}
            onDeleteSong={handleDeleteCustomSong}
            onRefreshLibrary={refreshBackendLibrary}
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

      <MasteryModal
        open={masteryModalOpen}
        onClose={() => setMasteryModalOpen(false)}
        mastery={mastery}
        questsState={questsState}
        notificationsEnabled={Boolean(banditState?.notificationsEnabled)}
        onToggleNotifications={handleToggleBrowserReminders}
      />

      <RewardsModal
        open={rewardsModalOpen}
        onClose={() => setRewardsModalOpen(false)}
        rewards={rewards}
        activeVoice={prefs.synthVoice || 'acoustic'}
        activeTheme={prefs.stageTheme || 'ribbon'}
        onSelectVoice={(voiceId) => handleUpdatePrefs({ synthVoice: voiceId })}
        onSelectTheme={(themeId) => handleUpdatePrefs({ stageTheme: themeId })}
      />
    </div>
  );
}
