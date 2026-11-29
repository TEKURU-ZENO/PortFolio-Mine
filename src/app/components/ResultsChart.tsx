import { useState } from 'react';
import type { ChartData, ChartRow } from '../data/projects';
import { C, MONO } from '../theme';

// A paired horizontal bar chart: baseline vs the project's model, one row per case.
// Two series on a lime/neutral pair, which only passes colour-blindness checks with
// secondary encoding, so every bar carries a direct value label and a surface gap.

const BASE = 'rgba(255,255,255,0.14)';
const PLOT_LEFT = 150;   // room for row labels
const BAR_H = 16;
const GAP = 10;          // between the two bars in a pair
const PAIR_PAD = 26;     // between pairs
const TOP = 16;

function Bar({ x, y, w, fill, round }: { x: number; y: number; w: number; fill: string; round: boolean }) {
  const r = round ? 4 : 0;
  // Rounded only on the data end (right).
  return <path d={`M${x},${y} H${x + Math.max(w - r, 0)} ${round ? `a${r},${r} 0 0 1 ${r},${r}` : ''} V${y + BAR_H - (round ? r : 0)} ${round ? `a${r},${r} 0 0 1 -${r},${r}` : ''} H${x} Z`} fill={fill} />;
}

export function ResultsChart({ data }: { data: ChartData }) {
  const [hover, setHover] = useState<string | null>(null);
  const rowH = BAR_H * 2 + GAP + PAIR_PAD;
  const width = 640;
  const plotW = width - PLOT_LEFT - 70;
  const height = TOP + data.rows.length * rowH + 8;
  const sx = (v: number) => PLOT_LEFT + (v / data.domainMax) * plotW;

  return (
    <figure className="chart" aria-label={`${data.seriesA} versus ${data.seriesB} by ${data.unit}`}>
      <div className="chart-legend" aria-hidden="true">
        <span><i className="swatch" style={{ background: BASE }} /> {data.seriesA}</span>
        <span><i className="swatch" style={{ background: C.accent }} /> {data.seriesB}</span>
        <span className="chart-unit">{data.unit} · higher is better</span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} role="img" style={{ width: '100%', height: 'auto' }}>
        {/* gridlines */}
        {Array.from({ length: 5 }, (_, i) => {
          const v = (data.domainMax / 4) * i;
          return (
            <g key={i}>
              <line x1={sx(v)} y1={TOP - 6} x2={sx(v)} y2={height - 14} stroke="rgba(255,255,255,0.05)" />
              <text x={sx(v)} y={height - 2} textAnchor="middle" fill={C.text3} fontSize="9" fontFamily={MONO}>{v.toFixed(1)}</text>
            </g>
          );
        })}

        {data.rows.map((row: ChartRow, i) => {
          const y0 = TOP + i * rowH;
          const on = hover === row.label;
          return (
            <g key={row.label} onMouseEnter={() => setHover(row.label)} onMouseLeave={() => setHover(null)} style={{ opacity: hover && !on ? 0.5 : 1, transition: 'opacity 0.2s' }}>
              <text x={PLOT_LEFT - 14} y={y0 + BAR_H + GAP / 2 + 2} textAnchor="end" fill={on ? C.text : C.text2} fontSize="12.5" fontFamily={MONO} style={{ transition: 'fill 0.2s' }}>{row.label}</text>

              {/* baseline + CI */}
              {data.kind === 'ci' && row.aLo != null && (
                <line x1={sx(row.aLo)} y1={y0 + BAR_H / 2} x2={sx(row.aHi!)} y2={y0 + BAR_H / 2} stroke={C.text3} strokeWidth="1" />
              )}
              <Bar x={PLOT_LEFT} y={y0} w={sx(row.a) - PLOT_LEFT} fill={BASE} round />
              <text x={sx(row.a) + 8} y={y0 + BAR_H - 3} fill={C.text2} fontSize="11" fontFamily={MONO}>{row.a.toFixed(data.domainMax <= 1 ? 3 : 2)}</text>

              {/* project model + CI */}
              {data.kind === 'ci' && row.bLo != null && (
                <line x1={sx(row.bLo)} y1={y0 + BAR_H + GAP + BAR_H / 2} x2={sx(row.bHi!)} y2={y0 + BAR_H + GAP + BAR_H / 2} stroke={C.accent} strokeWidth="1" strokeOpacity="0.6" />
              )}
              <Bar x={PLOT_LEFT} y={y0 + BAR_H + GAP} w={sx(row.b) - PLOT_LEFT} fill={C.accent} round />
              <text x={sx(row.b) + 8} y={y0 + BAR_H + GAP + BAR_H - 3} fill={C.text} fontSize="11" fontFamily={MONO} fontWeight={600}>{row.b.toFixed(data.domainMax <= 1 ? 3 : 2)}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
