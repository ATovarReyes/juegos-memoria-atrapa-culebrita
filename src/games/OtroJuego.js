import React, { useState, useEffect, useRef } from 'react';
import './OtroJuego.css';
import { useNavigate } from 'react-router-dom';


const TAMANO = 20;
const VELOCIDAD = 150;

function OtroJuego({ nombreJugador }) {
  const [serpiente, setSerpiente] = useState([[10, 10]]);
  const [comida, setComida] = useState([15, 15]);
  const [puntos, setPuntos] = useState(0);
  const [jugando, setJugando] = useState(true);
  const [tiempo, setTiempo] = useState(30);
  const [ranking, setRanking] = useState([]);

  const direccionRef = useRef([0, -1]);
  const jugandoRef = useRef(true);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => cambiarDireccion(e);
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const intervalo = setInterval(() => {
      if (jugandoRef.current) mover();
    }, VELOCIDAD);
    return () => clearInterval(intervalo);
  });

  useEffect(() => {
    if (jugando && tiempo > 0) {
      const timer = setInterval(() => setTiempo(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (tiempo === 0) {
      finalizarJuego();
    }
  }, [tiempo, jugando]);

  const cambiarDireccion = (e) => {
    const key = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
      e.preventDefault();
    }

    const [dx, dy] = direccionRef.current;
    switch (key) {
      case 'arrowup':
      case 'w':
        if (dy !== 1) direccionRef.current = [0, -1];
        break;
      case 'arrowdown':
      case 's':
        if (dy !== -1) direccionRef.current = [0, 1];
        break;
      case 'arrowleft':
      case 'a':
        if (dx !== 1) direccionRef.current = [-1, 0];
        break;
      case 'arrowright':
      case 'd':
        if (dx !== -1) direccionRef.current = [1, 0];
        break;
    }
  };

  const mover = () => {
    const nuevaDireccion = direccionRef.current;
    const nuevaCabeza = [
      serpiente[0][0] + nuevaDireccion[0],
      serpiente[0][1] + nuevaDireccion[1]
    ];

    // Colisiones
    const colision =
      nuevaCabeza[0] < 0 || nuevaCabeza[1] < 0 ||
      nuevaCabeza[0] >= TAMANO || nuevaCabeza[1] >= TAMANO ||
      serpiente.some(([x, y]) => x === nuevaCabeza[0] && y === nuevaCabeza[1]);

    if (colision) {
      finalizarJuego();
      return;
    }

    let nuevaSerpiente = [nuevaCabeza, ...serpiente];
    const comio = nuevaCabeza[0] === comida[0] && nuevaCabeza[1] === comida[1];

    if (comio) {
      setPuntos(prev => prev + 1);
      setComida(generarNuevaComida(nuevaSerpiente));
    } else {
      nuevaSerpiente.pop();
    }

    setSerpiente(nuevaSerpiente);
  };

  const generarNuevaComida = (serpienteActual) => {
    let nueva;
    do {
      nueva = [
        Math.floor(Math.random() * TAMANO),
        Math.floor(Math.random() * TAMANO)
      ];
    } while (serpienteActual.some(([x, y]) => x === nueva[0] && y === nueva[1]));
    return nueva;
  };

  const finalizarJuego = () => {
    setJugando(false);
    jugandoRef.current = false;
    guardarResultado();
  };

  const guardarResultado = () => {
    const resultados = JSON.parse(localStorage.getItem('rankingSnake')) || [];
    resultados.push({ nombre: nombreJugador, puntos, fecha: new Date().toISOString() });
    resultados.sort((a, b) => b.puntos - a.puntos);
    const top5 = resultados.slice(0, 5);
    localStorage.setItem('rankingSnake', JSON.stringify(top5));
    setRanking(top5);
  };

  const reiniciarJuego = () => {
    const inicial = [[10, 10]];
    setSerpiente(inicial);
    setComida([15, 15]);
    setPuntos(0);
    setTiempo(30);
    setJugando(true);
    jugandoRef.current = true;
    direccionRef.current = [0, -1];
    setRanking([]);
  };

  return (
    <div className="snake-container"
    style={{ backgroundImage: "url('/fondo_serpiente.jpg')" }}>
      <div className="snake-header">
        <h1>🐍 Juego de la Culebrita</h1>
        <p>Jugador: <strong>{nombreJugador}</strong></p>
        <p>Puntos: <strong>{puntos}</strong> | Tiempo: <strong>{tiempo}s</strong></p>
      </div>

      <div className="tablero">
        {[...Array(TAMANO)].map((_, y) =>
          [...Array(TAMANO)].map((_, x) => {
            const estaSerpiente = serpiente.some(([sx, sy]) => sx === x && sy === y);
            const esComida = comida[0] === x && comida[1] === y;
            return (
              <div
                key={`${x}-${y}`}
                className={
                  esComida ? 'celda comida' :
                    estaSerpiente ? 'celda serpiente' : 'celda'
                }
              />
            );
          })
        )}
      </div>

      {!jugando && (
        <div className="resultado">
          <h2> ¡Fin del juego!</h2>
          <p>Tu puntuación final fue: <strong>{puntos}</strong></p>
          <h3>🏆 Top 5 Jugadores</h3>
          <ul>
            {ranking.map((item, index) => (
              <li key={index}>{index + 1}. {item.nombre} - {item.puntos} pts</li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button className="btn-reiniciar" onClick={reiniciarJuego}>Reiniciar Juego</button>
            <button className="btn-volver" onClick={() => navigate('/menu')}>Volver al Menu</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default OtroJuego;
