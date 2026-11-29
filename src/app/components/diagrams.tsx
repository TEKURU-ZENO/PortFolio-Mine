import { MONO } from '../theme';

// Architecture diagrams for case studies that aren't a results chart.

function A11yDiagram() {
  const stages = ['Audit', 'Fix', 'Test', 'Screen reader'];
  const roles = [
    { x: 64,  label: 'heading' },
    { x: 190, label: 'img (chart)' },
    { x: 316, label: 'table' },
  ];
  return (
    <svg viewBox="0 0 380 240" style={{ width: '100%', height: 'auto' }}>
      <defs>
        <marker id="a11y-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#C6F36B" fillOpacity="0.7" />
        </marker>
      </defs>
      <text x={190} y={24} textAnchor="middle" fill="#787C85" fontSize="9" fontFamily={MONO} letterSpacing="0.14em">EVERY FIX LOCKED IN BY A TEST</text>

      {stages.map((s, i) => {
        const x = 16 + i * 90;
        const w = i === 3 ? 92 : 74;
        return (
          <g key={s}>
            <rect x={x} y={42} width={w} height={32} rx="7" fill={i === 2 ? 'rgba(198,243,107,0.12)' : 'rgba(198,243,107,0.05)'} stroke="#C6F36B" strokeWidth="1" strokeOpacity={i === 2 ? 1 : 0.6} />
            <text x={x + w / 2} y={62} textAnchor="middle" fill="#D4D6DB" fontSize="9.5" fontFamily={MONO}>{s}</text>
            {i < 3 && <line x1={x + w + 2} y1={58} x2={x + 86} y2={58} stroke="#C6F36B" strokeWidth="1.2" strokeOpacity="0.6" markerEnd="url(#a11y-arr)" />}
          </g>
        );
      })}

      {/* Accessibility tree of a dashboard panel */}
      <rect x={130} y={102} width={120} height={30} rx="6" fill="rgba(255,255,255,0.03)" stroke="#A1A4AC" strokeWidth="1" />
      <text x={190} y={121} textAnchor="middle" fill="#EDEDEF" fontSize="9.5" fontFamily={MONO}>region: panel</text>
      {roles.map(r => (
        <g key={r.label}>
          <line x1={190} y1={132} x2={r.x} y2={168} stroke="#787C85" strokeWidth="1" />
          <rect x={r.x - 52} y={168} width={104} height={28} rx="6" fill="rgba(198,243,107,0.06)" stroke="#C6F36B" strokeWidth="1" strokeOpacity="0.6" />
          <text x={r.x} y={186} textAnchor="middle" fill="#D4D6DB" fontSize="9.5" fontFamily={MONO}>{r.label}</text>
        </g>
      ))}
      <text x={190} y={222} textAnchor="middle" fill="#787C85" fontSize="8" fontFamily={MONO} letterSpacing="0.1em">WHAT NVDA AND VOICEOVER ANNOUNCE</text>
    </svg>
  );
}

function PersephoneDiagram() {
  const nodes = [
    { id: 'case',  x: 50,  y: 120, label: 'Case' },
    { id: 'path',  x: 140, y: 70,  label: 'Pathology' },
    { id: 'gen',   x: 140, y: 170, label: 'Genomics' },
    { id: 'sim',   x: 240, y: 70,  label: 'Simulator' },
    { id: 'cf',    x: 240, y: 170, label: 'What-if' },
    { id: 'board', x: 330, y: 120, label: 'Board' },
  ];
  const edges = [['case', 'path'], ['case', 'gen'], ['path', 'sim'], ['gen', 'cf'], ['gen', 'sim'], ['sim', 'board'], ['cf', 'board']];
  const at = (id: string) => nodes.find(n => n.id === id)!;
  return (
    <svg viewBox="0 0 380 240" style={{ width: '100%', height: 'auto' }}>
      <defs>
        <marker id="pers-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#C6F36B" fillOpacity="0.7" />
        </marker>
      </defs>
      <text x={190} y={26} textAnchor="middle" fill="#787C85" fontSize="9" fontFamily={MONO} letterSpacing="0.14em">VIRTUAL TUMOR BOARD, AGENT DAG</text>
      {edges.map(([a, b]) => {
        const A = at(a), B = at(b);
        const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy);
        return (
          <line key={a + b} x1={A.x + dx / len * 24} y1={A.y + dy / len * 24} x2={B.x - dx / len * 26} y2={B.y - dy / len * 26}
            stroke="#C6F36B" strokeWidth="1" strokeOpacity="0.45" markerEnd="url(#pers-arr)" />
        );
      })}
      {nodes.map(n => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={22} fill="rgba(198,243,107,0.08)" stroke="#C6F36B" strokeWidth="1.2" strokeOpacity={n.id === 'board' ? 1 : 0.6} />
          <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#D4D6DB" fontSize="8" fontFamily={MONO}>{n.label}</text>
        </g>
      ))}
      <text x={190} y={222} textAnchor="middle" fill="#787C85" fontSize="8" fontFamily={MONO} letterSpacing="0.1em">VALIDATED ON 1,100+ UNSEEN TUMORS</text>
    </svg>
  );
}

export const DIAGRAMS: Record<string, () => JSX.Element> = {
  a11y: A11yDiagram,
  persephone: PersephoneDiagram,
};
