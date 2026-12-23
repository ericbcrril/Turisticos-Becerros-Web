export const contactos = [
  { nombre: 'Julio Becerril', telefono: '523317423173', visible: '33 1742 3173' },
  { nombre: 'Luis Becerril', telefono: '523320293049', visible: '33 2029 3049' },
  { nombre: 'Carlos Becerril', telefono: '523310219872', visible: '33 1021 9872' },
];
export const principal = contactos[0];
export const redes = {
  facebook: 'https://www.facebook.com/profile.php?id=61566475322836',
  instagram: 'https://www.instagram.com/turisticos_becerros',
};
export const unidades = [
  { id:'olimpico-ca', nombre:'Olímpico 053', capacidad:28, img:'/images/buses/olimpico-ca/webp/0.webp', extra:['Cargadores para celular'] },
  { id:'olimpico-melon', nombre:'Olímpico 151', capacidad:28, img:'/images/buses/olimpico-melon/webp/0.webp', extra:['W.C.','Cargadores para celular'] },
  { id:'dorado', nombre:'Dorado 1850', capacidad:43, img:'/images/buses/dorado/webp/0.webp', extra:['W.C.','Amplio espacio para equipaje','Cargadores para celular'] },
  { id:'paradiso', nombre:'Paradiso', capacidad:46, img:'/images/buses/paradiso/webp/0.webp', extra:['W.C.','Cargadores para celular'] },
  { id:'viaggio', nombre:'Viaggio', capacidad:46, img:'/images/buses/viaggio/webp/0.webp', extra:['W.C.'] },
];
export const destinos = ['Puerto Vallarta','Mazatlán','Manzanillo','Costa Nayarita','Ciudad de México','Pueblos mágicos','Tequila','Mazamitla','Otro destino en la República'];
export const servicios = [
  ['Viajes a la playa','Grupos a Vallarta, Mazatlán, Manzanillo y Costa Nayarita.'],
  ['Pueblos mágicos','Escapadas y excursiones desde Guadalajara.'],
  ['Excursiones escolares','Traslado grupal organizado para escuelas y grupos.'],
  ['Eventos y celebraciones','Bodas, fiestas y reuniones sin preocuparte por manejar.'],
  ['Empresas y grupos','Viajes de trabajo, convenciones y salidas especiales.'],
  ['Rutas a medida','Salidas desde Guadalajara a toda la República.'],
];
export const amenidades = ['Traslado por autopista','Seguro de viajero','Aire acondicionado','Pantallas de entretenimiento','Bebidas de cortesía','W.C. en unidades equipadas','Cargadores en unidades equipadas'];
export const faqs = [
  ['¿Por qué no hay una tarifa única?','El costo depende del destino, fecha, distancia, duración y capacidad de la unidad. Por eso cotizamos cada viaje.'],
  ['¿Con cuánta anticipación debo apartar?','Entre antes, mejor disponibilidad. Escríbenos con fecha y destino para revisar opciones.'],
  ['¿Qué datos necesitan para cotizar?','Destino, fecha, número de pasajeros, punto de salida, horario aproximado y si el regreso es el mismo día.'],
  ['¿Salen solo de Guadalajara?','Salimos desde Guadalajara y viajamos a toda la República. Cuéntanos tu ruta y la revisamos.'],
  ['¿Cómo se aparta una unidad?','Al cotizar te confirmamos disponibilidad, anticipo y condiciones por escrito antes de apartar.'],
];
export function linkWhatsApp({telefono=principal.telefono, unidad='', capacidad='', destino='', fecha='', pasajeros='', nombre=''}={}) {
  const lineas = ['Hola, quiero cotizar un autobús.'];
  if (nombre) lineas.push(`Nombre: ${nombre}.`);
  if (unidad) lineas.push(`Unidad: ${unidad}${capacidad ? ` (capacidad ${capacidad})` : ''}.`);
  lineas.push(`Destino: ${destino || '__'}.`, `Fecha: ${fecha || '__'}.`, `Pasajeros: ${pasajeros || '__'}.`, 'Salida desde Guadalajara.');
  return `https://wa.me/${telefono}?text=${encodeURIComponent(lineas.join('\n'))}`;
}
export function unidadSugerida(pasajeros) {
  const n = Number(pasajeros) || 0;
  if (n <= 28) return 'unidad de 28 pasajeros';
  if (n <= 43) return 'unidad de 43 pasajeros';
  if (n <= 46) return 'unidad de 46 pasajeros';
  return 'más de una unidad';
}
