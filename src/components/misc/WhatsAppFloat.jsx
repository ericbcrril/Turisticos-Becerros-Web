import { FaWhatsapp } from 'react-icons/fa';
import { waLink, quoteMessage } from '../../data/site';
export default function WhatsAppFloat() {
  return <a className="wa-float" href={waLink(quoteMessage('un viaje'))} target="_blank" rel="noopener noreferrer" aria-label="Cotizar por WhatsApp"><FaWhatsapp /></a>;
}
