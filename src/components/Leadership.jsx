import { leadership } from '../content/site.js';
import Eyebrow from './ui/Eyebrow.jsx';
import Reveal from './ui/Reveal.jsx';
import './Leadership.css';

function Portrait({ person }) {
  if (person.photo) {
    return (
      <img
        className="leader__photo cut"
        src={person.photo}
        alt={`Portrait of ${person.name}, ${person.role}`}
        width="800"
        height="1000"
        loading="lazy"
        decoding="async"
      />
    );
  }
  // Placeholder until official photographs are supplied.
  return (
    <div className="leader__photo leader__photo--placeholder cut" role="img" aria-label={`${person.name}, ${person.role}`}>
      <span className="leader__initials">{person.initials}</span>
    </div>
  );
}

export default function Leadership() {
  return (
    <section id="leadership" className="section section--white leadership" aria-labelledby="leadership-title">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <Eyebrow>{leadership.eyebrow}</Eyebrow>
            <h2 id="leadership-title" style={{ marginTop: 22 }}>
              {leadership.title}
            </h2>
          </div>
        </Reveal>

        <div className="leaders">
          {leadership.people.map((person, i) => (
            <Reveal as="article" key={person.name} className="leader" delay={i * 120} aria-labelledby={`leader-${i}`}>
              <div className="leader__media">
                <Portrait person={person} />
              </div>
              <div className="leader__body">
                <p className="leader__role">{person.role}</p>
                <h3 id={`leader-${i}`} className="leader__name">
                  {person.name}
                </h3>
                <p className="leader__credential">{person.credential}</p>
                <div className="leader__bio">
                  {person.bio.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <div className="leader__vision">
                  <span className="leader__vision-label">Vision</span>
                  <p>{person.vision}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
