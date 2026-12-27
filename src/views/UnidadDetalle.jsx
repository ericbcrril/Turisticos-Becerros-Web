import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaUsers, FaCheckCircle, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import Navbar from '../components/misc/Navbar';
import Footer from '../components/misc/Footer';
import { BotonWA, Flotante } from '../components/Renovacion';
import { unidades, historiaUnidades, amenidades, principal } from '../data/becerros';

function useSeo(unidad, historia) {
  useEffect(() => {
    if (!unidad) return undefined;
    const titulo = `${unidad.nombre} (${unidad.capacidad} pasajeros) | Turísticos Becerros`;
    const descripcion = `${historia.resumen} Renta el ${unidad.nombre} para ${unidad.capacidad} pasajeros desde Guadalajara. Cotiza por WhatsApp con ${principal.nombre}.`;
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
    poner('meta[property="og:image"]', { property: 'og:image', content: `https://turisticosbecerros.com${unidad.img}` });
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Product',
      name: `${unidad.nombre} — renta de autobús ${unidad.capacidad} pasajeros`,
      description: descripcion,
      image: `https://turisticosbecerros.com${unidad.img}`,
      brand: { '@type': 'Brand', name: historia.fabricante },
      offers: { '@type': 'Offer', availability: 'https://schema.org/InStock', areaServed: 'Guadalajara, Jalisco, México', seller: { '@type': 'Organization', name: 'Turísticos Becerros', telephone: `+${principal.telefono}` } },
    });
    document.head.appendChild(script);
    return () => { document.title = anterior; script.remove(); metas.forEach((m) => m.remove()); };
  }, [unidad, historia]);
}

export default function UnidadDetalle() {
  const { id } = useParams();
  const unidad = unidades.find((u) => u.id === id);
  const historia = unidad ? historiaUnidades[unidad.id] : null;
  useSeo(unidad, historia || {});
  if (!unidad || !historia) {
    return <><Navbar /><main style={{ paddingTop: 70 }}><section className="tb-section"><div className="tb-wrap">
      <h1>Unidad no encontrada</h1><p><Link to="/unidades">Ver toda la flota</Link></p>
    </div></section></main><Footer /><Flotante /></>;
  }
  const otras = unidades.filter((u) => u.id !== unidad.id);
  const etiqueta = (src, i) => (src.includes('croquis') ? 'Croquis de asientos' : src.includes('interior') ? `Interior ${i + 1}` : `Exterior ${i + 1}`);
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 70 }}>
        <section className="tb-section tb-unit-hero">
          <div className="tb-wrap">
            <p><Link className="btn-link" to="/unidades"><FaArrowLeft /> Toda la flota</Link></p>
            <div className="tb-unit-detail-head">
              <div>
                <p className="tb-eyebrow"><span />{historia.modelo} · {historia.fabricante}</p>
                <h1 className="tb-title">{unidad.nombre}: {unidad.capacidad} pasajeros</h1>
                <p className="tb-sub">{historia.resumen}</p>
                <ul className="tb-unit-extra">{unidad.extra.map((e) => <li key={e}><FaCheckCircle /> {e}</li>)}</ul>
                <BotonWA unidad={unidad.nombre} capacidad={unidad.capacidad}>Cotizar el {unidad.nombre}</BotonWA>
              </div>
              <img className="tb-unit-detail-img" src={unidad.img} alt={`Unidad ${unidad.nombre} de Turísticos Becerros`} />
            </div>
          </div>
        </section>

        <section className="tb-section">
          <div className="tb-wrap">
            <h2 className="tb-title">Fotos: exterior, interior y croquis</h2>
            <div className="tb-unit-gallery">
              {unidad.galeria.map((src, i) => (
                <figure key={src}><img loading="lazy" src={src} alt={`${unidad.nombre}: ${etiqueta(src, i)}`} /><figcaption>{etiqueta(src, i)}</figcaption></figure>
              ))}
            </div>
          </div>
        </section>

        {/* Espacio publicitario discreto: lejos del CTA y del cotizador.
            Aquí va el bloque de AdSense/patrocinador cuando se active la monetización. */}
        <aside className="tb-ad-slot" aria-label="Publicidad">
          <span>Publicidad</span>
          <p>Espacio para patrocinadores locales de Guadalajara y la ruta.</p>
        </aside>

        <section className="tb-section tb-soft">
          <div className="tb-wrap tb-narrow">
            <h2 className="tb-title">La historia del modelo</h2>
            {historia.historia.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
            <h3>Datos interesantes</h3>
            <ul>{historia.datos.map((d) => <li key={d}><FaCheckCircle /> {d}</li>)}</ul>
            <p className="tb-note">Nota: la historia y los datos son del modelo en general, no necesariamente del año o motor exacto de esta unidad. Para datos de la unidad, pregúntanos al cotizar.</p>
            <p>Fuentes: {historia.fuentes.map(([t, url], i) => (
              <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noreferrer">{t}</a></span>
            ))}</p>
          </div>
        </section>

        <section className="tb-section">
          <div className="tb-wrap">
            <h2 className="tb-title">Amenidades del viaje</h2>
            <ul className="tb-amenities">{amenidades.map((a) => <li key={a}><FaCheckCircle /> {a}</li>)}</ul>
            <p><FaUsers /> Capacidad: {unidad.capacidad} pasajeros. Salidas desde Guadalajara a toda la República.</p>
            <BotonWA unidad={unidad.nombre} capacidad={unidad.capacidad}>Cotizar por WhatsApp con {principal.nombre}</BotonWA>
            <h3 style={{ marginTop: 40 }}>Otras unidades</h3>
            <ul className="tb-other-units">
              {otras.map((u) => <li key={u.id}><Link to={`/unidades/${u.id}`}>{u.nombre} · {u.capacidad} pasajeros <FaArrowRight /></Link></li>)}
            </ul>
          </div>
        </section>
      </main>
      <Footer /><Flotante />
    </>
  );
}
