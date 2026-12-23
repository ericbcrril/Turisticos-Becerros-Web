import { Link } from 'react-router-dom';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaShieldAlt, FaSnowflake, FaTv, FaPlug, FaCouch, FaGlassWhiskey, FaRoad, FaRestroom } from 'react-icons/fa';
import Navbar from '../components/misc/Navbar';
import Footer from '../components/misc/Footer';
import { CONTACTS, DESTINATIONS, UNITS, waLink, quoteMessage } from '../data/site';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

const SERVICES = [
  ['Excursiones y turismo', 'Viajes a playa, pueblos mágicos y destinos de toda la República.'],
  ['Viajes en grupo y familiares', 'Unidades de 28 a 46 pasajeros para que viajen todos juntos.'],
  ['Eventos y traslados', 'Bodas, graduaciones, empresas y traslados especiales.'],
  ['Rutas a medida', 'Salidas desde Guadalajara y ruta armada según tu plan.'],
];
const AMENITIES = [
  [FaRoad, 'Traslado por autopista'], [FaGlassWhiskey, 'Bebidas de cortesía'],
  [FaShieldAlt, 'Seguro de viajero'], [FaSnowflake, 'Aire acondicionado'],
  [FaRestroom, 'W.C.'], [FaTv, 'Pantallas'], [FaCouch, 'Asientos reclinables'], [FaPlug, 'Cargadores USB'],
];
const FAQ = [
  ['¿Desde dónde salen?', 'Salimos desde Guadalajara, Jalisco, hacia toda la República. Cuéntanos tu destino y armamos la ruta.'],
  ['¿Qué necesito para cotizar?', 'Fecha, destino y número de pasajeros. Con eso te damos cotización por WhatsApp.'],
  ['¿Qué incluye el servicio?', 'Unidad con operador, traslado por autopista, seguro de viajero y las amenidades de cada unidad.'],
  ['¿Con cuánta anticipación aparto?', 'Entre más pronto, mejor disponibilidad de fecha y unidad. Escríbenos y revisamos tu fecha.'],
  ['¿Hacen rutas fuera de Guadalajara?', 'Sí, viajamos a toda la República: playa, CDMX, pueblos mágicos y rutas a medida.'],
];

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero-tb">
          <div className="container hero-tb-inner">
            <p className="hero-tb-kicker">Renta de autobuses · Guadalajara, Jalisco</p>
            <h1>Porque viajar es vivir, ¡vive hoy!</h1>
            <p className="hero-tb-sub">Renta de autobuses desde Guadalajara a toda la República, con estilo, seguridad y comodidad al mejor costo.</p>
            <div className="hero-tb-ctas">
              <a className="btn-tb btn-tb-wa" href={waLink(quoteMessage('un viaje'))} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Cotizar por WhatsApp</a>
              <a className="btn-tb btn-tb-call" href={`tel:+${CONTACTS[0].phone}`}><FaPhoneAlt /> Llamar {CONTACTS[0].display}</a>
            </div>
          </div>
        </section>

        <section className="container section-tb" id="servicios">
          <h2>Servicios</h2>
          <div className="row g-3">{SERVICES.map(([t, d]) => (
            <div className="col-md-6 col-lg-3" key={t}><article className="card-tb h-100"><h3>{t}</h3><p>{d}</p></article></div>))}
          </div>
        </section>

        <section className="section-tb alt-tb" id="destinos"><div className="container">
          <h2>Destinos frecuentes</h2>
          <div className="row g-3">{DESTINATIONS.map((d) => (
            <div className="col-6 col-lg-4" key={d}><article className="card-tb destination-tb h-100">
              <h3><FaMapMarkerAlt /> {d}</h3>
              <a href={waLink(quoteMessage(`un viaje a ${d}`))} target="_blank" rel="noopener noreferrer">Cotizar este destino →</a>
            </article></div>))}
          </div>
          <p className="text-center mt-3">¿Otro destino? Viajamos a toda la República, pregúntanos.</p>
        </div></section>

        <section className="container section-tb" id="unidades">
          <h2>Nuestras unidades</h2>
          <div className="row g-3">{UNITS.map((u) => (
            <div className="col-md-6 col-lg-4" key={u.id}><article className="card-tb unit-tb h-100">
              <img src={u.img} alt={`Autobús ${u.name} de Turísticos Becerros`} loading="lazy" />
              <div className="p-3">
                <h3>{u.name} <span className="capacity-tb">{u.capacity} pasajeros</span></h3>
                <ul>{u.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <a className="btn-tb btn-tb-wa w-100" href={waLink(quoteMessage(`la unidad ${u.name} (${u.capacity} pasajeros)`))} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Cotizar esta unidad</a>
              </div>
            </article></div>))}
          </div>
          <p className="text-center mt-3"><Link to="/unidades">Ver fotos y croquis de cada unidad →</Link></p>
        </section>

        <section className="section-tb alt-tb"><div className="container">
          <h2>Amenidades</h2>
          <div className="row g-3 text-center">{AMENITIES.map(([Icon, label]) => (
            <div className="col-6 col-md-3" key={label}><div className="amenity-tb"><Icon /><span>{label}</span></div></div>))}
          </div>
        </div></section>

        <section className="container section-tb">
          <h2>Cómo cotizar</h2>
          <div className="row g-3 text-center">
            {[['1', 'Cuéntanos tu viaje', 'Fecha, destino y pasajeros por WhatsApp.'],
              ['2', 'Recibe tu cotización', 'Te proponemos la unidad ideal para tu grupo.'],
              ['3', 'Aparta tu fecha', 'Confirmamos y tu viaje queda apartado.']].map(([n, t, d]) => (
              <div className="col-md-4" key={n}><div className="card-tb h-100"><span className="step-tb">{n}</span><h3>{t}</h3><p>{d}</p></div></div>))}
          </div>
        </section>

        <section className="container section-tb" id="faq">
          <h2>Preguntas frecuentes</h2>
          <div className="accordion" id="faqTb">{FAQ.map(([q, a], i) => (
            <div className="accordion-item" key={q}>
              <h3 className="accordion-header"><button className={`accordion-button ${i ? 'collapsed' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i}`}>{q}</button></h3>
              <div id={`faq${i}`} className={`accordion-collapse collapse ${i ? '' : 'show'}`} data-bs-parent="#faqTb"><div className="accordion-body">{a}</div></div>
            </div>))}
          </div>
        </section>

        <section className="container section-tb" id="contacto">
          <h2>Contacto</h2>
          <div className="row g-3">{CONTACTS.map((c) => (
            <div className="col-md-4" key={c.phone}><article className="card-tb text-center h-100">
              <h3>{c.name}</h3><p>{c.display}</p>
              <a className="btn-tb btn-tb-wa me-2" href={waLink(quoteMessage('un viaje'), c.phone)} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> WhatsApp</a>
              <a className="btn-tb btn-tb-call" href={`tel:+${c.phone}`}><FaPhoneAlt /> Llamar</a>
            </article></div>))}
          </div>
          <div className="map-container mx-auto shadow mt-4">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d467.06192876665216!2d-103.38428447797928!3d20.526900509907254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842f538e08e60453%3A0x4bc7859913d4a057!2sRenta%20de%20Autobuses%20Becerril!5e0!3m2!1sen!2smx"
              width="100%" height="100%" allowFullScreen title="Mapa de Turísticos Becerros en Guadalajara" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
export default Home;
