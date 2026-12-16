import React from 'react';

export function Button({
  children,
  variant = 'quiet',
  size = 'md',
  iconOnly = false,
  className = '',
  ...props
}) {
  const cls = [
    'ds-root ds-focusable ds-btn',
    `ds-btn--${variant}`,
    `ds-btn--${size}`,
    iconOnly ? 'ds-btn--icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}

export function StatusIndicator({ label, tone = 'muted', className = '' }) {
  return (
    <span className={`ds-root ds-status ${className}`}>
      <span className={`ds-dot ds-dot--${tone}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function MemoryMeter({ retrievability = 0.94, label, width = 140 }) {
  const pct = Math.round(Math.max(0, Math.min(1, retrievability)) * 100);
  const tone = pct === 0 ? 'brass' : pct >= 75 ? 'sage' : pct >= 60 ? 'brass' : 'vermilion';
  const statusText = pct === 0 ? 'Nowy' : pct >= 75 ? 'Świeży' : pct >= 60 ? 'Odśwież' : 'Pilne';
  const colorVar =
    pct === 0
      ? 'var(--ds-text-muted)'
      : pct >= 75
      ? 'var(--at-sage)'
      : pct >= 60
      ? 'var(--at-brass)'
      : 'var(--at-vermilion)';

  return (
    <div className="ds-root" style={{ width, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <span className={pct > 0 ? 'ds-mono' : ''} style={{ fontSize: 12, fontWeight: 700, color: colorVar }}>
          {pct > 0 ? `${pct}%` : 'Nowy'}
        </span>
        {pct > 0 && <span style={{ fontSize: 12, color: 'var(--ds-text-muted)' }}>{label || statusText}</span>}
      </div>
      <ProgressBar value={retrievability} tone={tone} height={4} label={label || `Pamięć ${pct}%`} />
    </div>
  );
}

export function Input({
  id,
  label,
  help,
  error,
  leading,
  mono = false,
  className = '',
  ...props
}) {
  return (
    <div className={`ds-root ds-field ${className}`}>
      {label && (
        <label className="ds-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className={`ds-input-wrap ${error ? 'ds-input-wrap--error' : ''}`}>
        {leading && <span style={{ color: 'var(--ds-text-muted)', display: 'inline-flex' }}>{leading}</span>}
        <input id={id} className={`ds-input ${mono ? 'ds-mono' : ''}`} aria-invalid={Boolean(error)} {...props} />
      </div>
      {(error || help) && (
        <span className={`ds-field__help ${error ? 'ds-field__help--error' : ''}`}>{error || help}</span>
      )}
    </div>
  );
}

export function Toggle({ checked = false, onChange, label, description, id }) {
  return (
    <div className="ds-root ds-toggle-row" onClick={() => onChange?.(!checked)}>
      <div>
        {label && (
          <label
            htmlFor={id}
            style={{ fontSize: 14, color: 'var(--ds-text-primary)', cursor: 'pointer', display: 'block' }}
          >
            {label}
          </label>
        )}
        {description && <span style={{ fontSize: 12, color: 'var(--ds-text-muted)' }}>{description}</span>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        className={`ds-focusable ds-toggle ${checked ? 'ds-toggle--on' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onChange?.(!checked);
        }}
      >
        <span className="ds-toggle__thumb" aria-hidden="true" />
      </button>
    </div>
  );
}

export function Slider({ value = 100, min = 35, max = 140, step = 5, label, suffix = '%', onChange, id }) {
  return (
    <div className="ds-root ds-field">
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label htmlFor={id} className="ds-field__label">
            {label}
          </label>
          <span className="ds-mono" style={{ fontSize: 13, color: 'var(--at-brass)', fontWeight: 700 }}>
            {value}
            {suffix}
          </span>
        </div>
      )}
      <div className="ds-slider-wrap">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange?.(Number(e.target.value))}
          className="ds-slider ds-focusable"
        />
      </div>
    </div>
  );
}

export function ProgressBar({ value = 0.5, tone = 'brass', height = 4, label }) {
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <div
      className="ds-root ds-progress"
      style={{ height }}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(clamped * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`ds-progress__fill ds-progress__fill--${tone}`} style={{ transform: `scaleX(${clamped})` }} />
    </div>
  );
}

export function PianoKey({ kind = 'white', state = 'idle', casioLed = false, label, onPress }) {
  const cls = ['ds-root ds-focusable ds-pkey', `ds-pkey--${kind}`, state !== 'idle' ? `ds-pkey--${state}` : '']
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" className={cls} onPointerDown={() => onPress?.(label)}>
      {casioLed && <span className="ds-pkey__led" aria-label="Casio LED" />}
      {label && (
        <span className="ds-mono" style={{ fontSize: kind === 'black' ? 9 : 11, fontWeight: 700 }}>
          {label}
        </span>
      )}
    </button>
  );
}
