import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaCheckCircle, FaClock, FaUsers, FaCalendarAlt } from 'react-icons/fa';
import Navbar from '../components/misc/Navbar';
import Footer from '../components/misc/Footer';
import { BotonWA, Flotante } from '../components/Renovacion';
import { destinosGaleria, infoDestinos, unidades, principal } from '../data/becerros';

function useSeo(titulo, descripcion, img, jsonLd) {
  useEffect(() => {
    const anterior = document.title;
    document.title = titulo;
    const metas = [];
    const poner = (selector, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) { el = document.createElement('meta'); document.head.appendChild(el); metas.push(el); }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };
    poner('meta[name="description"]', { name: 'description', content: descripcion });
    poner('meta[property="og:title"]', { property: 'og:title', content: titulo });
    poner('meta[property="og:description"]', { property: 'og:description', content: descripcion });
    if (img) poner('meta[property="og:image"]', { property: 'og:image', content: `https://turisticosbecerros.com${img}` });
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => { document.title = anterior; script.remove(); metas.forEach((m) => m.remove()); };
  }, [titulo, descripcion, img, jsonLd]);
}

const AdSlot = () => (
  <aside className="tb-ad-slot" aria-label="Publicidad">
    <span>Publicidad</span>
    <p>Espacio para patrocinadores locales de Guadalajara y la ruta.</p>
  </aside>
);

export function DestinosIndice() {
  useSeo('Destinos frecuentes desde Guadalajara | Turísticos Becerros',
    'Mazatlán, Puerto Vallarta, Manzanillo, Costa Nayarita, San Juan de los Lagos y Talpa de Allende en autobús para tu grupo desde Guadalajara.',
    destinosGaleria[0].img,
    { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Destinos frecuentes Turísticos Becerros', itemListElement: destinosGaleria.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.nombre, url: `https://turisticosbecerros.com/destinos/${d.id}` })) });
  return (
    <><Navbar /><main style={{ paddingTop: 70 }}>
      <section className="tb-section"><div className="tb-wrap">
        <p className="tb-eyebrow"><span />Destinos frecuentes</p>
        <h1 className="tb-title">¿A dónde va tu grupo?</h1>
        <p className="tb-sub">Playas, peregrinaciones y pueblos mágicos desde Guadalajara. Entra a cada destino para ver qué hacer, tiempos y mejor época.</p>
        <div className="tb-destinations" style={{ marginTop: 28 }}>
          {destinosGaleria.map((d) => (
            <article className="tb-destination" key={d.id}>
              <div className="tb-destination-media"><img loading="lazy" src={d.img} alt={`Destino frecuente: ${d.nombre}`} /><span className="tb-destination-credit">{d.credito}</span></div>
              <div className="tb-destination-body">
                <h3>{d.nombre}</h3><p>{d.linea}</p>
                <div className="tb-unit-actions">
                  <Link className="btn-gallery" to={`/destinos/${d.id}`}>Ver destino</Link>
                  <BotonWA className="btn-wa btn-small" destino={d.nombre}>Cotizar</BotonWA>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <AdSlot />
    </main><Footer /><Flotante /></>
  );
}

export function DestinoDetalle() {
  const { id } = useParams();
  const destino = destinosGaleria.find((d) => d.id === id);
  const info = destino ? infoDestinos[destino.id] : null;
  useSeo(destino ? `Autobús a ${destino.nombre} desde Guadalajara | Turísticos Becerros` : 'Destino | Turísticos Becerros',
    destino ? `Renta autobús para tu grupo a ${destino.nombre} desde Guadalajara: ${info.tiempo}. Qué ver, mejor época y cotización por WhatsApp.` : '',
    destino?.img,
    destino ? { '@context': 'https://schema.org', '@type': 'TouristDestination', name: destino.nombre, description: destino.linea, image: `https://turisticosbecerros.com${destino.img}`, touristType: 'Grupos y familias' } : {});
  if (!destino || !info) {
    return <><Navbar /><main style={{ paddingTop: 70 }}><section className="tb-section"><div className="tb-wrap">
      <h1>Destino no encontrado</h1><p><Link to="/destinos">Ver destinos frecuentes</Link></p>
    </div></section></main><Footer /><Flotante /></>;
  }
  const otros = destinosGaleria.filter((d) => d.id !== destino.id);
  return (
    <><Navbar /><main style={{ paddingTop: 70 }}>
      <section className="tb-section"><div className="tb-wrap">
        <p><Link className="btn-link" to="/destinos"><FaArrowLeft /> Todos los destinos</Link></p>
        <div className="tb-unit-detail-head">
          <div>
            <p className="tb-eyebrow"><span />Destino frecuente desde Guadalajara</p>
            <h1 className="tb-title">Autobús a {destino.nombre}</h1>
            <p className="tb-sub">{destino.linea}</p>
            <ul className="tb-unit-extra">
              <li><FaClock /> {info.tiempo}</li>
              <li><FaUsers /> Unidades de 28, 34 y 46 pasajeros</li>
            </ul>
            <BotonWA destino={destino.nombre}>Cotizar a {destino.nombre}</BotonWA>
          </div>
          <figure style={{ margin: 0 }}>
            <img className="tb-unit-detail-img" src={destino.img} alt={`Destino frecuente: ${destino.nombre}`} />
            <figcaption>{destino.credito}</figcaption>
          </figure>
        </div>
      </div></section>

      <section className="tb-section tb-soft"><div className="tb-wrap tb-narrow">
        <h2 className="tb-title">Qué ver en {destino.nombre}</h2>
        <ul>{info.ver.map((v) => <li key={v}><FaCheckCircle /> {v}</li>)}</ul>
        <h3><FaUsers /> ¿Para qué grupo conviene?</h3>
        <p>{info.grupo}</p>
        <h3><FaCalendarAlt /> Mejor época</h3>
        <p>{info.epoca}</p>
        <p className="tb-note">Tiempos aproximados de referencia; el tiempo real depende de tu punto de salida, paradas y tráfico. El costo se cotiza por viaje según fecha, pasajeros y duración, sin precios inventados.</p>
      </div></section>

      <AdSlot />

      <section className="tb-section"><div className="tb-wrap">
        <h2 className="tb-title">Elige unidad para {destino.nombre}</h2>
        <ul className="tb-other-units">
          {unidades.map((u) => <li key={u.id}><Link to={`/unidades/${u.id}`}>{u.nombre} · {u.capacidad} pasajeros <FaArrowRight /></Link></li>)}
        </ul>
        <p style={{ marginTop: 24 }}><BotonWA destino={destino.nombre}>Cotizar por WhatsApp con {principal.nombre}</BotonWA></p>
        <h3 style={{ marginTop: 40 }}>Otros destinos frecuentes</h3>
        <ul className="tb-other-units">
          {otros.map((d) => <li key={d.id}><Link to={`/destinos/${d.id}`}>{d.nombre} <FaArrowRight /></Link></li>)}
        </ul>
      </div></section>
    </main><Footer /><Flotante /></>
  );
}
