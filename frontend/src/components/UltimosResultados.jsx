import "./UltimosResultados.css";

const NOMES = { V: "Vitória", E: "Empate", D: "Derrota" };

function UltimosResultados({ resultados, className = "" }) {
  return (
    <div className={`ultimos-resultados ${className}`}>
      {resultados.map((resultado, i) => (
        <span key={i} className={`resultado resultado-${resultado}`} title={NOMES[resultado]}>
          {resultado}
        </span>
      ))}
    </div>
  );
}

export default UltimosResultados;