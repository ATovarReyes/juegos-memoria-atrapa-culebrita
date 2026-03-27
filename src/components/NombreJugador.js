import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NombreJugador.css';

const NombreJugador = ({ onGuardarNombre }) => {
  const [nombre, setNombre] = useState('');
  const navigate = useNavigate();

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (nombre.trim()) {
      onGuardarNombre(nombre);
      navigate('/menu');
    }
  };

  return (
    <div className="nombre-jugador-container">
      <h1> Bienvenido </h1>
      <p>Ingresa tu nombre para comenzar a jugar:</p>
      <form onSubmit={manejarSubmit}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Tu nombre"
        />
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
};

export default NombreJugador;
