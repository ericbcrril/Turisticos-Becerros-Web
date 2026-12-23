import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { redes, principal, linkWhatsApp } from '../../data/becerros';

export default function Footer() {
  return (
    <footer className="tb-footer">
      <div className="tb-wrap tb-footer-grid">
        <div className="tb-footer-brand">
          <img src="/images/logo-becerros-transparente.svg" alt="Turísticos Becerros, renta de autobuses" />
          <p>Porque viajar es vivir, ¡vive hoy!</p>
          <p>Renta de autobuses desde Guadalajara a toda la República.</p>
        </div>
        <div>
          <h2>Explora</h2>
          <Link to="/">Inicio</Link>
          <Link to="/unidades">Unidades</Link>
          <Link to="/contactanos">Cotizar</Link>
        </div>
        <div>
          <h2>Contacto</h2>
          <a href={linkWhatsApp()} target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp</a>
          <a href={`tel:+${principal.telefono}`}><FaPhoneAlt /> {principal.visible}</a>
          <p>Guadalajara, Jalisco</p>
        </div>
        <div>
          <h2>Síguenos</h2>
          <div className="tb-social">
            <a href={redes.facebook} target="_blank" rel="noreferrer" aria-label="Facebook de Turísticos Becerros"><FaFacebook /></a>
            <a href={redes.instagram} target="_blank" rel="noreferrer" aria-label="Instagram de Turísticos Becerros"><FaInstagram /></a>
          </div>
        </div>
      </div>
      <div className="tb-footer-bottom">
        <div className="tb-wrap"><span>© {new Date().getFullYear()}</span> <a className="tb-bubolabs" href="https://bsitescomp.com" target="_blank" rel="noreferrer"><img src="/images/bubolabs-ojos.svg" alt="" aria-hidden="true" />BuboLabs</a> <span>· Todos los derechos reservados</span></div>
      </div>
    </footer>
  );
}
