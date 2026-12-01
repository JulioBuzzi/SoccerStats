import { createContext, useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { buscarTemporadas } from "../services/api";
import Carregando from "../components/Carregando";

const TemporadaContext = createContext(null);

// Busca uma vez só a lista de temporadas e qual é a atual
export function TemporadaProvider({ children }) {
  const [temporadas, setTemporadas] = useState([]);
  const [atual, setAtual] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarTemporadas()
      .then((dados) => {
        setTemporadas(dados.temporadas);
        setAtual(dados.atual);
      })
      .catch(() => setAtual(null))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) {
    return <Carregando telaCheia />;
  }

  return (
    <TemporadaContext.Provider value={{ temporadas, atual }}>
      {children}
    </TemporadaContext.Provider>
  );
}

export function useTemporada() {
  return useContext(TemporadaContext);
}

// Cada página guarda a temporada escolhida no endereço (?temporada=2026 ou ?temporada=todas).
// Se não tiver nada no endereço, usa a temporada atual.
export function useTemporadaDaPagina(permitirTodas = false) {
  const { atual } = useTemporada();
  const [searchParams, setSearchParams] = useSearchParams();
  const daUrl = searchParams.get("temporada");

  let temporada = atual;
  if (daUrl === "todas" && permitirTodas) {
    temporada = "todas";
  } else if (daUrl && !isNaN(Number(daUrl))) {
    temporada = Number(daUrl);
  }

  // troca só a temporada e mantém o resto do endereço (tipo a aba escolhida);
  // a rodada é apagada porque cada temporada tem as suas
  function setTemporada(nova) {
    const novos = new URLSearchParams(searchParams);
    novos.set("temporada", nova);
    novos.delete("rodada");
    setSearchParams(novos);
  }

  return [temporada, setTemporada];
}