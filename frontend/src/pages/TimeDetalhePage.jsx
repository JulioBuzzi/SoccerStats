import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { House, Plane, Activity, Clock, Flag, Repeat, Shield, Shirt, Swords, Target, TrendingUp, Trophy, Users } from "lucide-react";
import { buscarTime } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import SeletorTemporada from "../components/SeletorTemporada";
import { formatarData, formatarMoeda } from "../utils/formatadores";
import { corPrincipal } from "../utils/coresTimes";
import Escudo from "../components/Escudo";
import UltimosResultados from "../components/UltimosResultados";
import GraficoPosicao from "../components/GraficoPosicao";
import Carregando from "../components/Carregando";
import Estatistica, { LegendaEstatistica } from "../components/Estatistica";
import "./TimeDetalhePage.css";
import "./TimeDetalheExtras.css";

const RECORTES = [
  { chave: "geral", nome: "Geral" },
  { chave: "casa", nome: "Em casa" },
  { chave: "fora", nome: "Fora" },
];

const NOMES_SEQUENCIA = {
  V: ["vitória", "vitórias seguidas"],
  E: ["empate", "empates seguidos"],
  D: ["derrota", "derrotas seguidas"],
};

function numero(valor, casas = 1) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

function comSinal(valor, casas = 1) {
  const texto = numero(valor, casas);
  return valor > 0 ? `+${texto}` : texto;
}

function TimeDetalhePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [temporada, setTemporada] = useTemporadaDaPagina(true);
  const [time, setTime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recorte, setRecorte] = useState("geral");

  useEffect(() => {
    setLoading(true);
    setError(null);
    buscarTime(slug, temporada)
      .then((dados) => setTime(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [slug, temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  const cor = corPrincipal(time.nome);
  const g = time.geral;
  const r = time[recorte];
  const liga = time.mediaLiga;
  const torcida = time.torcida;
  const torcidaLiga = time.torcidaLiga;
  const ultimos5 = time.jogos.slice(-5).map((j) => j.resultado);
  const jogosRecentes = [...time.jogos].reverse();

  function textoSequencia() {
    if (!time.sequenciaAtualTipo) return "-";
    const [singular, plural] = NOMES_SEQUENCIA[time.sequenciaAtualTipo];
    const q = time.sequenciaAtualQuantidade;
    return q === 1 ? `1 ${singular}` : `${q} ${plural}`;
  }

  function textoPlacar(jogo) {
    if (!jogo) return "-";
    const local = jogo.mandante ? "em casa" : "fora";
    return `${jogo.golsPro} x ${jogo.golsContra} contra ${jogo.adversario} (${local})`;
  }

  return (
    <div className="time-detalhe">
      <div className="pagina-topo">
        <button className="time-voltar" onClick={() => navigate(-1)}>
          ‹ Voltar
        </button>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
      </div>

      <section className="time-hero" style={{ borderTopColor: cor }}>
        <Escudo time={time.nome} tamanho={72} />
        <div className="time-hero-info">
          <h1>{time.nome}</h1>
          <p>
            {time.posicao}º {temporada === "todas" ? "no geral" : "lugar"} · {g.pontos} pontos em {g.jogos} jogos
          </p>
          <UltimosResultados resultados={ultimos5} />
        </div>
      </section>

      <section className="time-kpis">
        <div className="time-kpi">
          <span>Pontos</span>
          <strong>{g.pontos}</strong>
        </div>
        <div className="time-kpi">
          <span>Aproveitamento</span>
          <strong>{numero(g.aproveitamento)}%</strong>
        </div>
        <div className="time-kpi">
          <span>V-E-D</span>
          <strong>
            {g.vitorias}-{g.empates}-{g.derrotas}
          </strong>
        </div>
        <div className="time-kpi">
          <span>Saldo de gols</span>
          <strong>{g.saldo > 0 ? `+${g.saldo}` : g.saldo}</strong>
        </div>
        <div className="time-kpi">
          <span>Gols − xG</span>
          <strong>{comSinal(g.golsMenosXg)}</strong>
        </div>
      </section>

      <div className="time-recortes">
        {RECORTES.map((item) => (
          <button
            key={item.chave}
            className={recorte === item.chave ? "ativo" : ""}
            onClick={() => setRecorte(item.chave)}
          >
            {item.nome}
          </button>
        ))}
        <span className="time-recortes-info">
          {r.jogos} jogos · {r.pontos} pts · {numero(r.aproveitamento)}%
        </span>
      </div>

      <LegendaEstatistica />

      <div className="time-grupos">
        <section className="time-card">
          <h2 className="titulo-icone"><Swords size={20} /> Ataque</h2>
          <Estatistica nome="Gols por jogo" valor={numero(r.mediaGolsPro, 2)} liga={numero(liga.mediaGolsPro, 2)} v={r.mediaGolsPro} l={liga.mediaGolsPro} melhor="maior" />
          <Estatistica nome="xG por jogo" valor={numero(r.mediaXgPro, 2)} liga={numero(liga.mediaXgPro, 2)} v={r.mediaXgPro} l={liga.mediaXgPro} melhor="maior" />
          <Estatistica nome="Gols − xG (total)" valor={comSinal(r.golsMenosXg)} />
          <Estatistica nome="Finalizações por jogo" valor={numero(r.mediaFinalizacoes)} liga={numero(liga.mediaFinalizacoes)} v={r.mediaFinalizacoes} l={liga.mediaFinalizacoes} melhor="maior" />
          <Estatistica nome="Finalizações no gol por jogo" valor={numero(r.mediaNoGol)} liga={numero(liga.mediaNoGol)} v={r.mediaNoGol} l={liga.mediaNoGol} melhor="maior" />
          <Estatistica nome="Precisão das finalizações" valor={`${numero(r.precisaoFinalizacoes)}%`} liga={`${numero(liga.precisaoFinalizacoes)}%`} v={r.precisaoFinalizacoes} l={liga.precisaoFinalizacoes} melhor="maior" />
          <Estatistica nome="Conversão em gol" valor={`${numero(r.conversao)}%`} liga={`${numero(liga.conversao)}%`} v={r.conversao} l={liga.conversao} melhor="maior" />
          <Estatistica nome="xG por finalização" valor={numero(r.xgPorFinalizacao, 2)} liga={numero(liga.xgPorFinalizacao, 2)} v={r.xgPorFinalizacao} l={liga.xgPorFinalizacao} melhor="maior" />
        </section>

        <section className="time-card">
          <h2 className="titulo-icone"><Shield size={20} /> Defesa</h2>
          <Estatistica nome="Gols sofridos por jogo" valor={numero(r.mediaGolsContra, 2)} liga={numero(liga.mediaGolsContra, 2)} v={r.mediaGolsContra} l={liga.mediaGolsContra} melhor="menor" />
          <Estatistica nome="xG sofrido por jogo" valor={numero(r.mediaXgContra, 2)} liga={numero(liga.mediaXgContra, 2)} v={r.mediaXgContra} l={liga.mediaXgContra} melhor="menor" />
          <Estatistica nome="Gols sofridos − xG sofrido" valor={comSinal(r.golsSofridosMenosXgContra)} />
          <Estatistica nome="Finalizações sofridas por jogo" valor={numero(r.mediaFinalizacoesContra)} liga={numero(liga.mediaFinalizacoesContra)} v={r.mediaFinalizacoesContra} l={liga.mediaFinalizacoesContra} melhor="menor" />
          <Estatistica nome="Finalizações no gol sofridas por jogo" valor={numero(r.mediaNoGolContra)} liga={numero(liga.mediaNoGolContra)} v={r.mediaNoGolContra} l={liga.mediaNoGolContra} melhor="menor" />
          <Estatistica
            nome="Jogos sem sofrer gol"
            valor={`${r.jogosSemSofrer} (${numero(r.percentualSemSofrer, 0)}%)`}
            liga={`${numero(liga.percentualSemSofrer, 0)}%`}
            v={r.percentualSemSofrer}
            l={liga.percentualSemSofrer}
            melhor="maior"
          />
        </section>

        <section className="time-card">
          <h2 className="titulo-icone"><Shirt size={20} /> Estilo e disciplina</h2>
          <Estatistica nome="Posse de bola média" valor={`${numero(r.mediaPosse)}%`} liga={`${numero(liga.mediaPosse)}%`} v={r.mediaPosse} l={liga.mediaPosse} />
          <Estatistica nome="Escanteios a favor por jogo" valor={numero(r.mediaEscanteios)} liga={numero(liga.mediaEscanteios)} v={r.mediaEscanteios} l={liga.mediaEscanteios} melhor="maior" />
          <Estatistica nome="Escanteios contra por jogo" valor={numero(r.mediaEscanteiosContra)} liga={numero(liga.mediaEscanteiosContra)} v={r.mediaEscanteiosContra} l={liga.mediaEscanteiosContra} melhor="menor" />
          <Estatistica nome="Cartões amarelos por jogo" valor={numero(r.mediaAmarelos)} liga={numero(liga.mediaAmarelos)} v={r.mediaAmarelos} l={liga.mediaAmarelos} melhor="menor" />
          <Estatistica nome="Cartões vermelhos (total)" valor={r.vermelhos} />
        </section>

        <section className="time-card">
          <h2 className="titulo-icone"><TrendingUp size={20} /> Tendências dos jogos</h2>
          <Estatistica nome="Mais de 2,5 gols" valor={`${numero(r.percentualMaisDe25Gols, 0)}%`} liga={`${numero(liga.percentualMaisDe25Gols, 0)}%`} v={r.percentualMaisDe25Gols} l={liga.percentualMaisDe25Gols} />
          <Estatistica nome="Ambos marcam" valor={`${numero(r.percentualAmbosMarcam, 0)}%`} liga={`${numero(liga.percentualAmbosMarcam, 0)}%`} v={r.percentualAmbosMarcam} l={liga.percentualAmbosMarcam} />
          <Estatistica nome="Não marcou gol" valor={`${numero(r.percentualSemMarcar, 0)}%`} liga={`${numero(liga.percentualSemMarcar, 0)}%`} v={r.percentualSemMarcar} l={liga.percentualSemMarcar} melhor="menor" />
          <Estatistica nome="Não sofreu gol" valor={`${numero(r.percentualSemSofrer, 0)}%`} liga={`${numero(liga.percentualSemSofrer, 0)}%`} v={r.percentualSemSofrer} l={liga.percentualSemSofrer} melhor="maior" />
          <Estatistica nome="Pontos por jogo" valor={numero(r.pontosPorJogo, 2)} />
        </section>
      </div>

      <section className="time-card">
        <h2 className="titulo-icone"><House size={20} /> Em casa x Fora</h2>
        <table className="time-tabela">
          <thead>
            <tr>
              <th></th>
              <th>
                <House size={16} color="black" /> Em casa
              </th>
              <th>
                <Plane size={16} color="black" /> Fora
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Jogos</td>
              <td>{time.casa.jogos}</td>
              <td>{time.fora.jogos}</td>
            </tr>
            <tr>
              <td>Pontos</td>
              <td>{time.casa.pontos}</td>
              <td>{time.fora.pontos}</td>
            </tr>
            <tr>
              <td>Aproveitamento</td>
              <td>{numero(time.casa.aproveitamento)}%</td>
              <td>{numero(time.fora.aproveitamento)}%</td>
            </tr>
            <tr>
              <td>V-E-D</td>
              <td>
                {time.casa.vitorias}-{time.casa.empates}-{time.casa.derrotas}
              </td>
              <td>
                {time.fora.vitorias}-{time.fora.empates}-{time.fora.derrotas}
              </td>
            </tr>
            <tr>
              <td>Gols marcados por jogo</td>
              <td>{numero(time.casa.mediaGolsPro, 2)}</td>
              <td>{numero(time.fora.mediaGolsPro, 2)}</td>
            </tr>
            <tr>
              <td>Gols sofridos por jogo</td>
              <td>{numero(time.casa.mediaGolsContra, 2)}</td>
              <td>{numero(time.fora.mediaGolsContra, 2)}</td>
            </tr>
            <tr>
              <td>xG por jogo</td>
              <td>{numero(time.casa.mediaXgPro, 2)}</td>
              <td>{numero(time.fora.mediaXgPro, 2)}</td>
            </tr>
            <tr>
              <td>xG sofrido por jogo</td>
              <td>{numero(time.casa.mediaXgContra, 2)}</td>
              <td>{numero(time.fora.mediaXgContra, 2)}</td>
            </tr>
            <tr>
              <td>Posse média</td>
              <td>{numero(time.casa.mediaPosse)}%</td>
              <td>{numero(time.fora.mediaPosse)}%</td>
            </tr>
          </tbody>
        </table>
      </section>

      {temporada !== "todas" && (
        <section className="time-card">
          <h2 className="titulo-icone"><Activity size={20} /> Posição na tabela jogo a jogo</h2>
          <GraficoPosicao evolucao={time.evolucao} totalTimes={time.totalTimes} cor="#0E7A3E" />
        </section>
      )}

      <div className="time-grupos">
        <section className="time-card">
          <h2 className="titulo-icone"><Repeat size={20} /> Sequências</h2>
          <Estatistica nome="Sequência atual" valor={textoSequencia()} />
          <Estatistica nome="Invicto há" valor={`${time.invictoAtual} jogos`} />
          <Estatistica nome="Sem vencer há" valor={`${time.semVencerAtual} jogos`} />
          <Estatistica nome="Maior sequência de vitórias" valor={time.maiorSequenciaVitorias} />
          <Estatistica nome="Maior invencibilidade" valor={`${time.maiorInvencibilidade} jogos`} />
          <Estatistica nome="Maior jejum sem vencer" valor={`${time.maiorSequenciaSemVencer} jogos`} />
        </section>

        <section className="time-card">
          <h2 className="titulo-icone"><Trophy size={20} /> Recordes</h2>
          <div className="time-recorde">
            <span>Maior vitória</span>
            {time.maiorVitoria ? (
              <Link to={`/partida/${time.maiorVitoria.idJogo}`}>{textoPlacar(time.maiorVitoria)}</Link>
            ) : (
              <strong>-</strong>
            )}
          </div>
          <div className="time-recorde">
            <span>Maior derrota</span>
            {time.maiorDerrota ? (
              <Link to={`/partida/${time.maiorDerrota.idJogo}`}>{textoPlacar(time.maiorDerrota)}</Link>
            ) : (
              <strong>-</strong>
            )}
          </div>
        </section>

        <section className="time-card">
          <h2 className="titulo-icone"><Users size={20} /> Torcida em casa</h2>
          <Estatistica
            nome="Público médio"
            valor={torcida.publicoMedio > 0 ? Math.round(torcida.publicoMedio).toLocaleString("pt-BR") : "Não informado"}
            liga={Math.round(torcidaLiga.publicoMedio).toLocaleString("pt-BR")}
            v={torcida.publicoMedio > 0 ? torcida.publicoMedio : undefined}
            l={torcidaLiga.publicoMedio}
            melhor="maior"
          />
          <Estatistica
            nome="Ticket médio"
            valor={torcida.ticketMedio > 0 ? formatarMoeda(torcida.ticketMedio) : "Não informado"}
            liga={formatarMoeda(torcidaLiga.ticketMedio)}
            v={torcida.ticketMedio > 0 ? torcida.ticketMedio : undefined}
            l={torcidaLiga.ticketMedio}
          />
          <Estatistica
            nome="Ocupação do estádio"
            valor={torcida.ocupacaoMedia > 0 ? `${numero(torcida.ocupacaoMedia)}%` : "Não informada"}
            liga={`${numero(torcidaLiga.ocupacaoMedia)}%`}
            v={torcida.ocupacaoMedia > 0 ? torcida.ocupacaoMedia : undefined}
            l={torcidaLiga.ocupacaoMedia}
            melhor="maior"
          />
          <Estatistica
            nome="Maior público"
            valor={time.maiorPublicoCasa > 0 ? time.maiorPublicoCasa.toLocaleString("pt-BR") : "Não informado"}
          />
          <Estatistica
            nome="Renda total"
            valor={time.rendaTotalCasa > 0 ? formatarMoeda(time.rendaTotalCasa) : "Não informada"}
          />
        </section>
      </div>

      <div className="time-grupos-largos">
        <section className="time-card">
          <h2 className="titulo-icone"><Target size={20} /> Contra quem</h2>
          <p className="time-card-nota">Desempenho contra cada parte da tabela, pela posição atual dos adversários.</p>
          <div className="time-tabela-caixa">
            <table className="time-tabela">
              <thead>
                <tr>
                  <th></th>
                  <th>J</th>
                  <th>V-E-D</th>
                  <th>Gols</th>
                  <th>Pts</th>
                  <th>Aprov.</th>
                </tr>
              </thead>
              <tbody>
                {time.faixas.map((f) => (
                  <tr key={f.nome}>
                    <td title={f.descricao}>{f.nome}</td>
                    <td>{f.jogos}</td>
                    <td>
                      {f.vitorias}-{f.empates}-{f.derrotas}
                    </td>
                    <td>
                      {f.golsPro}:{f.golsContra}
                    </td>
                    <td>{f.pontos}</td>
                    <td>{f.jogos > 0 ? `${numero(f.aproveitamento, 0)}%` : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="time-card">
          <h2 className="titulo-icone"><Flag size={20} /> Com cada árbitro</h2>
          <p className="time-card-nota">Resultados do time nos jogos apitados por cada árbitro.</p>
          <div className="time-tabela-caixa time-tabela-rolagem">
            <table className="time-tabela">
              <thead>
                <tr>
                  <th></th>
                  <th>J</th>
                  <th>V-E-D</th>
                  <th>Aprov.</th>
                  <th title="Cartões que o time recebeu por jogo">Cartões/J</th>
                </tr>
              </thead>
              <tbody>
                {time.arbitros.map((a) => (
                  <tr key={a.nome}>
                    <td>
                      <Link to={`/arbitros/${a.slug}?temporada=${temporada}`}>{a.nome}</Link>
                    </td>
                    <td>{a.jogos}</td>
                    <td>
                      {a.vitorias}-{a.empates}-{a.derrotas}
                    </td>
                    <td>{numero(a.aproveitamento, 0)}%</td>
                    <td>{numero(a.mediaCartoes)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="time-card">
        <h2 className="titulo-icone"><Clock size={20} /> Jogos</h2>
        <div className="time-jogos">
          {jogosRecentes.map((jogo) => (
            <Link key={jogo.idJogo} to={`/partida/${jogo.idJogo}`} className="time-jogo">
              <span className="time-jogo-rodada">R{jogo.rodada}</span>
              <span className="time-jogo-data">{formatarData(jogo.data)}</span>
              <span className={`time-jogo-local ${jogo.mandante ? "casa" : "fora"}`}>
                {jogo.mandante ? "Casa" : "Fora"}
              </span>
              <span className="time-jogo-adversario">
                <Escudo time={jogo.adversario} tamanho={22} />
                {jogo.adversario}
              </span>
              <span className="time-jogo-placar">
                {jogo.golsPro} x {jogo.golsContra}
              </span>
              <UltimosResultados resultados={[jogo.resultado]} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TimeDetalhePage;