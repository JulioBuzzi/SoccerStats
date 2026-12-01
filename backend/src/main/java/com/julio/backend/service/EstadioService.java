package com.julio.backend.service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.julio.backend.model.EstadioDetalhe;
import com.julio.backend.model.EstadioResumo;
import com.julio.backend.model.EstatisticasArbitragem;
import com.julio.backend.model.EstatisticasPublico;
import com.julio.backend.model.JogoArbitrado;
import com.julio.backend.model.Partida;
import com.julio.backend.model.Retrospecto;
import com.julio.backend.util.Estadios;
import com.julio.backend.util.Slug;

@Service
public class EstadioService {
    private final PartidaService partidaService;

    public EstadioService(PartidaService partidaService) {
        this.partidaService = partidaService;
    }

    // Lista de estádios (cards), do que teve mais jogos pro que teve menos
    public List<EstadioResumo> listar(Integer temporada) {
        Map<String, List<Partida>> porEstadio = agruparPorEstadio(partidasOrdenadas(temporada));

        List<EstadioResumo> lista = new ArrayList<>();
        for (List<Partida> jogos : porEstadio.values()) {
            String nome = nomeMaisUsado(jogos);
            lista.add(new EstadioResumo(nome, Slug.gerar(nome), Estadios.capacidade(nome),
                    mandantes(jogos), estatisticas(jogos), torcida(jogos)));
        }

        lista.sort((a, b) -> {
            int porJogos = Integer.compare(b.getEstatisticas().getJogos(), a.getEstatisticas().getJogos());
            return porJogos != 0 ? porJogos : a.getNome().compareTo(b.getNome());
        });
        return lista;
    }

    // Página de um estádio com tudo que dá pra calcular
    public EstadioDetalhe detalhar(String slug, Integer temporada) {
        List<Partida> todas = partidasOrdenadas(temporada);
        Map<String, List<Partida>> porEstadio = agruparPorEstadio(todas);

        List<Partida> jogos = porEstadio.get(slug);
        if (jogos == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Estádio não encontrado");
        }

        String nome = nomeMaisUsado(jogos);
        EstadioDetalhe detalhe = new EstadioDetalhe();
        detalhe.setNome(nome);
        detalhe.setSlug(slug);
        detalhe.setCapacidade(Estadios.capacidade(nome));

        detalhe.setEstatisticas(estatisticas(jogos));
        detalhe.setMediaLiga(estatisticas(todas));
        detalhe.setTorcida(torcida(jogos));
        detalhe.setTorcidaLiga(torcida(todas));

        preencherRankings(detalhe, porEstadio);

        detalhe.setMandantes(retrospectoMandantes(jogos));
        detalhe.setVisitantes(retrospectoVisitantes(jogos));
        detalhe.setArbitros(retrospectoArbitros(jogos));

        List<JogoArbitrado> lista = new ArrayList<>();
        for (Partida p : jogos) {
            lista.add(new JogoArbitrado(p));
        }
        detalhe.setJogos(lista);
        preencherRecordes(detalhe, lista);

        return detalhe;
    }

    private List<Partida> partidasOrdenadas(Integer temporada) {
        List<Partida> partidas = new ArrayList<>(partidaService.jogosRealizados(temporada));
        partidas.sort((p1, p2) -> {
            int porData = p1.getData().compareTo(p2.getData());
            return porData != 0 ? porData : p1.getIdJogo().compareTo(p2.getIdJogo());
        });
        return partidas;
    }

    // Junta os jogos pelo slug do estádio, assim "Maracanã" e "Maracana" contam como o mesmo
    private Map<String, List<Partida>> agruparPorEstadio(List<Partida> partidas) {
        Map<String, List<Partida>> porEstadio = new LinkedHashMap<>();
        for (Partida p : partidas) {
            String nome = p.getEstadio() == null ? "" : p.getEstadio().trim();
            if (nome.isEmpty()) continue;
            porEstadio.computeIfAbsent(Slug.gerar(nome), s -> new ArrayList<>()).add(p);
        }
        return porEstadio;
    }

    // Se o mesmo estádio foi escrito de jeitos diferentes, mostra o jeito que aparece mais vezes
    private String nomeMaisUsado(List<Partida> jogos) {
        Map<String, Integer> contagem = new HashMap<>();
        for (Partida p : jogos) {
            contagem.merge(p.getEstadio().trim(), 1, Integer::sum);
        }
        return contagem.entrySet().stream()
                .max(Map.Entry.<String, Integer>comparingByValue().thenComparing(Map.Entry.comparingByKey()))
                .get().getKey();
    }

    private EstatisticasArbitragem estatisticas(List<Partida> jogos) {
        EstatisticasArbitragem e = new EstatisticasArbitragem();
        for (Partida p : jogos) {
            e.registrar(new JogoArbitrado(p));
        }
        return e;
    }

    private EstatisticasPublico torcida(List<Partida> jogos) {
        EstatisticasPublico t = new EstatisticasPublico();
        for (Partida p : jogos) {
            t.registrar(p);
        }
        return t;
    }

    // times que mandaram jogo no estádio, do que mais jogou lá pro que menos jogou
    private List<String> mandantes(List<Partida> jogos) {
        Map<String, Integer> contagem = new LinkedHashMap<>();
        for (Partida p : jogos) {
            contagem.merge(p.getTimeCasa(), 1, Integer::sum);
        }
        List<String> nomes = new ArrayList<>(contagem.keySet());
        nomes.sort((a, b) -> Integer.compare(contagem.get(b), contagem.get(a)));
        return nomes;
    }

    private List<Retrospecto> retrospectoMandantes(List<Partida> jogos) {
        Map<String, Retrospecto> porTime = new LinkedHashMap<>();
        for (Partida p : jogos) {
            porTime.computeIfAbsent(p.getTimeCasa(), t -> new Retrospecto(t, Slug.gerar(t)))
                    .registrar(p.getGolsCasa(), p.getGolsFora());
        }
        return ordenarPorJogos(porTime);
    }

    private List<Retrospecto> retrospectoVisitantes(List<Partida> jogos) {
        Map<String, Retrospecto> porTime = new LinkedHashMap<>();
        for (Partida p : jogos) {
            porTime.computeIfAbsent(p.getTimeFora(), t -> new Retrospecto(t, Slug.gerar(t)))
                    .registrar(p.getGolsFora(), p.getGolsCasa());
        }
        return ordenarPorJogos(porTime);
    }

    // pros árbitros, o retrospecto é do ponto de vista do mandante (vitória = mandante venceu)
    private List<Retrospecto> retrospectoArbitros(List<Partida> jogos) {
        Map<String, Retrospecto> porArbitro = new LinkedHashMap<>();
        for (Partida p : jogos) {
            String arbitro = p.getArbitro() == null ? "" : p.getArbitro().trim();
            if (arbitro.isEmpty()) continue;
            porArbitro.computeIfAbsent(arbitro, a -> new Retrospecto(a, Slug.gerar(a)))
                    .registrar(p.getGolsCasa(), p.getGolsFora());
        }
        return ordenarPorJogos(porArbitro);
    }

    private List<Retrospecto> ordenarPorJogos(Map<String, Retrospecto> mapa) {
        List<Retrospecto> lista = new ArrayList<>(mapa.values());
        lista.sort((a, b) -> {
            int porJogos = Integer.compare(b.getJogos(), a.getJogos());
            return porJogos != 0 ? porJogos : a.getNome().compareTo(b.getNome());
        });
        return lista;
    }

    // Posição do estádio entre todos por público médio e por ocupação (só quem tem o dado)
    private void preencherRankings(EstadioDetalhe detalhe, Map<String, List<Partida>> porEstadio) {
        List<String> slugs = new ArrayList<>(porEstadio.keySet());
        Map<String, EstatisticasPublico> torcidas = new HashMap<>();
        for (String s : slugs) {
            torcidas.put(s, torcida(porEstadio.get(s)));
        }

        List<String> porPublico = new ArrayList<>(slugs);
        porPublico.removeIf(s -> torcidas.get(s).getPublicoMedio() == 0);
        porPublico.sort(Comparator.comparingDouble((String s) -> torcidas.get(s).getPublicoMedio()).reversed());

        List<String> porOcupacao = new ArrayList<>(slugs);
        porOcupacao.removeIf(s -> torcidas.get(s).getOcupacaoMedia() == 0);
        porOcupacao.sort(Comparator.comparingDouble((String s) -> torcidas.get(s).getOcupacaoMedia()).reversed());

        detalhe.setTotalEstadios(slugs.size());
        detalhe.setPosicaoPublico(porPublico.indexOf(detalhe.getSlug()) + 1);
        detalhe.setPosicaoOcupacao(porOcupacao.indexOf(detalhe.getSlug()) + 1);
    }

    private void preencherRecordes(EstadioDetalhe detalhe, List<JogoArbitrado> jogos) {
        JogoArbitrado maiorPublico = null;
        JogoArbitrado menorPublico = null;
        JogoArbitrado maisGols = null;
        JogoArbitrado maiorGoleada = null;
        JogoArbitrado maisCartoes = null;
        JogoArbitrado maiorRenda = null;

        for (JogoArbitrado j : jogos) {
            if (j.getPublico() > 0) {
                if (maiorPublico == null || j.getPublico() > maiorPublico.getPublico()) maiorPublico = j;
                if (menorPublico == null || j.getPublico() < menorPublico.getPublico()) menorPublico = j;
            }
            if (j.getRenda() > 0 && (maiorRenda == null || j.getRenda() > maiorRenda.getRenda())) maiorRenda = j;
            if (maisGols == null || j.getGols() > maisGols.getGols()) maisGols = j;
            if (j.getSaldoAbsoluto() > 0 && (maiorGoleada == null || j.getSaldoAbsoluto() > maiorGoleada.getSaldoAbsoluto()
                    || (j.getSaldoAbsoluto() == maiorGoleada.getSaldoAbsoluto() && j.getGols() > maiorGoleada.getGols()))) {
                maiorGoleada = j;
            }
            if (maisCartoes == null || j.getCartoes() > maisCartoes.getCartoes()) maisCartoes = j;
        }

        detalhe.setJogoMaiorPublico(maiorPublico);
        detalhe.setJogoMenorPublico(menorPublico);
        detalhe.setJogoMaisGols(maisGols);
        detalhe.setJogoMaiorGoleada(maiorGoleada);
        detalhe.setJogoMaisCartoes(maisCartoes);
        detalhe.setJogoMaiorRenda(maiorRenda);
    }
}