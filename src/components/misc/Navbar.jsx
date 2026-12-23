import { Link, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { linkWhatsApp } from '../../data/becerros';

export default function Navbar() {
  const { pathname } = useLocation();
  const cls = (p) => `tb-nav-link${pathname === p ? ' is-active' : ''}`;
  return (
    <header className="tb-nav">
      <div className="tb-wrap tb-nav-inner">
        <Link to="/" className="tb-brand" aria-label="Turísticos Becerros, inicio">
          <img src="/icons/TB-icon.jpg" alt="" />
          <span><strong>Turísticos</strong><em>Becerros</em></span>
        </Link>
        <nav className="tb-nav-links" aria-label="Navegación principal">
          <Link to="/" className={cls('/')}>Inicio</Link>
          <Link to="/unidades" className={cls('/unidades')}>Unidades</Link>
          <Link to="/contactanos" className={cls('/contactanos')}>Contacto</Link>
        </nav>
        <a className="tb-nav-cta" href={linkWhatsApp()} target="_blank" rel="noreferrer">
          <FaWhatsapp /> <span>Cotizar</span>
        </a>
      </div>
    </header>
  );
}
