import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { company, contact, navigation } from '../content/site.js';
import useScrollSpy from '../hooks/useScrollSpy.js';
import './Header.css';

const sectionIds = navigation.map((n) => n.id);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(sectionIds);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus into the panel.
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('is-locked');
    panelRef.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1080 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`header ${solid ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__bar">
        <a href="#top" className="header__logo" aria-label={`${company.name}, back to top`} onClick={() => setOpen(false)}>
          <img
            className="header__logo-img header__logo-img--reverse"
            src="/brand/logo-mark-reverse.webp"
            width="600"
            height="252"
            alt=""
          />
          <img className="header__logo-img header__logo-img--color" src="/brand/logo-mark.webp" width="600" height="252" alt="" />
          <span className="header__logo-text" aria-hidden="true">
            <span className="header__logo-accent">Builders</span> &amp; Architectural
            <br />
            Design Studio
          </span>
        </a>

        <nav className="header__nav" aria-label="Primary">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? 'is-active' : undefined}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a className="header__phone" href={`tel:${contact.phones[0].tel}`}>
            <Phone size={16} aria-hidden="true" />
            <span>{contact.phones[0].display}</span>
          </a>
          <a href="#contact" className="btn btn--accent header__cta">
            Start a Project
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panelRef} className="mobile-menu" hidden={!open}>
        <nav className="container mobile-menu__inner" aria-label="Mobile">
          <ol className="mobile-menu__list">
            {navigation.map((item, i) => (
              <li key={item.id} style={{ '--i': i }}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                  <span className="mobile-menu__num">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="mobile-menu__foot">
            <a href="#contact" className="btn btn--accent btn--block" onClick={() => setOpen(false)}>
              Start a Project <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`tel:${contact.phones[0].tel}`} className="mobile-menu__contact">
              <Phone size={18} aria-hidden="true" /> {contact.phones[0].display}
            </a>
            <a href={`mailto:${contact.email}`} className="mobile-menu__contact">
              <Mail size={18} aria-hidden="true" /> {contact.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
