import React, { useState } from 'react';
import {
  ActivityHeatmap,
  AtelierTopbar,
  CalmTransportBar,
  MasteryCountdownHero,
  MiniPianoKeyboard,
  QuestsList,
} from './index.jsx';

export default {
  title: 'Organisms/Atelier Organisms',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export const GlobalTopbar = () => {
  const [tab, setTab] = useState('cwicz');
  return <AtelierTopbar activeTab={tab} onNavigate={setTab} />;
};

export const TransportWithToolsPopover = () => {
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState('wait');
  const [hand, setHand] = useState('both');
  const [tempo, setTempo] = useState(100);
  const [sec, setSec] = useState(42);
  return (
    <div style={{ padding: '240px 32px 32px' }}>
      <CalmTransportBar
        isPlaying={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onRestart={() => setSec(0)}
        mode={mode}
        onModeChange={setMode}
        hand={hand}
        onHandChange={setHand}
        tempo={tempo}
        onTempoChange={setTempo}
        currentSec={sec}
        onSeek={setSec}
      />
    </div>
  );
};

export const TrainerAndProgressOrganisms = () => {
  const [hit, setHit] = useState([]);
  return (
    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 32 }}>
      <MiniPianoKeyboard
        litNotes={['C4', 'E4', 'G4']}
        hitNotes={hit}
        onPress={(lbl) => setHit((prev) => (prev.includes(lbl) ? prev.filter((x) => x !== lbl) : [...prev, lbl]))}
      />
      <ActivityHeatmap weeks={52} />
      <QuestsList />
      <MasteryCountdownHero />
    </div>
  );
};
