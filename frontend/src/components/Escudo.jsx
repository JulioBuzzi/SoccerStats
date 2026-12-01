import { gerarSlug } from "../utils/formatadores";

function Escudo({ time, tamanho = 28 }) {
  return (
    <img
      src={`/escudos/${gerarSlug(time)}.png`}
      alt=""
      width={tamanho}
      height={tamanho}
      style={{ objectFit: "contain", flexShrink: 0 }}
      onError={(e) => (e.currentTarget.style.visibility = "hidden")}
    />
  );
}

export default Escudo;