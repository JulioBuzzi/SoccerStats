import { useState, useEffect } from "react";
import { Activity, Clock, House, MapPin, Medal, Shirt, Square, Timer, Trophy } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router";
import { buscarArbitro } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import SeletorTemporada from "../components/SeletorTemporada";
import FotoArbitro from "../components/FotoArbitro";
import { formatarData, gerarSlug } from "../utils/formatadores";
import Escudo from "../components/Escudo";
import GraficoCartoes from "../components/GraficoCartoes";
import Carregando from "../components/Carregando";
import Estatistica, { LegendaEstatistica } from "../components/Estatistica";
import "./ArbitroDetalhePage.css";

function numero(valor, casas = 1) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function duracao(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = Math.round(segundos % 60);
  return `${minutos}min ${String(resto).padStart(2, "0")}s`;
}

function Cartoes({ amarelos, vermelhos }) {
  return (
    <span className="arb-cartoes">
      <span className="arb-cartao amarelo" aria-label={`${amarelos} amarelos`}>
        {amarelos}
      </span>
      {vermelhos > 0 && (
        <span className="arb-cartao vermelho" aria-label={`${vermelhos} vermelhos`}>
          {vermelhos}
        </span>
      )}
    </span>
  );
}

function ArbitroDetalhePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [temporada, setTemporada] = useTemporadaDaPagina(true);
  const [arbitro, setArbitro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    buscarArbitro(slug, temporada)
      .then((dados) => setArbitro(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [slug, temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  const e = arbitro.estatisticas;
  const liga = arbitro.mediaLiga;
  const jogos = arbitro.jogos;
  const primeiro = jogos[0];
  const ultimo = jogos[jogos.length - 1];
  const jogosRecentes = [...jogos].reverse();
  const diferencaCartoes = e.mediaCartoesFora - e.mediaCartoesCasa;

  function textoRanking() {
    if (arbitro.posicaoRankingCartoes === 0) {
      return `Apitou menos de ${arbitro.minimoJogosRanking} jogos, fica fora do ranking`;
    }
    return `${arbitro.posicaoRankingCartoes}º que mais dá cartões por jogo, entre ${arbitro.totalArbitrosRanking} árbitros`;
  }

  function textoJogo(jogo) {
    return `${jogo.timeCasa} ${jogo.golsCasa} x ${jogo.golsFora} ${jogo.timeFora}`;
  }

  return (
    <div className="arb-detalhe">
      <div className="pagina-topo">
        <button className="arb-voltar" onClick={() => navigate(-1)}>
          ‹ Voltar
        </button>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
      </div>

      <section className="arb-hero">
        <FotoArbitro key={arbitro.nome} nome={arbitro.nome} />
        <div className="arb-hero-info">
          <h1>{arbitro.nome}</h1>
          <p>
            {e.jogos} {e.jogos === 1 ? "jogo apitado" : "jogos apitados"} · de {formatarData(primeiro.data)} a{" "}
            {formatarData(ultimo.data)}
          </p>
          <span className="arb-ranking">{textoRanking()}</span>
        </div>
      </section>

      <section className="arb-kpis">
        <div className="arb-kpi">
          <span>Jogos</span>
          <strong>{e.jogos}</strong>
        </div>
        <div className="arb-kpi">
          <span>Cartões por jogo</span>
          <strong>{numero(e.mediaCartoes, 2)}</strong>
        </div>
        <div className="arb-kpi">
          <span>Amarelos por jogo</span>
          <strong>{numero(e.mediaAmarelos, 2)}</strong>
        </div>
        <div className="arb-kpi">
          <span>Vermelhos</span>
          <strong>{e.vermelhos}</strong>
        </div>
        <div className="arb-kpi">
          <span>Bola rolando</span>
          <strong>{numero(e.mediaPercentualBolaRolando)}%</strong>
        </div>
      </section>

      <LegendaEstatistica modo="posicao" />

      <div className="arb-grupos">
        <section className="arb-card">
          <h2 className="titulo-icone"><Square size={20} /> Disciplina</h2>
          <Estatistica modo="posicao" nome="Cartões por jogo" valor={numero(e.mediaCartoes, 2)} liga={numero(liga.mediaCartoes, 2)} v={e.mediaCartoes} l={liga.mediaCartoes} />
          <Estatistica modo="posicao" nome="Amarelos por jogo" valor={numero(e.mediaAmarelos, 2)} liga={numero(liga.mediaAmarelos, 2)} v={e.mediaAmarelos} l={liga.mediaAmarelos} />
          <Estatistica modo="posicao" nome="Vermelhos por jogo" valor={numero(e.mediaVermelhos, 2)} liga={numero(liga.mediaVermelhos, 2)} v={e.mediaVermelhos} l={liga.mediaVermelhos} />
          <Estatistica modo="posicao"
            nome="Jogos com expulsão"
            valor={`${e.jogosComVermelho} (${numero(e.percentualJogosComVermelho, 0)}%)`}
            liga={`${numero(liga.percentualJogosComVermelho, 0)}%`}
            v={e.percentualJogosComVermelho}
            l={liga.percentualJogosComVermelho}
          />
          <Estatistica modo="posicao"
            nome="Jogos com 5 cartões ou mais"
            valor={`${numero(e.percentualMaisDe45Cartoes, 0)}%`}
            liga={`${numero(liga.percentualMaisDe45Cartoes, 0)}%`}
            v={e.percentualMaisDe45Cartoes}
            l={liga.percentualMaisDe45Cartoes}
          />
          <Estatistica modo="posicao" nome="Mais cartões num jogo" valor={e.maximoCartoes} liga={liga.maximoCartoes} v={e.maximoCartoes} l={liga.maximoCartoes} />
        </section>

        <section className="arb-card">
          <h2 className="titulo-icone"><Timer size={20} /> Ritmo do jogo</h2>
          <Estatistica modo="posicao"
            nome="Bola rolando"
            valor={`${numero(e.mediaPercentualBolaRolando)}%`}
            liga={`${numero(liga.mediaPercentualBolaRolando)}%`}
            v={e.mediaPercentualBolaRolando}
            l={liga.mediaPercentualBolaRolando}
          />
          <Estatistica modo="posicao"
            nome="Tempo de bola rolando"
            valor={duracao(e.mediaSegundosBolaRolando)}
            liga={duracao(liga.mediaSegundosBolaRolando)}
            v={e.mediaSegundosBolaRolando}
            l={liga.mediaSegundosBolaRolando}
          />
          <Estatistica modo="posicao"
            nome="Duração total do jogo"
            valor={duracao(e.mediaSegundosJogados)}
            liga={duracao(liga.mediaSegundosJogados)}
            v={e.mediaSegundosJogados}
            l={liga.mediaSegundosJogados}
          />
          <Estatistica modo="posicao"
            nome="Paralisações por jogo"
            valor={numero(e.mediaParalisacoes)}
            liga={numero(liga.mediaParalisacoes)}
            v={e.mediaParalisacoes}
            l={liga.mediaParalisacoes}
          />
          <Estatistica modo="posicao"
            nome="Acréscimos (além dos 90 min)"
            valor={duracao(e.mediaSegundosAcrescimo)}
            liga={duracao(liga.mediaSegundosAcrescimo)}
            v={e.mediaSegundosAcrescimo}
            l={liga.mediaSegundosAcrescimo}
          />
          <Estatistica modo="posicao"
            nome="Bola parada por paralisação"
            valor={`${numero(e.segundosPorParalisacao, 0)}s`}
            liga={`${numero(liga.segundosPorParalisacao, 0)}s`}
            v={e.segundosPorParalisacao}
            l={liga.segundosPorParalisacao}
          />
        </section>

        <section className="arb-card">
          <h2 className="titulo-icone"><Trophy size={20} /> Resultados e gols</h2>
          <Estatistica modo="posicao"
            nome="Vitória do mandante"
            valor={`${numero(e.percentualVitoriaMandante, 0)}%`}
            liga={`${numero(liga.percentualVitoriaMandante, 0)}%`}
            v={e.percentualVitoriaMandante}
            l={liga.percentualVitoriaMandante}
          />
          <Estatistica modo="posicao" nome="Empate" valor={`${numero(e.percentualEmpate, 0)}%`} liga={`${numero(liga.percentualEmpate, 0)}%`} v={e.percentualEmpate} l={liga.percentualEmpate} />
          <Estatistica modo="posicao"
            nome="Vitória do visitante"
            valor={`${numero(e.percentualVitoriaVisitante, 0)}%`}
            liga={`${numero(liga.percentualVitoriaVisitante, 0)}%`}
            v={e.percentualVitoriaVisitante}
            l={liga.percentualVitoriaVisitante}
          />
          <Estatistica modo="posicao" nome="Gols por jogo" valor={numero(e.mediaGols, 2)} liga={numero(liga.mediaGols, 2)} v={e.mediaGols} l={liga.mediaGols} />
          <Estatistica modo="posicao"
            nome="Mais de 2,5 gols"
            valor={`${numero(e.percentualMaisDe25Gols, 0)}%`}
            liga={`${numero(liga.percentualMaisDe25Gols, 0)}%`}
            v={e.percentualMaisDe25Gols}
            l={liga.percentualMaisDe25Gols}
          />
          <Estatistica modo="posicao"
            nome="Ambos marcam"
            valor={`${numero(e.percentualAmbosMarcam, 0)}%`}
            liga={`${numero(liga.percentualAmbosMarcam, 0)}%`}
            v={e.percentualAmbosMarcam}
            l={liga.percentualAmbosMarcam}
          />
          <Estatistica modo="posicao"
            nome="Jogos 0 x 0"
            valor={`${numero(e.percentualSemGols, 0)}%`}
            liga={`${numero(liga.percentualSemGols, 0)}%`}
            v={e.percentualSemGols}
            l={liga.percentualSemGols}
          />
        </section>

        <section className="arb-card">
          <h2 className="titulo-icone"><Activity size={20} /> Números dos jogos</h2>
          <Estatistica modo="posicao" nome="Gols do mandante por jogo" valor={numero(e.mediaGolsCasa, 2)} liga={numero(liga.mediaGolsCasa, 2)} v={e.mediaGolsCasa} l={liga.mediaGolsCasa} />
          <Estatistica modo="posicao" nome="Gols do visitante por jogo" valor={numero(e.mediaGolsFora, 2)} liga={numero(liga.mediaGolsFora, 2)} v={e.mediaGolsFora} l={liga.mediaGolsFora} />
          <Estatistica modo="posicao" nome="xG por jogo (os dois times)" valor={numero(e.mediaXg, 2)} liga={numero(liga.mediaXg, 2)} v={e.mediaXg} l={liga.mediaXg} />
          <Estatistica modo="posicao" nome="Finalizações por jogo" valor={numero(e.mediaChutes)} liga={numero(liga.mediaChutes)} v={e.mediaChutes} l={liga.mediaChutes} />
          <Estatistica modo="posicao" nome="Finalizações no gol por jogo" valor={numero(e.mediaChutesNoGol)} liga={numero(liga.mediaChutesNoGol)} v={e.mediaChutesNoGol} l={liga.mediaChutesNoGol} />
          <Estatistica modo="posicao" nome="Escanteios por jogo" valor={numero(e.mediaEscanteios)} liga={numero(liga.mediaEscanteios)} v={e.mediaEscanteios} l={liga.mediaEscanteios} />
          <Estatistica modo="posicao" nome="Mais gols num jogo" valor={e.maximoGols} liga={liga.maximoGols} v={e.maximoGols} l={liga.maximoGols} />
        </section>
      </div>

      <section className="arb-card">
        <h2 className="titulo-icone"><House size={20} /> Mandante x Visitante</h2>
        <table className="arb-tabela">
          <thead>
            <tr>
              <th></th>
              <th>Mandante</th>
              <th>Visitante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cartões por jogo</td>
              <td>{numero(e.mediaCartoesCasa, 2)}</td>
              <td>{numero(e.mediaCartoesFora, 2)}</td>
            </tr>
            <tr>
              <td>Amarelos por jogo</td>
              <td>{numero(e.mediaAmarelosCasa, 2)}</td>
              <td>{numero(e.mediaAmarelosFora, 2)}</td>
            </tr>
            <tr>
              <td>Vermelhos (total)</td>
              <td>{e.vermelhosCasa}</td>
              <td>{e.vermelhosFora}</td>
            </tr>
            <tr>
              <td>Vitórias</td>
              <td>{numero(e.percentualVitoriaMandante, 0)}%</td>
              <td>{numero(e.percentualVitoriaVisitante, 0)}%</td>
            </tr>
          </tbody>
        </table>
        <p className="arb-observacao">
          {Math.abs(diferencaCartoes) < 0.05
            ? "Com ele, mandante e visitante recebem praticamente a mesma quantidade de cartões."
            : `Com ele, o ${diferencaCartoes > 0 ? "visitante" : "mandante"} recebe ${numero(Math.abs(diferencaCartoes), 2)} cartão a mais por jogo.`}
        </p>
      </section>

      <section className="arb-card">
        <h2 className="titulo-icone"><Square size={20} /> Cartões em cada jogo</h2>
        <GraficoCartoes jogos={jogos} mediaLiga={liga.mediaCartoes} />
      </section>

      <div className="arb-grupos">
        <section className="arb-card">
          <h2 className="titulo-icone"><Medal size={20} /> Recordes</h2>
          <div className="arb-recorde">
            <span>Jogo com mais cartões</span>
            <Link to={`/partida/${arbitro.jogoMaisCartoes.idJogo}`}>{textoJogo(arbitro.jogoMaisCartoes)}</Link>
            <Cartoes
              amarelos={arbitro.jogoMaisCartoes.amarelosCasa + arbitro.jogoMaisCartoes.amarelosFora}
              vermelhos={arbitro.jogoMaisCartoes.vermelhosCasa + arbitro.jogoMaisCartoes.vermelhosFora}
            />
          </div>
          {arbitro.jogoMaisBolaRolando && (
            <div className="arb-recorde">
              <span>Jogo mais corrido</span>
              <Link to={`/partida/${arbitro.jogoMaisBolaRolando.idJogo}`}>{textoJogo(arbitro.jogoMaisBolaRolando)}</Link>
              <small>{numero(arbitro.jogoMaisBolaRolando.percentualBolaRolando)}% de bola rolando</small>
            </div>
          )}
          {arbitro.jogoMenosBolaRolando && (
            <div className="arb-recorde">
              <span>Jogo mais travado</span>
              <Link to={`/partida/${arbitro.jogoMenosBolaRolando.idJogo}`}>{textoJogo(arbitro.jogoMenosBolaRolando)}</Link>
              <small>{numero(arbitro.jogoMenosBolaRolando.percentualBolaRolando)}% de bola rolando</small>
            </div>
          )}
        </section>

        <section className="arb-card">
          <h2 className="titulo-icone"><MapPin size={20} /> Estádios onde apitou</h2>
          <table className="arb-tabela arb-tabela-times">
            <thead>
              <tr>
                <th>Estádio</th>
                <th>J</th>
                <th title="Vitórias, empates e derrotas do mandante">Mandante V-E-D</th>
              </tr>
            </thead>
            <tbody>
              {arbitro.estadios.map((est) => (
                <tr key={est.slug}>
                  <td>
                    <Link to={`/estadios/${est.slug}?temporada=${temporada}`} className="arb-time">
                      {est.nome}
                    </Link>
                  </td>
                  <td>{est.jogos}</td>
                  <td>
                    {est.vitorias}-{est.empates}-{est.derrotas}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="arb-card">
          <h2 className="titulo-icone"><Shirt size={20} /> Times que ele mais apitou</h2>
          <table className="arb-tabela arb-tabela-times">
            <thead>
              <tr>
                <th>Time</th>
                <th>J</th>
                <th>V-E-D</th>
                <th>Aprov.</th>
                <th>Cartões/J</th>
              </tr>
            </thead>
            <tbody>
              {arbitro.times.map((t) => (
                <tr key={t.time}>
                  <td>
                    <Link to={`/times/${gerarSlug(t.time)}?temporada=${temporada}`} className="arb-time">
                      <Escudo time={t.time} tamanho={20} />
                      {t.time}
                    </Link>
                  </td>
                  <td>{t.jogos}</td>
                  <td>
                    {t.vitorias}-{t.empates}-{t.derrotas}
                  </td>
                  <td>{numero(t.aproveitamento, 0)}%</td>
                  <td>{numero(t.mediaCartoes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="arb-card">
        <h2 className="titulo-icone"><Clock size={20} /> Jogos apitados</h2>
        <div className="arb-jogos">
          {jogosRecentes.map((jogo) => (
            <Link key={jogo.idJogo} to={`/partida/${jogo.idJogo}`} className="arb-jogo">
              <span className="arb-jogo-rodada">R{jogo.rodada}</span>
              <span className="arb-jogo-data">{formatarData(jogo.data)}</span>
              <span className="arb-jogo-time casa">
                {jogo.timeCasa}
                <Escudo time={jogo.timeCasa} tamanho={22} />
              </span>
              <span className="arb-jogo-placar">
                {jogo.golsCasa} x {jogo.golsFora}
              </span>
              <span className="arb-jogo-time">
                <Escudo time={jogo.timeFora} tamanho={22} />
                {jogo.timeFora}
              </span>
              <Cartoes
                amarelos={jogo.amarelosCasa + jogo.amarelosFora}
                vermelhos={jogo.vermelhosCasa + jogo.vermelhosFora}
              />
              <span className="arb-jogo-bola">{numero(jogo.percentualBolaRolando)}%</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ArbitroDetalhePage;