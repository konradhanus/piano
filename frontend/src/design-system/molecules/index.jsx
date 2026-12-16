import React from 'react';
import { Button, ProgressBar, StatusIndicator } from '../atoms/index.jsx';

export function SegmentedControl({ options = [], value, onChange, ariaLabel }) {
  return (
    <div className="ds-root ds-seg" role="group" aria-label={ariaLabel}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className="ds-focusable ds-seg__btn"
          aria-pressed={value === opt.value}
          onClick={() => onChange?.(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function HairlineStatRow({ items = [], size = 'md' }) {
  const valSize = size === 'lg' ? 28 : 16;
  const ruleHeight = size === 'lg' ? 52 : 28;
  const toneColor = (tone) => {
    if (tone === 'brass') return 'var(--at-brass)';
    if (tone === 'sage') return 'var(--at-sage)';
    if (tone === 'steel') return 'var(--at-steel)';
    if (tone === 'vermilion') return 'var(--at-vermilion)';
    return 'var(--ds-text-primary)';
  };
  return (
    <div className="ds-root ds-hairline-stats">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <span className="ds-vrule" style={{ height: ruleHeight }} aria-hidden="true" />}
          <div className="ds-stat-col">
            <span className="ds-stat-col__label">{item.label}</span>
            <div className="ds-stat-col__value">
              <span className="ds-mono" style={{ fontSize: valSize, fontWeight: 700, color: toneColor(item.tone) }}>
                {item.value}
              </span>
              {item.unit && <span style={{ fontSize: 14, color: 'var(--ds-text-secondary)' }}>{item.unit}</span>}
            </div>
            {item.caption && <span style={{ fontSize: 12, color: 'var(--ds-text-secondary)' }}>{item.caption}</span>}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export function RepertoirePick({
  reason = 'Pamięć spada do 64%',
  tone = 'brass',
  duration = '1:52',
  title = 'Dla Elizy',
  subtitle = 'Ludwig van Beethoven, a-moll',
  onPlay,
}) {
  const reasonColor =
    tone === 'sage' ? 'var(--at-sage)' : tone === 'steel' ? 'var(--at-steel)' : 'var(--at-brass)';
  return (
    <div className="ds-root" style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 240 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: reasonColor }}>{reason}</span>
        <span className="ds-mono" style={{ fontSize: 12, color: 'var(--ds-text-muted)' }}>
          {duration}
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <div className="ds-serif" style={{ fontSize: 20, fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            {title}
          </div>
          <div style={{ fontSize: 13, color: 'var(--ds-text-secondary)', marginTop: 4 }}>{subtitle}</div>
        </div>
        <Button variant="quiet" size="sm" onClick={onPlay}>
          Zagraj
        </Button>
      </div>
    </div>
  );
}

export function QuestRow({ title, description, xp = 90, current = 1, target = 2, completed = false }) {
  const ratio = Math.min(1, current / Math.max(1, target));
  const tone = completed ? 'sage' : 'brass';
  const colorVar = completed ? 'var(--at-sage)' : 'var(--at-brass)';
  return (
    <div
      className="ds-root"
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(240px, 1.8fr) minmax(160px, 1fr) 72px 64px',
        alignItems: 'center',
        gap: 20,
        padding: '16px 0',
        borderBottom: '1px solid var(--ds-border-rule)',
      }}
    >
      <div>
        <div
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: completed ? 'var(--ds-text-secondary)' : 'var(--ds-text-primary)',
          }}
        >
          {completed ? '✓ ' : ''}
          {title}
        </div>
        {description && <div style={{ fontSize: 13, color: 'var(--ds-text-muted)', marginTop: 4 }}>{description}</div>}
      </div>
      <ProgressBar value={ratio} tone={tone} height={4} label={title} />
      <span className="ds-mono" style={{ fontSize: 13, fontWeight: 700, color: colorVar, textAlign: 'right' }}>
        {current} / {target}
      </span>
      <span className="ds-mono" style={{ fontSize: 13, color: 'var(--ds-text-muted)', textAlign: 'right' }}>
        +{xp} XP
      </span>
    </div>
  );
}

export function GalleryItem({
  name = 'Rhodes Mk I',
  description = 'Elektryczne piano vintage o miękkim ataku i delikatnym tremolo.',
  swatchVars,
  owned = true,
  equipped = false,
  onPreview,
  onEquip,
}) {
  const cls = [
    'ds-root ds-gallery-item',
    equipped ? 'ds-gallery-item--active' : '',
    !owned ? 'ds-gallery-item--locked' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} style={{ minWidth: 260 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {swatchVars && (
            <span style={{ display: 'inline-flex', gap: 4 }}>
              {swatchVars.map((cssVar) => (
                <span
                  key={cssVar}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    background: `var(${cssVar})`,
                    border: '1px solid var(--ds-border-rule)',
                  }}
                />
              ))}
            </span>
          )}
          <strong
            className="ds-serif"
            style={{
              fontSize: 19,
              fontWeight: 600,
              color: owned ? 'var(--ds-text-primary)' : 'var(--ds-text-muted)',
            }}
          >
            {name}
          </strong>
        </div>
        {equipped ? (
          <StatusIndicator label="Aktywne" tone="brass" />
        ) : (
          <span style={{ fontSize: 12, color: 'var(--ds-text-muted)' }}>{owned ? 'Odblokowane' : 'Z puli PRD'}</span>
        )}
      </div>
      <p style={{ margin: 0, fontSize: 13, color: owned ? 'var(--ds-text-secondary)' : 'var(--ds-text-muted)' }}>
        {description}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
        {onPreview && (
          <Button variant="quiet" size="sm" onClick={onPreview}>
            Odsłuchaj akord
          </Button>
        )}
        {equipped ? (
          <span style={{ fontSize: 12, color: 'var(--ds-text-secondary)' }}>Wybrane do ćwiczeń</span>
        ) : owned ? (
          <Button variant="quiet" size="sm" onClick={onEquip}>
            Wybierz
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function TimelineScrubber({
  currentSec = 42,
  durationSec = 118,
  loopA = 32,
  loopB = 54,
  mistakePcts = [31, 33],
  onSeek,
}) {
  const pct = Math.min(100, Math.max(0, (currentSec / Math.max(1, durationSec)) * 100));
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  return (
    <div className="ds-root" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
      <span className="ds-mono" style={{ fontSize: 11, color: 'var(--ds-text-secondary)' }}>
        {fmt(currentSec)}
      </span>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Pozycja w utworze"
        aria-valuemin={0}
        aria-valuemax={durationSec}
        aria-valuenow={currentSec}
        className="ds-focusable"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          onSeek?.(Math.round(ratio * durationSec));
        }}
        style={{ position: 'relative', flex: 1, height: 12, display: 'flex', alignItems: 'center', cursor: 'pointer' }}
      >
        <div
          style={{
            width: '100%',
            height: 3,
            borderRadius: 4,
            background: 'var(--ds-bg-active)',
            position: 'relative',
          }}
        >
          {loopA !== null && loopB !== null && (
            <div
              style={{
                position: 'absolute',
                left: `${(loopA / durationSec) * 100}%`,
                width: `${((loopB - loopA) / durationSec) * 100}%`,
                height: '100%',
                background: 'var(--at-steel)',
                borderRadius: 4,
              }}
            />
          )}
          <div style={{ width: `${pct}%`, height: '100%', borderRadius: 4, background: 'var(--at-brass)' }} />
          {mistakePcts.map((mp, idx) => (
            <span
              key={idx}
              style={{
                position: 'absolute',
                left: `${mp}%`,
                top: -3,
                width: 2,
                height: 9,
                background: 'var(--at-vermilion)',
              }}
            />
          ))}
          <span
            style={{
              position: 'absolute',
              left: `calc(${pct}% - 5px)`,
              top: -4,
              width: 10,
              height: 10,
              borderRadius: 999,
              background: 'var(--at-ivory)',
            }}
          />
        </div>
      </div>
      <span className="ds-mono" style={{ fontSize: 11, color: 'var(--ds-text-secondary)' }}>
        {fmt(durationSec)}
      </span>
    </div>
  );
}
