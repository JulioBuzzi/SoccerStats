import { coresDoConfronto } from "../utils/coresTimes";
import "./PrevisaoBarra.css";

function pct(valor) {
  return `${Math.round(valor)}%`;
}

// Barra com a chance de vitória do mandante, empate e vitória do visitante.
// compacta = versão pequena pro card da lista de partidas
function PrevisaoBarra({ previsao, timeCasa, timeFora, compacta = false }) {
  const { corCasa, corFora } = coresDoConfronto(timeCasa, timeFora);

  return (
    <div className={`previsao-barra ${compacta ? "compacta" : ""}`}>
      <div className="previsao-trilho" aria-hidden="true">
        <div style={{ width: `${previsao.chanceCasa}%`, backgroundColor: corCasa }} />
        <div className="previsao-empate" style={{ width: `${previsao.chanceEmpate}%` }} />
        <div style={{ width: `${previsao.chanceFora}%`, backgroundColor: corFora }} />
      </div>

      <div className="previsao-legenda">
        <span>
          <i style={{ backgroundColor: corCasa }} />
          {compacta ? "Casa" : timeCasa} <strong>{pct(previsao.chanceCasa)}</strong>
        </span>
        <span>
          <i className="previsao-empate" />
          Empate <strong>{pct(previsao.chanceEmpate)}</strong>
        </span>
        <span>
          <i style={{ backgroundColor: corFora }} />
          {compacta ? "Fora" : timeFora} <strong>{pct(previsao.chanceFora)}</strong>
        </span>
      </div>
    </div>
  );
}

export default PrevisaoBarra;