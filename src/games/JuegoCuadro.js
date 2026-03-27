import React, { useState, useEffect, useRef } from 'react';
import './JuegoCuadro.css';
import { useNavigate } from 'react-router-dom';

function JuegoCuadro({ nombreJugador }) {
  const [posicion, setPosicion] = useState({ top: 0, left: 0 });
  const [puntos, setPuntos] = useState(0);
  const [tiempo, setTiempo] = useState(30);
  const [jugando, setJugando] = useState(true);
  const [ranking, setRanking] = useState([]);
  const [figura, setFigura] = useState(localStorage.getItem('figuraCuadro') || 'cuadro');
  const [imagenPersonalizada, setImagenPersonalizada] = useState(localStorage.getItem('imgCuadro') || '');
  const navigate = useNavigate();
  const cuadroRef = useRef();

  useEffect(() => {
    if (jugando) {
      moverCuadro();
      const moverIntervalo = setInterval(moverCuadro, 800);
      return () => clearInterval(moverIntervalo);
    }
  }, [jugando]);

  useEffect(() => {
    if (jugando && tiempo > 0) {
      const timer = setInterval(() => setTiempo(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (tiempo === 0) {
      setJugando(false);
      guardarResultado();
    }
  }, [tiempo, jugando]);

  const moverCuadro = () => {
    const maxX = window.innerWidth - 80;
    const maxY = window.innerHeight - 180;
    const nuevaPos = {
      top: Math.random() * maxY,
      left: Math.random() * maxX,
    };
    setPosicion(nuevaPos);
  };

  const handleClick = () => {
    if (jugando) {
      setPuntos(p => p + 1);
      moverCuadro();
    }
  };

  const guardarResultado = () => {
    const resultados = JSON.parse(localStorage.getItem('rankingCuadro')) || [];
    resultados.push({ nombre: nombreJugador, puntos, fecha: new Date().toISOString() });
    resultados.sort((a, b) => b.puntos - a.puntos);
    const top5 = resultados.slice(0, 5);
    localStorage.setItem('rankingCuadro', JSON.stringify(top5));
    setRanking(top5);
  };

  const handleFiguraChange = (e) => {
    const nuevaFigura = e.target.value;
    setFigura(nuevaFigura);
    localStorage.setItem('figuraCuadro', nuevaFigura);
  };

  const handleImagenUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagenPersonalizada(reader.result);
        localStorage.setItem('imgCuadro', reader.result);
        setFigura('imagen'); // cambia automáticamente
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="cuadro-container"
    style={{ backgroundImage: "url('/fondo.jpg')" }}>
      <h1>🎯 Juego del Cuadro</h1>
      <p>Jugador: {nombreJugador}</p>
      <p>Puntos: {puntos} | Tiempo: {tiempo}s</p>

      <div style={{ marginBottom: '10px' }}>
        <label>Selecciona la figura: </label>
        <select value={figura} onChange={handleFiguraChange}>
          <option value="cuadro">Cuadro</option>
          <option value="circulo">Circulo</option>
          <option value="imagen">Imagen</option>
        </select>
        {figura === 'imagen' && (
          <input type="file" accept="image/*" onChange={handleImagenUpload} style={{ marginTop: '10px' }} />
        )}
      </div>

      {jugando && (
        <div
          ref={cuadroRef}
          className={`cuadro ${figura}`}
          onClick={handleClick}
          style={{ top: posicion.top, left: posicion.left }}
        >
          {figura === 'imagen' && (
            <img
              src={imagenPersonalizada || "/diana.png"}
              alt="figura"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          )}
        </div>
      )}

      {!jugando && (
        <div className="resultado">
          <h2>¡Fin del juego! Puntuación final: {puntos}</h2>
          <h3>Top 5 Jugadores:</h3>
          <ul>
            {ranking.map((item, index) => (
              <li key={index}>{index + 1}. {item.nombre} - {item.puntos} pts</li>
            ))}
          </ul>
        </div>
      )}

      <button className="btn-volver" onClick={() => navigate('/menu')}>Volver al Menu</button>
    </div>
  );
}

export default JuegoCuadro;




