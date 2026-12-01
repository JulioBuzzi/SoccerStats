import { useState, useEffect } from "react";
import { buscarResumo, gerarResumo } from "../services/api";
import "./ResumoIA.css";

function ResumoIA({ idJogo }) {
  const [resumo, setResumo] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    buscarResumo(idJogo)
      .then((dados) => setResumo(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, [idJogo]);

  function handleGerar() {
    setGerando(true);
    setErro(null);
    gerarResumo(idJogo)
      .then((dados) => setResumo(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setGerando(false));
  }

  function textoDoBotao() {
    if (gerando) return "Gerando resumo...";
    if (resumo) return "Gerar de novo";
    return "Gerar resumo com IA";
  }

  if (carregando) {
    return null;
  }

  return (
    <section className="resumo-ia">
      <div className="resumo-ia-topo">
        <h2>Resumo da partida</h2>
        <span className="resumo-ia-selo">IA</span>
      </div>

      {resumo ? (
        <div className="resumo-ia-texto">
          {resumo.texto
            .split(/\n+/)
            .filter((paragrafo) => paragrafo.trim() !== "")
            .map((paragrafo, i) => (
              <p key={i}>{paragrafo}</p>
            ))}
        </div>
      ) : (
        <p className="resumo-ia-vazio">
          Essa partida ainda não tem resumo. Clica no botão pra gerar um a partir das estatísticas.
        </p>
      )}

      {erro && <p className="resumo-ia-erro">{erro}</p>}

      <div className="resumo-ia-rodape">
        <span className="resumo-ia-nota">Texto gerado pelo Gemini a partir das estatísticas do jogo.</span>
        <button
          className={resumo ? "botao-secundario" : "botao-principal"}
          onClick={handleGerar}
          disabled={gerando}
        >
          {textoDoBotao()}
        </button>
      </div>
    </section>
  );
}

export default ResumoIA;