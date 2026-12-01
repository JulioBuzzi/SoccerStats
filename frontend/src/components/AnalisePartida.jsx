import { useEffect, useState } from "react";
import { Link } from "react-router";
import { buscarAnalise } from "../services/api";
import { formatarData } from "../utils/formatadores";
import Escudo from "./Escudo";
import PrevisaoBarra from "./PrevisaoBarra";
import "./AnalisePartida.css";

function numero(valor, casas = 1) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function Previsao({ previsao, timeCasa, timeFora }) {
  return (
    <section className="detalhe-card analise-card">
      <h2>Previsão</h2>
      <PrevisaoBarra previsao={previsao} timeCasa={timeCasa} timeFora={timeFora} />

      <div className="analise-numeros">
        <div>
          <span>Gols esperados</span>
          <strong>
            {numero(previsao.golsEsperadosCasa)} x {numero(previsao.golsEsperadosFora)}
          </strong>
        </div>
        <div>
          <span>Placar mais provável</span>
          <strong>
            {previsao.placarProvavelCasa} x {previsao.placarProvavelFora}
            <small> ({numero(previsao.chancePlacarProvavel, 0)}%)</small>
          </strong>
        </div>
      </div>

      <p className="analise-nota">
        Estimativa feita com o xG médio da temporada: o ataque do {timeCasa} jogando em casa contra a defesa do{" "}
        {timeFora} jogando fora, e vice-versa. Não leva em conta desfalques nem momento.
      </p>
    </section>
  );
}

function Confronto({ confronto, idAtual }) {
  const { timeA, timeB } = confronto;

  if (confronto.totalJogos === 0) {
    return (
      <section className="detalhe-card analise-card">
        <h2>Confronto direto</h2>
        <p className="analise-vazio">Ainda não tem outro jogo entre {timeA} e {timeB} na planilha.</p>
      </section>
    );
  }

  return (
    <section className="detalhe-card analise-card">
      <h2>Confronto direto</h2>

      <div className="analise-retrospecto">
        <div className="analise-lado">
          <Escudo time={timeA} tamanho={36} />
          <strong>{confronto.vitoriasA}</strong>
          <span>vitórias</span>
        </div>
        <div className="analise-lado">
          <strong>{confronto.empates}</strong>
          <span>empates</span>
        </div>
        <div className="analise-lado">
          <Escudo time={timeB} tamanho={36} />
          <strong>{confronto.vitoriasB}</strong>
          <span>vitórias</span>
        </div>
      </div>

      <p className="analise-gols">
        {confronto.totalJogos} {confronto.totalJogos === 1 ? "jogo" : "jogos"} · Gols: {timeA} {confronto.golsA} x{" "}
        {confronto.golsB} {timeB}
      </p>

      <div className="analise-jogos">
        {confronto.jogos.map((jogo) => {
          // sempre mostra o time A na esquerda e o B na direita (igual ao topo do card),
          // mesmo quando o jogo foi na casa do B; o estádio fica na direita
          const aEmCasa = jogo.timeCasa === timeA;
          const golsA = aEmCasa ? jogo.golsCasa : jogo.golsFora;
          const golsB = aEmCasa ? jogo.golsFora : jogo.golsCasa;

          return (
            <Link
              key={jogo.idJogo}
              to={`/partida/${jogo.idJogo}`}
              className={`analise-jogo ${jogo.idJogo === idAtual ? "atual" : ""}`}
            >
              <span className="analise-jogo-data">
                {formatarData(jogo.data)} · R{jogo.rodada}
              </span>
              <span className="analise-jogo-time casa">{timeA}</span>
              <span className="analise-jogo-placar">
                {golsA} x {golsB}
              </span>
              <span className="analise-jogo-time">{timeB}</span>
              <span className="analise-jogo-estadio">{jogo.estadio}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// Fica na página da partida: previsão (se o jogo ainda não aconteceu) e confronto direto
function AnalisePartida({ partida }) {
  const [analise, setAnalise] = useState(null);

  useEffect(() => {
    setAnalise(null);
    buscarAnalise(partida.idJogo)
      .then((dados) => setAnalise(dados))
      .catch(() => setAnalise(null));
  }, [partida.idJogo]);

  if (!analise) {
    return null;
  }

  return (
    <div className="analise">
      {analise.previsao && <Previsao previsao={analise.previsao} timeCasa={partida.timeCasa} timeFora={partida.timeFora} />}
      <Confronto confronto={analise.confronto} idAtual={partida.idJogo} />
    </div>
  );
}

export default AnalisePartida;