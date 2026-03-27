import React, { useState, useEffect } from 'react';
import './JuegoMemoria.css';
import { useNavigate } from 'react-router-dom';

const TEMAS = {
  emojis: ['😀', '😂', '🥰', '😎', '😱', '🤯', '😴', '🤠'],
  animales: ['🐶', '🐱', '🐵', '🐰', '🐸', '🐢', '🦁', '🐮'],
  comida: ['🍕', '🍔', '🍟', '🍩', '🍉', '🍓', '🍣', '🍪']
};

const DURACION = 30;

function JuegoMemoria({ nombreJugador }) {
  const [tema, setTema] = useState('emojis');
  const [cartas, setCartas] = useState([]);
  const [seleccionadas, setSeleccionadas] = useState([]);
  const [coincidencias, setCoincidencias] = useState([]);
  const [puntos, setPuntos] = useState(0);
  const [tiempo, setTiempo] = useState(DURACION);
  const [jugando, setJugando] = useState(true);
  const [ranking, setRanking] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    iniciarJuego();
  }, [tema]);

  useEffect(() => {
    if (jugando && tiempo > 0) {
      const intervalo = setInterval(() => setTiempo(t => t - 1), 1000);
      return () => clearInterval(intervalo);
    } else if (tiempo === 0) {
      setJugando(false);
      guardarResultado();
    }
  }, [jugando, tiempo]);

  useEffect(() => {
    if (seleccionadas.length === 2) {
      const [a, b] = seleccionadas;
      if (a.icono === b.icono) {
        setCoincidencias([...coincidencias, a.icono]);
        setPuntos(p => p + 1);
        setSeleccionadas([]);
      } else {
        setTimeout(() => setSeleccionadas([]), 800);
      }
    }
  }, [seleccionadas]);

  const iniciarJuego = () => {
    const pares = [...TEMAS[tema], ...TEMAS[tema]]
      .sort(() => Math.random() - 0.5)
      .map((icono, i) => ({ id: i, icono }));
    setCartas(pares);
    setSeleccionadas([]);
    setCoincidencias([]);
    setPuntos(0);
    setTiempo(DURACION);
    setJugando(true);
  };

  const voltearCarta = (carta) => {
    if (seleccionadas.length < 2 && !seleccionadas.includes(carta) && !coincidencias.includes(carta.icono)) {
      setSeleccionadas([...seleccionadas, carta]);
    }
  };

  const guardarResultado = () => {
    const resultados = JSON.parse(localStorage.getItem('rankingMemoria')) || [];
    resultados.push({ nombre: nombreJugador, puntos, fecha: new Date().toISOString() });
    const top5 = resultados.sort((a, b) => b.puntos - a.puntos).slice(0, 5);
    localStorage.setItem('rankingMemoria', JSON.stringify(top5));
    setRanking(top5);
  };

  return (
    <div className="memoria-container"
    style={{ backgroundImage: "url('/fondo.jpg')" }}>
      <h1>🧠 Juego de Memoria</h1>
      <p>Jugador: {nombreJugador}</p>

      <div className="panel-info">
        <label>Tema: 
          <select value={tema} onChange={(e) => setTema(e.target.value)} disabled={!jugando}>
            <option value="emojis">😀 Emojis</option>
            <option value="animales">🐶 Animales</option>
            <option value="comida">🍕 Comida</option>
          </select>
        </label>
        <p>Puntos: {puntos} | Tiempo: {tiempo}s</p>
      </div>

      <div className="tablero-memoria">
        {cartas.map(carta => {
          const volteada = seleccionadas.includes(carta) || coincidencias.includes(carta.icono);
          return (
            <div
              key={carta.id}
              className={`carta ${volteada ? 'volteada' : ''}`}
              onClick={() => voltearCarta(carta)}
            >
              <div className="cara cara-frontal">❓</div>
              <div className="cara cara-trasera">{carta.icono}</div>
            </div>
          );
        })}
      </div>

      {!jugando && (
        <div className="resultado">
          <h2>¡Fin del juego!</h2>
          <p>Puntuación: {puntos}</p>
          <h3>Top 5 Jugadores</h3>
          <ul>
            {ranking.map((item, i) => (
              <li key={i}>{i + 1}. {item.nombre} - {item.puntos} pts</li>
            ))}
          </ul>
          <button onClick={iniciarJuego}>Jugar de nuevo</button>
        </div>
      )}

      <button className="btn-volver" onClick={() => navigate('/menu')}>Volver al Menu</button>
    </div>
  );
}

export default JuegoMemoria;


