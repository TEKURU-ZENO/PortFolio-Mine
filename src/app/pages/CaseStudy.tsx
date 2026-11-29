import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { FEATURED, CHARTS } from '../data/projects';
import { EASE } from '../theme';
import { Arrow, Chips, Reveal } from '../components/primitives';
import { ResultsChart } from '../components/ResultsChart';
import { DIAGRAMS } from '../components/diagrams';
import { NotFound } from './NotFound';

export function CaseStudy() {
  const { id } = useParams();
  const project = FEATURED.find(p => p.id === id);
  const index = FEATURED.findIndex(p => p.id === id);

  useEffect(() => {
    if (project) document.title = `${project.name} · Dev Mehta`;
    return () => { document.title = 'Dev Mehta · AI/ML Engineer'; };
  }, [project]);

  if (!project) return <NotFound />;

  const next = FEATURED[(index + 1) % FEATURED.length];
  const chart = project.chart ? CHARTS[project.chart] : undefined;
  const Diagram = project.diagram ? DIAGRAMS[project.diagram] : undefined;

  return (
    <article className="case">
      <div className="container">
        <Link to="/#projects" className="case-back">
          <span aria-hidden="true">←</span> All work
        </Link>

        {/* ── Header ── */}
        <header className="case-head">
          <motion.p className="case-domain" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {project.domain} · {project.year}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05, ease: EASE }}>
            {project.name}
          </motion.h1>
          <motion.p className="case-summary" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease: EASE }}>
            {project.summary}
          </motion.p>
          <motion.div className="case-links" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: EASE }}>
            {project.links.map(l => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
                {l.label} <Arrow />
              </a>
            ))}
          </motion.div>
        </header>

        {/* ── Result figure ── */}
        <Reveal className="case-figure card">
          {chart ? <ResultsChart data={chart} /> : Diagram ? (
            <div className="case-diagram dot-grid" role="img" aria-label={`${project.name} architecture diagram`}><Diagram /></div>
          ) : null}
          <figcaption className="case-figcap">
            {project.figureCaption}
            {project.figureNote && <span className="case-fignote">{project.figureNote}</span>}
          </figcaption>
        </Reveal>

        {/* ── Headline results ── */}
        <Reveal className="case-stats">
          {project.results.map(r => (
            <div key={r.label} className="case-stat">
              <div className="case-stat-value tnum">{r.value}</div>
              <div className="case-stat-label">{r.label}</div>
            </div>
          ))}
        </Reveal>

        {/* ── Narrative ── */}
        <div className="case-body">
          <Reveal className="case-block">
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </Reveal>
          <Reveal className="case-block">
            <h2>Approach</h2>
            <ul className="tick-list">
              {project.approach.map(a => <li key={a}>{a}</li>)}
            </ul>
          </Reveal>
          <Reveal className="case-block">
            <h2>Engineering</h2>
            <p>{project.engineering}</p>
            <Chips items={project.stack} />
          </Reveal>
        </div>

        {/* ── Gallery (product shots, when supplied) ── */}
        {project.gallery && project.gallery.length > 0 && (
          <Reveal className="case-block">
            <h2>Screens</h2>
            <div className="case-gallery">
              {project.gallery.map(g => (
                <figure key={g.src} className="card">
                  <img src={g.src} alt={g.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </Reveal>
        )}

        {/* ── Next ── */}
        <Link to={`/work/${next.id}`} className="case-next card spot">
          <span className="case-next-k">Next case study</span>
          <span className="case-next-name">{next.name} <Arrow /></span>
          <span className="case-next-domain">{next.domain}</span>
        </Link>
      </div>
    </article>
  );
}
