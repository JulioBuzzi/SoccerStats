import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { buscarArbitros } from "../services/api";
import { useTemporadaDaPagina } from "../context/TemporadaContext";
import SeletorTemporada from "../components/SeletorTemporada";
import Carregando from "../components/Carregando";
import Alternador from "../components/Alternador";
import ArbitroCard from "../components/ArbitroCard";
import "./ArbitrosPage.css";

const MINIMO_JOGOS = 3;

const COLUNAS = [
  { chave: "jogos", nome: "J", titulo: "Jogos apitados", casas: 0 },
  { chave: "mediaCartoes", nome: "Cartões/J", titulo: "Cartões por jogo", casas: 2 },
  { chave: "mediaAmarelos", nome: "Amarelos/J", titulo: "Amarelos por jogo", casas: 2 },
  { chave: "vermelhos", nome: "Vermelhos", titulo: "Total de vermelhos", casas: 0 },
  { chave: "percentualJogosComVermelho", nome: "Jogos c/ verm.", titulo: "Jogos com pelo menos um vermelho", casas: 0, sufixo: "%" },
  { chave: "percentualMaisDe45Cartoes", nome: "5+ cartões", titulo: "Jogos com 5 cartões ou mais", casas: 0, sufixo: "%" },
  { chave: "mediaPercentualBolaRolando", nome: "Bola rolando", titulo: "Média de bola rolando", casas: 1, sufixo: "%" },
  { chave: "mediaParalisacoes", nome: "Paralis./J", titulo: "Paralisações por jogo", casas: 1 },
  { chave: "percentualVitoriaMandante", nome: "Vit. mandante", titulo: "Vitórias do mandante", casas: 0, sufixo: "%" },
];

function numero(valor, casas) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function ArbitrosPage() {
  const navigate = useNavigate();
  const [temporada, setTemporada] = useTemporadaDaPagina(true);
  const [arbitros, setArbitros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ordem, setOrdem] = useState({ chave: "jogos", decrescente: true });
  const [visao, setVisao] = useState("cards");

  useEffect(() => {
    setLoading(true);
    buscarArbitros(temporada)
      .then((dados) => setArbitros(dados))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [temporada]);

  if (loading) {
    return <Carregando />;
  }

  if (error) {
    return <p>Erro: {error}</p>;
  }

  function ordenarPor(chave) {
    if (ordem.chave === chave) {
      setOrdem({ chave, decrescente: !ordem.decrescente });
    } else {
      setOrdem({ chave, decrescente: true });
    }
  }

  const ordenados = [...arbitros].sort((a, b) => {
    const diferenca = a.estatisticas[ordem.chave] - b.estatisticas[ordem.chave];
    return ordem.decrescente ? -diferenca : diferenca;
  });

  const elegiveis = arbitros.filter((a) => a.estatisticas.jogos >= MINIMO_JOGOS);

  function melhorPor(chave, maior = true) {
    return elegiveis.reduce((melhor, atual) => {
      if (!melhor) return atual;
      const a = atual.estatisticas[chave];
      const b = melhor.estatisticas[chave];
      return (maior ? a > b : a < b) ? atual : melhor;
    }, null);
  }

  const destaques = [
    { titulo: "Mais cartões por jogo", arbitro: melhorPor("mediaCartoes"), chave: "mediaCartoes", casas: 2 },
    { titulo: "Menos cartões por jogo", arbitro: melhorPor("mediaCartoes", false), chave: "mediaCartoes", casas: 2 },
    { titulo: "Mais vermelhos", arbitro: melhorPor("vermelhos"), chave: "vermelhos", casas: 0 },
    { titulo: "Mais bola rolando", arbitro: melhorPor("mediaPercentualBolaRolando"), chave: "mediaPercentualBolaRolando", casas: 1, sufixo: "%" },
  ];

  return (
    <div className="arbitros">
      <div className="pagina-topo">
        <h1>Árbitros</h1>
        <SeletorTemporada valor={temporada} aoMudar={setTemporada} permitirTodas />
      </div>
      <p className="arbitros-subtitulo">
        {arbitros.length} árbitros apitaram jogos do campeonato. Clica em um nome pra ver tudo sobre ele.
      </p>

      <div className="arbitros-destaques">
        {destaques.map(
          (d) =>
            d.arbitro && (
              <Link key={d.titulo} to={`/arbitros/${d.arbitro.slug}?temporada=${temporada}`} className="arbitros-destaque">
                <span className="arbitros-destaque-titulo">{d.titulo}</span>
                <strong>
                  {numero(d.arbitro.estatisticas[d.chave], d.casas)}
                  {d.sufixo}
                </strong>
                <span className="arbitros-destaque-nome">{d.arbitro.nome}</span>
              </Link>
            )
        )}
      </div>
      <p className="arbitros-nota">Destaques consideram só quem apitou {MINIMO_JOGOS} jogos ou mais.</p>

      <div className="arbitros-controles">
        <Alternador
          opcoes={[
            { chave: "cards", nome: "Cards" },
            { chave: "tabela", nome: "Tabela" },
          ]}
          valor={visao}
          aoMudar={setVisao}
        />
        {visao === "cards" && (
          <label className="arbitros-ordenar">
            Ordenar por
            <select
              value={ordem.chave}
              onChange={(e) => setOrdem({ chave: e.target.value, decrescente: true })}
            >
              {COLUNAS.map((coluna) => (
                <option key={coluna.chave} value={coluna.chave}>
                  {coluna.titulo}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {visao === "cards" ? (
        <div className="arbitros-cards">
          {ordenados.map((arbitro) => (
            <ArbitroCard
              key={arbitro.slug}
              arbitro={arbitro}
              temporada={temporada}
              destaque={destaques.find((d) => d.arbitro && d.arbitro.slug === arbitro.slug)?.titulo}
            />
          ))}
        </div>
      ) : (
        <div className="arbitros-tabela-caixa">
          <table className="arbitros-tabela">
            <thead>
              <tr>
                <th className="coluna-nome">Árbitro</th>
                {COLUNAS.map((coluna) => (
                  <th key={coluna.chave} title={coluna.titulo}>
                    <button onClick={() => ordenarPor(coluna.chave)}>
                      {coluna.nome}
                      {ordem.chave === coluna.chave && (ordem.decrescente ? " ▼" : " ▲")}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ordenados.map((arbitro) => (
                <tr key={arbitro.slug} onClick={() => navigate(`/arbitros/${arbitro.slug}?temporada=${temporada}`)}>
                  <td className="coluna-nome">
                    <Link to={`/arbitros/${arbitro.slug}?temporada=${temporada}`} onClick={(e) => e.stopPropagation()}>
                      {arbitro.nome}
                    </Link>
                  </td>
                  {COLUNAS.map((coluna) => (
                    <td key={coluna.chave} className={ordem.chave === coluna.chave ? "ordenada" : ""}>
                      {numero(arbitro.estatisticas[coluna.chave], coluna.casas)}
                      {coluna.sufixo}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ArbitrosPage;