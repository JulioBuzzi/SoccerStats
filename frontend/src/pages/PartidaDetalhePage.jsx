import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { buscarPartida } from "../services/api";
import { formatarData, formatarMoeda, gerarSlug } from "../utils/formatadores";
import { coresDoConfronto } from "../utils/coresTimes";
import { Banknote, Clock, Flag, Hourglass, MapPin, Ticket, Users } from "lucide-react";
import Escudo from "../components/Escudo";
import "./PartidaDetalhePage.css";
import "./InfoJogo.css";
import ResumoIA from "../components/ResumoIA";
import AnalisePartida from "../components/AnalisePartida";
import Carregando from "../components/Carregando";

function BarraEstatistica({ titulo, casa, fora, casas = 0, corCasa, corFora }) {
  const total = casa + fora;
  const percentualCasa = total === 0 ? 50 : (casa / total) * 100;

  return (
    <div className="estatistica">
      <div className="estatistica-valores">
        <span className={casa > fora ? "maior" : ""}>{casa.toFixed(casas)}</span>
        <span className="estatistica-titulo">{titulo}</span>
        <span className={fora > casa ? "maior" : ""}>{fora.toFixed(casas)}</span>
      </div>
      <div className="estatistica-barra">
        <div
          className="barra-casa"
          style={{ width: `${percentualCasa}%`, backgroundColor: corCasa }}
        />
        <div
          className="barra-fora"
          style={{ width: `${100 - percentualCasa}%`, backgroundColor: corFora }}
        />
      </div>
    </div>
  );
}

function PartidaDetalhePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [partida, setPartida] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    buscarPartida(id)
      .then((dados) => setPartida(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  const { corCasa, corFora } = coresDoConfronto(partida.timeCasa, partida.timeFora);
  const cores = { corCasa, corFora };

  // ticket médio = renda ÷ público (só quando os dois estão preenchidos)
  const ticketMedio = partida.publico > 0 && partida.renda > 0 ? partida.renda / partida.publico : 0;

  return (
    <div className="detalhe">
      <button className="detalhe-voltar" onClick={() => navigate(-1)}>
        ‹ Voltar
      </button>

      <section className="detalhe-placar">
        <p className="detalhe-competicao">
          {partida.competicao} · Rodada {partida.rodada}
        </p>

        <div className="detalhe-times">
          <div className="detalhe-time">
            <Escudo time={partida.timeCasa} tamanho={64} />
            <span>{partida.timeCasa}</span>
          </div>

          <div className="detalhe-gols">
            {partida.realizada ? (
              <>
                {partida.golsCasa} <span>x</span> {partida.golsFora}
              </>
            ) : (
              <span>x</span>
            )}
          </div>

          <div className="detalhe-time">
            <Escudo time={partida.timeFora} tamanho={64} />
            <span>{partida.timeFora}</span>
          </div>
        </div>

        <p className="detalhe-local">
          {formatarData(partida.data)} · {partida.estadio || "Local a definir"}
        </p>
      </section>

      {!partida.realizada && (
        <section className="detalhe-card">
          <h2>Esse jogo ainda não aconteceu</h2>
          <dl className="detalhe-infos">
            <dt>Data</dt>
            <dd>{formatarData(partida.data)}</dd>
            <dt>Estádio</dt>
            <dd>{partida.estadio || "A definir"}</dd>
            <dt>Árbitro</dt>
            <dd>{partida.arbitro || "A definir"}</dd>
          </dl>
        </section>
      )}

      {partida.realizada && (
        <>
          <ResumoIA idJogo={partida.idJogo} />

          <div className="detalhe-grid">
            <section className="detalhe-card">
              <h2 className="detalhe-card-titulo">Estatísticas</h2>

              <div className="legenda-times">
                <div className="legenda-time">
                  <span className="legenda-bolinha" style={{ backgroundColor: corCasa }} />
                  <span>{partida.timeCasa}</span>
                </div>
                <div className="legenda-time">
                  <span>{partida.timeFora}</span>
                  <span className="legenda-bolinha" style={{ backgroundColor: corFora }} />
                </div>
              </div>

              <BarraEstatistica titulo="Posse de bola (%)" casa={partida.posseCasa} fora={partida.posseFora} {...cores} />
              <BarraEstatistica titulo="xG" casa={partida.xgCasa} fora={partida.xgFora} casas={2} {...cores} />
              <BarraEstatistica titulo="Finalizações" casa={partida.chutesCasa} fora={partida.chutesFora} {...cores} />
              <BarraEstatistica titulo="Finalizações no gol" casa={partida.chutesNoGolCasa} fora={partida.chutesNoGolFora} {...cores} />
              <BarraEstatistica titulo="Escanteios" casa={partida.escanteiosCasa} fora={partida.escanteiosFora} {...cores} />
              <BarraEstatistica titulo="Cartões amarelos" casa={partida.amarelosCasa} fora={partida.amarelosFora} {...cores} />
              <BarraEstatistica titulo="Cartões vermelhos" casa={partida.vermelhosCasa} fora={partida.vermelhosFora} {...cores} />
            </section>

            <section className="detalhe-card">
              <h2>Informações do jogo</h2>
              <div className="info-jogo">
                <div className="info-item">
                  <Flag size={18} />
                  <span>Árbitro</span>
                  <Link to={`/arbitros/${gerarSlug(partida.arbitro)}?temporada=${partida.temporada}`}>{partida.arbitro}</Link>
                </div>
                <div className="info-item">
                  <MapPin size={18} />
                  <span>Estádio</span>
                  <Link to={`/estadios/${gerarSlug(partida.estadio)}?temporada=${partida.temporada}`}>{partida.estadio}</Link>
                </div>
                <div className="info-item">
                  <Users size={18} />
                  <span>Público</span>
                  <strong>{partida.publico > 0 ? partida.publico.toLocaleString("pt-BR") : "Não informado"}</strong>
                </div>
                <div className="info-item">
                  <Banknote size={18} />
                  <span>Renda</span>
                  <strong>{partida.renda > 0 ? formatarMoeda(partida.renda) : "Não informada"}</strong>
                </div>
                <div className="info-item">
                  <Ticket size={18} />
                  <span>Ticket médio</span>
                  <strong>{ticketMedio > 0 ? formatarMoeda(ticketMedio) : "Não informado"}</strong>
                </div>
                <div className="info-item">
                  <Hourglass size={18} />
                  <span>Paralisações</span>
                  <strong>{partida.paralisacoes}</strong>
                </div>

                <div className="info-item info-largo">
                  <Clock size={18} />
                  <span>Bola rolando</span>
                  <strong>
                    {partida.tempoBolaRolando} de {partida.tempoJogado}
                    <small> ({partida.percentualBolaRolando.toFixed(1)}%)</small>
                  </strong>
                  <div className="info-barra" aria-hidden="true">
                    <div style={{ width: `${Math.min(partida.percentualBolaRolando, 100)}%` }} />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      <AnalisePartida partida={partida} />
    </div>
  );
}

export default PartidaDetalhePage;