import { useEffect, useState } from "react";
import { Link } from "react-router";
import { buscarPartidas } from "../services/api";
import { useTemporada } from "../context/TemporadaContext";
import { calcularRodadaAtual } from "../utils/rodadas";

// "2026-10-22" vira "22/10"
function diaMes(data) {
  const [, mes, dia] = data.split("-");
  return `${dia}/${mes}`;
}

// Chip do header com a rodada atual da temporada (regra em utils/rodadas.js)
function RodadaAtual() {
  const { atual } = useTemporada();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    if (!atual) return;
    buscarPartidas(atual)
      .then((partidas) => setInfo(calcularRodadaAtual(partidas)))
      .catch(() => setInfo(null));
  }, [atual]);

  if (!info) {
    return null;
  }

  let texto = `${info.feitos} de ${info.total} jogos`;
  if (info.status === "encerrada") texto = "encerrada";
  if (info.status === "proxima") texto = `começa ${diaMes(info.inicio)}`;

  return (
    <Link to={`/?temporada=${atual}&rodada=${info.rodada}`} className="rodada-atual" title="Ver os jogos dessa rodada">
      {info.status === "andamento" && <span className="rodada-atual-ponto" aria-hidden="true" />}
      <strong>Rodada {info.rodada}</strong>
      <span>{texto}</span>
    </Link>
  );
}

export default RodadaAtual;