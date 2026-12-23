import Navbar from "../components/misc/Navbar";
import Footer from "../components/misc/Footer";
import sendMessage from "../scripts/sendWaMessage";
import { CONTACTS, UNITS, waLink, quoteMessage } from "../data/site";
import 'bootstrap/dist/css/bootstrap.min.css';

function ContactUs() {
    return (
        <>
            <Navbar />
            <main className="main-contactUs">
                <form onSubmit={sendMessage} className="form-contactUs shadow-lg p-4 bg-white rounded">
                    <h2 className="text-center mb-4">Cotiza tu viaje</h2>
                    <div className="mb-3"><label htmlFor="userName" className="form-label">Nombre:</label>
                        <input type="text" name="userName" id="userName" className="form-control" placeholder="¿Cuál es tu nombre?" required /></div>
                    <div className="mb-3"><label htmlFor="destination" className="form-label">Destino:</label>
                        <input type="text" name="destination" id="destination" className="form-control" placeholder="Mazatlán, Puerto Vallarta..." required /></div>
                    <div className="row">
                        <div className="col-md-6 mb-3"><label htmlFor="date" className="form-label">Fecha:</label>
                            <input type="date" name="date" id="date" className="form-control" /></div>
                        <div className="col-md-6 mb-3"><label htmlFor="passengers" className="form-label">Pasajeros:</label>
                            <input type="number" min="1" name="passengers" id="passengers" className="form-control" placeholder="¿Cuántos viajan?" /></div>
                    </div>
                    <div className="mb-3"><label htmlFor="busContact" className="form-label">Unidad de tu preferencia:</label>
                        <select name="busContact" id="busContact" className="form-select">
                            {UNITS.map((u, i) => <option key={u.id} value={`${CONTACTS[i % CONTACTS.length].phone}-${u.name}`}>{u.name} · {u.capacity} pasajeros</option>)}
                        </select></div>
                    <div className="mb-3"><label htmlFor="message" className="form-label">Mensaje:</label>
                        <textarea name="message" id="message" rows={4} className="form-control" placeholder="Cuéntanos de tu viaje..." /></div>
                    <button type="submit" className="btn btn-success w-100">Enviar por WhatsApp</button>
                    <div className="text-center mt-4">
                        <p>O contáctanos directo:</p>
                        {CONTACTS.map((c) => <p key={c.phone}>{c.name}: <a href={waLink(quoteMessage('un viaje'), c.phone)} target="_blank" rel="noopener noreferrer">{c.display}</a></p>)}
                    </div>
                </form>
            </main>
            <Footer />
        </>
    );
}
export default ContactUs;
