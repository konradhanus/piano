import React from 'react';
import { ATELIER_NEUTRALS, ATELIER_SIGNALS, RADII, SPACING, TYPOGRAPHY } from './tokens.js';

export default {
  title: 'Foundations/Atelier Tokens',
  parameters: { layout: 'fullscreen' },
};

export const ColorSystem = () => (
  <div className="ds-root" style={{ padding: 32, background: 'var(--ds-bg-canvas)', minHeight: '100vh' }}>
    <h1 className="ds-serif" style={{ margin: '0 0 8px', fontSize: 32, fontWeight: 600 }}>
      Fundamenty systemu Piano Studio
    </h1>
    <p style={{ margin: '0 0 32px', color: 'var(--ds-text-secondary)', fontSize: 15, maxWidth: 760 }}>
      Ciepło tonowana paleta Steinway Ebony i mosiądzu młoteczkowego. Zero czystej czerni, zero czystej bieli, zero fioletu.
      Akcent zajmuje mniej niż 5% powierzchni ekranu.
    </p>

    <h2 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600, color: 'var(--ds-text-secondary)' }}>
      Powierzchnie i tekst (ciepłe neutralne)
    </h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(156px, 1fr))', gap: 16, marginBottom: 32 }}>
      {ATELIER_NEUTRALS.map((n) => (
        <div key={n.token} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              height: 64,
              borderRadius: 8,
              background: `var(${n.token})`,
              border: '1px solid var(--ds-border-rule)',
            }}
          />
          <strong style={{ fontSize: 13, fontWeight: 600 }}>{n.name}</strong>
          <span className="ds-mono" style={{ fontSize: 11, color: 'var(--ds-text-muted)' }}>
            {n.hex}
          </span>
        </div>
      ))}
    </div>

    <h2 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600, color: 'var(--ds-text-secondary)' }}>
      Cztery wyciszone sygnały muzyczno sprzętowe
    </h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
      {ATELIER_SIGNALS.map((s) => (
        <div
          key={s.key}
          style={{
            borderRadius: 8,
            padding: 20,
            background: `var(${s.token})`,
            color: `var(${s.inkToken})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <strong style={{ fontSize: 15, fontWeight: 700 }}>{s.name}</strong>
          <span style={{ fontSize: 13 }}>{s.role}</span>
          <span className="ds-mono" style={{ fontSize: 12, fontWeight: 700 }}>
            {s.hex}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const TypographyAndSpacing = () => (
  <div
    className="ds-root"
    style={{
      padding: 32,
      background: 'var(--ds-bg-canvas)',
      display: 'grid',
      gridTemplateColumns: 'minmax(360px, 1.4fr) minmax(300px, 1fr)',
      gap: 32,
      minHeight: '100vh',
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h2 className="ds-serif" style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>
        Typografia instrumentu koncertowego
      </h2>
      {TYPOGRAPHY.map((t) => (
        <div key={t.id} style={{ paddingBottom: 16, borderBottom: '1px solid var(--ds-border-rule)' }}>
          <div style={{ fontSize: 12, color: 'var(--ds-text-muted)', marginBottom: 8 }}>{t.role}</div>
          <div
            className={t.family === 'serif' ? 'ds-serif' : t.family === 'mono' ? 'ds-mono' : ''}
            style={{ fontSize: t.size, fontWeight: t.weight, color: 'var(--ds-text-primary)', lineHeight: 1.25 }}
          >
            {t.sample}
          </div>
        </div>
      ))}
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div className="ds-well">
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Siatka odstępów 4 px</h2>
        {SPACING.map((s) => (
          <div key={s.token} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="ds-mono" style={{ fontSize: 12, width: 120, color: 'var(--ds-text-secondary)' }}>
              {s.token}
            </span>
            <span className="ds-mono" style={{ fontSize: 12, width: 44, color: 'var(--at-brass)' }}>
              {s.px}px
            </span>
            <div style={{ width: s.px * 3, height: 8, borderRadius: 4, background: 'var(--at-brass)' }} />
          </div>
        ))}
      </div>

      <div className="ds-well">
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Skala zaokrągleń</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {RADII.map((r) => (
            <div
              key={r.token}
              style={{
                width: 96,
                height: 64,
                borderRadius: r.value,
                background: 'var(--ds-bg-surface)',
                border: '1px solid var(--ds-border-control)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <span className="ds-mono" style={{ fontSize: 12, fontWeight: 700 }}>
                {r.value}
              </span>
              <span className="ds-mono" style={{ fontSize: 10, color: 'var(--ds-text-muted)' }}>
                {r.token.replace('--ds-', '')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
