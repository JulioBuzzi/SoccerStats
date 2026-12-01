import { useTemporada } from "../context/TemporadaContext";
import "./SeletorTemporada.css";

function SeletorTemporada({ valor, aoMudar, permitirTodas = false }) {
  const { temporadas } = useTemporada();

  if (temporadas.length === 0) {
    return null;
  }

  const primeira = Math.min(...temporadas);

  function mudar(e) {
    const escolhida = e.target.value;
    aoMudar(escolhida === "todas" ? "todas" : Number(escolhida));
  }

  return (
    <label className="seletor-temporada">
      <span>Temporada</span>
      <select value={valor ?? ""} onChange={mudar}>
        {permitirTodas && <option value="todas">Desde {primeira}</option>}
        {temporadas.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SeletorTemporada;