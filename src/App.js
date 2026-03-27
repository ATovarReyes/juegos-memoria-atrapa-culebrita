import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NombreJugador from './components/NombreJugador';
import Menu from './components/Menu';
import JuegoMemoria from './games/JuegoMemoria';
import JuegoCuadro from './games/JuegoCuadro';
import OtroJuego from './games/OtroJuego';
import './App.css';

function App() {
  const [nombreJugador, setNombreJugador] = useState('');

  return (
    <div className="app">
      <Router>
        <Routes>
          <Route path="/" element={<NombreJugador onGuardarNombre={setNombreJugador} />} />
          <Route path="/menu" element={<Menu nombreJugador={nombreJugador} />} />
          <Route path="/memoria" element={<JuegoMemoria nombreJugador={nombreJugador} />} />
          <Route path="/cuadro" element={<JuegoCuadro nombreJugador={nombreJugador} />} />
          <Route path="/otro" element={<OtroJuego nombreJugador={nombreJugador} />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
