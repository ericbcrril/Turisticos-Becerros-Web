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
  { id:'mazatlan', nombre:'Mazatlán', img:'/images/destinos/mazatlan.svg', linea:'Malecón, playa y atardeceres para viajar en grupo.', credito:'Foto: DogeGamer2015MZT · CC0' },
  { id:'puerto-vallarta', nombre:'Puerto Vallarta', img:'/images/destinos/puerto-vallarta.svg', linea:'Bahía, malecón y escapadas de fin de semana.', credito:'Foto: Sailverz · CC BY 4.0' },
  { id:'manzanillo', nombre:'Manzanillo', img:'/images/destinos/manzanillo.svg', linea:'Bahías tranquilas para familias y grupos grandes.', credito:'Foto: Ale Ramos M · CC BY-SA 4.0' },
  { id:'costa-nayarita', nombre:'Costa Nayarita', img:'/images/destinos/costa-nayarita.svg', linea:'Punta de Mita, Guayabitos y playas de la Riviera.', credito:'Foto: Wikimedia Commons · CC BY-SA' },
  { id:'san-juan-de-los-lagos', nombre:'San Juan de los Lagos', img:'/images/destinos/san-juan-de-los-lagos.svg', linea:'Peregrinaciones y visitas a la basílica en grupo.', credito:'Foto: Wikimedia Commons' },
  { id:'talpa-de-allende', nombre:'Talpa de Allende', img:'/images/destinos/talpa.svg', linea:'Ruta de fe y pueblo mágico entre montañas.', credito:'Foto: Wikimedia Commons · CC BY-SA' },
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

export const historiaUnidades = {
  'halcon-110': {
    modelo: 'OISA Halcón', fabricante: 'Ómnibus Integrales (OISA), Aguascalientes',
    resumen: 'Un clásico mexicano de carretera: el Halcón fue uno de los modelos emblemáticos de OISA, la planta que Ómnibus de México abrió en Aguascalientes a principios de los años 90.',
    historia: [
      'A principios de los 90, Ómnibus de México incursionó en la fabricación de autobuses con una planta en Aguascalientes llamada Ómnibus Integrales (OISA). Al principio su producción fue para autoconsumo y después también fabricó para otras empresas.',
      'Sus modelos más emblemáticos fueron el Halcón y el Jaguar. Ver un Halcón hoy en servicio turístico es ver un pedazo de la historia del autotransporte mexicano, de la época en que una línea fabricaba sus propias unidades.',
    ],
    datos: ['Fabricado en Aguascalientes, México.', 'Modelo emblemático de OISA junto al Jaguar.', 'En Turísticos Becerros viaja con 28 pasajeros: ideal para grupos medianos que quieren ir juntos sin rentar una unidad grande.'],
    fuentes: [['Cyber Buses: historia de Ómnibus de México y OISA', 'http://www.cyberbuses.com.mx/noticia_individual.php?valor=169']],
  },
  jaguar: {
    modelo: 'OISA Jaguar', fabricante: 'Ómnibus Integrales (OISA), Aguascalientes',
    resumen: 'El Jaguar comparte origen con el Halcón: nació en la planta OISA de Aguascalientes, el proyecto con el que Ómnibus de México fabricó sus propios autobuses en los años 90.',
    historia: [
      'OISA nació a principios de los 90 en Aguascalientes, tierra de Ómnibus de México. Primero produjo para la propia línea y luego para otras empresas del país.',
      'El Jaguar y el Halcón fueron sus modelos más emblemáticos. Hoy, unidades como esta siguen trabajando en turismo, donde su tamaño intermedio es una ventaja: más espacio que una unidad chica sin llegar a una de 46.',
    ],
    datos: ['Origen 100% mexicano: Aguascalientes.', 'Hermano del Halcón en la familia OISA.', 'En Turísticos Becerros lleva 34 pasajeros, el punto medio de la flota.'],
    fuentes: [['Cyber Buses: historia de Ómnibus de México y OISA', 'http://www.cyberbuses.com.mx/noticia_individual.php?valor=169']],
  },
  'paradiso-1850': {
    modelo: 'Marcopolo Paradiso', fabricante: 'Marcopolo (Brasil)',
    resumen: 'Paradiso es la carrocería rodoviaria más longeva de Marcopolo: se produce desde 1983/1984 y sigue vigente en su generación G8.',
    historia: [
      'El Marcopolo Paradiso nació en 1983 y entró en producción en 1984 como parte de la Generación IV de Marcopolo, sucediendo al Marcopolo III. Desde entonces ha pasado por las generaciones G IV, G6, G7 y la actual G8.',
      'Se monta sobre chasis de motor trasero o central de marcas como Mercedes-Benz, Volvo, Scania, Volkswagen, Isuzu y MAN. El número en el nombre, como 1850, forma parte de la nomenclatura histórica de alturas/variantes de la familia.',
    ],
    datos: ['En producción desde 1984 hasta hoy.', 'Carrocería sobre chasis de varias marcas; el motor depende del chasis, no de la carrocería.', 'En Turísticos Becerros es unidad de 46 pasajeros para grupos grandes.'],
    fuentes: [['Marcopolo Paradiso: historia y generaciones', 'https://es.wikipedia.org/wiki/Marcopolo_Paradiso']],
  },
  paradiso: {
    modelo: 'Marcopolo Paradiso', fabricante: 'Marcopolo (Brasil)',
    resumen: 'La familia Paradiso lleva más de 40 años en las carreteras de América Latina: nació en 1983/1984 y hoy va en su generación G8.',
    historia: [
      'Marcopolo, fundada en 1949 en Caxias do Sul, Brasil, lanzó el Paradiso como su carrocería de larga distancia en la Generación IV. Con los años se convirtió en su línea rodoviaria de referencia.',
      'En México, la gama tuvo incluso una etapa con nomenclatura propia (MP-MX) antes de unificarse de nuevo como Paradiso en 2020.',
    ],
    datos: ['Marcopolo se fundó en 1949; el nombre viene del viajero Marco Polo.', 'Paradiso se produce desde 1984.', 'En Turísticos Becerros lleva 46 pasajeros.'],
    fuentes: [['Marcopolo Paradiso', 'https://es.wikipedia.org/wiki/Marcopolo_Paradiso'], ['Marcopolo: historia de la empresa', 'https://es.wikipedia.org/wiki/Marcopolo']],
  },
  viaggio: {
    modelo: 'Marcopolo Viaggio', fabricante: 'Marcopolo (Brasil / México)',
    resumen: 'Viaggio es la familia de carretera de Marcopolo para media distancia y turismo; en México se ha producido en Nuevo León con ingeniería y mano de obra mexicanas.',
    historia: [
      'La familia Viaggio ocupa el escalón de media distancia y turismo dentro de Marcopolo, por debajo del Paradiso de larga distancia. En México, el Viaggio 800 se presentó como sucesor del Allegro para cercanías, turismo y alquiler.',
      'Esa variante se desarrolló en la planta de Nuevo León y podía configurarse para transportar entre 38 y 50 pasajeros según longitud y asientos, un rango en el que cae esta unidad de 46.',
    ],
    datos: ['Viaggio significa “viaje” en italiano.', 'Variantes mexicanas producidas en García, Nuevo León.', 'En Turísticos Becerros lleva 46 pasajeros.'],
    fuentes: [['Marcopolo: familia Viaggio', 'https://es.wikipedia.org/wiki/Marcopolo'], ['Latinobus: Viaggio 800 en México', 'https://latinobus.net/2020/09/']],
  },
};

export const infoDestinos = {
  mazatlan: { tiempo: 'unas 7 h 20 min en autobús desde Guadalajara (referencia de ruta comercial; varía por salida y paradas)', ver: ['Malecón y playas de la Zona Dorada', 'Centro histórico y catedral', 'Faro y miradores al atardecer', 'Acuario y paseos en lancha'], grupo: 'Grupos grandes y familias que planean varios días; el traslado largo se aprovecha mejor con estancia de fin de semana largo o vacaciones.', epoca: 'Noviembre a abril, con clima más seco; en carnaval hay mucha demanda, aparta con tiempo.' },
  'puerto-vallarta': { tiempo: 'unas 4 h 30 min en autobús desde Guadalajara (referencia de ruta comercial; varía por salida y paradas)', ver: ['Malecón y los Arcos', 'Zona Romántica y río Cuale', 'Playas de la bahía de Banderas', 'Mirador de la Cruz'], grupo: 'Familias, amigos y celebraciones: es la playa completa más práctica para fin de semana desde Guadalajara.', epoca: 'Noviembre a mayo para clima seco; verano es temporada de lluvias y calor húmedo.' },
  manzanillo: { tiempo: 'unas 4 h 20 min en autobús desde Guadalajara (referencia de ruta comercial; varía por salida y paradas)', ver: ['Bahías de Manzanillo y Santiago', 'Playas Las Brisas y Miramar', 'Centro y malecón del puerto', 'Miradores de la bahía'], grupo: 'Familias y grupos que buscan playa tranquila y escapada corta sin ir tan lejos.', epoca: 'Noviembre a abril; evita puentes si buscas playas con menos gente.' },
  'costa-nayarita': { tiempo: 'aprox. 4 a 5 h según el punto (Guayabitos, La Peñita, Sayulita o Punta de Mita; varía por salida y paradas)', ver: ['Rincón de Guayabitos y La Peñita', 'Sayulita y San Pancho', 'Punta de Mita', 'Playas para nadar en familia'], grupo: 'Familias y grupos que prefieren pueblos de playa y mar tranquilo sobre una ciudad grande.', epoca: 'Noviembre a mayo; en vacaciones escolares Guayabitos se llena, aparta antes.' },
  'san-juan-de-los-lagos': { tiempo: 'unas 2 h en la práctica desde Guadalajara (145 km por autopista; en Candelaria el acceso se satura)', ver: ['Catedral Basílica de Nuestra Señora de San Juan', 'Centro y mercado de dulces y cajeta', 'Plazas y tiendas de recuerdos religiosos'], grupo: 'Peregrinaciones y grupos familiares de un día: ida y vuelta el mismo día es lo más común.', epoca: 'Todo el año; la fiesta de la Candelaria (2 de febrero) es la de mayor afluencia, planea con mucha anticipación.' },
  'talpa-de-allende': { tiempo: 'unas 3 h 30 min desde Guadalajara por carretera federal 70 (199 km; varía por tráfico en la sierra)', ver: ['Basílica de Nuestra Señora del Rosario de Talpa', 'Centro del pueblo mágico', 'Ruta del Peregrino y miradores de la sierra', 'Dulces y productos de guayaba'], grupo: 'Peregrinaciones y grupos que combinan fe con pueblo mágico de sierra; conviene salir temprano.', epoca: 'Temporada seca (noviembre a mayo); en lluvias la carretera de sierra exige más precaución y tiempo.' },
};
