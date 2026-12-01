import { gerarSlug } from "./formatadores";

const CORES_TIMES = {
  "flamengo": { primaria: "#C8102E", secundaria: "#1A1A1A" },
  "palmeiras": { primaria: "#006437", secundaria: "#7FBF7F" },
  "athletico-paranaense": { primaria: "#C8102E", secundaria: "#1A1A1A" },
  "fluminense": { primaria: "#7A1E3A", secundaria: "#00613C" },
  "bahia": { primaria: "#0060A8", secundaria: "#D52B1E" },
  "cruzeiro": { primaria: "#0033A0", secundaria: "#6CA0DC" },
  "atletico-mineiro": { primaria: "#1A1A1A", secundaria: "#8A8A8A" },
  "santos": { primaria: "#1A1A1A", secundaria: "#8A8A8A" },
  "bragantino": { primaria: "#D7182A", secundaria: "#1C2A54" },
  "sao-paulo": { primaria: "#E30613", secundaria: "#1A1A1A" },
  "coritiba": { primaria: "#00544D", secundaria: "#6FAF8F" },
  "botafogo": { primaria: "#1A1A1A", secundaria: "#8A8A8A" },
  "vitoria": { primaria: "#D2232A", secundaria: "#1A1A1A" },
  "mirassol": { primaria: "#F2C200", secundaria: "#00753B" },
  "vasco-da-gama": { primaria: "#1A1A1A", secundaria: "#C8102E" },
  "vasco": { primaria: "#1A1A1A", secundaria: "#C8102E" },
  "corinthians": { primaria: "#1A1A1A", secundaria: "#8A8A8A" },
  "internacional": { primaria: "#D2001F", secundaria: "#8A8A8A" },
  "gremio": { primaria: "#0D80BF", secundaria: "#1A1A1A" },
  "remo": { primaria: "#0B1F4B", secundaria: "#5B7DB8" },
  "chapecoense": { primaria: "#00843D", secundaria: "#8DC63F" },
  // times de 2025
  "sport": { primaria: "#D71920", secundaria: "#1A1A1A" },
  "ceara": { primaria: "#1A1A1A", secundaria: "#8A8A8A" },
  "fortaleza": { primaria: "#1D4E9E", secundaria: "#E30613" },
  "juventude": { primaria: "#00843D", secundaria: "#8DC63F" },
};

const COR_PADRAO = { primaria: "#0E7A3E", secundaria: "#9AA6A0" };
const COR_NEUTRA = "#9AA6A0";
const DISTANCIA_MINIMA = 100;

function buscarCores(time) {
  return CORES_TIMES[gerarSlug(time)] || COR_PADRAO;
}

function hexParaRgb(hex) {
  const numero = parseInt(hex.replace("#", ""), 16);
  return {
    r: (numero >> 16) & 255,
    g: (numero >> 8) & 255,
    b: numero & 255,
  };
}

function distanciaEntreCores(cor1, cor2) {
  const a = hexParaRgb(cor1);
  const b = hexParaRgb(cor2);
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
}

function saoParecidas(cor1, cor2) {
  return distanciaEntreCores(cor1, cor2) < DISTANCIA_MINIMA;
}

export function coresDoConfronto(timeCasa, timeFora) {
  const casa = buscarCores(timeCasa);
  const fora = buscarCores(timeFora);

  const corCasa = casa.primaria;
  let corFora = fora.primaria;

  if (saoParecidas(corCasa, corFora)) {
    corFora = fora.secundaria;
  }

  if (saoParecidas(corCasa, corFora)) {
    corFora = COR_NEUTRA;
  }

  return { corCasa, corFora };
}

export function corPrincipal(time) {
  return buscarCores(time).primaria;
}