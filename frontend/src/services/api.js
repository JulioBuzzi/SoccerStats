const API_URL = import.meta.env.VITE_API_URL;

// "todas" vira 0 pro backend (0 = todas as temporadas juntas)
function comTemporada(endereco, temporada) {
  if (temporada === null || temporada === undefined) return endereco;
  const valor = temporada === "todas" ? 0 : temporada;
  return `${endereco}?temporada=${valor}`;
}

export async function buscarTemporadas() {
  const response = await fetch(`${API_URL}/partidas/temporadas`);
  if (!response.ok) {
    throw new Error("Erro ao buscar as temporadas");
  }
  return response.json();
}

export async function buscarPartidas(temporada) {
  const response = await fetch(comTemporada(`${API_URL}/partidas`, temporada));
  if (!response.ok) {
    throw new Error("Erro ao buscar partidas");
  }
  return response.json();
}

export async function buscarPartida(id) {
  const response = await fetch(`${API_URL}/partidas/${id}`);
  if (response.status === 404) {
    throw new Error("Partida não encontrada");
  }
  if (!response.ok) {
    throw new Error("Erro ao buscar a partida");
  }
  return response.json();
}

// recorte: "geral", "mandante", "visitante", "turno1" ou "turno2"
export async function buscarClassificacao(temporada, recorte) {
  let endereco = comTemporada(`${API_URL}/classificacao`, temporada);
  if (recorte && recorte !== "geral") {
    endereco += (endereco.includes("?") ? "&" : "?") + `recorte=${recorte}`;
  }
  const response = await fetch(endereco);
  if (!response.ok) {
    throw new Error("Erro ao buscar a classificação");
  }
  return response.json();
}

export async function buscarAnalise(id) {
  const response = await fetch(`${API_URL}/partidas/${id}/analise`);
  if (!response.ok) {
    throw new Error("Erro ao buscar a análise da partida");
  }
  return response.json();
}

export async function buscarPrevisoes(temporada) {
  const response = await fetch(comTemporada(`${API_URL}/partidas/previsoes`, temporada));
  if (!response.ok) {
    throw new Error("Erro ao buscar as previsões");
  }
  return response.json();
}

export async function buscarResumo(id) {
  const response = await fetch(`${API_URL}/partidas/${id}/resumo`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Erro ao buscar o resumo");
  }
  return response.json();
}

export async function gerarResumo(id) {
  const response = await fetch(`${API_URL}/partidas/${id}/resumo`, { method: "POST" });
  if (!response.ok) {
    const corpo = await response.json().catch(() => null);
    throw new Error(corpo?.message || "Erro ao gerar o resumo");
  }
  return response.json();
}

export async function buscarTime(slug, temporada) {
  const response = await fetch(comTemporada(`${API_URL}/times/${slug}`, temporada));
  if (response.status === 404) {
    throw new Error("Esse time não jogou nessa temporada");
  }
  if (!response.ok) {
    throw new Error("Erro ao buscar o time");
  }
  return response.json();
}

export async function buscarComparativoTimes(temporada) {
  const response = await fetch(comTemporada(`${API_URL}/times/comparativo`, temporada));
  if (!response.ok) {
    throw new Error("Erro ao buscar o comparativo dos times");
  }
  return response.json();
}

export async function buscarEstadios(temporada) {
  const response = await fetch(comTemporada(`${API_URL}/estadios`, temporada));
  if (!response.ok) {
    throw new Error("Erro ao buscar os estádios");
  }
  return response.json();
}

export async function buscarEstadio(slug, temporada) {
  const response = await fetch(comTemporada(`${API_URL}/estadios/${slug}`, temporada));
  if (response.status === 404) {
    throw new Error("Esse estádio não recebeu jogos nessa temporada");
  }
  if (!response.ok) {
    throw new Error("Erro ao buscar o estádio");
  }
  return response.json();
}

export async function buscarArbitros(temporada) {
  const response = await fetch(comTemporada(`${API_URL}/arbitros`, temporada));
  if (!response.ok) {
    throw new Error("Erro ao buscar os árbitros");
  }
  return response.json();
}

export async function buscarArbitro(slug, temporada) {
  const response = await fetch(comTemporada(`${API_URL}/arbitros/${slug}`, temporada));
  if (response.status === 404) {
    throw new Error("Esse árbitro não apitou nessa temporada");
  }
  if (!response.ok) {
    throw new Error("Erro ao buscar o árbitro");
  }
  return response.json();
}