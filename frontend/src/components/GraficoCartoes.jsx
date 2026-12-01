import { useState } from "react";
import "./GraficoCartoes.css";

const LARGURA = 1000;
const ALTURA = 240;
const MARGEM = { topo: 16, direita: 16, baixo: 28, esquerda: 36 };
const COR_AMARELO = "#E5B300";
const COR_VERMELHO = "#D93636";

function plural(quantidade, singular, varios) {
  return `${quantidade} ${quantidade === 1 ? singular : varios}`;
}

function GraficoCartoes({ jogos, mediaLiga }) {
  const [hover, setHover] = useState(null);

  if (jogos.length === 0) {
    return null;
  }

  const larguraUtil = LARGURA - MARGEM.esquerda - MARGEM.direita;
  const alturaUtil = ALTURA - MARGEM.topo - MARGEM.baixo;
  const maiorValor = Math.max(...jogos.map((j) => j.amarelosCasa + j.amarelosFora + j.vermelhosCasa + j.vermelhosFora), mediaLiga);
  const topo = Math.ceil(maiorValor / 2) * 2;
  const espaco = larguraUtil / jogos.length;
  const larguraBarra = Math.min(28, espaco * 0.6);

  function y(valor) {
    return MARGEM.topo + alturaUtil - (valor / topo) * alturaUtil;
  }

  function centro(index) {
    return MARGEM.esquerda + espaco * index + espaco / 2;
  }

  const marcas = [];
  for (let v = 0; v <= topo; v += topo > 10 ? 4 : 2) {
    marcas.push(v);
  }

  const jogo = hover !== null ? jogos[hover] : null;

  function ladoDaDica() {
    return centro(hover) / LARGURA > 0.6 ? "esquerda" : "";
  }

  return (
    <div className="grafico-cartoes">
      <div className="grafico-cartoes-area" onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${LARGURA} ${ALTURA}`} role="img" aria-label="Cartões em cada jogo apitado">
          {marcas.map((v) => (
            <g key={v}>
              <line x1={MARGEM.esquerda} x2={LARGURA - MARGEM.direita} y1={y(v)} y2={y(v)} className="grafico-cartoes-grade" />
              <text x={MARGEM.esquerda - 8} y={y(v) + 4} textAnchor="end" className="grafico-cartoes-eixo">
                {v}
              </text>
            </g>
          ))}

          {jogos.map((j, i) => {
            const amarelos = j.amarelosCasa + j.amarelosFora;
            const vermelhos = j.vermelhosCasa + j.vermelhosFora;
            const x = centro(i) - larguraBarra / 2;
            const opacidade = hover === null || hover === i ? 1 : 0.45;
            return (
              <g key={j.idJogo} opacity={opacidade}>
                {amarelos > 0 && (
                  <rect x={x} y={y(amarelos)} width={larguraBarra} height={y(0) - y(amarelos)} rx="2" fill={COR_AMARELO} />
                )}
                {vermelhos > 0 && (
                  <rect
                    x={x}
                    y={y(amarelos + vermelhos)}
                    width={larguraBarra}
                    height={y(amarelos) - y(amarelos + vermelhos) - 2}
                    rx="2"
                    fill={COR_VERMELHO}
                  />
                )}
              </g>
            );
          })}

          <line
            x1={MARGEM.esquerda}
            x2={LARGURA - MARGEM.direita}
            y1={y(mediaLiga)}
            y2={y(mediaLiga)}
            className="grafico-cartoes-media"
          />

          {jogos.map((j, i) =>
            i % 5 === 0 || i === jogos.length - 1 ? (
              <text key={j.idJogo} x={centro(i)} y={ALTURA - 8} textAnchor="middle" className="grafico-cartoes-eixo">
                {i + 1}
              </text>
            ) : null
          )}

          {jogos.map((j, i) => (
            <rect
              key={j.idJogo}
              x={MARGEM.esquerda + espaco * i}
              y={0}
              width={espaco}
              height={ALTURA}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
            />
          ))}
        </svg>

        {jogo && (
          <div
            className={`grafico-cartoes-dica ${ladoDaDica()}`}
            style={{ left: `${(centro(hover) / LARGURA) * 100}%`, top: `${(MARGEM.topo / ALTURA) * 100}%` }}
          >
            <strong>
              {jogo.timeCasa} {jogo.golsCasa} x {jogo.golsFora} {jogo.timeFora}
            </strong>
            <span>
              Jogo {hover + 1} · Rodada {jogo.rodada}
            </span>
            <span>
              {plural(jogo.amarelosCasa + jogo.amarelosFora, "amarelo", "amarelos")} ·{" "}
              {plural(jogo.vermelhosCasa + jogo.vermelhosFora, "vermelho", "vermelhos")}
            </span>
          </div>
        )}
      </div>

      <div className="grafico-cartoes-legenda">
        <span>
          <i style={{ background: COR_AMARELO }} /> Amarelos
        </span>
        <span>
          <i style={{ background: COR_VERMELHO }} /> Vermelhos
        </span>
        <span>
          <i className="tracejado" /> Média da liga ({mediaLiga.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} por jogo)
        </span>
      </div>
    </div>
  );
}

export default GraficoCartoes;