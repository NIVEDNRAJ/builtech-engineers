import { contact } from '../content/site.js';

export const whatsappLink = () =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(contact.whatsapp.message)}`;
