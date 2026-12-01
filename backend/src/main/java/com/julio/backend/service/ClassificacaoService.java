package com.julio.backend.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.julio.backend.model.Partida;
import com.julio.backend.model.TimeClassificacao;

@Service
public class ClassificacaoService {
    private static final int ULTIMA_RODADA_DO_1_TURNO = 19;

    private final PartidaService partidaService;

    public ClassificacaoService(PartidaService partidaService) {
        this.partidaService = partidaService;
    }

    public List<TimeClassificacao> calcularClassificacao() {
        return calcularClassificacao((Integer) null);
    }

    public List<TimeClassificacao> calcularClassificacao(Integer temporada) {
        return calcularClassificacao(partidaService.jogosRealizados(temporada));
    }

    // recorte: "geral", "mandante" (só jogos em casa), "visitante" (só fora),
    // "turno1" (rodadas 1 a 19) ou "turno2" (rodadas 20 a 38)
    public List<TimeClassificacao> calcularClassificacao(Integer temporada, String recorte) {
        List<Partida> partidas = partidaService.jogosRealizados(temporada);
        String r = recorte == null ? "geral" : recorte;

        if (r.equals("turno1") || r.equals("turno2")) {
            List<Partida> doTurno = new ArrayList<>();
            for (Partida p : partidas) {
                boolean primeiroTurno = p.getRodada() <= ULTIMA_RODADA_DO_1_TURNO;
                if (primeiroTurno == r.equals("turno1")) {
                    doTurno.add(p);
                }
            }
            return calcularClassificacao(doTurno);
        }

        boolean contaCasa = !r.equals("visitante");
        boolean contaFora = !r.equals("mandante");
        return calcularClassificacao(partidas, contaCasa, contaFora);
    }

    public List<TimeClassificacao> calcularClassificacao(List<Partida> listaDePartidas) {
        return calcularClassificacao(listaDePartidas, true, true);
    }

    public List<TimeClassificacao> calcularClassificacao(List<Partida> listaDePartidas, boolean contaCasa, boolean contaFora) {
        Map<String, TimeClassificacao> tabela = new HashMap<>();

        List<Partida> partidas = new ArrayList<>(listaDePartidas);
        partidas.sort((p1, p2) -> p1.getData().compareTo(p2.getData()));

        for (Partida partida : partidas) {
            var casa = tabela.getOrDefault(partida.getTimeCasa(), new TimeClassificacao(partida.getTimeCasa()));
            var fora = tabela.getOrDefault(partida.getTimeFora(), new TimeClassificacao(partida.getTimeFora()));

            if (contaCasa) {
                casa.registrarJogo(partida.getGolsCasa(), partida.getGolsFora(), partida.getAmarelosCasa(), partida.getVermelhosCasa());
            }
            if (contaFora) {
                fora.registrarJogo(partida.getGolsFora(), partida.getGolsCasa(), partida.getAmarelosFora(), partida.getVermelhosFora());
            }

            tabela.put(casa.getTime(), casa);
            tabela.put(fora.getTime(), fora);
        }

        List<TimeClassificacao> lista = new ArrayList<>(tabela.values());
        lista.sort((t1, t2) -> {
            if (t2.getPontos() != t1.getPontos()) {
                return Integer.compare(t2.getPontos(), t1.getPontos());
            } else if (t2.getVitorias() != t1.getVitorias()) {
                return Integer.compare(t2.getVitorias(), t1.getVitorias());
            } else if (t2.getSaldo() != t1.getSaldo()) {
                return Integer.compare(t2.getSaldo(), t1.getSaldo());
            } else if (t2.getGolsPro() != t1.getGolsPro()) {
                return Integer.compare(t2.getGolsPro(), t1.getGolsPro());
            } else if (t1.getVermelhos() != t2.getVermelhos()) {
                return Integer.compare(t1.getVermelhos(), t2.getVermelhos());
            } else {
                return Integer.compare(t1.getAmarelos(), t2.getAmarelos());
            }
        });

        return lista;
    }

    public int posicaoDoTime(List<TimeClassificacao> tabela, String time) {
        for (int i = 0; i < tabela.size(); i++) {
            if (tabela.get(i).getTime().equals(time)) {
                return i + 1;
            }
        }
        return 0;
    }
}