import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { waLink, quoteMessage } from "../../data/site";

function Navbar() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? "active-link" : "";
    return (
        <nav>
            <div>
                <img src="/icons/TB-icon.jpg" alt="Turísticos Becerros" />
                <Link to="/" className={isActive("/")}>Inicio</Link>
                <Link to="/unidades" className={isActive("/unidades")}>Unidades</Link>
                <Link to="/contactanos" className={isActive("/contactanos")}>Contáctanos</Link>
                <a className="nav-wa" href={waLink(quoteMessage('un viaje'))} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Cotizar</a>
            </div>
        </nav>
    );
}
export default Navbar;
