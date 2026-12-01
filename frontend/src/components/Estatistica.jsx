import "./Estatistica.css";

// Uma linha de estatística com comparação visual com a média da liga.
//   nome, valor e liga: textos já formatados (o que aparece escrito)
//   v e l: os números de verdade (do time/árbitro/estádio e da liga), pra desenhar a barra
//   melhor: "maior" (quanto maior, melhor), "menor" (quanto menor, melhor) ou vazio (neutro)
//   modo: "qualidade" (padrão, cor diz se é bom ou ruim) ou "posicao" (cor diz se está
//         acima, na média ou abaixo da liga: verde, amarelo e vermelho)
// Sem v e l, a linha aparece só com o texto, do jeito antigo.

const MARGEM_NA_MEDIA = 3; // até 3% de diferença conta como "na média"

function comparar(v, l, melhor, modo) {
  const diferenca = ((v - l) / l) * 100;
  if (Math.abs(diferenca) < MARGEM_NA_MEDIA) {
    return { classe: modo === "posicao" ? "media-amarelo" : "na-media", texto: "na média" };
  }

  const acima = diferenca > 0;
  const texto = `${acima ? "▲" : "▼"} ${Math.round(Math.abs(diferenca))}% ${acima ? "acima" : "abaixo"}`;

  if (modo === "posicao") return { classe: acima ? "bom" : "ruim", texto };

  if (!melhor) return { classe: "neutro", texto };
  const bom = (melhor === "maior") === acima;
  return { classe: bom ? "bom" : "ruim", texto };
}

function Estatistica({ nome, valor, liga, v, l, melhor, modo = "qualidade" }) {
  const temBarra = typeof v === "number" && typeof l === "number" && v >= 0 && l > 0;

  if (!temBarra) {
    return (
      <div className="stat">
        <div className="stat-topo">
          <span className="stat-nome">{nome}</span>
          <span className="stat-valor">{valor}</span>
        </div>
        {liga !== undefined && <span className="stat-liga">Média da Liga: {liga}</span>}
      </div>
    );
  }

  const { classe, texto } = comparar(v, l, melhor, modo);
  // a escala vai até 25% além do maior dos dois, pra barra nunca encostar no fim
  const maximo = Math.max(v, l) * 1.25;

  return (
    <div className="stat">
      <div className="stat-topo">
        <span className="stat-nome">{nome}</span>
        <span className="stat-valor">{valor}</span>
      </div>

      <div className="stat-barra" aria-hidden="true">
        <div className={`stat-barra-valor ${classe}`} style={{ width: `${(v / maximo) * 100}%` }} />
        <div className="stat-barra-liga" style={{ left: `${(l / maximo) * 100}%` }} />
      </div>

      <div className="stat-rodape">
        <span className="stat-liga">Média da Liga: {liga}</span>
        <span className={`stat-chip ${classe}`}>{texto}</span>
      </div>
    </div>
  );
}

export default Estatistica;

// Legenda das cores, pra colocar uma vez no topo da página
export function LegendaEstatistica({ modo = "qualidade" }) {
  if (modo === "posicao") {
    return (
      <div className="stat-legenda">
        <span>
          <i className="stat-legenda-liga" /> média da liga
        </span>
        <span>
          <i className="bom" /> acima da média
        </span>
        <span>
          <i className="media-amarelo" /> na média
        </span>
        <span>
          <i className="ruim" /> abaixo da média
        </span>
      </div>
    );
  }

  return (
    <div className="stat-legenda">
      <span>
        <i className="stat-legenda-liga" /> média da liga
      </span>
      <span>
        <i className="bom" /> melhor que a média
      </span>
      <span>
        <i className="ruim" /> pior que a média
      </span>
      <span>
        <i className="na-media" /> na média
      </span>
      <span>
        <i className="neutro" /> sem lado bom ou ruim
      </span>
    </div>
  );
}