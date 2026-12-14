/**
 * Root Application Shell for Klawisz Piano Studio.
 * Synchronizes active view with URL hash (#studio, #kurs, #utwory, #youtube),
 * manages Casio LK-280 Web MIDI connection state, curated & YouTube song libraries,
 * and beginner course progression.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Piano, GraduationCap, Library, AudioLines, Usb } from 'lucide-react';
import { CURATED_SONGS } from './data/songs.js';
import { ALL_LESSONS } from './data/course.js';
import { casioMidi } from './midi/casioMidi.js';
import { pianoSynth } from './audio/pianoSynth.js';
import {
  loadLocalMidis,
  loadPrefs,
  loadProgress,
  saveLocalMidis,
  savePrefs,
} from './utils/storage.js';
import StudioView from './views/StudioView.jsx';
import CourseView from './views/CourseView.jsx';
import LibraryView from './views/LibraryView.jsx';
import YouTubeView from './views/YouTubeView.jsx';
import MidiModal from './components/MidiModal.jsx';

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
  const [midiState, setMidiState] = useState(() => casioMidi.getSnapshot());
  const [midiModalOpen, setMidiModalOpen] = useState(false);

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
      return next;
    });
  }, []);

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
      </header>

      <main
        id="main"
        className={`main-content ${activeTab === 'studio' ? 'main-content--studio' : ''}`}
      >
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
            onSelectLesson={handleStartLesson}
            onChangeYouTubePreset={handleChangeYouTubePreset}
            onProgressUpdated={setProgress}
          />
        )}

        {activeTab === 'kurs' && (
          <CourseView
            progress={progress}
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
            onSelectSong={handleSelectSong}
            onAddLocalMidi={handleAddLocalMidi}
            onDeleteCustomSong={handleDeleteCustomSong}
            onGoToYouTube={() => navigateTo('youtube')}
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
    </div>
  );
}
