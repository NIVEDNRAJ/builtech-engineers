import { Clock, Download, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { company, contact, contactSection } from '../content/site.js';
import ContactForm from './ContactForm.jsx';
import Eyebrow from './ui/Eyebrow.jsx';
import Reveal from './ui/Reveal.jsx';
import { whatsappLink } from './links.js';
import './Contact.css';

export default function Contact() {
  const { lat, lng } = contact.map;
  const mapEmbed = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          <Reveal className="contact__panel">
            <Eyebrow tone="inverse">{contactSection.eyebrow}</Eyebrow>
            <h2 id="contact-title" className="contact__title">
              {contactSection.title}
            </h2>
            <p className="contact__intro">{contactSection.intro}</p>

            <div className="contact__quick">
              <a className="btn btn--accent" href={`tel:${contact.phones[0].tel}`}>
                <Phone size={18} aria-hidden="true" /> Call now
              </a>
              <a className="btn btn--ghost-inverse" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              </a>
            </div>

            <dl className="contact__list">
              <div className="contact__row">
                <dt>
                  <Phone size={18} aria-hidden="true" /> Call
                </dt>
                <dd>
                  {contact.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>
                      {p.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="contact__row">
                <dt>
                  <Mail size={18} aria-hidden="true" /> Email
                </dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
              <div className="contact__row">
                <dt>
                  <MapPin size={18} aria-hidden="true" /> Visit
                </dt>
                <dd>
                  <span className="contact__offices">
                    {contact.offices.map((o) => (
                      <a
                        key={o.name}
                        className="contact__link"
                        href={o.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${o.name} office on Google Maps`}
                      >
                        {o.name}
                      </a>
                    ))}
                  </span>
                  <span className="contact__muted">{contact.region} · tap an office for directions</span>
                </dd>
              </div>
              {contact.hours && (
                <div className="contact__row">
                  <dt>
                    <Clock size={18} aria-hidden="true" /> Hours
                  </dt>
                  <dd>{contact.hours}</dd>
                </div>
              )}
            </dl>

            <a className="brochure" href={company.brochure.href} download="BQu-Builders-Company-Profile.pdf">
              <span className="brochure__icon" aria-hidden="true">
                <Download size={20} />
              </span>
              <span>
                <span className="brochure__title">Download our {company.brochure.label}</span>
                <span className="brochure__meta">{company.brochure.size}</span>
              </span>
            </a>
          </Reveal>

          <Reveal className="contact__form" delay={120}>
            <h3 className="contact__form-title">Send us an enquiry</h3>
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <div className="map">
        <iframe
          title={`Map showing ${contact.map.label}, ${contact.region}`}
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
