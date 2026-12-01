import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { buscarClassificacao } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import SeletorTemporada from "../components/SeletorTemporada";
import { gerarSlug } from "../utils/formatadores";
import { corPrincipal } from "../utils/coresTimes";
import Escudo from "../components/Escudo";
import UltimosResultados from "../components/UltimosResultados";
import ComparativoTimes from "../components/ComparativoTimes";
import CompararTimes from "../components/CompararTimes";
import Carregando from "../components/Carregando";
import "./TimesPage.css";

function TimesPage() {
  const [temporada, setTemporada] = useTemporadaDaPagina(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const ABAS = ["times", "comparativo", "comparar"];
  const aba = ABAS.includes(searchParams.get("aba")) ? searchParams.get("aba") : "times";
  const [times, setTimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    buscarClassificacao(temporada)
      .then((dados) => setTimes(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [temporada]);

  function trocarAba(nova) {
    const novos = new URLSearchParams(searchParams);
    if (nova === "times") {
      novos.delete("aba");
    } else {
      novos.set("aba", nova);
    }
    setSearchParams(novos);
  }

  function conteudo() {
    if (aba === "comparativo") {
      return <ComparativoTimes temporada={temporada} />;
    }
    if (aba === "comparar") {
      return <CompararTimes temporada={temporada} />;
    }
    if (loading) {
      return <Carregando />;
    }
    if (error) {
      return <p>Erro: {error}</p>;
    }
    return (
      <>
        <p className="times-subtitulo">Clica em um time pra ver todas as estatísticas dele.</p>

        <div className="times-grid">
          {times.map((time, index) => {
            const cor = corPrincipal(time.time);
            return (
              <Link
                key={time.time}
                to={`/times/${gerarSlug(time.time)}?temporada=${temporada}`}
                className="time-card"
                style={{ borderTopColor: cor }}
              >
                <div className="time-card-topo">
                  <Escudo time={time.time} tamanho={44} />
                  <div>
                    <span className="time-card-nome">{time.time}</span>
                    <span className="time-card-posicao">
                      {index + 1}º {temporada === "todas" ? "no geral" : "lugar"} · {time.pontos} pts
                    </span>
                  </div>
                </div>

                <div className="time-card-numeros">
                  <div>
                    <strong>{time.vitorias}-{time.empates}-{time.derrotas}</strong>
                    <span>V-E-D</span>
                  </div>
                  <div>
                    <strong>{time.saldo > 0 ? `+${time.saldo}` : time.saldo}</strong>
                    <span>Saldo</span>
                  </div>
                  <div>
                    <strong>{time.aproveitamento.toFixed(0)}%</strong>
                    <span>Aprov.</span>
                  </div>
                </div>

                <UltimosResultados resultados={time.ultimos5} />
              </Link>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <div>
      <div className="pagina-topo">
        <h1>Times</h1>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
      </div>

      <div className="times-abas">
        <button className={aba === "times" ? "ativo" : ""} onClick={() => trocarAba("times")}>
          Times
        </button>
        <button className={aba === "comparativo" ? "ativo" : ""} onClick={() => trocarAba("comparativo")}>
          Comparativo
        </button>
        <button className={aba === "comparar" ? "ativo" : ""} onClick={() => trocarAba("comparar")}>
          Comparar
        </button>
      </div>

      {conteudo()}
    </div>
  );
}

export default TimesPage;