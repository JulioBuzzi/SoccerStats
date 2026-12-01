import { useEffect, useState } from "react";
import "./Carregando.css";

const FRASES = [
  "Aquecendo os jogadores...",
  "Calculando o xG...",
  "Chamando o VAR...",
  "Conferindo a escalação...",
  "Medindo a posse de bola...",
  "Traçando a linha do impedimento...",
  "Contando o público...",
];

// Bola quicando + uma frase de futebol que muda a cada 1,5 segundo.
// telaCheia = true ocupa a tela inteira (usado quando o site abre)
function Carregando({ telaCheia = false }) {
  const [indice, setIndice] = useState(() => Math.floor(Math.random() * FRASES.length));

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((atual) => (atual + 1) % FRASES.length);
    }, 1500);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className={`carregando ${telaCheia ? "tela-cheia" : ""}`} role="status" aria-live="polite">
      <div className="carregando-campo">
        <svg className="carregando-bola" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="white" stroke="#1A1A1A" strokeWidth="3" />
          <polygon points="32,20 43,28 39,41 25,41 21,28" fill="#1A1A1A" />
          <path
            d="M32 20 L32 4 M43 28 L58 23 M39 41 L48 55 M25 41 L16 55 M21 28 L6 23"
            stroke="#1A1A1A"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M26 4 L32 4 L38 4 L36 9 L28 9 Z" fill="#1A1A1A" />
          <path d="M58 17 L60 30 L54 27 Z" fill="#1A1A1A" />
          <path d="M44 58 L52 52 L49 59 Z" fill="#1A1A1A" />
          <path d="M20 58 L12 52 L15 59 Z" fill="#1A1A1A" />
          <path d="M6 17 L4 30 L10 27 Z" fill="#1A1A1A" />
        </svg>
        <div className="carregando-sombra" />
      </div>
      <p className="carregando-frase">{FRASES[indice]}</p>
    </div>
  );
}

export default Carregando;