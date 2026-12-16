import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { contact } from '../content/site.js';
import { whatsappLink } from './links.js';
import './FloatingContact.css';

/** Quick call / WhatsApp buttons, shown after the hero has scrolled away. */
export default function FloatingContact() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.85;
      const contactEl = document.getElementById('contact');
      const atContact = contactEl && contactEl.getBoundingClientRect().top < window.innerHeight * 0.6;
      setShow(pastHero && !atContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`floating ${show ? 'is-shown' : ''}`} aria-hidden={!show}>
      <a
        className="floating__btn floating__btn--call"
        href={`tel:${contact.phones[0].tel}`}
        aria-label={`Call ${contact.phones[0].display}`}
        tabIndex={show ? 0 : -1}
      >
        <Phone size={22} aria-hidden="true" />
      </a>
      <a
        className="floating__btn floating__btn--wa"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BQu on WhatsApp"
        tabIndex={show ? 0 : -1}
      >
        <MessageCircle size={22} aria-hidden="true" />
      </a>
    </div>
  );
}
