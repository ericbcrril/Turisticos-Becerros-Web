// Datos verificados en redes (dic-2026) y en el repo. Pendiente confirmar:
// WhatsApp principal, flota vigente (web vs flyer), horarios y precios.
export const CONTACTS = [
  { name: 'Luis Becerril', phone: '523320293049', display: '33 2029 3049' },
  { name: 'Carlos Becerril', phone: '523310219872', display: '33 1021 9872' },
  { name: 'Julio Becerril', phone: '523317423173', display: '33 1742 3173' },
];
export const MAIN_CONTACT = CONTACTS[0];
export const SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=61566475322836',
  instagram: 'https://www.instagram.com/turisticos_becerros',
};
export const waLink = (message, phone = MAIN_CONTACT.phone) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
export const quoteMessage = (subject) =>
  `Hola, quiero cotizar ${subject}. Salida desde Guadalajara. Fecha: __. Destino: __. Pasajeros: __.`;
export const UNITS = [
  { id: 'olimpico-ca', name: 'Olímpico 053', capacity: 28, img: '/images/buses/olimpico-ca/webp/0.webp', features: ['Aire acondicionado', 'Pantallas', 'Cargadores', 'Seguro de viajero'] },
  { id: 'olimpico-melon', name: 'Olímpico 151', capacity: 28, img: '/images/buses/olimpico-melon/webp/0.webp', features: ['Aire acondicionado', 'Pantallas', 'Cargadores', 'W.C.'] },
  { id: 'dorado', name: 'Dorado 1850', capacity: 43, img: '/images/buses/dorado/webp/0.webp', features: ['Aire acondicionado', 'Pantallas', 'Amplio equipaje', 'W.C.'] },
  { id: 'paradiso', name: 'Paradiso', capacity: 46, img: '/images/buses/paradiso/webp/0.webp', features: ['Aire acondicionado', 'Pantallas', 'Cargadores', 'W.C.'] },
  { id: 'viaggio', name: 'Viaggio', capacity: 46, img: '/images/buses/viaggio/webp/0.webp', features: ['Aire acondicionado', 'Pantallas', 'Bebidas de cortesía', 'W.C.'] },
];
export const DESTINATIONS = ['Mazatlán', 'Puerto Vallarta', 'Manzanillo', 'Costa Nayarita', 'CDMX', 'Pueblos mágicos'];
