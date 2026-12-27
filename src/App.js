import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './renovacion.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//Views
import Home from './views/Home';
import Buses from './views/Buses';
import ContactUs from './views/ContactUs';
import UnidadDetalle from './views/UnidadDetalle';
import { DestinosIndice, DestinoDetalle } from './views/Destinos';
//Servicios



function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/unidades" element={<Buses />} />
        <Route path="/unidades/:id" element={<UnidadDetalle />} />
        <Route path="/contactanos" element={<ContactUs />} />
        <Route path="/destinos" element={<DestinosIndice />} />
        <Route path="/destinos/:id" element={<DestinoDetalle />} />

      </Routes>
    </Router>
  );
}

export default App;
