import { Link } from "react-router";
import { formatarData } from "../utils/formatadores";
import Escudo from "./Escudo";
import PrevisaoBarra from "./PrevisaoBarra";
import "./PartidaCard.css";

function PartidaCard({ partida, previsao }) {
  const realizada = partida.realizada;
  const casaVenceu = realizada && partida.golsCasa > partida.golsFora;
  const foraVenceu = realizada && partida.golsFora > partida.golsCasa;

  return (
    <Link to={`/partida/${partida.idJogo}`} className={`partida-card ${realizada ? "" : "a-jogar"}`}>
      <div className="partida-info">
        <span>{formatarData(partida.data)} · {partida.estadio || "Local a definir"}</span>
        <span>{partida.arbitro}</span>
      </div>

      <div className="partida-placar">
        <div className="partida-escudo">
          <Escudo time={partida.timeCasa} tamanho={36} />
        </div>

        <span className={`partida-nome casa ${casaVenceu ? "vencedor" : ""}`}>
          {partida.timeCasa}
        </span>

        <span className="partida-gols">
          {realizada ? `${partida.golsCasa} x ${partida.golsFora}` : "x"}
        </span>

        <span className={`partida-nome fora ${foraVenceu ? "vencedor" : ""}`}>
          {partida.timeFora}
        </span>

        <div className="partida-escudo">
          <Escudo time={partida.timeFora} tamanho={36} />
        </div>
      </div>

      {!realizada && previsao && (
        <div className="partida-previsao">
          <PrevisaoBarra previsao={previsao} timeCasa={partida.timeCasa} timeFora={partida.timeFora} compacta />
        </div>
      )}

      <div className="partida-rodape">
        {realizada ? (
          <span className="partida-xg">
            xG {partida.xgCasa.toFixed(2)} – {partida.xgFora.toFixed(2)}
          </span>
        ) : (
          <span className="partida-selo-a-jogar">A jogar</span>
        )}
        <span className="partida-ver">Ver detalhes ›</span>
      </div>
    </Link>
  );
}

export default PartidaCard;