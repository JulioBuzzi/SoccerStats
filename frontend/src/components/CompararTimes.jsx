import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { buscarComparativoTimes } from "../services/api";
import { GRUPOS, valorDaMetrica, temDado, formatarValor } from "../utils/metricasTimes";
import { coresDoConfronto } from "../utils/coresTimes";
import Escudo from "./Escudo";
import Alternador from "./Alternador";
import Carregando from "./Carregando";
import "./CompararTimes.css";

const RECORTES = [
  { chave: "geral", nome: "Geral" },
  { chave: "casa", nome: "Em casa" },
  { chave: "fora", nome: "Fora" },
];

// Valores de dinheiro grandes ficam curtos pra caber na coluna (R$ 65,0 mi)
function formatarCurto(valor, formato) {
  if (formato === "moedaInteira" && Math.abs(valor) >= 1000000) {
    return `R$ ${(valor / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
  }
  if (formato === "moedaInteira" && Math.abs(valor) >= 1000) {
    return `R$ ${(valor / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 0 })} mil`;
  }
  return formatarValor(valor, formato);
}

// Diz quem levou a melhor numa métrica: "a", "b" ou null (empate, neutra ou sem dado)
function quemVence(metrica, valorA, valorB) {
  if (metrica.maiorMelhor === null || valorA === valorB) return null;
  const aMaior = valorA > valorB;
  return aMaior === metrica.maiorMelhor ? "a" : "b";
}

function LinhaComparacao({ metrica, timeA, timeB, recorte, corA, corB }) {
  const valorA = valorDaMetrica(timeA, metrica, recorte);
  const valorB = valorDaMetrica(timeB, metrica, recorte);
  const temA = temDado(valorA, metrica);
  const temB = temDado(valorB, metrica);
  const vencedor = temA && temB ? quemVence(metrica, valorA, valorB) : null;

  // barras espelhadas: cada lado mostra o tamanho do número em relação ao maior dos dois
  const maior = Math.max(Math.abs(valorA || 0), Math.abs(valorB || 0)) || 1;
  const larguraA = temA ? (Math.abs(valorA) / maior) * 100 : 0;
  const larguraB = temB ? (Math.abs(valorB) / maior) * 100 : 0;

  return (
    <div className="cmp-linha">
      <span className={`cmp-valor ${vencedor === "a" ? "vence" : ""}`}>
        {temA ? formatarCurto(valorA, metrica.formato) : "–"}
      </span>
      <div className="cmp-meio">
        <span className="cmp-nome" title={metrica.descricao || ""}>
          {metrica.nome}
        </span>
        <div className="cmp-barras">
          <div className="cmp-lado esquerdo">
            <div style={{ width: `${larguraA}%`, backgroundColor: corA, opacity: vencedor === "b" ? 0.45 : 1 }} />
          </div>
          <div className="cmp-lado">
            <div style={{ width: `${larguraB}%`, backgroundColor: corB, opacity: vencedor === "a" ? 0.45 : 1 }} />
          </div>
        </div>
      </div>
      <span className={`cmp-valor direita ${vencedor === "b" ? "vence" : ""}`}>
        {temB ? formatarCurto(valorB, metrica.formato) : "–"}
      </span>
    </div>
  );
}

function SeletorTime({ times, valor, aoMudar, outro }) {
  return (
    <select className="cmp-select" value={valor} onChange={(e) => aoMudar(e.target.value)}>
      {times.map((t) => (
        <option key={t.slug} value={t.slug} disabled={t.slug === outro}>
          {t.nome}
        </option>
      ))}
    </select>
  );
}

// Aba "Comparar" da página de times: dois times lado a lado em todas as métricas
function CompararTimes({ temporada }) {
  const [times, setTimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recorte, setRecorte] = useState("geral");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setLoading(true);
    setError(null);
    buscarComparativoTimes(temporada)
      .then((dados) => setTimes(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  if (times.length < 2) {
    return <p>Precisa de pelo menos dois times com jogos nessa temporada.</p>;
  }

  // os times escolhidos ficam no endereço (?a=flamengo&b=palmeiras); sem nada, pega os dois primeiros
  const timeA = times.find((t) => t.slug === searchParams.get("a")) || times[0];
  const timeB = times.find((t) => t.slug === searchParams.get("b") && t.slug !== timeA.slug) || times.find((t) => t.slug !== timeA.slug);
  const { corCasa: corA, corFora: corB } = coresDoConfronto(timeA.nome, timeB.nome);

  function escolher(lado, slug) {
    const novos = new URLSearchParams(searchParams);
    novos.set("a", lado === "a" ? slug : timeA.slug);
    novos.set("b", lado === "b" ? slug : timeB.slug);
    setSearchParams(novos);
  }

  // placar de "quem é melhor em mais coisas"
  let vantagensA = 0;
  let vantagensB = 0;
  for (const grupo of GRUPOS) {
    for (const m of grupo.metricas) {
      const va = valorDaMetrica(timeA, m, recorte);
      const vb = valorDaMetrica(timeB, m, recorte);
      if (!temDado(va, m) || !temDado(vb, m)) continue;
      const v = quemVence(m, va, vb);
      if (v === "a") vantagensA++;
      if (v === "b") vantagensB++;
    }
  }

  return (
    <div className="comparar">
      <section className="cmp-topo">
        <div className="cmp-time">
          <Escudo time={timeA.nome} tamanho={56} />
          <SeletorTime times={times} valor={timeA.slug} outro={timeB.slug} aoMudar={(s) => escolher("a", s)} />
          <span className="cmp-posicao">
            {timeA.posicao}º · {timeA.geral.pontos} pts
          </span>
        </div>

        <div className="cmp-placar">
          <span style={{ color: corA }}>{vantagensA}</span>
          <small>x</small>
          <span style={{ color: corB }}>{vantagensB}</span>
          <p>estatísticas em que cada um é melhor</p>
        </div>

        <div className="cmp-time">
          <Escudo time={timeB.nome} tamanho={56} />
          <SeletorTime times={times} valor={timeB.slug} outro={timeA.slug} aoMudar={(s) => escolher("b", s)} />
          <span className="cmp-posicao">
            {timeB.posicao}º · {timeB.geral.pontos} pts
          </span>
        </div>
      </section>

      <div className="linha-filtros">
        <Alternador opcoes={RECORTES} valor={recorte} aoMudar={setRecorte} />
      </div>

      <div className="cmp-grupos">
        {GRUPOS.map((grupo) => (
          <section key={grupo.nome} className="cmp-card">
            <h2 className="cmp-grupo-titulo">{grupo.nome}</h2>
            {grupo.metricas.map((m) => (
              <LinhaComparacao
                key={m.chave}
                metrica={m}
                timeA={timeA}
                timeB={timeB}
                recorte={recorte}
                corA={corA}
                corB={corB}
              />
            ))}
          </section>
        ))}
      </div>

      <p className="cmp-links">
        Ver a página completa: <Link to={`/times/${timeA.slug}?temporada=${temporada}`}>{timeA.nome}</Link> ·{" "}
        <Link to={`/times/${timeB.slug}?temporada=${temporada}`}>{timeB.nome}</Link>
      </p>
    </div>
  );
}

export default CompararTimes;