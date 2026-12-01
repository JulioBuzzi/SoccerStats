package com.julio.backend.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.julio.backend.model.ArbitroDoTime;
import com.julio.backend.model.DesempenhoFaixa;
import com.julio.backend.model.EstatisticasPublico;
import com.julio.backend.model.EstatisticasRecorte;
import com.julio.backend.model.JogoDoTime;
import com.julio.backend.model.Partida;
import com.julio.backend.model.PontoEvolucao;
import com.julio.backend.model.TimeClassificacao;
import com.julio.backend.model.TimeComparativo;
import com.julio.backend.model.TimeDetalhe;
import com.julio.backend.util.Slug;

@Service
public class TimeService {
    private final PartidaService partidaService;
    private final ClassificacaoService classificacaoService;

    public TimeService(PartidaService partidaService, ClassificacaoService classificacaoService) {
        this.partidaService = partidaService;
        this.classificacaoService = classificacaoService;
    }

    private List<Partida> partidasOrdenadas(Integer temporada) {
        List<Partida> partidas = new ArrayList<>(partidaService.jogosRealizados(temporada));
        partidas.sort((p1, p2) -> {
            int porData = p1.getData().compareTo(p2.getData());
            return porData != 0 ? porData : p1.getIdJogo().compareTo(p2.getIdJogo());
        });
        return partidas;
    }

    // Aba "Comparativo": os números de todos os times, na ordem da classificação
    public List<TimeComparativo> comparativo(Integer temporada) {
        List<Partida> partidas = partidasOrdenadas(temporada);
        List<TimeClassificacao> tabela = classificacaoService.calcularClassificacao(partidas);

        Map<String, TimeComparativo> porTime = new LinkedHashMap<>();
        for (int i = 0; i < tabela.size(); i++) {
            String nome = tabela.get(i).getTime();
            porTime.put(nome, new TimeComparativo(nome, Slug.gerar(nome), i + 1));
        }

        for (Partida p : partidas) {
            TimeComparativo casa = porTime.get(p.getTimeCasa());
            TimeComparativo fora = porTime.get(p.getTimeFora());

            JogoDoTime jogoCasa = JogoDoTime.doPontoDeVista(p, p.getTimeCasa());
            casa.getGeral().registrar(jogoCasa);
            casa.getCasa().registrar(jogoCasa);
            casa.getTorcida().registrar(p);

            JogoDoTime jogoFora = JogoDoTime.doPontoDeVista(p, p.getTimeFora());
            fora.getGeral().registrar(jogoFora);
            fora.getFora().registrar(jogoFora);
        }

        return new ArrayList<>(porTime.values());
    }

    public TimeDetalhe detalhar(String slug, Integer temporada) {
        List<Partida> partidas = partidasOrdenadas(temporada);

        String nome = encontrarNome(partidas, slug);

        TimeDetalhe detalhe = new TimeDetalhe();
        detalhe.setNome(nome);
        detalhe.setSlug(Slug.gerar(nome));

        List<TimeClassificacao> tabela = classificacaoService.calcularClassificacao(partidas);
        detalhe.setPosicao(classificacaoService.posicaoDoTime(tabela, nome));
        detalhe.setTotalTimes(tabela.size());

        EstatisticasRecorte geral = new EstatisticasRecorte();
        EstatisticasRecorte casa = new EstatisticasRecorte();
        EstatisticasRecorte fora = new EstatisticasRecorte();
        EstatisticasRecorte liga = new EstatisticasRecorte();
        EstatisticasPublico torcida = new EstatisticasPublico();
        EstatisticasPublico torcidaLiga = new EstatisticasPublico();
        List<JogoDoTime> jogos = new ArrayList<>();

        for (Partida p : partidas) {
            liga.registrar(JogoDoTime.doPontoDeVista(p, p.getTimeCasa()));
            liga.registrar(JogoDoTime.doPontoDeVista(p, p.getTimeFora()));
            torcidaLiga.registrar(p);

            if (p.getTimeCasa().equals(nome)) {
                torcida.registrar(p);
            }

            if (p.getTimeCasa().equals(nome) || p.getTimeFora().equals(nome)) {
                JogoDoTime jogo = JogoDoTime.doPontoDeVista(p, nome);
                jogos.add(jogo);
                geral.registrar(jogo);
                if (jogo.isMandante()) {
                    casa.registrar(jogo);
                } else {
                    fora.registrar(jogo);
                }
            }
        }

        detalhe.setGeral(geral);
        detalhe.setCasa(casa);
        detalhe.setFora(fora);
        detalhe.setMediaLiga(liga);
        detalhe.setTorcida(torcida);
        detalhe.setTorcidaLiga(torcidaLiga);
        detalhe.setJogos(jogos);
        // o gráfico de posição só faz sentido dentro de uma temporada
        boolean todas = temporada != null && temporada == PartidaService.TODAS;
        detalhe.setEvolucao(todas ? new ArrayList<>() : calcularEvolucao(partidas, jogos, nome));

        detalhe.setFaixas(calcularFaixas(partidas, tabela, nome));
        detalhe.setArbitros(calcularArbitros(partidas, nome));

        preencherRecordes(detalhe, jogos);
        preencherSequencias(detalhe, jogos);
        preencherPublico(detalhe, jogos);

        return detalhe;
    }

    // Separa os jogos do time pela posição atual do adversário na tabela
    private List<DesempenhoFaixa> calcularFaixas(List<Partida> partidas, List<TimeClassificacao> tabela, String nome) {
        int total = tabela.size();
        DesempenhoFaixa g6 = new DesempenhoFaixa("Contra o G6", "Adversários hoje entre o 1º e o 6º");
        DesempenhoFaixa meio = new DesempenhoFaixa("Contra o meio", "Adversários hoje entre o 7º e o " + (total - 4) + "º");
        DesempenhoFaixa z4 = new DesempenhoFaixa("Contra o Z4", "Adversários hoje entre o " + (total - 3) + "º e o " + total + "º");

        for (Partida p : partidas) {
            if (!p.getTimeCasa().equals(nome) && !p.getTimeFora().equals(nome)) continue;

            JogoDoTime jogo = JogoDoTime.doPontoDeVista(p, nome);
            int posicaoAdversario = classificacaoService.posicaoDoTime(tabela, jogo.getAdversario());

            if (posicaoAdversario <= 6) g6.registrar(jogo);
            else if (posicaoAdversario > total - 4) z4.registrar(jogo);
            else meio.registrar(jogo);
        }

        return List.of(g6, meio, z4);
    }

    // Agrupa os jogos do time por árbitro, do que mais apitou pro que menos apitou
    private List<ArbitroDoTime> calcularArbitros(List<Partida> partidas, String nome) {
        Map<String, ArbitroDoTime> porArbitro = new LinkedHashMap<>();

        for (Partida p : partidas) {
            if (!p.getTimeCasa().equals(nome) && !p.getTimeFora().equals(nome)) continue;
            String arbitro = p.getArbitro() == null ? "" : p.getArbitro().trim();
            if (arbitro.isEmpty()) continue;

            porArbitro.computeIfAbsent(arbitro, a -> new ArbitroDoTime(a, Slug.gerar(a)))
                    .registrar(JogoDoTime.doPontoDeVista(p, nome));
        }

        List<ArbitroDoTime> lista = new ArrayList<>(porArbitro.values());
        lista.sort((a, b) -> {
            int porJogos = Integer.compare(b.getJogos(), a.getJogos());
            return porJogos != 0 ? porJogos : a.getNome().compareTo(b.getNome());
        });
        return lista;
    }

    private String encontrarNome(List<Partida> partidas, String slug) {
        for (Partida p : partidas) {
            if (Slug.gerar(p.getTimeCasa()).equals(slug)) return p.getTimeCasa();
            if (Slug.gerar(p.getTimeFora()).equals(slug)) return p.getTimeFora();
        }
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Time não encontrado");
    }

    private List<PontoEvolucao> calcularEvolucao(List<Partida> partidas, List<JogoDoTime> jogos, String nome) {
        List<PontoEvolucao> evolucao = new ArrayList<>();
        int pontos = 0;

        for (int i = 0; i < jogos.size(); i++) {
            JogoDoTime jogo = jogos.get(i);
            pontos += jogo.getPontos();

            List<Partida> ateEsseDia = new ArrayList<>();
            for (Partida p : partidas) {
                if (!p.getData().isAfter(jogo.getData())) {
                    ateEsseDia.add(p);
                }
            }

            List<TimeClassificacao> tabela = classificacaoService.calcularClassificacao(ateEsseDia);
            int posicao = classificacaoService.posicaoDoTime(tabela, nome);

            evolucao.add(new PontoEvolucao(i + 1, jogo, pontos, posicao));
        }

        return evolucao;
    }

    private void preencherRecordes(TimeDetalhe detalhe, List<JogoDoTime> jogos) {
        JogoDoTime maiorVitoria = null;
        JogoDoTime maiorDerrota = null;

        for (JogoDoTime j : jogos) {
            if (j.getSaldo() > 0) {
                if (maiorVitoria == null || j.getSaldo() > maiorVitoria.getSaldo()
                        || (j.getSaldo() == maiorVitoria.getSaldo() && j.getGolsPro() > maiorVitoria.getGolsPro())) {
                    maiorVitoria = j;
                }
            }
            if (j.getSaldo() < 0) {
                if (maiorDerrota == null || j.getSaldo() < maiorDerrota.getSaldo()
                        || (j.getSaldo() == maiorDerrota.getSaldo() && j.getGolsContra() > maiorDerrota.getGolsContra())) {
                    maiorDerrota = j;
                }
            }
        }

        detalhe.setMaiorVitoria(maiorVitoria);
        detalhe.setMaiorDerrota(maiorDerrota);
    }

    private void preencherSequencias(TimeDetalhe detalhe, List<JogoDoTime> jogos) {
        int vitoriasSeguidas = 0;
        int invicto = 0;
        int semVencer = 0;
        int maiorVitorias = 0;
        int maiorInvicto = 0;
        int maiorSemVencer = 0;

        for (JogoDoTime j : jogos) {
            String r = j.getResultado();

            vitoriasSeguidas = r.equals("V") ? vitoriasSeguidas + 1 : 0;
            invicto = !r.equals("D") ? invicto + 1 : 0;
            semVencer = !r.equals("V") ? semVencer + 1 : 0;

            maiorVitorias = Math.max(maiorVitorias, vitoriasSeguidas);
            maiorInvicto = Math.max(maiorInvicto, invicto);
            maiorSemVencer = Math.max(maiorSemVencer, semVencer);
        }

        detalhe.setInvictoAtual(invicto);
        detalhe.setSemVencerAtual(semVencer);
        detalhe.setMaiorSequenciaVitorias(maiorVitorias);
        detalhe.setMaiorInvencibilidade(maiorInvicto);
        detalhe.setMaiorSequenciaSemVencer(maiorSemVencer);

        if (!jogos.isEmpty()) {
            String ultimo = jogos.get(jogos.size() - 1).getResultado();
            int quantidade = 0;
            for (int i = jogos.size() - 1; i >= 0 && jogos.get(i).getResultado().equals(ultimo); i--) {
                quantidade++;
            }
            detalhe.setSequenciaAtualTipo(ultimo);
            detalhe.setSequenciaAtualQuantidade(quantidade);
        }
    }

    private void preencherPublico(TimeDetalhe detalhe, List<JogoDoTime> jogos) {
        int somaPublico = 0;
        int jogosComPublico = 0;
        int maiorPublico = 0;
        double rendaTotal = 0;

        for (JogoDoTime j : jogos) {
            if (j.isMandante()) {
                if (j.getPublico() > 0) {
                    somaPublico += j.getPublico();
                    jogosComPublico++;
                    maiorPublico = Math.max(maiorPublico, j.getPublico());
                }
                rendaTotal += j.getRenda();
            }
        }

        detalhe.setPublicoMedioCasa(jogosComPublico == 0 ? 0 : (double) somaPublico / jogosComPublico);
        detalhe.setMaiorPublicoCasa(maiorPublico);
        detalhe.setRendaTotalCasa(rendaTotal);
    }
}