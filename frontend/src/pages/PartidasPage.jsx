import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { buscarPartidas, buscarPrevisoes } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import PartidaCard from "../components/PartidaCard";
import Carregando from "../components/Carregando";
import { calcularRodadaAtual } from "../utils/rodadas";
import SeletorTemporada from "../components/SeletorTemporada";
import "./PartidasPage.css";

function PartidasPage() {
  const [temporada, setTemporada] = useTemporadaDaPagina();
  const [partidas, setPartidas] = useState([]);
  const [previsoes, setPrevisoes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setLoading(true);
    // as previsões são um extra: se der erro nelas, a lista aparece do mesmo jeito
    Promise.all([buscarPartidas(temporada), buscarPrevisoes(temporada).catch(() => ({}))])
      .then(([dados, previsoesDaTemporada]) => {
        setPartidas(dados);
        setPrevisoes(previsoesDaTemporada);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  if (partidas.length === 0) {
    return (
      <div>
        <div className="pagina-topo">
          <h1>Partidas</h1>
          <SeletorTemporada valor={temporada} aoMudar={setTemporada} />
        </div>
        <p>Ainda não tem jogos cadastrados nessa temporada.</p>
      </div>
    );
  }

  const rodadas = partidas.map((p) => p.rodada);
  const primeiraRodada = Math.min(...rodadas);
  const ultimaRodada = Math.max(...rodadas);

  // sem rodada no endereço, abre na rodada atual (mesma regra do chip do header)
  const rodadaPadrao = calcularRodadaAtual(partidas).rodada;

  const rodadaDaUrl = Number(searchParams.get("rodada"));
  const rodadaAtual = rodadas.includes(rodadaDaUrl) ? rodadaDaUrl : rodadaPadrao;

  const partidasDaRodada = partidas
    .filter((p) => p.rodada === rodadaAtual)
    .sort((a, b) => a.data.localeCompare(b.data));

  const jogosRealizados = partidasDaRodada.filter((p) => p.realizada).length;

  function irParaRodada(rodada) {
    setSearchParams({ temporada: temporada, rodada: rodada });
  }

  return (
    <div>
      <div className="pagina-topo">
        <h1>Partidas</h1>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} />
      </div>

      <div className="seletor-rodada">
        <button onClick={() => irParaRodada(rodadaAtual - 1)} disabled={rodadaAtual <= primeiraRodada}>
          ‹
        </button>
        <span>Rodada {rodadaAtual}</span>
        <button onClick={() => irParaRodada(rodadaAtual + 1)} disabled={rodadaAtual >= ultimaRodada}>
          ›
        </button>
      </div>

      <p className="rodada-status">
        {jogosRealizados === partidasDaRodada.length
          ? "Rodada encerrada"
          : jogosRealizados === 0
            ? "Rodada ainda não começou"
            : `${jogosRealizados} de ${partidasDaRodada.length} jogos realizados`}
      </p>

      <div className="lista-partidas">
        {partidasDaRodada.map((partida) => (
          <PartidaCard key={partida.idJogo} partida={partida} previsao={previsoes[partida.idJogo]} />
        ))}
      </div>
    </div>
  );
}

export default PartidasPage;