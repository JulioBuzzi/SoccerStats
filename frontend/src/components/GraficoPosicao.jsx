import { useState } from "react";
import { zonaDaPosicao,faixasDasZonas, CORES_ZONA, NOMES_ZONA, COR_SEM_ZONA} from "../utils/zonas";
import "./GraficoPosicao.css";

const LARGURA = 1000;
const ALTURA = 260;
const MARGEM = { topo: 16, direita: 16, baixo: 28, esquerda: 40 };
const NOMES_RESULTADO = { V: "Vitória", E: "Empate", D: "Derrota" };
const COR_LINHA_NEUTRA = "#C9D1CC";
const COR_BORDA_NEUTRA = "#9AA6A0";

function GraficoPosicao({ evolucao, totalTimes }) {
  const [hover, setHover] = useState(null);

  if (evolucao.length === 0) {
    return null;
  }

  const larguraUtil = LARGURA - MARGEM.esquerda - MARGEM.direita;
  const alturaUtil = ALTURA - MARGEM.topo - MARGEM.baixo;
  const passo = evolucao.length > 1 ? larguraUtil / (evolucao.length - 1) : 0;

  function x(index) {
    return MARGEM.esquerda + index * passo;
  }

  function y(posicao) {
    return MARGEM.topo + ((posicao - 1) / (totalTimes - 1)) * alturaUtil;
  }

  const linhasGrade = [1, 5, 10, 15, totalTimes].filter((p, i, lista) => lista.indexOf(p) === i);

  function corDaZona(posicao) {
    const zona = zonaDaPosicao(posicao, totalTimes);
    return zona ? CORES_ZONA[zona] : COR_SEM_ZONA;
  }
  const ponto = hover !== null ? evolucao[hover] : null;

  function classesDaDica() {
    const classes = [];
    if (y(ponto.posicao) < ALTURA / 2) classes.push("abaixo");
    const horizontal = x(hover) / LARGURA;
    if (horizontal < 0.2) classes.push("esquerda");
    if (horizontal > 0.8) classes.push("direita");
    return classes.join(" ");
  }

  return (
    <div className="grafico-posicao">
      <div className="grafico-posicao-area" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${LARGURA} ${ALTURA}`} role="img" aria-label="Posição na tabela depois de cada jogo">
        {linhasGrade.map((posicao) => (
          <g key={posicao}>
            <line
              x1={MARGEM.esquerda}
              x2={LARGURA - MARGEM.direita}
              y1={y(posicao)}
              y2={y(posicao)}
              className="grafico-grade"
            />
            <text x={MARGEM.esquerda - 8} y={y(posicao) + 4} className="grafico-eixo" textAnchor="end">
              {posicao}º
            </text>
          </g>
        ))}

        {evolucao.map((p, i) =>
          i % 5 === 0 || i === evolucao.length - 1 ? (
            <text key={i} x={x(i)} y={ALTURA - 8} className="grafico-eixo" textAnchor="middle">
              {p.jogo}
            </text>
          ) : null
        )}

        {ponto && (
          <line
            x1={x(hover)}
            x2={x(hover)}
            y1={MARGEM.topo}
            y2={ALTURA - MARGEM.baixo}
            className="grafico-mira"
          />
        )}

        {evolucao.map((p, i) => {
          if (i === 0) return null;
          const anterior = evolucao[i - 1];
          return (
            <line
              key={i}
              x1={x(i - 1)}
              y1={y(anterior.posicao)}
              x2={x(i)}
              y2={y(p.posicao)}
              stroke={corDaZona(p.posicao) || COR_LINHA_NEUTRA}
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}

        {evolucao.map((p, i) => {
          const corZona = corDaZona(p.posicao);
          return (
            <circle
              key={i}
              cx={x(i)}
              cy={y(p.posicao)}
              r={hover === i ? 6 : 4}
              fill={corZona || "white"}
              stroke={corZona ? "white" : COR_BORDA_NEUTRA}
              strokeWidth="2"
            />
          );
        })}

        {evolucao.map((p, i) => (
          <rect
            key={i}
            x={x(i) - passo / 2}
            y={0}
            width={Math.max(passo, 12)}
            height={ALTURA}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
      </svg>

      {ponto && (
        <div
          className={`grafico-dica ${classesDaDica()}`}
          style={{
            left: `${(x(hover) / LARGURA) * 100}%`,
            top: `${(y(ponto.posicao) / ALTURA) * 100}%`,
          }}
        >
          <strong>{ponto.posicao}º lugar</strong>
          <span>{NOMES_ZONA[zonaDaPosicao(ponto.posicao, totalTimes)] || "Sem zona"}</span>
          <span>
            Jogo {ponto.jogo} · Rodada {ponto.rodada}
          </span>
          <span>
            {NOMES_RESULTADO[ponto.resultado]} contra {ponto.adversario}
          </span>
          <span>{ponto.pontos} pontos</span>
        </div>
      )}
      </div>

      <div className="grafico-legenda">
        {Object.keys(CORES_ZONA).map((zona) => (
          <span key={zona} className="grafico-legenda-item">
            <span className="grafico-legenda-bolinha" style={{ backgroundColor: CORES_ZONA[zona] }} />
            {NOMES_ZONA[zona]}
          </span>
        ))}
        <span className="grafico-legenda-item">
          <span className="grafico-legenda-bolinha" style={{ backgroundColor: COR_SEM_ZONA }} />
          Sem zona
        </span>
      </div>
    </div>
  );
}

export default GraficoPosicao;