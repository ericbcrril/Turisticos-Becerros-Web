import { useState } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaUsers, FaMapMarkedAlt, FaCalculator, FaShieldAlt, FaRoad, FaCheckCircle } from 'react-icons/fa';
import { contactos, principal, unidades, destinos, servicios, amenidades, faqs, linkWhatsApp, unidadSugerida } from '../data/becerros';

export const BotonWA = ({children='Cotizar por WhatsApp', className='btn-wa', ...props}) => (
  <a className={className} href={linkWhatsApp(props)} target="_blank" rel="noreferrer"><FaWhatsapp/> {children}</a>
);

export function Hero(){ return <section className="tb-hero">
  <div className="tb-wrap tb-hero-grid">
    <div>
      <p className="tb-kicker">Turísticos Becerros</p>
      <h1>Renta de autobuses desde Guadalajara a toda la República</h1>
      <p className="tb-eslogan">Porque viajar es vivir, ¡vive hoy!</p>
      <p>Unidades de 28 a 46 pasajeros para playa, pueblos mágicos, excursiones y eventos. Cotiza en menos de un minuto.</p>
      <div className="tb-actions"><BotonWA>Cotizar por WhatsApp</BotonWA><a className="btn-call" href={`tel:+${principal.telefono}`}><FaPhoneAlt/> Llamar</a></div>
    </div>
    <img src="/images/covers/cover.webp" alt="Autobús de Turísticos Becerros" />
  </div>
</section>}

export function TresPreguntas(){ const items=[
  [<FaCalculator/>,'¿Cuánto cuesta?','Depende de destino, fecha y pasajeros. Arma tu cotización sin compromiso.','#cotizador'],
  [<FaUsers/>,'¿Cuántos caben?','Unidades publicadas de 28, 43 y 46 pasajeros.','#unidades'],
  [<FaMapMarkedAlt/>,'¿A dónde van?','Playa, pueblos mágicos y rutas a toda la República.','#destinos']];
  return <section className="tb-section"><div className="tb-wrap tb-grid3">{items.map(([icon,t,d,href])=><a className="tb-card tb-question" href={href} key={t}><span>{icon}</span><h2>{t}</h2><p>{d}</p></a>)}</div></section>}

export function Confianza(){ return <section className="tb-trust"><div className="tb-wrap tb-grid4">
  <p><FaShieldAlt/> Seguro de viajero</p><p><FaRoad/> Traslado por autopista</p><p><FaUsers/> Grupos de 28 a 46</p><p><FaCheckCircle/> Condiciones por escrito al cotizar</p>
</div></section>}

export function Servicios(){ return <section className="tb-section" id="servicios"><div className="tb-wrap">
  <h2 className="tb-title">Servicios por ocasión</h2><p className="tb-sub">Elige el tipo de viaje y cotiza con los datos básicos.</p>
  <div className="tb-grid3">{servicios.map(([t,d])=><article className="tb-card" key={t}><h3>{t}</h3><p>{d}</p><BotonWA className="btn-wa btn-small" destino={t}>Cotizar este viaje</BotonWA></article>)}</div>
</div></section>}

export function Flota(){ return <section className="tb-section tb-soft" id="unidades"><div className="tb-wrap">
  <h2 className="tb-title">Unidades por capacidad</h2><p className="tb-sub">Fotos reales de la flota publicada. Confirma disponibilidad para tu fecha.</p>
  <div className="tb-table-wrap"><table className="tb-table"><thead><tr><th>Unidad</th><th>Capacidad</th><th>Extra</th></tr></thead><tbody>
    {unidades.map(u=><tr key={u.id}><td>{u.nombre}</td><td>{u.capacidad} pasajeros</td><td>{u.extra.join(', ')}</td></tr>)}
  </tbody></table></div>
  <div className="tb-grid3">{unidades.map(u=><article className="tb-card tb-unit" key={u.id}>
    <img loading="lazy" src={u.img} alt={`Unidad ${u.nombre} de Turísticos Becerros`} />
    <h3>{u.nombre}</h3><p><strong>{u.capacidad} pasajeros</strong></p><p>{u.extra.join(' · ')}</p>
    <BotonWA className="btn-wa btn-small" unidad={u.nombre} capacidad={u.capacidad}>Cotizar esta unidad</BotonWA>
  </article>)}</div>
</div></section>}

export function Selector(){ const [n,setN]=useState(40); const sugerida=unidadSugerida(n);
  return <section className="tb-section"><div className="tb-wrap tb-panel">
    <h2 className="tb-title">¿Cuántos viajan?</h2>
    <label className="tb-range"><strong>{n} pasajeros</strong><input type="range" min="1" max="80" value={n} onChange={e=>setN(e.target.value)} /></label>
    <p>Te sugerimos: <strong>{sugerida}</strong>.</p>
    <BotonWA pasajeros={n} unidad={sugerida}>Cotizar para {n} pasajeros</BotonWA>
  </div></section>}

export function Destinos(){ return <section className="tb-section tb-soft" id="destinos"><div className="tb-wrap">
  <h2 className="tb-title">Destinos frecuentes</h2><p className="tb-sub">Desde Guadalajara. Si tu destino no aparece, también lo cotizamos.</p>
  <div className="tb-grid3">{destinos.map(d=><article className="tb-card" key={d}><h3>{d}</h3><p>Viaje grupal con chofer y cotización a la medida.</p><BotonWA className="btn-wa btn-small" destino={d}>Cotizar a {d}</BotonWA></article>)}</div>
</div></section>}

export function DivideCosto(){ return <section className="tb-section"><div className="tb-wrap tb-panel">
  <h2 className="tb-title">Divide el costo entre el grupo</h2>
  <p>La cuenta es simple: <strong>costo total de la unidad ÷ número de pasajeros = costo por persona</strong>. Entre más completo viaje el grupo, menos paga cada quien. Pide tu cotización y haz la cuenta con tu grupo.</p>
  <BotonWA>Pedir cotización para dividir</BotonWA>
</div></section>}

export function ComoCotizar(){ return <section className="tb-section tb-soft"><div className="tb-wrap">
  <h2 className="tb-title">Cómo cotizar en 3 pasos</h2>
  <div className="tb-grid3">
    <article className="tb-card"><h3>1. Cuéntanos el viaje</h3><p>Destino, fecha, pasajeros, salida, horario y regreso.</p></article>
    <article className="tb-card"><h3>2. Revisamos unidad</h3><p>Confirmamos capacidad, disponibilidad y costo total.</p></article>
    <article className="tb-card"><h3>3. Apartas por escrito</h3><p>Anticipo, saldo y condiciones se confirman antes de apartar.</p></article>
  </div>
  <div className="tb-grid2 tb-mt">
    <article className="tb-card"><h3>Normalmente incluye</h3><ul><li>Unidad con chofer</li><li>Traslado por autopista</li><li>Seguro de viajero</li><li>Amenidades de la unidad elegida</li></ul></article>
    <article className="tb-card"><h3>Se confirma al cotizar</h3><ul><li>Casetas y gastos de ruta según destino</li><li>Estacionamientos o accesos</li><li>Anticipo, saldo y cancelación</li><li>Horarios y puntos de salida/regreso</li></ul></article>
  </div>
</div></section>}

export function Amenidades(){ return <section className="tb-section"><div className="tb-wrap">
  <h2 className="tb-title">Amenidades</h2><div className="tb-grid3">{amenidades.map(a=><p className="tb-amenidad" key={a}><FaCheckCircle/> {a}</p>)}</div>
</div></section>}

export function FAQ(){ return <section className="tb-section tb-soft"><div className="tb-wrap">
  <h2 className="tb-title">Preguntas frecuentes</h2>
  {faqs.map(([q,a])=><details className="tb-faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
</div></section>}

export function Cotizador(){ const [f,setF]=useState({nombre:'',destino:destinos[0],fecha:'',pasajeros:''});
  const set=(k,v)=>setF({...f,[k]:v});
  return <section className="tb-section" id="cotizador"><div className="tb-wrap tb-panel">
    <h2 className="tb-title">Cotiza tu viaje</h2><p>Completa 4 datos y se abre WhatsApp con el mensaje armado.</p>
    <form className="tb-form" onSubmit={e=>{e.preventDefault(); window.open(linkWhatsApp(f),'_blank');}}>
      <label>Nombre<input value={f.nombre} onChange={e=>set('nombre',e.target.value)} placeholder="Tu nombre" /></label>
      <label>Destino<select value={f.destino} onChange={e=>set('destino',e.target.value)}>{destinos.map(d=><option key={d}>{d}</option>)}</select></label>
      <label>Fecha<input type="date" value={f.fecha} onChange={e=>set('fecha',e.target.value)} required /></label>
      <label>Pasajeros<input type="number" min="1" value={f.pasajeros} onChange={e=>set('pasajeros',e.target.value)} placeholder="Ej. 40" required /></label>
      <button className="btn-wa" type="submit"><FaWhatsapp/> Enviar cotización</button>
    </form>
  </div></section>}

export function Contacto(){ return <section className="tb-section tb-soft" id="contacto"><div className="tb-wrap">
  <h2 className="tb-title">Contacto</h2><p className="tb-sub">Zona Guadalajara, Jalisco. Salidas a toda la República.</p>
  <div className="tb-grid3">{contactos.map(c=><article className="tb-card" key={c.telefono}><h3>{c.nombre}</h3><p>{c.visible}</p>
    <div className="tb-actions"><BotonWA className="btn-wa btn-small" telefono={c.telefono}>WhatsApp</BotonWA><a className="btn-call btn-small" href={`tel:+${c.telefono}`}>Llamar</a></div>
  </article>)}</div>
</div></section>}

export function Flotante(){ return <a className="tb-float" href={linkWhatsApp()} target="_blank" rel="noreferrer" aria-label="Cotizar por WhatsApp"><FaWhatsapp/></a> }
