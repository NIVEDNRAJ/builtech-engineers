import { ArrowRight } from 'lucide-react';
import { company, hero, stats } from '../content/site.js';
import Picture from './ui/Picture.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Picture name={hero.image} alt="" sizes="100vw" priority className="hero__img" />
        <div className="hero__shade" aria-hidden="true" />
      </div>

      <div className="container hero__body">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="eyebrow__mark" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-lead">{hero.titleLead}</span>
            <span className="hero__title-tail">{hero.titleTail}</span>
          </h1>
          <p className="hero__intro">{hero.intro}</p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--accent">
              Start your project <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn--ghost-inverse">
              View our work
            </a>
          </div>
        </div>

        <p className="hero__caption">
          <span className="hero__caption-rule" aria-hidden="true" />
          {hero.caption}
        </p>
      </div>

      <div className="hero__stats">
        <dl className="container hero__stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <dt className="sr-only">{s.label}</dt>
              <dd className="hero__stat-value">{s.value}</dd>
              <dd className="hero__stat-label" aria-hidden="true">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="sr-only">
        {company.name}, by {company.parent}.
      </p>
    </section>
  );
}
