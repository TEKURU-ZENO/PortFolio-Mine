import { useEffect } from 'react';
import { Link } from 'react-router';
import { FEATURED } from '../data/projects';

export function NotFound() {
  useEffect(() => {
    document.title = 'Not found · Dev Mehta';
    return () => { document.title = 'Dev Mehta · AI/ML Engineer'; };
  }, []);

  return (
    <section className="notfound">
      <div className="container">
        <p className="notfound-code tnum">404</p>
        <h1>This page wandered off.</h1>
        <p className="lede">The link is broken or the page has moved. Here is the way back, and a few things worth seeing.</p>
        <div className="hero-ctas">
          <Link to="/" className="btn btn--primary">Back home</Link>
          <a href="/resume.pdf" download="Dev_Mehta_Resume.pdf" className="btn btn--ghost">Resume</a>
        </div>
        <ul className="notfound-links">
          {FEATURED.slice(0, 4).map(p => (
            <li key={p.id}>
              <Link to={`/work/${p.id}`}>{p.name}<span>{p.domain}</span></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
