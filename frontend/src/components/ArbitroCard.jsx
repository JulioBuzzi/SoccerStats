import { Link } from "react-router";
import FotoArbitro from "./FotoArbitro";
import "./ArbitroCard.css";

function numero(valor, casas) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

// Card da lista de árbitros: foto, nome e os números principais
function ArbitroCard({ arbitro, temporada, destaque }) {
  const e = arbitro.estatisticas;

  return (
    <Link to={`/arbitros/${arbitro.slug}?temporada=${temporada}`} className="arbitro-card">
      <div className="arbitro-card-topo">
        <FotoArbitro key={arbitro.nome} nome={arbitro.nome} tamanho={64} />
        <div>
          {destaque && <span className="arbitro-card-destaque">{destaque}</span>}
          <span className="arbitro-card-nome">{arbitro.nome}</span>
          <span className="arbitro-card-jogos">
            {e.jogos} {e.jogos === 1 ? "jogo apitado" : "jogos apitados"}
          </span>
        </div>
      </div>

      <div className="arbitro-card-numeros">
        <div>
          <strong>{numero(e.mediaCartoes, 2)}</strong>
          <span>Cartões/jogo</span>
        </div>
        <div>
          <strong>{e.vermelhos}</strong>
          <span>Vermelhos</span>
        </div>
        <div>
          <strong>{numero(e.mediaPercentualBolaRolando, 1)}%</strong>
          <span>Bola rolando</span>
        </div>
        <div>
          <strong>{numero(e.percentualVitoriaMandante, 0)}%</strong>
          <span>Vit. mandante</span>
        </div>
      </div>
    </Link>
  );
}

export default ArbitroCard;