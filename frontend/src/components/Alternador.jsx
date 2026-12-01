import "./Alternador.css";

// Grupo de botões onde só um fica marcado (tipo "Geral | Em casa | Fora")
// opcoes = [{ chave: "geral", nome: "Geral" }, ...]
function Alternador({ opcoes, valor, aoMudar }) {
  return (
    <div className="alternador">
      {opcoes.map((opcao) => (
        <button
          key={opcao.chave}
          className={valor === opcao.chave ? "ativo" : ""}
          onClick={() => aoMudar(opcao.chave)}
        >
          {opcao.nome}
        </button>
      ))}
    </div>
  );
}

export default Alternador;