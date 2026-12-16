import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { company, contact, navigation, social } from '../content/site.js';
import SocialIcon from './ui/SocialIcon.jsx';
import { mapsLink } from './links.js';
import './Footer.css';

export default function Footer() {
  const socials = social.filter((s) => s.url);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img src="/brand/logo-full-reverse.webp" width="900" height="461" alt={company.name} loading="lazy" className="footer__logo" />
            <p className="footer__tagline">{company.tagline}</p>
            <p className="footer__parent">
              By {company.parent} · Since {company.founded}
            </p>
            {socials.length > 0 && (
              <ul className="footer__social">
                {socials.map((s) => (
                  <li key={s.network}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${company.shortName} on ${s.label}`}>
                      <SocialIcon network={s.network} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__heading">Explore</h2>
            <ul>
              {navigation.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href={company.brochure.href} download="BQu-Builders-Company-Profile.pdf">
                  Company Profile (PDF)
                </a>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading">Contact</h2>
            <ul className="footer__contact">
              {contact.phones.map((p) => (
                <li key={p.tel}>
                  <Phone size={15} aria-hidden="true" />
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </li>
              ))}
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__heading">Offices</h2>
            <ul className="footer__contact">
              {contact.offices.map((o) => (
                <li key={o}>
                  <MapPin size={15} aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
            <p className="footer__region">{contact.region}</p>
            <a className="footer__map" href={mapsLink()} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <a href="#top" className="footer__top-link">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
