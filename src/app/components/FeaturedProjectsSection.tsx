import { Link } from 'react-router';
import { motion } from 'motion/react';
import { FEATURED } from '../data/projects';
import { EASE } from '../theme';
import { Arrow, Chips, SectionHead } from './primitives';
import { ProjectIndex } from './ProjectIndex';

// Home section: the six featured projects as an editorial index. Each row opens
// its own case study. Depth lives there, not in a card here.

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          title={<>Selected <em>work</em></>}
          intro="Six projects in depth, each with its result and the trade-offs behind it. The rest follow in the index below."
        />

        <ol className="worklist">
          {FEATURED.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.05, ease: EASE }}
            >
              <Link to={`/work/${p.id}`} className="work-row">
                <span className="work-index tnum">{String(i + 1).padStart(2, '0')}</span>
                <span className="work-main">
                  <span className="work-top">
                    <h3>{p.name}</h3>
                    <span className="work-domain">{p.domain}</span>
                  </span>
                  <span className="work-summary">{p.summary}</span>
                  <span className="work-foot">
                    <span className="work-result tnum">{p.results[0].value}</span>
                    <span className="work-result-label">{p.results[0].label}</span>
                  </span>
                  <Chips items={p.stack} />
                </span>
                <span className="work-cta" aria-hidden="true">
                  Case study <Arrow />
                </span>
              </Link>
            </motion.li>
          ))}
        </ol>

        <ProjectIndex />
      </div>
    </section>
  );
}
