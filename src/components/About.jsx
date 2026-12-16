import { about, company } from '../content/site.js';
import Eyebrow from './ui/Eyebrow.jsx';
import Picture from './ui/Picture.jsx';
import Reveal from './ui/Reveal.jsx';
import './About.css';

export default function About() {
  const [main, secondary] = about.images;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__text">
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 id="about-title" className="about__title">
              {about.title}
            </h2>
            <div className="about__copy">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="about__media" delay={120}>
            <figure className="about__fig about__fig--main">
              <Picture name={main.name} alt={main.caption} sizes="(min-width: 960px) 40vw, 92vw" className="cut" />
              <figcaption>{main.caption}</figcaption>
            </figure>
            <figure className="about__fig about__fig--secondary">
              <Picture name={secondary.name} alt={secondary.caption} sizes="(min-width: 960px) 18vw, 40vw" />
              <figcaption>{secondary.caption}</figcaption>
            </figure>
          </Reveal>
        </div>

        <ol className="timeline" aria-label="Our journey">
          {about.timeline.map((t, i) => (
            <Reveal as="li" key={t.title} className="timeline__item" delay={i * 90}>
              <span className="timeline__mark">{t.mark}</span>
              <h3 className="timeline__title">{t.title}</h3>
              <p className="timeline__text">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="commitment">
        <div className="container">
          <Reveal as="figure" className="commitment__inner">
            <blockquote>
              <p>{about.commitment}</p>
            </blockquote>
            <figcaption>
              <span className="commitment__tagline">{company.tagline}</span>
            </figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
