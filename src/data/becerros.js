export const contactos = [
  { nombre: 'Luis Becerril', telefono: '523320293049', visible: '33 2029 3049' },
  { nombre: 'Julio Becerril', telefono: '523317423173', visible: '33 1742 3173' },
  { nombre: 'Carlos Becerril', telefono: '523310219872', visible: '33 1021 9872' },
];
export const principal = contactos[0];
export const redes = {
  facebook: 'https://www.facebook.com/profile.php?id=61566475322836',
  instagram: 'https://www.instagram.com/turisticos_becerros',
};
export const unidades = [
  { id:'halcon-110', nombre:'Halcón 110', capacidad:28, img:'/images/buses/halcon-110/exterior.svg', galeria:['/images/buses/halcon-110/exterior.svg','/images/buses/halcon-110/exterior-2.svg','/images/buses/halcon-110/exterior-3.svg','/images/buses/halcon-110/interior.svg','/images/buses/halcon-110/interior-2.svg','/images/buses/halcon-110/interior-3.svg','/images/buses/halcon-110/croquis.svg'], extra:['Asientos reclinables','Aire acondicionado','Baño','Cargadores USB'] },
  { id:'jaguar', nombre:'Jaguar', capacidad:34, img:'/images/buses/jaguar/exterior.svg', galeria:['/images/buses/jaguar/exterior.svg','/images/buses/jaguar/exterior-2.svg','/images/buses/jaguar/exterior-3.svg','/images/buses/jaguar/interior.svg','/images/buses/jaguar/interior-2.svg','/images/buses/jaguar/croquis.svg'], extra:['Asientos reclinables','Aire acondicionado','Baño','Cargadores USB'] },
  { id:'paradiso-1850', nombre:'Paradiso 1850', capacidad:46, img:'/images/buses/paradiso-1850/exterior.svg', galeria:['/images/buses/paradiso-1850/exterior.svg','/images/buses/paradiso-1850/exterior-2.svg','/images/buses/paradiso-1850/exterior-3.svg','/images/buses/paradiso-1850/interior.svg','/images/buses/paradiso-1850/interior-2.svg','/images/buses/paradiso-1850/croquis.svg'], extra:['Asientos reclinables','Aire acondicionado','Baño','TV de entretenimiento'] },
  { id:'paradiso', nombre:'Paradiso', capacidad:46, img:'/images/buses/paradiso/webp/0.webp', galeria:['/images/buses/paradiso/webp/0.webp','/images/buses/paradiso/webp/1.webp','/images/buses/paradiso/webp/2.webp','/images/buses/paradiso/webp/3.webp','/images/buses/paradiso/webp/4.webp','/images/buses/paradiso/5.svg','/images/buses/paradiso/webp/croquis.webp'], extra:['Asientos reclinables','Aire acondicionado','Baño','Cargadores USB'] },
  { id:'viaggio', nombre:'Viaggio', capacidad:46, img:'/images/buses/viaggio/0.svg', galeria:['/images/buses/viaggio/0.svg','/images/buses/viaggio/webp/0.webp','/images/buses/viaggio/webp/1.webp','/images/buses/viaggio/5.svg','/images/buses/viaggio/webp/2.webp','/images/buses/viaggio/webp/3.webp','/images/buses/viaggio/webp/4.webp','/images/buses/viaggio/webp/croquis.webp'], extra:['Asientos reclinables','Aire acondicionado','Baño','Cargadores USB'] },
];
export const destinos = ['Puerto Vallarta','Mazatlán','Manzanillo','Costa Nayarita','San Juan de los Lagos','Talpa de Allende','Ciudad de México','Pueblos mágicos','Otro destino en la República'];
export const destinosGaleria = [
  { nombre:'Mazatlán', img:'/images/destinos/mazatlan.svg', linea:'Malecón, playa y atardeceres para viajar en grupo.', credito:'Foto: DogeGamer2015MZT · CC0' },
  { nombre:'Puerto Vallarta', img:'/images/destinos/puerto-vallarta.svg', linea:'Bahía, malecón y escapadas de fin de semana.', credito:'Foto: Sailverz · CC BY 4.0' },
  { nombre:'Manzanillo', img:'/images/destinos/manzanillo.svg', linea:'Bahías tranquilas para familias y grupos grandes.', credito:'Foto: Ale Ramos M · CC BY-SA 4.0' },
  { nombre:'Costa Nayarita', img:'/images/destinos/costa-nayarita.svg', linea:'Punta de Mita, Guayabitos y playas de la Riviera.', credito:'Foto: Wikimedia Commons · CC BY-SA' },
  { nombre:'San Juan de los Lagos', img:'/images/destinos/san-juan-de-los-lagos.svg', linea:'Peregrinaciones y visitas a la basílica en grupo.', credito:'Foto: Wikimedia Commons' },
  { nombre:'Talpa de Allende', img:'/images/destinos/talpa.svg', linea:'Ruta de fe y pueblo mágico entre montañas.', credito:'Foto: Wikimedia Commons · CC BY-SA' },
];
export const servicios = [
  ['Viajes a la playa','Grupos a Vallarta, Mazatlán, Manzanillo y Costa Nayarita.'],
  ['Pueblos mágicos','Escapadas y excursiones desde Guadalajara.'],
  ['Excursiones escolares','Traslado grupal organizado para escuelas y grupos.'],
  ['Eventos y celebraciones','Bodas, fiestas y reuniones sin preocuparte por manejar.'],
  ['Empresas y grupos','Viajes de trabajo, convenciones y salidas especiales.'],
  ['Rutas a medida','Salidas desde Guadalajara a toda la República.'],
];
export const amenidades = ['Asientos reclinables','Aire acondicionado','Baño','Cargadores USB','TV de entretenimiento','Bebida de cortesía','Seguro de viajero','Traslado por autopista'];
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
  if (n <= 34) return 'unidad de 34 pasajeros';
  if (n <= 46) return 'unidad de 46 pasajeros';
  return 'más de una unidad';
}
