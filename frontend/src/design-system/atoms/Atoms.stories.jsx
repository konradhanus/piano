import React, { useState } from 'react';
import {
  Button,
  Input,
  MemoryMeter,
  PianoKey,
  ProgressBar,
  Slider,
  StatusIndicator,
  Toggle,
} from './index.jsx';

export default {
  title: 'Atoms/Atelier Primitives',
  tags: ['autodocs'],
};

export const Buttons = () => (
  <div className="ds-root" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <Button variant="primary">Zagraj utwór</Button>
    <Button variant="quiet">Zmień utwór</Button>
    <Button variant="ghost">Odsłuchaj próbkę</Button>
    <Button variant="danger">Zgaś wszystkie diody</Button>
    <Button variant="primary" size="sm">
      Ćwicz
    </Button>
    <Button variant="primary" disabled>
      Wyłączony
    </Button>
  </div>
);

export const StatusAndMemoryMeters = () => (
  <div className="ds-root" style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
    <StatusIndicator label="Casio LK-280" tone="sage" />
    <StatusIndicator label="Aktywne" tone="brass" />
    <StatusIndicator label="Oczekuje na USB" tone="muted" />
    <MemoryMeter retrievability={0.94} />
    <MemoryMeter retrievability={0.64} />
    <MemoryMeter retrievability={0.52} />
    <MemoryMeter retrievability={0} />
  </div>
);

export const FormControls = () => {
  const [query, setQuery] = useState('Dla Elizy');
  const [leds, setLeds] = useState(true);
  const [silent, setSilent] = useState(true);
  const [tempo, setTempo] = useState(100);
  return (
    <div className="ds-root ds-well" style={{ maxWidth: 440 }}>
      <Input
        id="sb-search"
        label="Wyszukaj w repertuarze"
        placeholder="Szukaj tytułu lub kompozytora..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Toggle
        id="sb-led"
        checked={leds}
        onChange={setLeds}
        label="Zapalaj fizyczne diody LED Casio"
        description="Kanał 3 (lewa ręka) oraz kanał 4 (prawa ręka)"
      />
      <Toggle
        id="sb-silent"
        checked={silent}
        onChange={setSilent}
        label="Ciche diody (CC7 = 0)"
      />
      <Slider id="sb-tempo" label="Tempo ćwiczenia" value={tempo} min={35} max={140} step={5} onChange={setTempo} />
      <ProgressBar value={0.74} tone="brass" label="Postęp transkrypcji" />
    </div>
  );
};

export const PianoKeyStates = () => (
  <div className="ds-root" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
    <PianoKey kind="white" state="idle" label="C4" />
    <PianoKey kind="white" state="right" casioLed label="E4" />
    <PianoKey kind="white" state="left" casioLed label="C3" />
    <PianoKey kind="white" state="hit" label="G4" />
    <PianoKey kind="white" state="error" label="F4" />
    <PianoKey kind="black" state="idle" label="C#" />
    <PianoKey kind="black" state="right" casioLed label="F#" />
  </div>
);
