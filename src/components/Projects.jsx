import { useMemo, useState } from 'react';
import { ArrowRight, Expand } from 'lucide-react';
import { projects } from '../content/site.js';
import { imageSet } from '../content/images.js';
import Eyebrow from './ui/Eyebrow.jsx';
import Picture from './ui/Picture.jsx';
import Reveal from './ui/Reveal.jsx';
import Lightbox from './Lightbox.jsx';
import './Projects.css';

const INITIAL_COUNT = 10;

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [viewer, setViewer] = useState(null); // { items, index }

  const filtered = useMemo(
    () => (filter === 'all' ? projects.items : projects.items.filter((p) => p.category === filter)),
    [filter],
  );
  const limited = filter === 'all' && !expanded && filtered.length > INITIAL_COUNT;
  const visible = limited ? filtered.slice(0, INITIAL_COUNT) : filtered;

  const counts = useMemo(() => {
    const c = { all: projects.items.length };
    projects.items.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, []);

  const resortItems = useMemo(() => {
    const list = projects.items.filter((p) => p.category === 'resort');
    const first = list.findIndex((p) => p.image === projects.featured.image);
    return first > 0 ? [list[first], ...list.filter((_, i) => i !== first)] : list;
  }, []);

  const f = projects.featured;

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <Eyebrow>{projects.eyebrow}</Eyebrow>
            <h2 id="projects-title" style={{ marginTop: 22 }}>
              {projects.title}
            </h2>
          </div>
          <p className="section-head__intro">{projects.note}</p>
        </Reveal>

        {/* Featured design */}
        <Reveal as="article" className="featured" aria-labelledby="featured-title">
          <button type="button" className="featured__media" onClick={() => setViewer({ items: resortItems, index: 0 })}>
            <Picture name={f.image} alt={`${f.title}: aerial 3D visualisation`} sizes="(min-width: 1024px) 62vw, 100vw" className="cut" />
            <span className="featured__expand" aria-hidden="true">
              <Expand size={20} />
            </span>
            <span className="sr-only">Open the {f.title} gallery</span>
          </button>
          <div className="featured__body">
            <span className="tag tag--accent">{f.status}</span>
            <h3 id="featured-title" className="featured__title">
              {f.title}
            </h3>
            <p className="featured__location">{f.location}</p>
            <p className="featured__text">{f.text}</p>
            <button type="button" className="btn btn--ghost" onClick={() => setViewer({ items: resortItems, index: 0 })}>
              Explore the design <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Filters */}
        <div className="filters" role="group" aria-label="Filter projects">
          {projects.categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filters__btn ${filter === c.id ? 'is-active' : ''}`}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
              <span className="filters__count">{counts[c.id] || 0}</span>
            </button>
          ))}
        </div>

        <ul className="gallery" aria-live="polite">
          {visible.map((item, i) => {
            const portrait = imageSet(item.image).portrait;
            return (
              <li key={item.image} className={`gallery__item ${portrait ? 'is-portrait' : 'is-landscape'}`}>
                <button type="button" className="tile" onClick={() => setViewer({ items: filtered, index: i })}>
                  <Picture
                    name={item.image}
                    alt={item.title}
                    sizes={portrait ? '(min-width: 1024px) 22vw, (min-width: 640px) 32vw, 50vw' : '(min-width: 1024px) 45vw, (min-width: 640px) 64vw, 100vw'}
                    className="tile__img"
                  />
                  <span className="tile__overlay" aria-hidden="true" />
                  <span className="tile__meta">
                    <span className={`tag ${item.status === '3D design' ? 'tag--outline' : 'tag--light'}`}>{item.status}</span>
                    <span className="tile__title">{item.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {limited && (
          <div className="gallery__more">
            <button type="button" className="btn btn--ghost" onClick={() => setExpanded(true)}>
              Show all {filtered.length} images
            </button>
          </div>
        )}
      </div>

      {viewer && (
        <Lightbox
          items={viewer.items}
          index={viewer.index}
          onClose={() => setViewer(null)}
          onIndex={(index) => setViewer((v) => ({ ...v, index }))}
        />
      )}
    </section>
  );
}
