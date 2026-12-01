export const ZONAS = {
  libertadores: 4,
  preLibertadores: 1,
  sulAmericana: 6,
  rebaixamento: 4,
};

export const CORES_ZONA = {
  libertadores: "#2E9E4F",
  preLibertadores: "#E8851A",
  sulAmericana: "#2F6FD6",
  rebaixamento: "#D93636",
};

export const COR_SEM_ZONA = "#6B7770";

export const NOMES_ZONA = {
  libertadores: "Fase de grupos da Libertadores",
  preLibertadores: "Fase preliminar da Libertadores",
  sulAmericana: "Fase de grupos da Sul-Americana",
  rebaixamento: "Rebaixamento",
};

export function zonaDaPosicao(posicao, totalTimes) {
  const fimLibertadores = ZONAS.libertadores;
  const fimPre = fimLibertadores + ZONAS.preLibertadores;
  const fimSula = fimPre + ZONAS.sulAmericana;

  if (posicao <= fimLibertadores) return "libertadores";
  if (posicao <= fimPre) return "preLibertadores";
  if (posicao <= fimSula) return "sulAmericana";
  if (posicao > totalTimes - ZONAS.rebaixamento) return "rebaixamento";
  return null;
}

export function faixasDasZonas(totalTimes) {
  const fimLibertadores = ZONAS.libertadores;
  const fimPre = fimLibertadores + ZONAS.preLibertadores;
  const fimSula = fimPre + ZONAS.sulAmericana;

  return [
    { zona: "libertadores", inicio: 1, fim: fimLibertadores },
    { zona: "preLibertadores", inicio: fimLibertadores + 1, fim: fimPre },
    { zona: "sulAmericana", inicio: fimPre + 1, fim: fimSula },
    { zona: "rebaixamento", inicio: totalTimes - ZONAS.rebaixamento + 1, fim: totalTimes },
  ];
}