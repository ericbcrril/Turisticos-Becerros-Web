import { Link, useLocation } from 'react-router-dom';
export default function Navbar(){const {pathname}=useLocation();const cls=p=>pathname===p?'active-link':'';
return <nav><div><img src="/icons/TB-icon.jpg" alt="Turísticos Becerros"/><Link to="/" className={cls('/')}>Inicio</Link><Link to="/unidades" className={cls('/unidades')}>Unidades</Link><Link to="/contactanos" className={cls('/contactanos')}>Cotizar</Link></div></nav>}
