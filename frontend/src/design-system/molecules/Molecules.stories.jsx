import React, { useState } from 'react';
import {
  GalleryItem,
  HairlineStatRow,
  QuestRow,
  RepertoirePick,
  SegmentedControl,
  TimelineScrubber,
} from './index.jsx';

export default {
  title: 'Molecules/Atelier Molecules',
  tags: ['autodocs'],
};

export const ControlsAndHairlineTelemetry = () => {
  const [mode, setMode] = useState('wait');
  const [sec, setSec] = useState(42);
  return (
    <div className="ds-root" style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 880 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
        <SegmentedControl
          ariaLabel="Tryb ćwiczenia"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'wait', label: 'Czekaj na mnie' },
            { value: 'rhythm', label: 'W rytmie' },
            { value: 'demo', label: 'Odsłuch' },
          ]}
        />
        <HairlineStatRow
          items={[
            { label: 'Punkty', value: '482 150' },
            { label: 'Trafność', value: '96%', tone: 'sage' },
            { label: 'Seria', value: '28', tone: 'brass' },
          ]}
        />
      </div>
      <div className="ds-well">
        <TimelineScrubber currentSec={sec} durationSec={118} loopA={32} loopB={54} onSeek={setSec} />
      </div>
    </div>
  );
};

export const RepertoirePicksAndGallery = () => (
  <div className="ds-root" style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1080 }}>
    <div className="ds-well" style={{ flexDirection: 'row', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <RepertoirePick
        reason="Pamięć spada do 64%"
        tone="brass"
        duration="1:52"
        title="Dla Elizy"
        subtitle="Ludwig van Beethoven, a-moll"
      />
      <span className="ds-vrule" style={{ height: 64 }} aria-hidden="true" />
      <RepertoirePick
        reason="Brakuje 2% do 3 gwiazdek"
        tone="steel"
        duration="1:38"
        title="He's a Pirate"
        subtitle="Klaus Badelt, d-moll"
      />
      <span className="ds-vrule" style={{ height: 64 }} aria-hidden="true" />
      <RepertoirePick
        reason="Dopasowane do tempa"
        tone="sage"
        duration="1:24"
        title="Lulajże, Jezuniu"
        subtitle="Polska kolęda, G-dur"
      />
    </div>

    <div>
      <QuestRow
        title="Ukończ 2 utwory z trafnością powyżej 80%"
        description="Domknięcie kompletu 3 z 3 gwarantuje nową nagrodę"
        current={1}
        target={2}
        xp={90}
      />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 20 }}>
      <GalleryItem
        name="Rhodes Mk I"
        description="Elektryczne piano vintage o miękkim ataku i delikatnym tremolo."
        owned
        equipped
        onPreview={() => {}}
      />
      <GalleryItem
        name="Sala Filharmonii"
        description="Głęboki mahoń, kość słoniowa i chłodny błękit."
        swatchVars={['--at-swatch-hall-base', '--at-swatch-hall-rh', '--at-swatch-hall-lh']}
        owned
        onEquip={() => {}}
      />
      <GalleryItem
        name="Klawesyn Barokowy"
        description="Wyraziste szarpane brzmienie do utworów Bacha i Mozarta."
        owned={false}
        onPreview={() => {}}
      />
    </div>
  </div>
);
