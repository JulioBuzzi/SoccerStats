// Todas as métricas da aba "Comparativo".
// origem "torcida" = só jogos em casa (não muda com Geral/Em casa/Fora)
// origem "recorte" = muda conforme o botão Geral / Em casa / Fora
// maiorMelhor: true = quanto maior melhor, false = quanto menor melhor, null = neutro
// formato: como mostrar o número (veja formatarValor lá embaixo)

export const GRUPOS = [
  {
    nome: "Torcida",
    metricas: [
      { chave: "ticketMedio", nome: "Ticket médio", origem: "torcida", formato: "moeda", maiorMelhor: null, descricao: "Renda ÷ público nos jogos em casa" },
      { chave: "publicoMedio", nome: "Público médio", origem: "torcida", formato: "inteiro", maiorMelhor: true, descricao: "Média de público nos jogos em casa" },
      { chave: "ocupacaoMedia", nome: "Ocupação do estádio", origem: "torcida", formato: "pct", maiorMelhor: true, descricao: "Público ÷ capacidade do estádio, média dos jogos em casa" },
      { chave: "maiorPublico", nome: "Maior público", origem: "torcida", formato: "inteiro", maiorMelhor: true, descricao: "Maior público num jogo em casa" },
      { chave: "rendaTotal", nome: "Renda total", origem: "torcida", formato: "moedaInteira", maiorMelhor: true, descricao: "Soma da renda dos jogos em casa" },
      { chave: "rendaMedia", nome: "Renda por jogo", origem: "torcida", formato: "moedaInteira", maiorMelhor: true, descricao: "Renda média por jogo em casa" },
    ],
  },
  {
    nome: "Desempenho",
    metricas: [
      { chave: "pontos", nome: "Pontos", origem: "recorte", formato: "inteiro", maiorMelhor: true },
      { chave: "aproveitamento", nome: "Aproveitamento", origem: "recorte", formato: "pct", maiorMelhor: true },
      { chave: "pontosPorJogo", nome: "Pontos por jogo", origem: "recorte", formato: "dec2", maiorMelhor: true },
      { chave: "vitorias", nome: "Vitórias", origem: "recorte", formato: "inteiro", maiorMelhor: true },
      { chave: "empates", nome: "Empates", origem: "recorte", formato: "inteiro", maiorMelhor: null },
      { chave: "derrotas", nome: "Derrotas", origem: "recorte", formato: "inteiro", maiorMelhor: false },
      { chave: "saldo", nome: "Saldo de gols", origem: "recorte", formato: "sinalInteiro", maiorMelhor: true },
    ],
  },
  {
    nome: "Ataque",
    metricas: [
      { chave: "golsPro", nome: "Gols marcados", origem: "recorte", formato: "inteiro", maiorMelhor: true },
      { chave: "mediaGolsPro", nome: "Gols por jogo", origem: "recorte", formato: "dec2", maiorMelhor: true },
      { chave: "mediaXgPro", nome: "xG por jogo", origem: "recorte", formato: "dec2", maiorMelhor: true },
      { chave: "golsMenosXg", nome: "Gols − xG", origem: "recorte", formato: "sinal1", maiorMelhor: true, descricao: "Positivo = marcou mais do que as chances indicavam" },
      { chave: "mediaFinalizacoes", nome: "Finalizações por jogo", origem: "recorte", formato: "dec1", maiorMelhor: true },
      { chave: "mediaNoGol", nome: "Finalizações no gol por jogo", origem: "recorte", formato: "dec1", maiorMelhor: true },
      { chave: "precisaoFinalizacoes", nome: "Precisão das finalizações", origem: "recorte", formato: "pct", maiorMelhor: true, descricao: "% das finalizações que foram no gol" },
      { chave: "conversao", nome: "Conversão em gol", origem: "recorte", formato: "pct", maiorMelhor: true, descricao: "% das finalizações que viraram gol" },
      { chave: "percentualSemMarcar", nome: "Jogos sem marcar", origem: "recorte", formato: "pct", maiorMelhor: false },
    ],
  },
  {
    nome: "Defesa",
    metricas: [
      { chave: "golsContra", nome: "Gols sofridos", origem: "recorte", formato: "inteiro", maiorMelhor: false },
      { chave: "mediaGolsContra", nome: "Gols sofridos por jogo", origem: "recorte", formato: "dec2", maiorMelhor: false },
      { chave: "mediaXgContra", nome: "xG sofrido por jogo", origem: "recorte", formato: "dec2", maiorMelhor: false },
      { chave: "golsSofridosMenosXgContra", nome: "Gols sofridos − xG sofrido", origem: "recorte", formato: "sinal1", maiorMelhor: false, descricao: "Negativo = sofreu menos do que as chances do rival indicavam" },
      { chave: "mediaFinalizacoesContra", nome: "Finalizações sofridas por jogo", origem: "recorte", formato: "dec1", maiorMelhor: false },
      { chave: "mediaNoGolContra", nome: "Finalizações no gol sofridas por jogo", origem: "recorte", formato: "dec1", maiorMelhor: false },
      { chave: "jogosSemSofrer", nome: "Jogos sem tomar gol", origem: "recorte", formato: "inteiro", maiorMelhor: true },
      { chave: "percentualSemSofrer", nome: "% de jogos sem tomar gol", origem: "recorte", formato: "pct", maiorMelhor: true },
    ],
  },
  {
    nome: "Estilo",
    metricas: [
      { chave: "mediaPosse", nome: "Posse de bola", origem: "recorte", formato: "pct", maiorMelhor: null },
      { chave: "mediaEscanteios", nome: "Escanteios a favor por jogo", origem: "recorte", formato: "dec1", maiorMelhor: true },
      { chave: "mediaEscanteiosContra", nome: "Escanteios contra por jogo", origem: "recorte", formato: "dec1", maiorMelhor: false },
    ],
  },
  {
    nome: "Disciplina",
    metricas: [
      { chave: "mediaAmarelos", nome: "Amarelos por jogo", origem: "recorte", formato: "dec2", maiorMelhor: false },
      { chave: "vermelhos", nome: "Vermelhos", origem: "recorte", formato: "inteiro", maiorMelhor: false },
      { chave: "mediaVermelhos", nome: "Vermelhos por jogo", origem: "recorte", formato: "dec2", maiorMelhor: false },
    ],
  },
  {
    nome: "Tendências",
    metricas: [
      { chave: "percentualMaisDe25Gols", nome: "Mais de 2,5 gols", origem: "recorte", formato: "pct", maiorMelhor: null, descricao: "% dos jogos com 3 gols ou mais" },
      { chave: "percentualAmbosMarcam", nome: "Ambos marcam", origem: "recorte", formato: "pct", maiorMelhor: null, descricao: "% dos jogos em que os dois times marcaram" },
    ],
  },
];

export function valorDaMetrica(time, metrica, recorte) {
  if (metrica.origem === "torcida") {
    return time.torcida[metrica.chave];
  }
  return time[recorte][metrica.chave];
}

// métricas de torcida com 0 = time sem dado preenchido (não entra no ranking nem na média)
export function temDado(valor, metrica) {
  if (valor === null || valor === undefined) return false;
  if (metrica.origem === "torcida") return valor > 0;
  return true;
}

function numero(valor, casas) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

export function formatarValor(valor, formato) {
  switch (formato) {
    case "moeda":
      return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    case "moedaInteira":
      return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
    case "inteiro":
      return Math.round(valor).toLocaleString("pt-BR");
    case "sinalInteiro":
      return valor > 0 ? `+${valor}` : String(valor);
    case "pct":
      return `${numero(valor, 1)}%`;
    case "dec1":
      return numero(valor, 1);
    case "dec2":
      return numero(valor, 2);
    case "sinal1":
      return valor > 0 ? `+${numero(valor, 1)}` : numero(valor, 1);
    default:
      return String(valor);
  }
}