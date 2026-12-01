import { useState } from "react";
import "./FotoEstadio.css";

// Foto do estádio em public/estadios/<slug>.webp (ex.: mineirao.png).
// Se não tiver foto, mostra um campinho desenhado no lugar.
function FotoEstadio({ slug, nome, altura = 150 }) {
  const [semFoto, setSemFoto] = useState(false);

  if (semFoto) {
    return (
      <div className="foto-estadio foto-estadio-vazia" style={{ height: altura }} aria-label={nome}>
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <rect x="4" y="4" width="112" height="62" rx="3" />
          <line x1="60" y1="4" x2="60" y2="66" />
          <circle cx="60" cy="35" r="10" />
          <rect x="4" y="20" width="14" height="30" />
          <rect x="102" y="20" width="14" height="30" />
        </svg>
      </div>
    );
  }

  return (
    <img
      className="foto-estadio"
      style={{ height: altura }}
      src={`/estadios/${slug}.webp`}
      alt={`Foto do ${nome}`}
      onError={() => setSemFoto(true)}
    />
  );
}

export default FotoEstadio;