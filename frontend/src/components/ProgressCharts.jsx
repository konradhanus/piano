/**
 * Lightweight, zero-dependency SVG charts crafted in Piano Studio Atelier v2 palette
 * (Steinway Ebony, Hammer Brass, Acoustic Steel, Sage, Vermilion).
 */

import React, { useState } from 'react';

export function TrendIndicator({ trend = 'new', label = '', compact = false }) {
  const tone =
    trend === 'improving'
      ? 'sage'
      : trend === 'declining'
      ? 'vermilion'
      : trend === 'steady'
      ? 'felt'
      : 'muted';
  if (!label) return null;
  return (
    <span className={`trend-ind trend-ind--${tone} ${compact ? 'trend-ind--compact' : ''}`}>
      {label}
    </span>
  );
}

/**
 * Compact inline sparkline for table rows and the Session Summary overlay.
 */
export function TrendSparkline({ values = [], trend = 'steady', width = 76, height = 22 }) {
  if (!Array.isArray(values) || values.length === 0) {
    return <span className="sparkline-empty" aria-hidden="true">—</span>;
  }

  const stroke =
    trend === 'improving'
      ? 'var(--at-sage)'
      : trend === 'declining'
      ? 'var(--at-vermilion)'
      : 'var(--at-brass)';

  if (values.length === 1) {
    const y = height / 2;
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="sparkline-svg"
        aria-label={`Jedno podejście: ${values[0]}%`}
      >
        <line x1={4} y1={y} x2={width - 4} y2={y} stroke="var(--at-edge)" strokeWidth={1} strokeDasharray="2 3" />
        <circle cx={width / 2} cy={y} r={3} fill={stroke} />
      </svg>
    );
  }

  const padX = 4;
  const padY = 4;
  const minV = Math.max(0, Math.min(...values) - 5);
  const maxV = Math.min(100, Math.max(...values) + 5);
  const span = Math.max(10, maxV - minV);
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const pts = values.map((v, i) => {
    const x = padX + (i / (values.length - 1)) * innerW;
    const y = padY + innerH - ((v - minV) / span) * innerH;
    return { x, y };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="sparkline-svg"
      aria-label={`Wykres ${values.length} ostatnich podejść`}
    >
      <path d={linePath} fill="none" stroke={stroke} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last.x} cy={last.y} r={2.6} fill={stroke} />
    </svg>
  );
}

/**
 * Interactive responsive SVG line chart supporting accuracy (%), ScoreV2, and tempo (%).
 */
export function PerformanceLineChart({
  series = [],
  metric = 'accuracy', // 'accuracy' | 'score' | 'tempo'
  showMovingAvg = true,
  height = 176,
  emptyText = 'Zagraj ten poziom, aby zobaczyć wykres postępu i trend.',
  singlePointText = 'Dodaj jeszcze jedno podejście, aby porównać progres na wykresie.',
  resolvePointTitle = null,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!Array.isArray(series) || series.length === 0) {
    return <div className="atelier-chart-empty">{emptyText}</div>;
  }

  const width = 520;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getValue = (p) => {
    if (metric === 'score') return p.score || 0;
    if (metric === 'tempo') return p.tempoPct || 100;
    return p.accuracy || 0;
  };

  const getMaValue = (p) => {
    if (metric !== 'accuracy') return null;
    return p.ma5 ?? p.ma3 ?? null;
  };

  const rawVals = series.map(getValue);
  let yMin = 0;
  let yMax = 100;
  let yTicks = [0, 50, 75, 90, 100];
  let formatY = (v) => `${v}%`;
  let targetLine = metric === 'accuracy' ? { val: 90, label: 'Cel 90%' } : null;
  let strokeColor = 'var(--at-brass)';

  if (metric === 'accuracy') {
    const lo = Math.min(...rawVals);
    yMin = lo >= 70 ? 60 : lo >= 50 ? 40 : 0;
    yMax = 100;
    yTicks = yMin === 60 ? [60, 75, 90, 100] : yMin === 40 ? [40, 60, 80, 100] : [0, 25, 50, 75, 100];
    strokeColor = 'var(--at-sage)';
  } else if (metric === 'score') {
    const hi = Math.max(100_000, ...rawVals);
    yMin = 0;
    yMax = Math.ceil(hi / 200_000) * 200_000;
    yTicks = [0, yMax * 0.25, yMax * 0.5, yMax * 0.75, yMax];
    formatY = (v) => (v >= 1_000_000 ? '1M' : v === 0 ? '0' : `${Math.round(v / 1000)}k`);
    targetLine = null;
    strokeColor = 'var(--at-brass)';
  } else if (metric === 'tempo') {
    yMin = 30;
    yMax = 140;
    yTicks = [40, 70, 100, 130];
    formatY = (v) => `${v}%`;
    targetLine = { val: 100, label: '100%' };
    strokeColor = 'var(--at-steel)';
  }

  const ySpan = Math.max(1, yMax - yMin);
  const toX = (i) => (series.length === 1 ? padL + plotW / 2 : padL + (i / (series.length - 1)) * plotW);
  const toY = (v) => padT + plotH - (Math.max(yMin, Math.min(yMax, v)) - yMin) / ySpan * plotH;

  const points = series.map((p, i) => ({
    ...p,
    x: toX(i),
    y: toY(getValue(p)),
    val: getValue(p),
  }));

  const lineD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaD =
    points.length >= 2
      ? `${lineD} L${points[points.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : '';

  const maPts =
    showMovingAvg && points.length >= 3
      ? points.map((p) => {
          const mv = getMaValue(p);
          return mv !== null ? { x: p.x, y: toY(mv) } : null;
        }).filter(Boolean)
      : [];
  const maD = maPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  // Pick up to 5 evenly spaced X labels
  const xLabelIndices = new Set([0, series.length - 1]);
  if (series.length >= 4) xLabelIndices.add(Math.floor(series.length / 2));
  if (series.length >= 8) {
    xLabelIndices.add(Math.floor(series.length / 4));
    xLabelIndices.add(Math.floor((series.length * 3) / 4));
  }

  const active = hoveredIdx !== null && points[hoveredIdx] ? points[hoveredIdx] : null;
  const activePrev = hoveredIdx !== null && hoveredIdx > 0 ? points[hoveredIdx - 1] : null;
  const activeDelta = active && activePrev ? active.val - activePrev.val : null;

  const gradId = `chart-grad-${metric}-${series.length}`;

  return (
    <div className="atelier-chart-wrap" onMouseLeave={() => setHoveredIdx(null)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="atelier-chart-svg"
        role="img"
        aria-label={`Wykres: ${metric === 'accuracy' ? 'trafność' : metric === 'score' ? 'wynik ScoreV2' : 'tempo'} w kolejnych ${series.length} podejściach`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.22" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal hairline grid */}
        {yTicks.map((tv) => {
          const y = toY(tv);
          return (
            <g key={tv}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="var(--at-rule)" strokeWidth={1} />
              <text x={padL - 8} y={y + 3.5} textAnchor="end" className="atelier-chart-axis">
                {formatY(tv)}
              </text>
            </g>
          );
        })}

        {/* Optional target reference line */}
        {targetLine && (
          <g>
            <line
              x1={padL}
              y1={toY(targetLine.val)}
              x2={width - padR}
              y2={toY(targetLine.val)}
              stroke="var(--at-edge-hi)"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
          </g>
        )}

        {/* Soft area fill */}
        {areaD && <path d={areaD} fill={`url(#${gradId})`} />}

        {/* Moving average trendline */}
        {maD && (
          <path
            d={maD}
            fill="none"
            stroke="var(--at-felt)"
            strokeWidth={1.3}
            strokeDasharray="3 4"
            strokeOpacity={0.75}
          />
        )}

        {/* Main line */}
        {points.length >= 2 && (
          <path
            d={lineD}
            fill="none"
            stroke={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Hover vertical hairline */}
        {active && (
          <line
            x1={active.x}
            y1={padT}
            x2={active.x}
            y2={padT + plotH}
            stroke="var(--at-edge-hi)"
            strokeWidth={1}
          />
        )}

        {/* Data points & generous invisible hit targets */}
        {points.map((p, i) => {
          const isHov = hoveredIdx === i;
          return (
            <g key={p.id}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isHov ? 5 : points.length > 24 ? 2.5 : 3.4}
                fill={isHov ? 'var(--at-ivory)' : strokeColor}
                stroke={isHov ? strokeColor : 'var(--at-walnut)'}
                strokeWidth={isHov ? 2 : 1.2}
              />
              <circle
                cx={p.x}
                cy={p.y}
                r={12}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                tabIndex={0}
                onMouseEnter={() => setHoveredIdx(i)}
                onFocus={() => setHoveredIdx(i)}
                aria-label={`Próba ${p.idx}: ${formatY(p.val)}`}
              />
            </g>
          );
        })}

        {/* X axis labels */}
        {Array.from(xLabelIndices)
          .sort((a, b) => a - b)
          .map((idx) => {
            const p = points[idx];
            if (!p) return null;
            return (
              <text key={idx} x={p.x} y={height - 8} textAnchor="middle" className="atelier-chart-axis">
                {p.dateLabel || `#${p.idx}`}
              </text>
            );
          })}
      </svg>

      {/* Quiet caption bar below chart (replaces jittery floating boxes!) */}
      <div className="atelier-chart-caption">
        {active ? (
          <>
            <span className="atelier-chart-caption__strong">
              {resolvePointTitle ? `${resolvePointTitle(active)} — ` : `Próba #${active.idx} `}
              {active.dateLabel ? `(${active.dateLabel})` : ''}
            </span>
            <span className="atelier-chart-caption__mono">
              {active.grade} · {active.accuracy}% · {(active.score || 0).toLocaleString('pl-PL')} pkt · tempo {active.tempoPct}%
            </span>
            {activeDelta !== null && (
              <TrendIndicator
                compact
                trend={activeDelta > 0 ? 'improving' : activeDelta < 0 ? 'declining' : 'steady'}
                label={
                  metric === 'score'
                    ? `${activeDelta > 0 ? '+' : '−'}${Math.abs(activeDelta).toLocaleString('pl-PL')} pkt`
                    : `${activeDelta > 0 ? '+' : activeDelta < 0 ? '−' : ''}${Math.abs(activeDelta)}%`
                }
              />
            )}
          </>
        ) : series.length === 1 ? (
          <span>{singlePointText}</span>
        ) : (
          <span>
            Najedź na punkt, aby zobaczyć szczegóły podejścia.
            {showMovingAvg && metric === 'accuracy' && series.length >= 3
              ? ' Przerywana linia oznacza średnią kroczącą.'
              : ''}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * 5-bar horizontal mastery breakdown across difficulty tiers 1..5.
 */
export function TierDistributionBars({ items = [], totalPerTier = 1, activeTier = 0, onSelectTier = null }) {
  return (
    <div className="tier-dist-list" role="list" aria-label="Rozkład opanowania według poziomów trudności">
      {items.map((item) => {
        const denom = Math.max(1, item.total ?? totalPerTier);
        const pct = Math.min(100, Math.round((item.value / denom) * 100));
        const isActive = activeTier === item.tier;
        return (
          <button
            key={item.tier}
            type="button"
            role="listitem"
            className={`tier-dist-row ${isActive ? 'tier-dist-row--active' : ''}`}
            disabled={!onSelectTier}
            onClick={() => onSelectTier?.(isActive ? 0 : item.tier)}
          >
            <span className="tier-dist-row__lbl">
              {item.tier}. {item.label}
              {item.sub ? <span className="tier-dist-row__sub"> ({item.sub})</span> : null}
            </span>
            <div className="meter-track" style={{ height: 5 }}>
              <div
                className={`meter-fill ${
                  item.tier === 5 ? '' : item.tier >= 3 ? 'meter-fill--sage' : 'meter-fill--steel'
                }`}
                style={{ transform: `scaleX(${Math.max(item.value > 0 ? 0.02 : 0, pct / 100)})` }}
              />
            </div>
            <span className="tier-dist-row__val">{item.valueLabel ?? `${item.value} / ${denom}`}</span>
          </button>
        );
      })}
    </div>
  );
}
