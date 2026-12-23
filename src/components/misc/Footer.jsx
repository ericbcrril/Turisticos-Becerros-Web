import React from "react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { CONTACTS, SOCIAL, waLink, quoteMessage } from "../../data/site";

function Footer() {
    return (
        <footer className="footer">
            <section className="footer-top">
                <div className="footer-text">
                    <p><strong>Turísticos Becerros</strong> — Porque viajar es vivir, ¡vive hoy!</p>
                    <p>Renta de autobuses desde Guadalajara a toda la República.</p>
                    {CONTACTS.map((c) => <p key={c.phone}>{c.name}: <a href={`tel:+${c.phone}`}>{c.display}</a></p>)}
                </div>
                <div className="footer-social">
                    <h2>Nuestras redes</h2>
                    <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
                    <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook de Turísticos Becerros"><FaFacebook className="social-icon" /></a>
                    <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram de Turísticos Becerros"><FaInstagram className="social-icon" /></a>
                    <a href={waLink(quoteMessage('un viaje'))} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp de Turísticos Becerros"><FaWhatsapp className="social-icon" /></a>
                    </div>
                </div>
            </section>
            <section className="footer-bottom">
                <span>© {new Date().getFullYear()} Turísticos Becerros · Guadalajara, Jalisco</span>
            </section>
        </footer>
    );
}
export default Footer;
