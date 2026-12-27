import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaWhatsapp, FaPhoneAlt, FaUsers, FaMapMarkedAlt, FaCalculator,
  FaShieldAlt, FaRoad, FaCheckCircle, FaArrowRight, FaUmbrellaBeach,
  FaLandmark, FaGraduationCap, FaGlassCheers, FaBriefcase, FaRoute,
  FaMapMarkerAlt, FaCalendarAlt, FaStar, FaPause, FaPlay,
  FaTimes, FaChevronLeft, FaChevronRight, FaImages,
} from 'react-icons/fa';
import { contactos, principal, unidades, destinos, destinosGaleria, servicios, amenidades, faqs, linkWhatsApp, unidadSugerida } from '../data/becerros';

export const BotonWA = ({ children = 'Cotizar por WhatsApp', className = 'btn-wa', ...props }) => (
  <a className={className} href={linkWhatsApp(props)} target="_blank" rel="noreferrer">
    <FaWhatsapp /> {children}
  </a>
);

const Encabezado = ({ eyebrow, titulo, sub, claro = false }) => (
  <div className={`tb-head${claro ? ' tb-head-light' : ''}`}>
    <p className="tb-eyebrow"><span />{eyebrow}</p>
    <h2 className="tb-title">{titulo}</h2>
    {sub && <p className="tb-sub">{sub}</p>}
  </div>
);

export function Hero() {
  const fotos = [...unidades].reverse();
  const [activa, setActiva] = useState(0);
  const [pausado, setPausado] = useState(false);
  // Solo el botón de pausa detiene la rotación: pausar por hover/focus sobre
  // todo el hero hacía que nunca cambiara mientras el cursor estaba encima.
  // Con prefers-reduced-motion el cambio es instantáneo (sin fade, ver CSS).
  useEffect(() => {
    if (pausado) return undefined;
    const id = setInterval(() => setActiva((i) => (i + 1) % fotos.length), 5000);
    return () => clearInterval(id);
  }, [pausado, fotos.length]);
  return (
    <section className="tb-hero">
      <div className="tb-hero-media" aria-hidden="true">
        {fotos.map((u, i) => (
          <img key={u.id} className={i === activa ? 'is-active' : ''} src={u.img} alt="" loading="eager" decoding="async" />
        ))}
      </div>
      <div className="tb-hero-carousel">
        <span aria-live="polite">{fotos[activa].nombre} · {fotos[activa].capacidad} pasajeros</span>
        <button type="button" onClick={() => setPausado((v) => !v)} aria-label={pausado ? 'Reanudar cambio de fotos del hero' : 'Pausar cambio de fotos del hero'} aria-pressed={pausado}>
          {pausado ? <FaPlay /> : <FaPause />}
        </button>
      </div>
      <div className="tb-wrap tb-hero-content">
        <p className="tb-hero-badge"><FaStar /> Renta de autobuses · Guadalajara, Jalisco</p>
        <h1>Tu grupo viaja junto, <em>sin manejar.</em></h1>
        <p className="tb-eslogan">Porque viajar es vivir, ¡vive hoy!</p>
        <p className="tb-hero-copy">
          Autobuses de 28 a 46 pasajeros desde Guadalajara a la playa, pueblos mágicos
          y toda la República. Cotiza en menos de un minuto por WhatsApp.
        </p>
        <div className="tb-actions">
          <BotonWA>Cotizar mi viaje</BotonWA>
          <a className="btn-call" href={`tel:+${principal.telefono}`}><FaPhoneAlt /> {principal.visible}</a>
        </div>
        <ul className="tb-hero-points">
          <li><FaUsers /> 28 a 46 pasajeros</li>
          <li><FaShieldAlt /> Seguro de viajero</li>
          <li><FaRoad /> Traslado por autopista</li>
        </ul>
      </div>
    </section>
  );
}

export function TresPreguntas() {
  const items = [
    [<FaCalculator />, '¿Cuánto cuesta?', 'Depende de destino, fecha y pasajeros. Arma tu cotización sin compromiso.', '#cotizador', 'Cotizar ahora'],
    [<FaUsers />, '¿Cuántos caben?', 'Unidades activas de 28, 34 y 46 pasajeros para cada tamaño de grupo.', '#unidades', 'Ver unidades'],
    [<FaMapMarkedAlt />, '¿A dónde van?', 'Playa, pueblos mágicos y rutas desde Guadalajara a toda la República.', '#destinos', 'Ver destinos'],
  ];
  return (
    <section className="tb-section tb-questions">
      <div className="tb-wrap tb-grid3">
        {items.map(([icon, t, d, href, cta]) => (
          <a className="tb-card tb-question" href={href} key={t}>
            <span className="tb-icon">{icon}</span>
            <h2>{t}</h2><p>{d}</p>
            <strong>{cta} <FaArrowRight /></strong>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Confianza() {
  const items = [
    [<FaShieldAlt />, 'Seguro de viajero'],
    [<FaRoad />, 'Traslado por autopista'],
    [<FaUsers />, 'Grupos de 28 a 46'],
    [<FaCheckCircle />, 'Condiciones por escrito'],
  ];
  return (
    <section className="tb-trust">
      <div className="tb-wrap tb-grid4">
        {items.map(([icon, t]) => <p key={t}><span>{icon}</span>{t}</p>)}
      </div>
    </section>
  );
}

export function Servicios() {
  const icons = [<FaUmbrellaBeach />, <FaLandmark />, <FaGraduationCap />, <FaGlassCheers />, <FaBriefcase />, <FaRoute />];
  return (
    <section className="tb-section" id="servicios">
      <div className="tb-wrap">
        <Encabezado eyebrow="Servicios" titulo="Un autobús para cada ocasión" sub="Elige el tipo de viaje y cotiza con los datos básicos. Nosotros nos encargamos del camino." />
        <div className="tb-grid3">
          {servicios.map(([t, d], i) => (
            <article className="tb-card tb-service" key={t}>
              <span className="tb-icon">{icons[i]}</span>
              <h3>{t}</h3><p>{d}</p>
              <BotonWA className="btn-link" destino={t}>Cotizar este viaje <FaArrowRight /></BotonWA>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GaleriaUnidad({ unidad, foto, setFoto, cerrar }) {
  const fotos = unidad.galeria;
  const mover = useCallback((d) => setFoto((f) => (f + d + fotos.length) % fotos.length), [fotos.length, setFoto]);
  const cerrarRef = useRef(null);
  useEffect(() => {
    cerrarRef.current?.focus();
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const tecla = (e) => {
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowRight') mover(1);
      if (e.key === 'ArrowLeft') mover(-1);
    };
    window.addEventListener('keydown', tecla);
    return () => { document.body.style.overflow = anterior; window.removeEventListener('keydown', tecla); };
  }, [cerrar, mover]);
  return (
    <div className="tb-lightbox" role="dialog" aria-modal="true" aria-label={`Galería de fotos de ${unidad.nombre}`} onClick={cerrar}>
      <div className="tb-lightbox-box" onClick={(e) => e.stopPropagation()}>
        <div className="tb-lightbox-head">
          <strong>{unidad.nombre} · {unidad.capacidad} pasajeros</strong>
          <span aria-live="polite">{foto + 1} / {fotos.length}</span>
          <button type="button" ref={cerrarRef} className="tb-lightbox-close" onClick={cerrar} aria-label="Cerrar galería"><FaTimes /></button>
        </div>
        <div className="tb-lightbox-stage">
          <button type="button" className="tb-lightbox-nav" onClick={() => mover(-1)} aria-label="Foto anterior"><FaChevronLeft /></button>
          <img src={fotos[foto]} alt={`${unidad.nombre} de Turísticos Becerros, foto ${foto + 1} de ${fotos.length}`} />
          <button type="button" className="tb-lightbox-nav" onClick={() => mover(1)} aria-label="Foto siguiente"><FaChevronRight /></button>
        </div>
        <div className="tb-lightbox-thumbs">
          {fotos.map((src, i) => (
            <button type="button" key={src} className={i === foto ? 'is-active' : ''} onClick={() => setFoto(i)} aria-label={`Ver foto ${i + 1} de ${unidad.nombre}`} aria-current={i === foto}>
              <img loading="lazy" src={src} alt="" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Flota() {
  const [galeria, setGaleria] = useState(null);
  const [foto, setFoto] = useState(0);
  const abrir = (u) => { setFoto(0); setGaleria(u); };
  const cerrar = useCallback(() => setGaleria(null), []);
  return (
    <section className="tb-section tb-soft" id="unidades">
      <div className="tb-wrap">
        <Encabezado eyebrow="Nuestra flota" titulo="Unidades por capacidad" sub="Toca una unidad para ver su galería de fotos. Confirma disponibilidad para tu fecha." />
        <div className="tb-fleet">
          {unidades.map((u) => (
            <article className="tb-unit" key={u.id}>
              <button type="button" className="tb-unit-media tb-unit-open" onClick={() => abrir(u)} aria-label={`Ver galería de fotos de ${u.nombre}`}>
                <img loading="lazy" src={u.img} alt={`Unidad ${u.nombre} de Turísticos Becerros`} />
                <span className="tb-capacity"><FaUsers /> {u.capacidad} pasajeros</span>
                <span className="tb-unit-photos"><FaImages /> {u.galeria.length} fotos</span>
              </button>
              <div className="tb-unit-body">
                <h3>{u.nombre}</h3>
                <ul>{u.extra.map((e) => <li key={e}><FaCheckCircle /> {e}</li>)}</ul>
                <div className="tb-unit-actions">
                  <button type="button" className="btn-gallery" onClick={() => abrir(u)}><FaImages /> Ver fotos</button>
                  <Link className="btn-gallery" to={`/unidades/${u.id}`}>Más info e historia</Link>
                  <BotonWA className="btn-wa btn-small" unidad={u.nombre} capacidad={u.capacidad}>Cotizar esta unidad</BotonWA>
                </div>
              </div>
            </article>
          ))}
        </div>
        {galeria && <GaleriaUnidad unidad={galeria} foto={foto} setFoto={setFoto} cerrar={cerrar} />}
        <div className="tb-table-wrap">
          <table className="tb-table">
            <thead><tr><th>Unidad</th><th>Capacidad</th><th>Extra</th></tr></thead>
            <tbody>
              {unidades.map((u) => (
                <tr key={u.id}><td><Link to={`/unidades/${u.id}`}>{u.nombre}</Link></td><td>{u.capacidad} pasajeros</td><td>{u.extra.join(', ')}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Selector() {
  const [n, setN] = useState(40);
  const sugerida = unidadSugerida(n);
  return (
    <section className="tb-section">
      <div className="tb-wrap tb-panel tb-selector">
        <div>
          <Encabezado eyebrow="Elige tu unidad" titulo="¿Cuántos viajan?" sub="Mueve el control y te sugerimos la capacidad ideal para tu grupo." />
          <BotonWA pasajeros={n} unidad={sugerida}>Cotizar para {n} pasajeros</BotonWA>
        </div>
        <div className="tb-selector-box">
          <strong>{n}<small>pasajeros</small></strong>
          <input aria-label="Número de pasajeros" type="range" min="1" max="80" value={n} onChange={(e) => setN(e.target.value)} />
          <div className="tb-range-labels"><span>1</span><span>28</span><span>34</span><span>46</span><span>80</span></div>
          <p>Te sugerimos: <b>{sugerida}</b>.</p>
        </div>
      </div>
    </section>
  );
}

export function Destinos() {
  return (
    <section className="tb-section tb-dark" id="destinos">
      <div className="tb-wrap">
        <Encabezado claro eyebrow="Galería de destinos" titulo="Destinos frecuentes desde Guadalajara" sub="Playas, peregrinaciones y pueblos que nuestros grupos piden seguido. Si el tuyo no aparece, también lo cotizamos." />
        <div className="tb-destinations">
          {destinosGaleria.map((d) => (
            <article className="tb-destination" key={d.nombre}>
              <div className="tb-destination-media">
                <img loading="lazy" src={d.img} alt={`Destino frecuente: ${d.nombre}`} />
                <span className="tb-destination-credit">{d.credito}</span>
              </div>
              <div className="tb-destination-body">
                <h3><FaMapMarkerAlt /> {d.nombre}</h3>
                <p>{d.linea}</p>
                <div className="tb-unit-actions"><Link className="btn-gallery" to={`/destinos/${d.id}`}>Ver destino</Link><BotonWA className="btn-wa btn-small" destino={d.nombre}>Cotizar a {d.nombre}</BotonWA></div>
              </div>
            </article>
          ))}
        </div>
        <p className="tb-destinations-note">También viajamos a Ciudad de México, pueblos mágicos y rutas a medida a toda la República.</p>
      </div>
    </section>
  );
}

export function DivideCosto() {
  return (
    <section className="tb-section">
      <div className="tb-wrap tb-panel tb-split">
        <div>
          <Encabezado eyebrow="Viajar en grupo conviene" titulo="Divide el costo entre todos" />
          <p>Entre más completo viaje el grupo, menos paga cada quien. Pide tu cotización y haz la cuenta con tu grupo antes de apartar.</p>
          <BotonWA>Pedir cotización para dividir</BotonWA>
        </div>
        <div className="tb-formula" aria-label="Costo total entre pasajeros igual a costo por persona">
          <span>Costo total<small>de la unidad</small></span><b>÷</b>
          <span>Pasajeros<small>de tu grupo</small></span><b>=</b>
          <span className="tb-formula-result">Costo<small>por persona</small></span>
        </div>
      </div>
    </section>
  );
}

export function ComoCotizar() {
  const pasos = [
    ['Cuéntanos el viaje', 'Destino, fecha, pasajeros, punto de salida, horario y regreso.'],
    ['Revisamos la unidad', 'Confirmamos capacidad, disponibilidad y costo total de tu ruta.'],
    ['Apartas por escrito', 'Anticipo, saldo y condiciones se confirman antes de apartar.'],
  ];
  return (
    <section className="tb-section tb-soft">
      <div className="tb-wrap">
        <Encabezado eyebrow="Proceso simple" titulo="Cómo cotizar en 3 pasos" />
        <div className="tb-grid3 tb-steps">
          {pasos.map(([t, d], i) => (
            <article className="tb-card tb-step" key={t}>
              <span>{i + 1}</span><h3>{t}</h3><p>{d}</p>
            </article>
          ))}
        </div>
        <div className="tb-grid2 tb-mt">
          <article className="tb-card tb-checklist">
            <h3>Normalmente incluye</h3>
            <ul>
              <li><FaCheckCircle /> Unidad con chofer</li>
              <li><FaCheckCircle /> Traslado por autopista</li>
              <li><FaCheckCircle /> Seguro de viajero</li>
              <li><FaCheckCircle /> Amenidades de la unidad elegida</li>
            </ul>
          </article>
          <article className="tb-card tb-checklist">
            <h3>Se confirma al cotizar</h3>
            <ul>
              <li><FaCheckCircle /> Casetas y gastos de ruta según destino</li>
              <li><FaCheckCircle /> Estacionamientos o accesos</li>
              <li><FaCheckCircle /> Anticipo, saldo y cancelación</li>
              <li><FaCheckCircle /> Horarios y puntos de salida y regreso</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Amenidades() {
  return (
    <section className="tb-section">
      <div className="tb-wrap">
        <Encabezado eyebrow="Comodidad en el camino" titulo="Amenidades" sub="Las amenidades pueden variar según la unidad; te confirmamos las de tu viaje al cotizar." />
        <div className="tb-amenities">
          {amenidades.map((a) => <p className="tb-amenidad" key={a}><FaCheckCircle /> {a}</p>)}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="tb-section tb-soft">
      <div className="tb-wrap tb-narrow">
        <Encabezado eyebrow="Antes de apartar" titulo="Preguntas frecuentes" />
        {faqs.map(([q, a]) => (
          <details className="tb-faq" key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}

export function Cotizador() {
  const [f, setF] = useState({ nombre: '', destino: destinos[0], fecha: '', pasajeros: '' });
  const set = (k, v) => setF({ ...f, [k]: v });
  return (
    <section className="tb-section tb-quote" id="cotizador">
      <div className="tb-wrap tb-quote-grid">
        <div className="tb-quote-copy">
          <Encabezado claro eyebrow="Cotización rápida" titulo="Cotiza tu viaje en menos de un minuto" />
          <p>Completa 4 datos y se abre WhatsApp con el mensaje ya armado. Sin compromiso.</p>
          <ul>
            <li><FaCalendarAlt /> Fecha y destino</li>
            <li><FaUsers /> Tamaño de tu grupo</li>
            <li><FaWhatsapp /> Respuesta por WhatsApp</li>
          </ul>
        </div>
        <form className="tb-form" onSubmit={(e) => { e.preventDefault(); window.open(linkWhatsApp(f), '_blank'); }}>
          <label>Nombre<input value={f.nombre} onChange={(e) => set('nombre', e.target.value)} placeholder="Tu nombre" autoComplete="name" /></label>
          <label>Destino
            <select value={f.destino} onChange={(e) => set('destino', e.target.value)}>
              {destinos.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <label>Fecha del viaje<input type="date" value={f.fecha} onChange={(e) => set('fecha', e.target.value)} required /></label>
          <label>Pasajeros<input type="number" min="1" value={f.pasajeros} onChange={(e) => set('pasajeros', e.target.value)} placeholder="Ej. 40" required /></label>
          <button className="btn-wa" type="submit"><FaWhatsapp /> Enviar cotización por WhatsApp</button>
          <small>Al enviar se abrirá WhatsApp con tus datos. Tú decides si mandas el mensaje.</small>
        </form>
      </div>
    </section>
  );
}

export function Contacto() {
  return (
    <section className="tb-section tb-soft" id="contacto">
      <div className="tb-wrap">
        <Encabezado eyebrow="Contacto" titulo="Habla directo con nosotros" sub="Zona Guadalajara, Jalisco. Salidas a toda la República." />
        <div className="tb-grid3">
          {contactos.map((c, i) => (
            <article className="tb-card tb-contact" key={c.telefono}>
              <span className="tb-avatar">{c.nombre.charAt(0)}</span>
              <h3>{c.nombre}</h3>
              <p>{c.visible}</p>
              {i === 0 && <small>Contacto principal</small>}
              <div className="tb-actions">
                <BotonWA className="btn-wa btn-small" telefono={c.telefono}>WhatsApp</BotonWA>
                <a className="btn-call btn-small" href={`tel:+${c.telefono}`}><FaPhoneAlt /> Llamar</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Flotante() {
  return (
    <a className="tb-float" href={linkWhatsApp()} target="_blank" rel="noreferrer" aria-label="Cotizar por WhatsApp">
      <FaWhatsapp /><span>Cotizar</span>
    </a>
  );
}
