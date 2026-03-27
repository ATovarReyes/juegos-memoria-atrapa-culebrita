import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Menu.css';

const Menu = ({ nombreJugador }) => {
  const [rankingCuadro, setRankingCuadro] = useState([]);
  const [rankingMemoria, setRankingMemoria] = useState([]);
  const [rankingSnake, setRankingSnake] = useState([]);

  useEffect(() => {
    setRankingCuadro(JSON.parse(localStorage.getItem('rankingCuadro')) || []);
    setRankingMemoria(JSON.parse(localStorage.getItem('rankingMemoria')) || []);
    setRankingSnake(JSON.parse(localStorage.getItem('rankingSnake')) || []);

  }, []);

  const renderRanking = (titulo, ranking) => (
    <div className="ranking">
      <h3>{titulo}</h3>
      <ul>
        {ranking.map((item, index) => (
          <li key={index}>{index + 1}. {item.nombre} - {item.puntos} pts</li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="menu-container">
      <h1>🎮 ¡Hola, {nombreJugador}!</h1>
      <p className="menu-subtitulo">Selecciona un juego para comenzar:</p>

      <div className="juegos-grid">
        <Link to="/memoria" className="juego-card">
          <img src="memoria.jpg" alt="Juego de Memoria" />
          <span>Juego de Memoria</span>
        </Link>
        <Link to="/cuadro" className="juego-card">
          <img src="diana.jpg" alt="Atrapa el Cuadro" />
          <span>Atrapa el Cuadro</span>
        </Link>
        <Link to="/otro" className="juego-card">
          <img src="serpiente.avif" alt="Juego de la Culebrita" />
          <span>Juego de la Culebrita</span>
        </Link>
      </div>

      <div className="ranking-section">
        {renderRanking('🏆 Ranking Memoria', rankingMemoria)}
        {renderRanking('🎯 Ranking Cuadro', rankingCuadro)}
        {renderRanking('🐍 Ranking Culebrita', rankingSnake)}
      </div>
    </div>
  );
};

export default Menu;


