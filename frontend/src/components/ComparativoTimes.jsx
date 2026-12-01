import { useState, useEffect } from "react";
import { Link } from "react-router";
import { buscarComparativoTimes } from "../services/api";
import { GRUPOS, valorDaMetrica, temDado, formatarValor } from "../utils/metricasTimes";
import Escudo from "./Escudo";
import Carregando from "./Carregando";
import "./ComparativoTimes.css";

const RECORTES = [
  { chave: "geral", nome: "Geral" },
  { chave: "casa", nome: "Em casa" },
  { chave: "fora", nome: "Fora" },
];

function media(valores) {
  if (valores.length === 0) return 0;
  return valores.reduce((soma, v) => soma + v, 0) / valores.length;
}

// Ordena os times pela métrica: melhores primeiro (ou maiores primeiro, se for neutra).
// Times sem dado vão pro fim.
function ordenar(times, metrica, recorte, invertido) {
  const menorPrimeiro = metrica.maiorMelhor === false;
  return [...times].sort((a, b) => {
    const va = valorDaMetrica(a, metrica, recorte);
    const vb = valorDaMetrica(b, metrica, recorte);
    const aTem = temDado(va, metrica);
    const bTem = temDado(vb, metrica);
    if (aTem !== bTem) return aTem ? -1 : 1;
    const diferenca = menorPrimeiro ? va - vb : vb - va;
    return invertido ? -diferenca : diferenca;
  });
}

function Ranking({ times, metrica, recorte, invertido, temporada }) {
  const ordenados = ordenar(times, metrica, recorte, invertido);
  const valores = times.map((t) => valorDaMetrica(t, metrica, recorte)).filter((v) => temDado(v, metrica));
  const mediaTimes = media(valores);

  // escala das barras: sempre inclui o zero, pra funcionar com número negativo (saldo, gols − xG)
  const menor = Math.min(0, ...valores);
  const maior = Math.max(0, ...valores);
  const faixa = maior - menor || 1;
  const posicao = (v) => ((v - menor) / faixa) * 100;

  let lugar = 0;

  return (
    <div className="comp-ranking">
      <div className="comp-ranking-legenda">
        <span className="comp-legenda-barra" /> {metrica.nome}
        <span className="comp-legenda-media" /> Média dos times: <strong>{formatarValor(mediaTimes, metrica.formato)}</strong>
      </div>

      {ordenados.map((time) => {
        const valor = valorDaMetrica(time, metrica, recorte);
        const tem = temDado(valor, metrica);
        if (tem) lugar++;
        const inicio = Math.min(posicao(0), posicao(valor));
        const largura = Math.abs(posicao(valor) - posicao(0));

        return (
          <div key={time.nome} className={`comp-linha ${tem ? "" : "sem-dado"}`}>
            <span className="comp-lugar">{tem ? `${lugar}º` : "–"}</span>
            <Link to={`/times/${time.slug}?temporada=${temporada}`} className="comp-time">
              <Escudo time={time.nome} tamanho={22} />
              <span>{time.nome}</span>
            </Link>
            <div className="comp-trilho">
              {tem && <div className="comp-barra" style={{ left: `${inicio}%`, width: `${largura}%` }} />}
              {valores.length > 0 && <div className="comp-media" style={{ left: `${posicao(mediaTimes)}%` }} />}
            </div>
            <span className="comp-valor">{tem ? formatarValor(valor, metrica.formato) : "Sem dados"}</span>
          </div>
        );
      })}
    </div>
  );
}

function Tabela({ times, grupo, recorte, temporada }) {
  const [ordem, setOrdem] = useState({ chave: grupo.metricas[0].chave, invertido: false });
  const metricaOrdem = grupo.metricas.find((m) => m.chave === ordem.chave) || grupo.metricas[0];
  const ordenados = ordenar(times, metricaOrdem, recorte, ordem.invertido);

  // o melhor valor de cada coluna fica em destaque
  const melhores = {};
  for (const m of grupo.metricas) {
    if (m.maiorMelhor === null) continue;
    const valores = times.map((t) => valorDaMetrica(t, m, recorte)).filter((v) => temDado(v, m));
    if (valores.length > 0) melhores[m.chave] = m.maiorMelhor ? Math.max(...valores) : Math.min(...valores);
  }

  function clicar(chave) {
    setOrdem(ordem.chave === chave ? { chave, invertido: !ordem.invertido } : { chave, invertido: false });
  }

  return (
    <div className="comp-tabela-caixa">
      <table className="comp-tabela">
        <thead>
          <tr>
            <th className="comp-col-time">Time</th>
            {grupo.metricas.map((m) => (
              <th key={m.chave} title={m.descricao || m.nome}>
                <button onClick={() => clicar(m.chave)}>
                  {m.nome}
                  {ordem.chave === m.chave && (ordem.invertido ? " ▲" : " ▼")}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordenados.map((time) => (
            <tr key={time.nome}>
              <td className="comp-col-time">
                <Link to={`/times/${time.slug}?temporada=${temporada}`} className="comp-time">
                  <Escudo time={time.nome} tamanho={20} />
                  <span>{time.nome}</span>
                </Link>
              </td>
              {grupo.metricas.map((m) => {
                const valor = valorDaMetrica(time, m, recorte);
                const tem = temDado(valor, m);
                const destaque = tem && melhores[m.chave] === valor;
                return (
                  <td key={m.chave} className={destaque ? "comp-melhor" : ""}>
                    {tem ? formatarValor(valor, m.formato) : "–"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ComparativoTimes({ temporada }) {
  const [times, setTimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [visao, setVisao] = useState("ranking");
  const [grupoAtual, setGrupoAtual] = useState(GRUPOS[0].nome);
  const [chaveMetrica, setChaveMetrica] = useState(GRUPOS[0].metricas[0].chave);
  const [recorte, setRecorte] = useState("geral");
  const [invertido, setInvertido] = useState(false);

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

  const grupo = GRUPOS.find((g) => g.nome === grupoAtual);
  const metrica = grupo.metricas.find((m) => m.chave === chaveMetrica) || grupo.metricas[0];
  const ehTorcida = grupo.nome === "Torcida";

  function escolherGrupo(nome) {
    const novo = GRUPOS.find((g) => g.nome === nome);
    setGrupoAtual(nome);
    setChaveMetrica(novo.metricas[0].chave);
    setInvertido(false);
  }

  function escolherMetrica(chave) {
    setChaveMetrica(chave);
    setInvertido(false);
  }

  return (
    <div className="comparativo">
      <div className="comp-controles">
        <div className="comp-chips">
          {GRUPOS.map((g) => (
            <button
              key={g.nome}
              className={`comp-chip ${g.nome === grupoAtual ? "ativo" : ""}`}
              onClick={() => escolherGrupo(g.nome)}
            >
              {g.nome}
            </button>
          ))}
        </div>

        <div className="comp-opcoes">
          <div className="comp-alternar">
            <button className={visao === "ranking" ? "ativo" : ""} onClick={() => setVisao("ranking")}>
              Ranking
            </button>
            <button className={visao === "tabela" ? "ativo" : ""} onClick={() => setVisao("tabela")}>
              Tabela
            </button>
          </div>

          {ehTorcida ? (
            <span className="comp-nota">Só jogos em casa</span>
          ) : (
            <div className="comp-alternar">
              {RECORTES.map((r) => (
                <button key={r.chave} className={recorte === r.chave ? "ativo" : ""} onClick={() => setRecorte(r.chave)}>
                  {r.nome}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {visao === "ranking" ? (
        <section className="comp-card">
          <div className="comp-metricas">
            {grupo.metricas.map((m) => (
              <button
                key={m.chave}
                className={`comp-metrica ${m.chave === metrica.chave ? "ativo" : ""}`}
                onClick={() => escolherMetrica(m.chave)}
              >
                {m.nome}
              </button>
            ))}
          </div>

          <div className="comp-titulo">
            <div>
              <h2>{metrica.nome}</h2>
              {metrica.descricao && <p>{metrica.descricao}</p>}
            </div>
            <button className="comp-inverter" onClick={() => setInvertido(!invertido)}>
              ⇅ Inverter ordem
            </button>
          </div>

          <Ranking times={times} metrica={metrica} recorte={recorte} invertido={invertido} temporada={temporada} />
        </section>
      ) : (
        <section className="comp-card">
          <p className="comp-nota-tabela">
            Clica no nome de uma coluna pra ordenar. Em verde, o melhor valor de cada coluna.
          </p>
          <Tabela key={grupo.nome} times={times} grupo={grupo} recorte={recorte} temporada={temporada} />
        </section>
      )}
    </div>
  );
}

export default ComparativoTimes;