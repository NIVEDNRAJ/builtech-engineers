import { process } from '../content/site.js';
import Eyebrow from './ui/Eyebrow.jsx';
import Reveal from './ui/Reveal.jsx';
import './Process.css';

export default function Process() {
  return (
    <section id="process" className="section section--white process" aria-labelledby="process-title">
      <div className="container">
        <Reveal className="section-head">
          <Eyebrow>{process.eyebrow}</Eyebrow>
          <h2 id="process-title">{process.title}</h2>
        </Reveal>

        <ol className="steps">
          {process.steps.map((step, i) => (
            <Reveal as="li" key={step.title} className="step" delay={(i % 4) * 80}>
              <span className="step__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="step__node" aria-hidden="true" />
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
