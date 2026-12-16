import React, { useState } from 'react';
import { Button, PianoKey, ProgressBar, Slider, StatusIndicator, Toggle } from '../atoms/index.jsx';
import { QuestRow, SegmentedControl, TimelineScrubber } from '../molecules/index.jsx';

export function AtelierTopbar({
  activeTab = 'cwicz',
  onNavigate,
  streakDays = 7,
  midiConnected = true,
  onOpenMidi,
}) {
  const tabs = [
    { id: 'cwicz', label: 'Ćwicz' },
    { id: 'repertuar', label: 'Repertuar' },
    { id: 'kurs', label: 'Kurs i Trener' },
    { id: 'postep', label: 'Postęp' },
  ];
  return (
    <header className="ds-root ds-topbar">
      <strong className="ds-serif" style={{ fontSize: 22, fontWeight: 600, color: 'var(--ds-text-primary)' }}>
        Piano Studio
      </strong>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }} aria-label="Główna nawigacja">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onNavigate?.(t.id)}
            className="ds-focusable ds-nav-link"
            aria-current={activeTab === t.id ? 'page' : undefined}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6 }}>
          <span className="ds-mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--at-brass)' }}>
            {streakDays}
          </span>
          <span style={{ fontSize: 13, color: 'var(--ds-text-secondary)' }}>dni serii</span>
        </span>
        <span className="ds-vrule" style={{ height: 16 }} aria-hidden="true" />
        <button
          type="button"
          onClick={onOpenMidi}
          className="ds-focusable"
          style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
        >
          <StatusIndicator
            label={midiConnected ? 'Casio LK-280' : 'Podłącz Casio'}
            tone={midiConnected ? 'sage' : 'muted'}
          />
        </button>
      </div>
    </header>
  );
}

export function CalmTransportBar({
  isPlaying = true,
  onTogglePlay,
  onRestart,
  mode = 'wait',
  onModeChange,
  hand = 'both',
  onHandChange,
  tempo = 100,
  onTempoChange,
  currentSec = 42,
  durationSec = 118,
  onSeek,
}) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [autoTempo, setAutoTempo] = useState(true);
  const [fingers, setFingers] = useState(true);
  const [metronome, setMetronome] = useState(false);

  return (
    <div className="ds-root ds-dock" style={{ position: 'relative' }}>
      <TimelineScrubber currentSec={currentSec} durationSec={durationSec} loopA={32} loopB={54} onSeek={onSeek} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Button variant="primary" size="md" onClick={onTogglePlay}>
            {isPlaying ? 'Pauza' : 'Graj'}
          </Button>
          <Button variant="ghost" size="sm" onClick={onRestart}>
            Od początku
          </Button>
          <span className="ds-vrule" style={{ height: 20 }} aria-hidden="true" />
          <SegmentedControl
            ariaLabel="Tryb gry"
            value={mode}
            onChange={onModeChange}
            options={[
              { value: 'wait', label: 'Czekaj' },
              { value: 'rhythm', label: 'W rytmie' },
              { value: 'demo', label: 'Odsłuch' },
            ]}
          />
          <SegmentedControl
            ariaLabel="Ręka"
            value={hand}
            onChange={onHandChange}
            options={[
              { value: 'both', label: 'Obie ręce' },
              { value: 'right', label: 'Prawa' },
              { value: 'left', label: 'Lewa' },
            ]}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--ds-text-secondary)' }}>Tempo</span>
          <div style={{ width: 112 }}>
            <Slider id="dock-tempo" value={tempo} min={35} max={140} step={5} onChange={onTempoChange} />
          </div>
          <span className="ds-mono" style={{ fontSize: 12, fontWeight: 700, minWidth: 96 }}>
            {tempo}% {Math.round(1.12 * tempo)} BPM
          </span>
          <span className="ds-vrule" style={{ height: 20 }} aria-hidden="true" />
          <Button variant="quiet" size="sm" onClick={() => setToolsOpen((o) => !o)}>
            Narzędzia
          </Button>
        </div>
      </div>

      {toolsOpen && (
        <div
          className="ds-sheet"
          style={{
            position: 'absolute',
            right: 20,
            bottom: 'calc(100% + 12px)',
            width: 304,
            zIndex: 20,
          }}
        >
          <strong style={{ fontSize: 15, fontWeight: 600 }}>Narzędzia ćwiczenia</strong>
          <hr className="ds-hrule" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13 }}>Pętla fragmentu A/B</span>
            <span className="ds-mono" style={{ fontSize: 12, color: 'var(--at-steel)' }}>
              0:32 / 0:54
            </span>
          </div>
          <Toggle id="tool-dda" label="Auto-Tempo Flow (+5%)" checked={autoTempo} onChange={setAutoTempo} />
          <Toggle id="tool-fin" label="Numeracja palców (1 do 5)" checked={fingers} onChange={setFingers} />
          <Toggle id="tool-met" label="Metronom" checked={metronome} onChange={setMetronome} />
          <hr className="ds-hrule" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--ds-text-secondary)' }}>Brzmienie</span>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Rhodes Mk I</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--ds-text-secondary)' }}>Zakres i notacja</span>
            <span style={{ fontSize: 13 }}>61 klawiszy, polska</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function MiniPianoKeyboard({ litNotes = ['C4', 'E4', 'G4'], hitNotes = [], onPress }) {
  const whites = ['F3', 'G3', 'A3', 'H3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'H4', 'C5'];
  const blacks = [
    { lbl: 'F#3', left: 32 },
    { lbl: 'G#3', left: 76 },
    { lbl: 'A#3', left: 120 },
    { lbl: 'C#4', left: 208 },
    { lbl: 'D#4', left: 252 },
    { lbl: 'F#4', left: 340 },
    { lbl: 'G#4', left: 384 },
    { lbl: 'A#4', left: 428 },
  ];
  return (
    <div
      className="ds-root"
      style={{
        position: 'relative',
        display: 'inline-flex',
        background: 'var(--ds-bg-stage)',
        padding: 4,
        borderRadius: 8,
        border: '1px solid var(--ds-border-rule)',
      }}
    >
      {whites.map((w) => {
        const isLit = litNotes.includes(w);
        const isHit = hitNotes.includes(w);
        return (
          <PianoKey
            key={w}
            kind="white"
            label={w}
            casioLed={isLit}
            state={isHit ? 'hit' : isLit ? 'right' : 'idle'}
            onPress={onPress}
          />
        );
      })}
      {blacks.map((b) => (
        <div key={b.lbl} style={{ position: 'absolute', left: b.left, top: 4, zIndex: 2 }}>
          <PianoKey kind="black" label={b.lbl} onPress={onPress} />
        </div>
      ))}
    </div>
  );
}

export function ActivityHeatmap({ weeks = 52 }) {
  const ramp = ['var(--at-active)', 'var(--at-sage-1)', 'var(--at-sage-2)', 'var(--at-sage-3)', 'var(--at-sage)'];
  const months = ['Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru', 'Sty', 'Lut', 'Mar', 'Kwi'];
  return (
    <div className="ds-root ds-well" style={{ maxWidth: 1080 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <strong style={{ fontSize: 15, fontWeight: 600 }}>
          Roczna mapa regularności (42 aktywne dni w ostatnich 12 miesiącach)
        </strong>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--ds-text-muted)' }}>Mniej</span>
          {ramp.map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 2, background: c }} />
          ))}
          <span style={{ width: 12, height: 12, borderRadius: 2, background: 'var(--at-steel)' }} />
          <span style={{ fontSize: 12, color: 'var(--ds-text-muted)' }}>Zamrożony dzień</span>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ds-text-muted)' }}>
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 4, overflowX: 'auto' }}>
        {Array.from({ length: weeks }, (_, w) => (
          <div key={w} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {Array.from({ length: 7 }, (_, d) => {
              const v = (w * 31 + d * 17) % 19;
              const frozen = w === weeks - 2 && d === 3;
              const bg = frozen ? 'var(--at-steel)' : ramp[v < 5 ? 0 : v < 10 ? 1 : v < 14 ? 2 : v < 17 ? 3 : 4];
              return (
                <span
                  key={d}
                  style={{ width: 14, height: 14, borderRadius: 3, background: bg }}
                  title={`Tydzień ${w + 1}, dzień ${d + 1}`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuestsList() {
  return (
    <div className="ds-root" style={{ maxWidth: 1080 }}>
      <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 600 }}>Codzienne misje (2 z 3 ukończone)</h3>
      <QuestRow
        title="Zagraj minimum 5 minut dziennie"
        description="Utrzymuje serię i stabilność nawyku EMA"
        current={5}
        target={5}
        xp={50}
        completed
      />
      <QuestRow
        title="Osiągnij serię 30 trafień bez pomyłki"
        description="W dowolnym utworze w trybie czekania lub rytmu"
        current={30}
        target={30}
        xp={70}
        completed
      />
      <QuestRow
        title="Ukończ 2 utwory z trafnością powyżej 80%"
        description="Domknięcie kompletu 3 z 3 gwarantuje nową nagrodę"
        current={1}
        target={2}
        xp={90}
      />
    </div>
  );
}

export function MasteryCountdownHero({
  clock = '9 994 : 18 : 42',
  practiced = '5 h 41 min (0,0569%)',
  pct = 0.08,
  nextRank = 'Pianista (50 h): 44 h 19 min',
}) {
  return (
    <div className="ds-root ds-well" style={{ alignItems: 'center', textAlign: 'center', maxWidth: 960, padding: 48 }}>
      <span style={{ fontSize: 15, color: 'var(--ds-text-secondary)' }}>
        Pozostały czas do 10 000 godzin mistrzostwa
      </span>
      <div className="ds-mono" style={{ fontSize: 56, fontWeight: 700, color: 'var(--ds-text-primary)' }}>
        {clock}
      </div>
      <div style={{ width: '100%', maxWidth: 720 }}>
        <ProgressBar value={pct} tone="brass" height={4} label="Postęp 10 000 godzin" />
      </div>
      <div
        style={{
          width: '100%',
          maxWidth: 720,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 13,
          color: 'var(--ds-text-secondary)',
        }}
      >
        <span>Zagrano: {practiced}</span>
        <span style={{ color: 'var(--at-brass)', fontWeight: 600 }}>Do rangi {nextRank}</span>
      </div>
    </div>
  );
}
