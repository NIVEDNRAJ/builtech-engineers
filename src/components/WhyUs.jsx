import { ShieldCheck } from 'lucide-react';
import { whyUs } from '../content/site.js';
import Eyebrow from './ui/Eyebrow.jsx';
import Picture from './ui/Picture.jsx';
import Reveal from './ui/Reveal.jsx';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="container why__grid">
        <Reveal className="why__intro">
          <Eyebrow>{whyUs.eyebrow}</Eyebrow>
          <h2 id="why-title" className="why__title">
            {whyUs.title}
          </h2>
          <figure className="why__fig">
            <Picture name={whyUs.image.name} alt={whyUs.image.caption} sizes="(min-width: 1024px) 38vw, 92vw" className="cut" />
            <figcaption>{whyUs.image.caption}</figcaption>
          </figure>
        </Reveal>

        <div>
          <ul className="reasons">
            {whyUs.reasons.map((r, i) => (
              <Reveal as="li" key={r.title} className="reason" delay={(i % 2) * 90}>
                <span className="reason__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="reason__title">{r.title}</h3>
                <p className="reason__text">{r.text}</p>
              </Reveal>
            ))}
          </ul>

          {whyUs.credentials.length > 0 && (
            <Reveal className="credentials" aria-labelledby="credentials-title">
              <h3 id="credentials-title" className="credentials__title">
                <ShieldCheck size={20} aria-hidden="true" /> Licences &amp; registrations
              </h3>
              <dl className="credentials__list">
                {whyUs.credentials.map((c) => (
                  <div key={c.label}>
                    <dt>{c.label}</dt>
                    <dd>{c.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
