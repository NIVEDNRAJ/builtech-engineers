import { Box, Calculator, FileCheck, Hammer, HardHat, Layers, PencilRuler, Sofa, Zap } from 'lucide-react';
import { company, services } from '../content/site.js';
import Eyebrow from './ui/Eyebrow.jsx';
import Reveal from './ui/Reveal.jsx';
import './Services.css';

const icons = { Box, Calculator, FileCheck, Hammer, HardHat, Layers, PencilRuler, Sofa, Zap };

export default function Services() {
  return (
    <section id="services" className="section section--navy services" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <Eyebrow tone="inverse">{services.eyebrow}</Eyebrow>
            <h2 id="services-title" style={{ marginTop: 22 }}>
              {services.title}
            </h2>
          </div>
          <p className="section-head__intro">{services.intro}</p>
        </Reveal>

        <ul className="services__grid">
          {services.items.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal as="li" key={item.title} className="service" delay={(i % 3) * 80}>
                <div className="service__top">
                  <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
                  {Icon && <Icon className="service__icon" size={26} strokeWidth={1.4} aria-hidden="true" />}
                </div>
                <h3 className="service__title">{item.title}</h3>
                <p className="service__text">{item.text}</p>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="sectors" aria-label="Sectors we serve">
          <span className="sectors__label">Sectors</span>
          <ul className="sectors__list">
            {company.sectors.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
