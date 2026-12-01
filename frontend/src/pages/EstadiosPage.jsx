import { useState, useEffect } from "react";
import { Link } from "react-router";
import { buscarEstadios } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import SeletorTemporada from "../components/SeletorTemporada";
import Carregando from "../components/Carregando";
import FotoEstadio from "../components/FotoEstadio";
import Escudo from "../components/Escudo";
import "./EstadiosPage.css";

function numero(valor, casas = 0) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

// opções do "Ordenar por"
const ORDENS = [
  { chave: "jogos", nome: "Jogos", valor: (e) => e.estatisticas.jogos },
  { chave: "capacidade", nome: "Capacidade", valor: (e) => e.capacidade },
  { chave: "publico", nome: "Público médio", valor: (e) => e.torcida.publicoMedio },
  { chave: "ocupacao", nome: "Ocupação", valor: (e) => e.torcida.ocupacaoMedia },
  { chave: "gols", nome: "Gols por jogo", valor: (e) => e.estatisticas.mediaGols },
  { chave: "mandante", nome: "Vitórias do mandante", valor: (e) => e.estatisticas.percentualVitoriaMandante },
];

function EstadiosPage() {
  const [temporada, setTemporada] = useTemporadaDaPagina(true);
  const [estadios, setEstadios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ordem, setOrdem] = useState("jogos");

  useEffect(() => {
    setLoading(true);
    setError(null);
    buscarEstadios(temporada)
      .then((dados) => setEstadios(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  const criterio = ORDENS.find((o) => o.chave === ordem);
  const ordenados = [...estadios].sort((a, b) => criterio.valor(b) - criterio.valor(a));

  return (
    <div>
      <div className="pagina-topo">
        <h1>Estádios</h1>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
      </div>

      <div className="estadios-controles">
        <p>{estadios.length} estádios receberam jogos. Clica em um pra ver tudo sobre ele.</p>
        <label className="estadios-ordenar">
          Ordenar por
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
            {ORDENS.map((o) => (
              <option key={o.chave} value={o.chave}>
                {o.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="estadios-grid">
        {ordenados.map((estadio) => {
          const e = estadio.estatisticas;
          const t = estadio.torcida;
          const ocupacao = Math.min(t.ocupacaoMedia, 100);

          return (
            <Link key={estadio.slug} to={`/estadios/${estadio.slug}?temporada=${temporada}`} className="estadio-card">
              <FotoEstadio slug={estadio.slug} nome={estadio.nome} altura={140} />

              <div className="estadio-card-corpo">
                <div className="estadio-card-titulo">
                  <span className="estadio-card-nome">{estadio.nome}</span>
                  <span className="estadio-card-capacidade">
                    {estadio.capacidade > 0 ? `${numero(estadio.capacidade)} lugares` : "Capacidade não cadastrada"}
                  </span>
                </div>

                <div className="estadio-card-mandantes">
                  {estadio.mandantes.map((time) => (
                    <span key={time} title={time}>
                      <Escudo time={time} tamanho={22} />
                    </span>
                  ))}
                </div>

                <div className="estadio-card-numeros">
                  <div>
                    <strong>{e.jogos}</strong>
                    <span>Jogos</span>
                  </div>
                  <div>
                    <strong>{t.publicoMedio > 0 ? numero(t.publicoMedio) : "-"}</strong>
                    <span>Público médio</span>
                  </div>
                  <div>
                    <strong>{numero(e.mediaGols, 2)}</strong>
                    <span>Gols/jogo</span>
                  </div>
                </div>

                {t.ocupacaoMedia > 0 && (
                  <div className="estadio-card-ocupacao">
                    <div className="estadio-card-ocupacao-topo">
                      <span>Ocupação média</span>
                      <strong>{numero(t.ocupacaoMedia, 1)}%</strong>
                    </div>
                    <div className="estadio-card-barra">
                      <div style={{ width: `${ocupacao}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default EstadiosPage;