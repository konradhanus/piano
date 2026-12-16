import React, { useState } from 'react';
import { Button } from '../atoms/index.jsx';
import { HairlineStatRow, RepertoirePick } from '../molecules/index.jsx';
import {
  ActivityHeatmap,
  AtelierTopbar,
  CalmTransportBar,
  MasteryCountdownHero,
  MiniPianoKeyboard,
  QuestsList,
} from '../organisms/index.jsx';

export default {
  title: 'Templates/Atelier Screen Blueprints',
  parameters: { layout: 'fullscreen' },
};

export const StudioPracticeWorkbench = () => {
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState('wait');
  const [hand, setHand] = useState('both');
  const [tempo, setTempo] = useState(100);
  const [sec, setSec] = useState(42);

  return (
    <div
      className="ds-root"
      style={{
        minHeight: '100vh',
        background: 'var(--ds-bg-canvas)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <AtelierTopbar activeTab="cwicz" />
      <main style={{ flex: 1, padding: '16px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <h1 className="ds-serif" style={{ margin: 0, fontSize: 26, fontWeight: 600 }}>
              Oda do Radości
            </h1>
            <span style={{ fontSize: 14, color: 'var(--ds-text-secondary)' }}>Ludwig van Beethoven, C-dur</span>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <HairlineStatRow
              items={[
                { label: 'Punkty', value: '482 150' },
                { label: 'Trafność', value: '96%', tone: 'sage' },
                { label: 'Seria', value: '28', tone: 'brass' },
              ]}
            />
            <span className="ds-vrule" aria-hidden="true" />
            <Button variant="quiet" size="sm">
              Zmień utwór
            </Button>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            minHeight: 440,
            borderRadius: 8,
            background: 'var(--ds-bg-stage)',
            border: '1px solid var(--ds-border-rule)',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
              padding: '8px 16px',
              borderRadius: 8,
              background: 'var(--ds-bg-well)',
              border: '1px solid var(--ds-border-rule)',
              alignSelf: 'flex-start',
            }}
          >
            <span style={{ fontSize: 13, color: 'var(--ds-text-secondary)' }}>Zagraj podświetlone klawisze</span>
            <span className="ds-vrule" style={{ height: 16 }} aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--at-brass)' }}>Prawa E4 (palec 3)</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--at-steel)' }}>Lewa C3, G3 (palce 5, 1)</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
            <MiniPianoKeyboard litNotes={['C4', 'E4', 'G4']} />
          </div>
        </div>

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
      </main>
    </div>
  );
};

export const ProgressRitualWorkspace = () => (
  <div
    className="ds-root"
    style={{
      minHeight: '100vh',
      background: 'var(--ds-bg-canvas)',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <AtelierTopbar activeTab="postep" />
    <main style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 16 }}>
        <h1 className="ds-serif" style={{ margin: 0, fontSize: 30, fontWeight: 600 }}>
          Postęp
        </h1>
        <span style={{ fontSize: 13, color: 'var(--ds-text-secondary)' }}>
          Poziom 6: Wędrowny Pianista (140 XP do poziomu 7)
        </span>
      </div>
      <hr className="ds-hrule" />
      <HairlineStatRow
        size="lg"
        items={[
          { label: 'Seria dni', value: '7', unit: 'dni', tone: 'brass', caption: 'Rekord osobisty: 14 dni' },
          { label: 'Siła nawyku (EMA)', value: '82%', tone: 'sage', caption: 'Wygładzanie bez twardego resetu' },
          { label: 'Zamrożenia serii', value: '2 / 3', tone: 'steel', caption: 'Dodatkowe co 5 dni regularnej gry' },
          { label: 'Dzisiejszy mikro-cel (10 min)', value: '100%', caption: 'Progi: 5, 10, 15, 30 min' },
        ]}
      />
      <ActivityHeatmap weeks={52} />
      <QuestsList />
      <div className="ds-well" style={{ flexDirection: 'row', gap: 24, flexWrap: 'wrap' }}>
        <RepertoirePick />
        <span className="ds-vrule" style={{ height: 64 }} aria-hidden="true" />
        <RepertoirePick
          reason="Brakuje 2% do 3 gwiazdek"
          tone="steel"
          duration="1:38"
          title="He's a Pirate"
          subtitle="Klaus Badelt, d-moll"
        />
      </div>
      <MasteryCountdownHero />
    </main>
  </div>
);
