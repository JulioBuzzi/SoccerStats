import { useState } from "react";
import { gerarSlug } from "../utils/formatadores";
import "./FotoArbitro.css";

function iniciais(nome) {
  const partes = nome.split(" ").filter((p) => p.length > 2);
  if (partes.length === 0) return nome.slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function FotoArbitro({ nome, tamanho = 72 }) {
  const [semFoto, setSemFoto] = useState(false);
  const estilo = { width: tamanho, height: tamanho };

  if (semFoto) {
    return (
      <div className="foto-arbitro foto-arbitro-iniciais" style={{ ...estilo, fontSize: tamanho * 0.36 }}>
        {iniciais(nome)}
      </div>
    );
  }

  return (
    <img
      className="foto-arbitro"
      style={estilo}
      src={`/arbitros/${gerarSlug(nome)}.webp`}
      alt={`Foto de ${nome}`}
      onError={() => setSemFoto(true)}
    />
  );
}

export default FotoArbitro;