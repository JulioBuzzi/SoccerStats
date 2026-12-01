package com.julio.backend.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.julio.backend.model.ArbitroDetalhe;
import com.julio.backend.model.ArbitroResumo;
import com.julio.backend.model.EstatisticasArbitragem;
import com.julio.backend.model.JogoArbitrado;
import com.julio.backend.model.Partida;
import com.julio.backend.model.Retrospecto;
import com.julio.backend.model.TimeComArbitro;
import com.julio.backend.util.Slug;

@Service
public class ArbitroService {
    private static final int MINIMO_JOGOS_RANKING = 3;

    private final PartidaService partidaService;

    public ArbitroService(PartidaService partidaService) {
        this.partidaService = partidaService;
    }

    public List<ArbitroResumo> listar(Integer temporada) {
        Map<String, EstatisticasArbitragem> porArbitro = agruparPorArbitro(partidasOrdenadas(temporada));

        List<ArbitroResumo> lista = new ArrayList<>();
        for (Map.Entry<String, EstatisticasArbitragem> item : porArbitro.entrySet()) {
            lista.add(new ArbitroResumo(item.getKey(), Slug.gerar(item.getKey()), item.getValue()));
        }

        lista.sort((a, b) -> {
            int porJogos = Integer.compare(b.getEstatisticas().getJogos(), a.getEstatisticas().getJogos());
            return porJogos != 0 ? porJogos : a.getNome().compareTo(b.getNome());
        });

        return lista;
    }

    public ArbitroDetalhe detalhar(String slug, Integer temporada) {
        List<Partida> partidas = partidasOrdenadas(temporada);
        String nome = encontrarNome(partidas, slug);

        EstatisticasArbitragem estatisticas = new EstatisticasArbitragem();
        EstatisticasArbitragem liga = new EstatisticasArbitragem();
        List<JogoArbitrado> jogos = new ArrayList<>();
        Map<String, TimeComArbitro> times = new LinkedHashMap<>();

        for (Partida p : partidas) {
            JogoArbitrado jogo = new JogoArbitrado(p);
            liga.registrar(jogo);

            if (nomeDoArbitro(p).equals(nome)) {
                estatisticas.registrar(jogo);
                jogos.add(jogo);

                times.computeIfAbsent(p.getTimeCasa(), TimeComArbitro::new)
                        .registrar(p.getGolsCasa(), p.getGolsFora(), p.getAmarelosCasa(), p.getVermelhosCasa());
                times.computeIfAbsent(p.getTimeFora(), TimeComArbitro::new)
                        .registrar(p.getGolsFora(), p.getGolsCasa(), p.getAmarelosFora(), p.getVermelhosFora());
            }
        }

        List<TimeComArbitro> listaTimes = new ArrayList<>(times.values());
        listaTimes.sort((a, b) -> {
            int porJogos = Integer.compare(b.getJogos(), a.getJogos());
            return porJogos != 0 ? porJogos : a.getTime().compareTo(b.getTime());
        });

        ArbitroDetalhe detalhe = new ArbitroDetalhe();
        detalhe.setNome(nome);
        detalhe.setSlug(Slug.gerar(nome));
        detalhe.setEstatisticas(estatisticas);
        detalhe.setMediaLiga(liga);
        detalhe.setJogos(jogos);
        detalhe.setTimes(listaTimes);
        detalhe.setMinimoJogosRanking(MINIMO_JOGOS_RANKING);
        detalhe.setEstadios(estadiosDoArbitro(partidas, nome));

        preencherRanking(detalhe, partidas, nome);
        preencherRecordes(detalhe, jogos);

        return detalhe;
    }

    // Estádios onde o árbitro apitou; o retrospecto é do ponto de vista do mandante
    private List<Retrospecto> estadiosDoArbitro(List<Partida> partidas, String nome) {
        Map<String, Retrospecto> porEstadio = new LinkedHashMap<>();
        for (Partida p : partidas) {
            String estadio = p.getEstadio() == null ? "" : p.getEstadio().trim();
            if (!nomeDoArbitro(p).equals(nome) || estadio.isEmpty()) continue;
            porEstadio.computeIfAbsent(Slug.gerar(estadio), s -> new Retrospecto(estadio, s))
                    .registrar(p.getGolsCasa(), p.getGolsFora());
        }
        List<Retrospecto> lista = new ArrayList<>(porEstadio.values());
        lista.sort((a, b) -> {
            int porJogos = Integer.compare(b.getJogos(), a.getJogos());
            return porJogos != 0 ? porJogos : a.getNome().compareTo(b.getNome());
        });
        return lista;
    }

    private List<Partida> partidasOrdenadas(Integer temporada) {
        List<Partida> partidas = new ArrayList<>(partidaService.jogosRealizados(temporada));
        partidas.sort((p1, p2) -> {
            int porData = p1.getData().compareTo(p2.getData());
            return porData != 0 ? porData : p1.getIdJogo().compareTo(p2.getIdJogo());
        });
        return partidas;
    }

    private String nomeDoArbitro(Partida p) {
        return p.getArbitro() == null ? "" : p.getArbitro().trim();
    }

    private Map<String, EstatisticasArbitragem> agruparPorArbitro(List<Partida> partidas) {
        Map<String, EstatisticasArbitragem> porArbitro = new LinkedHashMap<>();
        for (Partida p : partidas) {
            String nome = nomeDoArbitro(p);
            if (nome.isEmpty()) continue;
            porArbitro.computeIfAbsent(nome, n -> new EstatisticasArbitragem()).registrar(new JogoArbitrado(p));
        }
        return porArbitro;
    }

    private String encontrarNome(List<Partida> partidas, String slug) {
        for (Partida p : partidas) {
            String nome = nomeDoArbitro(p);
            if (!nome.isEmpty() && Slug.gerar(nome).equals(slug)) {
                return nome;
            }
        }
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Árbitro não encontrado");
    }

    private void preencherRanking(ArbitroDetalhe detalhe, List<Partida> partidas, String nome) {
        Map<String, EstatisticasArbitragem> porArbitro = agruparPorArbitro(partidas);

        List<Map.Entry<String, EstatisticasArbitragem>> elegiveis = new ArrayList<>();
        for (Map.Entry<String, EstatisticasArbitragem> item : porArbitro.entrySet()) {
            if (item.getValue().getJogos() >= MINIMO_JOGOS_RANKING) {
                elegiveis.add(item);
            }
        }
        elegiveis.sort((a, b) -> Double.compare(b.getValue().getMediaCartoes(), a.getValue().getMediaCartoes()));

        detalhe.setTotalArbitrosRanking(elegiveis.size());
        for (int i = 0; i < elegiveis.size(); i++) {
            if (elegiveis.get(i).getKey().equals(nome)) {
                detalhe.setPosicaoRankingCartoes(i + 1);
            }
        }
    }

    private void preencherRecordes(ArbitroDetalhe detalhe, List<JogoArbitrado> jogos) {
        JogoArbitrado maisCartoes = null;
        JogoArbitrado maisBolaRolando = null;
        JogoArbitrado menosBolaRolando = null;

        for (JogoArbitrado j : jogos) {
            if (maisCartoes == null || j.getCartoes() > maisCartoes.getCartoes()) {
                maisCartoes = j;
            }
            if (j.getSegundosJogados() > 0) {
                if (maisBolaRolando == null || j.getPercentualBolaRolando() > maisBolaRolando.getPercentualBolaRolando()) {
                    maisBolaRolando = j;
                }
                if (menosBolaRolando == null || j.getPercentualBolaRolando() < menosBolaRolando.getPercentualBolaRolando()) {
                    menosBolaRolando = j;
                }
            }
        }

        detalhe.setJogoMaisCartoes(maisCartoes);
        detalhe.setJogoMaisBolaRolando(maisBolaRolando);
        detalhe.setJogoMenosBolaRolando(menosBolaRolando);
    }
}