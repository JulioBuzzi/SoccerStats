import { useState, useEffect } from "react";
import { buscarClassificacao } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import SeletorTemporada from "../components/SeletorTemporada";
import Alternador from "../components/Alternador";
import Carregando from "../components/Carregando";
import Escudo from "../components/Escudo";
import { zonaDaPosicao, CORES_ZONA, NOMES_ZONA } from "../utils/zonas";
import "./ClassificacaoPage.css";

const RECORTES = [
  { chave: "geral", nome: "Geral" },
  { chave: "mandante", nome: "Mandante" },
  { chave: "visitante", nome: "Visitante" },
  { chave: "turno1", nome: "1º turno" },
  { chave: "turno2", nome: "2º turno" },
];


function ClassificacaoPage() {
  const [recorte, setRecorte] = useState("geral");
  const [temporada, setTemporada] = useTemporadaDaPagina();
  const [classificacao, setClassificacao] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    buscarClassificacao(temporada, recorte)
      .then((dados) => setClassificacao(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [temporada, recorte]);

  const NOMES_RESULTADO = { V: "Vitória", E: "Empate", D: "Derrota" };

  function formatarSaldo(saldo) {
    return saldo > 0 ? `+${saldo}` : saldo;
  }

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  return (
    <div>
      <div className="pagina-topo">
        <h1>Classificação</h1>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} />
      </div>

      <div className="linha-filtros">
        <Alternador opcoes={RECORTES} valor={recorte} aoMudar={setRecorte} />
      </div>

      {/* no celular a tabela rola pro lado em vez de estourar a tela */}
      <div style={{ overflowX: "auto" }}>
      <table className="tabela-classificacao">
        <thead>
          <tr>
            <th>#</th>
            <th className="coluna-time">Time</th>
            <th>P</th>
            <th>J</th>
            <th>V</th>
            <th>E</th>
            <th>D</th>
            <th>GP</th>
            <th>GC</th>
            <th>SG</th>
            <th>%</th>
            <th>Últimas 5</th>
          </tr>
        </thead>
        <tbody>
          {classificacao.map((time, index) => {
            // zona de Libertadores/rebaixamento só faz sentido na tabela geral
            const zona = recorte === "geral" ? zonaDaPosicao(index + 1, classificacao.length) : null;
            return (
            <tr
              key={time.time}
              className={zona ? "com-zona" : ""}
              style={{ "--cor-zona": CORES_ZONA[zona] }}
            >
              <td className="posicao">{index + 1}</td>
              <td className="coluna-time">
                <div className="time-info">
                  <Escudo time={time.time} tamanho={24} />
                  <span>{time.time}</span>
                </div>
              </td>
              <td className="pontos">{time.pontos}</td>
              <td>{time.jogos}</td>
              <td>{time.vitorias}</td>
              <td>{time.empates}</td>
              <td>{time.derrotas}</td>
              <td>{time.golsPro}</td>
              <td>{time.golsContra}</td>
              <td>{formatarSaldo(time.saldo)}</td>
              <td>{time.aproveitamento.toFixed(1)}</td>
              <td>
                <div className="ultimos5">
                  {time.ultimos5.map((resultado, i) => (
                    <span
                      key={i}
                      className={`bolinha bolinha-${resultado}`}
                      title={NOMES_RESULTADO[resultado]}
                    >
                      {resultado}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
      </div>

      {recorte === "geral" && (
        <div className="legenda">
          {Object.keys(CORES_ZONA).map((zona) => (
            <div key={zona} className="legenda-item">
              <span className="legenda-cor" style={{ backgroundColor: CORES_ZONA[zona] }} />
              <span>{NOMES_ZONA[zona]}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ClassificacaoPage;