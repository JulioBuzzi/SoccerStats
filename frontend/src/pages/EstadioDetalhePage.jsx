import { useState, useEffect } from "react";
import { Activity, Clock, Medal, Square, Timer, Trophy, Users } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router";
import { buscarEstadio } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import { formatarData, formatarMoeda } from "../utils/formatadores";
import SeletorTemporada from "../components/SeletorTemporada";
import Carregando from "../components/Carregando";
import FotoEstadio from "../components/FotoEstadio";
import Escudo from "../components/Escudo";
import Estatistica, { LegendaEstatistica } from "../components/Estatistica";
import "./EstadioDetalhePage.css";

function numero(valor, casas = 1) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function inteiro(valor) {
  return Math.round(valor).toLocaleString("pt-BR");
}

function pct(valor, casas = 0) {
  return `${numero(valor, casas)}%`;
}

function duracao(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = Math.round(segundos % 60);
  return `${minutos}min ${String(resto).padStart(2, "0")}s`;
}

function textoJogo(jogo) {
  return `${jogo.timeCasa} ${jogo.golsCasa} x ${jogo.golsFora} ${jogo.timeFora}`;
}

function Recorde({ titulo, jogo, extra }) {
  return (
    <div className="est-recorde">
      <span>{titulo}</span>
      {jogo ? (
        <Link to={`/partida/${jogo.idJogo}`}>
          {textoJogo(jogo)}
          {extra && <small> · {extra(jogo)}</small>}
        </Link>
      ) : (
        <strong>-</strong>
      )}
    </div>
  );
}

// Tabela de vitórias/empates/derrotas (mandantes, visitantes ou árbitros)
function TabelaRetrospecto({ titulo, nota, linhas, link, comEscudo, rotuloVed = "V-E-D" }) {
  return (
    <section className="est-card">
      <h2>{titulo}</h2>
      {nota && <p className="est-nota">{nota}</p>}
      <div className="est-tabela-caixa">
        <table className="est-tabela">
          <thead>
            <tr>
              <th></th>
              <th>J</th>
              <th>{rotuloVed}</th>
              <th>Gols</th>
              <th>Aprov.</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((r) => (
              <tr key={r.slug}>
                <td>
                  <Link to={link(r)} className="est-nome">
                    {comEscudo && <Escudo time={r.nome} tamanho={20} />}
                    {r.nome}
                  </Link>
                </td>
                <td>{r.jogos}</td>
                <td>
                  {r.vitorias}-{r.empates}-{r.derrotas}
                </td>
                <td>
                  {r.golsPro}:{r.golsContra}
                </td>
                <td>{pct(r.aproveitamento)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function EstadioDetalhePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [temporada, setTemporada] = useTemporadaDaPagina(true);
  const [estadio, setEstadio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    buscarEstadio(slug, temporada)
      .then((dados) => setEstadio(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [slug, temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return (
      <div className="est-detalhe">
        <div className="pagina-topo">
          <button className="est-voltar" onClick={() => navigate(-1)}>
            ‹ Voltar
          </button>
          <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
        </div>
        <p>Erro: {error}</p>
      </div>
    );
  }

  const e = estadio.estatisticas;
  const liga = estadio.mediaLiga;
  const t = estadio.torcida;
  const tl = estadio.torcidaLiga;
  const jogosRecentes = [...estadio.jogos].reverse();
  const temOcupacao = t.ocupacaoMedia > 0;

  return (
    <div className="est-detalhe">
      <div className="pagina-topo">
        <button className="est-voltar" onClick={() => navigate(-1)}>
          ‹ Voltar
        </button>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
      </div>

      <section className="est-hero">
        <FotoEstadio slug={estadio.slug} nome={estadio.nome} altura={260} />
        <div className="est-hero-info">
          <h1>{estadio.nome}</h1>
          <p>
            {estadio.capacidade > 0 ? `${inteiro(estadio.capacidade)} lugares` : "Capacidade não cadastrada"} ·{" "}
            {e.jogos} {e.jogos === 1 ? "jogo" : "jogos"}
          </p>
          <div className="est-hero-mandantes">
            {estadio.mandantes.map((m) => (
              <Link key={m.slug} to={`/times/${m.slug}?temporada=${temporada}`} title={m.nome}>
                <Escudo time={m.nome} tamanho={30} />
              </Link>
            ))}
          </div>
          <div className="est-hero-ranking">
            {estadio.posicaoPublico > 0 && <span>{estadio.posicaoPublico}º em público médio</span>}
            {estadio.posicaoOcupacao > 0 && <span>{estadio.posicaoOcupacao}º em ocupação</span>}
            <span>entre {estadio.totalEstadios} estádios</span>
          </div>
        </div>
      </section>

      <section className="est-kpis">
        <div className="est-kpi">
          <span>Jogos</span>
          <strong>{e.jogos}</strong>
        </div>
        <div className="est-kpi">
          <span>Público médio</span>
          <strong>{t.publicoMedio > 0 ? inteiro(t.publicoMedio) : "-"}</strong>
        </div>
        <div className="est-kpi">
          <span>Ocupação média</span>
          <strong>{temOcupacao ? pct(t.ocupacaoMedia, 1) : "-"}</strong>
        </div>
        <div className="est-kpi">
          <span>Gols por jogo</span>
          <strong>{numero(e.mediaGols, 2)}</strong>
        </div>
        <div className="est-kpi">
          <span>Vitórias do mandante</span>
          <strong>{pct(e.percentualVitoriaMandante)}</strong>
        </div>
      </section>

      <LegendaEstatistica modo="posicao" />

      <div className="est-grupos">
        <section className="est-card">
          <h2 className="titulo-icone"><Users size={20} /> Torcida</h2>
          <Estatistica modo="posicao"
            nome="Público médio"
            valor={t.publicoMedio > 0 ? inteiro(t.publicoMedio) : "Não informado"}
            liga={inteiro(tl.publicoMedio)}
            v={t.publicoMedio > 0 ? t.publicoMedio : undefined}
            l={tl.publicoMedio}
          />
          <Estatistica modo="posicao" nome="Maior público" valor={t.maiorPublico > 0 ? inteiro(t.maiorPublico) : "-"} />
          <Estatistica modo="posicao"
            nome="Ocupação média"
            valor={temOcupacao ? pct(t.ocupacaoMedia, 1) : "-"}
            liga={pct(tl.ocupacaoMedia, 1)}
            v={t.ocupacaoMedia > 0 ? t.ocupacaoMedia : undefined}
            l={tl.ocupacaoMedia}
          />
          <Estatistica modo="posicao"
            nome="Ticket médio"
            valor={t.ticketMedio > 0 ? formatarMoeda(t.ticketMedio) : "Não informado"}
            liga={formatarMoeda(tl.ticketMedio)}
            v={t.ticketMedio > 0 ? t.ticketMedio : undefined}
            l={tl.ticketMedio}
          />
          <Estatistica modo="posicao" nome="Renda total" valor={t.rendaTotal > 0 ? formatarMoeda(t.rendaTotal) : "Não informada"} />
          <Estatistica modo="posicao"
            nome="Renda por jogo"
            valor={t.rendaMedia > 0 ? formatarMoeda(t.rendaMedia) : "-"}
            liga={formatarMoeda(tl.rendaMedia)}
            v={t.rendaMedia > 0 ? t.rendaMedia : undefined}
            l={tl.rendaMedia}
          />
        </section>

        <section className="est-card">
          <h2 className="titulo-icone"><Trophy size={20} /> Resultados e gols</h2>
          <Estatistica modo="posicao" nome="Vitória do mandante" valor={pct(e.percentualVitoriaMandante)} liga={pct(liga.percentualVitoriaMandante)} v={e.percentualVitoriaMandante} l={liga.percentualVitoriaMandante} />
          <Estatistica modo="posicao" nome="Empate" valor={pct(e.percentualEmpate)} liga={pct(liga.percentualEmpate)} v={e.percentualEmpate} l={liga.percentualEmpate} />
          <Estatistica modo="posicao" nome="Vitória do visitante" valor={pct(e.percentualVitoriaVisitante)} liga={pct(liga.percentualVitoriaVisitante)} v={e.percentualVitoriaVisitante} l={liga.percentualVitoriaVisitante} />
          <Estatistica modo="posicao" nome="Gols por jogo" valor={numero(e.mediaGols, 2)} liga={numero(liga.mediaGols, 2)} v={e.mediaGols} l={liga.mediaGols} />
          <Estatistica modo="posicao" nome="Gols do mandante por jogo" valor={numero(e.mediaGolsCasa, 2)} liga={numero(liga.mediaGolsCasa, 2)} v={e.mediaGolsCasa} l={liga.mediaGolsCasa} />
          <Estatistica modo="posicao" nome="Gols do visitante por jogo" valor={numero(e.mediaGolsFora, 2)} liga={numero(liga.mediaGolsFora, 2)} v={e.mediaGolsFora} l={liga.mediaGolsFora} />
          <Estatistica modo="posicao" nome="Mais de 2,5 gols" valor={pct(e.percentualMaisDe25Gols)} liga={pct(liga.percentualMaisDe25Gols)} v={e.percentualMaisDe25Gols} l={liga.percentualMaisDe25Gols} />
          <Estatistica modo="posicao" nome="Ambos marcam" valor={pct(e.percentualAmbosMarcam)} liga={pct(liga.percentualAmbosMarcam)} v={e.percentualAmbosMarcam} l={liga.percentualAmbosMarcam} />
          <Estatistica modo="posicao" nome="Jogos 0 x 0" valor={pct(e.percentualSemGols)} liga={pct(liga.percentualSemGols)} v={e.percentualSemGols} l={liga.percentualSemGols} />
        </section>

        <section className="est-card">
          <h2 className="titulo-icone"><Activity size={20} /> Números dos jogos</h2>
          <Estatistica modo="posicao" nome="xG por jogo (os dois times)" valor={numero(e.mediaXg, 2)} liga={numero(liga.mediaXg, 2)} v={e.mediaXg} l={liga.mediaXg} />
          <Estatistica modo="posicao" nome="Finalizações por jogo" valor={numero(e.mediaChutes)} liga={numero(liga.mediaChutes)} v={e.mediaChutes} l={liga.mediaChutes} />
          <Estatistica modo="posicao" nome="Finalizações no gol por jogo" valor={numero(e.mediaChutesNoGol)} liga={numero(liga.mediaChutesNoGol)} v={e.mediaChutesNoGol} l={liga.mediaChutesNoGol} />
          <Estatistica modo="posicao" nome="Precisão das finalizações" valor={pct(e.precisaoChutes, 1)} liga={pct(liga.precisaoChutes, 1)} v={e.precisaoChutes} l={liga.precisaoChutes} />
          <Estatistica modo="posicao" nome="Escanteios por jogo" valor={numero(e.mediaEscanteios)} liga={numero(liga.mediaEscanteios)} v={e.mediaEscanteios} l={liga.mediaEscanteios} />
        </section>

        <section className="est-card">
          <h2 className="titulo-icone"><Square size={20} /> Disciplina</h2>
          <Estatistica modo="posicao" nome="Cartões por jogo" valor={numero(e.mediaCartoes, 2)} liga={numero(liga.mediaCartoes, 2)} v={e.mediaCartoes} l={liga.mediaCartoes} />
          <Estatistica modo="posicao" nome="Amarelos por jogo" valor={numero(e.mediaAmarelos, 2)} liga={numero(liga.mediaAmarelos, 2)} v={e.mediaAmarelos} l={liga.mediaAmarelos} />
          <Estatistica modo="posicao" nome="Cartões do mandante por jogo" valor={numero(e.mediaCartoesCasa, 2)} liga={numero(liga.mediaCartoesCasa, 2)} v={e.mediaCartoesCasa} l={liga.mediaCartoesCasa} />
          <Estatistica modo="posicao" nome="Cartões do visitante por jogo" valor={numero(e.mediaCartoesFora, 2)} liga={numero(liga.mediaCartoesFora, 2)} v={e.mediaCartoesFora} l={liga.mediaCartoesFora} />
          <Estatistica modo="posicao" nome="Vermelhos (total)" valor={e.vermelhos} />
          <Estatistica modo="posicao" nome="Jogos com expulsão" valor={pct(e.percentualJogosComVermelho)} liga={pct(liga.percentualJogosComVermelho)} v={e.percentualJogosComVermelho} l={liga.percentualJogosComVermelho} />
        </section>

        <section className="est-card">
          <h2 className="titulo-icone"><Timer size={20} /> Ritmo do jogo</h2>
          <Estatistica modo="posicao" nome="Bola rolando" valor={pct(e.mediaPercentualBolaRolando, 1)} liga={pct(liga.mediaPercentualBolaRolando, 1)} v={e.mediaPercentualBolaRolando} l={liga.mediaPercentualBolaRolando} />
          <Estatistica modo="posicao" nome="Tempo de bola rolando" valor={duracao(e.mediaSegundosBolaRolando)} liga={duracao(liga.mediaSegundosBolaRolando)} v={e.mediaSegundosBolaRolando} l={liga.mediaSegundosBolaRolando} />
          <Estatistica modo="posicao" nome="Duração total do jogo" valor={duracao(e.mediaSegundosJogados)} liga={duracao(liga.mediaSegundosJogados)} v={e.mediaSegundosJogados} l={liga.mediaSegundosJogados} />
          <Estatistica modo="posicao" nome="Acréscimos (além dos 90 min)" valor={duracao(e.mediaSegundosAcrescimo)} liga={duracao(liga.mediaSegundosAcrescimo)} v={e.mediaSegundosAcrescimo} l={liga.mediaSegundosAcrescimo} />
          <Estatistica modo="posicao" nome="Paralisações por jogo" valor={numero(e.mediaParalisacoes)} liga={numero(liga.mediaParalisacoes)} v={e.mediaParalisacoes} l={liga.mediaParalisacoes} />
        </section>

        <section className="est-card">
          <h2 className="titulo-icone"><Medal size={20} /> Recordes</h2>
          <Recorde titulo="Maior público" jogo={estadio.jogoMaiorPublico} extra={(j) => inteiro(j.publico)} />
          <Recorde titulo="Menor público" jogo={estadio.jogoMenorPublico} extra={(j) => inteiro(j.publico)} />
          <Recorde titulo="Maior renda" jogo={estadio.jogoMaiorRenda} extra={(j) => formatarMoeda(j.renda)} />
          <Recorde titulo="Maior goleada" jogo={estadio.jogoMaiorGoleada} />
          <Recorde titulo="Jogo com mais gols" jogo={estadio.jogoMaisGols} />
          <Recorde titulo="Jogo com mais cartões" jogo={estadio.jogoMaisCartoes} extra={(j) => `${j.amarelosCasa + j.amarelosFora + j.vermelhosCasa + j.vermelhosFora} cartões`} />
        </section>
      </div>

      <div className="est-grupos est-grupos-largos">
        <TabelaRetrospecto
          titulo="Mandantes"
          nota="Como cada time foi jogando em casa aqui."
          linhas={estadio.mandantes}
          link={(r) => `/times/${r.slug}?temporada=${temporada}`}
          comEscudo
        />
        <TabelaRetrospecto
          titulo="Visitantes"
          nota="Como cada visitante foi aqui."
          linhas={estadio.visitantes}
          link={(r) => `/times/${r.slug}?temporada=${temporada}`}
          comEscudo
        />
        <TabelaRetrospecto
          titulo="Árbitros"
          nota="Quem mais apitou aqui; V-E-D e gols são do mandante."
          linhas={estadio.arbitros}
          link={(r) => `/arbitros/${r.slug}?temporada=${temporada}`}
          rotuloVed="Mandante"
        />
      </div>

      <section className="est-card">
        <h2 className="titulo-icone"><Clock size={20} /> Jogos</h2>
        <div className="est-jogos">
          {jogosRecentes.map((jogo) => (
            <Link key={jogo.idJogo} to={`/partida/${jogo.idJogo}`} className="est-jogo">
              <span className="est-jogo-data">
                {formatarData(jogo.data)} · R{jogo.rodada}
              </span>
              <span className="est-jogo-time casa">
                {jogo.timeCasa}
                <Escudo time={jogo.timeCasa} tamanho={20} />
              </span>
              <span className="est-jogo-placar">
                {jogo.golsCasa} x {jogo.golsFora}
              </span>
              <span className="est-jogo-time">
                <Escudo time={jogo.timeFora} tamanho={20} />
                {jogo.timeFora}
              </span>
              <span className="est-jogo-publico">{jogo.publico > 0 ? `${inteiro(jogo.publico)} pessoas` : ""}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default EstadioDetalhePage;