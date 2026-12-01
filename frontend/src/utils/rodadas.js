// Regra da "rodada atual", usada no chip do header e na rodada que a aba Partidas abre.
//
// 1. Pega a rodada mais alta que já tem jogo com placar.
// 2. Se ela já acabou (todos os jogos com placar) e a próxima rodada já está
//    toda cadastrada na planilha, a rodada atual passa a ser a próxima.
// 3. Status da rodada escolhida:
//    - "encerrada": todos os jogos têm placar
//    - "andamento": algum jogo tem placar, ou já chegou o dia do primeiro jogo
//    - "proxima":   nenhum jogo tem placar e o primeiro jogo ainda não chegou

// data de hoje no formato da planilha (2026-10-22), no fuso do computador
function hojeTexto() {
  const hoje = new Date();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${hoje.getFullYear()}-${mes}-${dia}`;
}

export function calcularRodadaAtual(partidas) {
  if (partidas.length === 0) return null;

  const rodadas = [...new Set(partidas.map((p) => p.rodada))].sort((a, b) => a - b);
  const jogosDa = (rodada) => partidas.filter((p) => p.rodada === rodada);

  // quantos jogos uma rodada completa tem (metade do número de times)
  const times = new Set(partidas.flatMap((p) => [p.timeCasa, p.timeFora]));
  const jogosPorRodada = Math.floor(times.size / 2);

  const realizadas = partidas.filter((p) => p.realizada);
  let rodada = realizadas.length > 0 ? Math.max(...realizadas.map((p) => p.rodada)) : rodadas[0];

  const acabou = jogosDa(rodada).every((p) => p.realizada);
  const proxima = rodadas.find((r) => r > rodada);
  if (acabou && proxima !== undefined && jogosDa(proxima).length >= jogosPorRodada) {
    rodada = proxima;
  }

  const jogos = jogosDa(rodada);
  const feitos = jogos.filter((p) => p.realizada).length;
  const inicio = jogos.map((p) => p.data).sort()[0];

  let status = "andamento";
  if (feitos === jogos.length) status = "encerrada";
  else if (feitos === 0 && hojeTexto() < inicio) status = "proxima";

  return { rodada, feitos, total: jogos.length, inicio, status };
}