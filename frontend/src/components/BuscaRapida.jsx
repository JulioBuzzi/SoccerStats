import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { Search } from "lucide-react";
import { buscarClassificacao, buscarArbitros } from "../services/api";
import { gerarSlug } from "../utils/formatadores";
import { useTemporada } from "../context/TemporadaContext";
import Escudo from "./Escudo";
import FotoArbitro from "./FotoArbitro";
import "./BuscaRapida.css";

// tira acento e deixa minúsculo, pra "sao" achar "São Paulo"
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

const MAXIMO_RESULTADOS = 8;

// Campo do header que acha um time ou um árbitro e vai direto pra página dele
function BuscaRapida() {
  const navigate = useNavigate();
  const { atual } = useTemporada();
  const [texto, setTexto] = useState("");
  const [opcoes, setOpcoes] = useState(null);
  const [aberta, setAberta] = useState(false);
  const [selecionado, setSelecionado] = useState(0);
  const carregou = useRef(false);

  // só busca a lista de times e árbitros na primeira vez que o campo recebe foco
  function carregarOpcoes() {
    setAberta(true);
    if (carregou.current) return;
    carregou.current = true;

    // busca de todas as temporadas e da atual: quem não está na atual abre em "Desde ..."
    Promise.all([buscarClassificacao("todas"), buscarArbitros("todas"), buscarClassificacao(atual), buscarArbitros(atual)])
      .then(([times, arbitros, timesAtuais, arbitrosAtuais]) => {
        const nomesTimesAtuais = timesAtuais.map((t) => t.time);
        const nomesArbitrosAtuais = arbitrosAtuais.map((a) => a.nome);
        const listaTimes = times.map((t) => ({
          tipo: "time",
          nome: t.time,
          slug: gerarSlug(t.time),
          temporada: nomesTimesAtuais.includes(t.time) ? atual : "todas",
        }));
        const listaArbitros = arbitros.map((a) => ({
          tipo: "arbitro",
          nome: a.nome,
          slug: a.slug,
          temporada: nomesArbitrosAtuais.includes(a.nome) ? atual : "todas",
        }));
        setOpcoes([...listaTimes, ...listaArbitros]);
      })
      .catch(() => {
        carregou.current = false;
        setOpcoes([]);
      });
  }

  const busca = normalizar(texto);
  const resultados =
    busca.length === 0 || !opcoes
      ? []
      : opcoes.filter((o) => normalizar(o.nome).includes(busca)).slice(0, MAXIMO_RESULTADOS);

  function irPara(opcao) {
    const pasta = opcao.tipo === "time" ? "times" : "arbitros";
    navigate(`/${pasta}/${opcao.slug}?temporada=${opcao.temporada}`);
    setTexto("");
    setAberta(false);
  }

  function teclar(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelecionado((s) => Math.min(s + 1, resultados.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelecionado((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && resultados[selecionado]) {
      irPara(resultados[selecionado]);
    } else if (e.key === "Escape") {
      setAberta(false);
      e.target.blur();
    }
  }

  return (
    <div className="busca">
      <Search size={16} className="busca-icone" aria-hidden="true" />
      <input
        type="search"
        placeholder="Buscar time ou árbitro"
        aria-label="Buscar time ou árbitro"
        value={texto}
        onFocus={carregarOpcoes}
        onBlur={() => setTimeout(() => setAberta(false), 150)}
        onChange={(e) => {
          setTexto(e.target.value);
          setSelecionado(0);
          setAberta(true);
        }}
        onKeyDown={teclar}
      />

      {aberta && busca.length > 0 && (
        <div className="busca-resultados" role="listbox">
          {!opcoes && <p className="busca-vazio">Carregando...</p>}
          {opcoes && resultados.length === 0 && <p className="busca-vazio">Nada encontrado</p>}
          {resultados.map((opcao, i) => (
            <button
              key={`${opcao.tipo}-${opcao.slug}`}
              className={`busca-item ${i === selecionado ? "selecionado" : ""}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setSelecionado(i)}
              onClick={() => irPara(opcao)}
              role="option"
              aria-selected={i === selecionado}
            >
              {opcao.tipo === "time" ? (
                <Escudo time={opcao.nome} tamanho={22} />
              ) : (
                <FotoArbitro key={opcao.nome} nome={opcao.nome} tamanho={22} />
              )}
              <span>{opcao.nome}</span>
              <small>{opcao.tipo === "time" ? "Time" : "Árbitro"}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default BuscaRapida;