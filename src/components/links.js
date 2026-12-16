import { contact } from '../content/site.js';

export const whatsappLink = () =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(contact.whatsapp.message)}`;

export const mapsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${contact.map.lat},${contact.map.lng}`;
