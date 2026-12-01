package com.julio.backend.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.julio.backend.model.AnalisePartida;
import com.julio.backend.model.ConfrontoDireto;
import com.julio.backend.model.Partida;
import com.julio.backend.model.PrevisaoPartida;

@Service
public class AnaliseService {
    // com menos jogos que isso, a média do time naquele mando é pouco confiável
    private static final int MINIMO_JOGOS = 3;

    private final PartidaService partidaService;

    public AnaliseService(PartidaService partidaService) {
        this.partidaService = partidaService;
    }

    public AnalisePartida analisar(String id) {
        Partida partida = partidaService.buscarPorId(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Partida não encontrada"));

        ConfrontoDireto confronto = confrontoDireto(partida);
        PrevisaoPartida previsao = partida.isRealizada() ? null : prever(partida);
        return new AnalisePartida(confronto, previsao);
    }

    // Previsão de todos os jogos que ainda não aconteceram na temporada (pros cards da lista)
    public Map<String, PrevisaoPartida> previsoesDaTemporada(Integer temporada) {
        Map<String, PrevisaoPartida> previsoes = new LinkedHashMap<>();
        for (Partida p : partidaService.partidasDaTemporada(temporada)) {
            if (!p.isRealizada()) {
                previsoes.put(p.getIdJogo(), prever(p));
            }
        }
        return previsoes;
    }

    // Todos os jogos já realizados entre os dois times, de todas as temporadas, do mais novo pro mais antigo
    private ConfrontoDireto confrontoDireto(Partida partida) {
        String a = partida.getTimeCasa();
        String b = partida.getTimeFora();
        ConfrontoDireto confronto = new ConfrontoDireto(a, b);

        List<Partida> jogos = new ArrayList<>();
        for (Partida p : partidaService.listarPartidas()) {
            boolean mesmoConfronto = (p.getTimeCasa().equals(a) && p.getTimeFora().equals(b))
                    || (p.getTimeCasa().equals(b) && p.getTimeFora().equals(a));
            if (mesmoConfronto && p.isRealizada() && !p.getIdJogo().equals(partida.getIdJogo())) {
                jogos.add(p);
            }
        }
        jogos.sort((p1, p2) -> p2.getData().compareTo(p1.getData()));

        for (Partida p : jogos) {
            confronto.registrar(p);
        }
        return confronto;
    }

    // Gols esperados de cada lado = ataque do time x defesa do adversário, comparados com a média da liga.
    // Usa o xG do mandante jogando em casa e do visitante jogando fora.
    public PrevisaoPartida prever(Partida partida) {
        List<Partida> jogos = partidaService.jogosRealizados(partida.getTemporada());

        double somaXg = 0;
        for (Partida p : jogos) {
            somaXg += p.getXgCasa() + p.getXgFora();
        }
        double mediaLiga = jogos.isEmpty() ? 1.3 : somaXg / (jogos.size() * 2);

        double ataqueCasa = mediaXg(jogos, partida.getTimeCasa(), "casa", true, mediaLiga);
        double defesaCasa = mediaXg(jogos, partida.getTimeCasa(), "casa", false, mediaLiga);
        double ataqueFora = mediaXg(jogos, partida.getTimeFora(), "fora", true, mediaLiga);
        double defesaFora = mediaXg(jogos, partida.getTimeFora(), "fora", false, mediaLiga);

        double golsCasa = limitar(ataqueCasa * defesaFora / mediaLiga);
        double golsFora = limitar(ataqueFora * defesaCasa / mediaLiga);

        return new PrevisaoPartida(partida.getIdJogo(), golsCasa, golsFora);
    }

    // Média de xG criado (aFavor = true) ou sofrido (aFavor = false) de um time.
    // Tenta só jogos naquele mando; se tiver poucos, usa todos os jogos; se ainda tiver poucos, usa a média da liga.
    private double mediaXg(List<Partida> jogos, String time, String mando, boolean aFavor, double mediaLiga) {
        double somaMando = 0;
        int jogosMando = 0;
        double somaTodos = 0;
        int jogosTodos = 0;

        for (Partida p : jogos) {
            boolean emCasa = p.getTimeCasa().equals(time);
            boolean fora = p.getTimeFora().equals(time);
            if (!emCasa && !fora) continue;

            double xg;
            if (aFavor) {
                xg = emCasa ? p.getXgCasa() : p.getXgFora();
            } else {
                xg = emCasa ? p.getXgFora() : p.getXgCasa();
            }

            somaTodos += xg;
            jogosTodos++;
            if ((mando.equals("casa") && emCasa) || (mando.equals("fora") && fora)) {
                somaMando += xg;
                jogosMando++;
            }
        }

        if (jogosMando >= MINIMO_JOGOS) return somaMando / jogosMando;
        if (jogosTodos >= MINIMO_JOGOS) return somaTodos / jogosTodos;
        return mediaLiga;
    }

    private double limitar(double gols) {
        return Math.max(0.2, Math.min(4.0, gols));
    }
}