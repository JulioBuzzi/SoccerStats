package com.julio.backend.service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.julio.backend.model.Partida;

@Service
public class PartidaService {
    // temporada=0 na URL significa "todas as temporadas juntas"
    public static final int TODAS = 0;

    private static final DateTimeFormatter FORMATO_DATA = DateTimeFormatter.ofPattern("dd/MM/yyyy");

    @Value("${csv.url}")
    private String csvUrl;

    @Value("${cache.minutos:5}")
    private int minutosDeCache;

    private List<Partida> partidasEmCache = null;
    private long horaDoCache = 0;

    public synchronized List<Partida> listarPartidas() {
        long agora = System.currentTimeMillis();
        long validade = minutosDeCache * 60_000L;
        boolean cacheValido = partidasEmCache != null && agora - horaDoCache < validade;

        if (cacheValido) {
            return partidasEmCache;
        }

        try {
            partidasEmCache = Collections.unmodifiableList(lerPlanilha());
            horaDoCache = agora;
        } catch (RuntimeException e) {
            if (partidasEmCache == null) {
                throw e;
            }
            System.out.println("Não deu pra atualizar a planilha, usando a última versão: " + e.getMessage());
        }

        return partidasEmCache;
    }

    public synchronized void limparCache() {
        partidasEmCache = null;
    }

    private int converterInt(String valor) {
        if (valor == null || valor.isBlank()) return 0;
        return Integer.parseInt(valor.trim());
    }

    private double converterDouble(String valor) {
        if (valor == null || valor.isBlank()) return 0;
        String limpo = valor.trim()
                .replace(",", ".")
                .replace("%", "");
        return Double.parseDouble(limpo);
    }

    private LocalDate converterData(String valor) {
        return LocalDate.parse(valor.trim(), FORMATO_DATA);
    }

    private String baixarCsv() {
        HttpClient client = HttpClient.newBuilder()
                .followRedirects(HttpClient.Redirect.NORMAL)
                .build();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(csvUrl))
                .GET()
                .build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                throw new RuntimeException("Erro ao baixar CSV. Status: " + response.statusCode());
            }

            return response.body();
        } catch (IOException e) {
            throw new RuntimeException("Erro de conexão ao baixar o CSV", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new RuntimeException("Download do CSV foi interrompido", e);
        }
    }

    private List<Partida> lerPlanilha() {
        String csv = baixarCsv();

        CSVFormat formato = CSVFormat.DEFAULT.builder()
                .setHeader()
                .setSkipHeaderRecord(true)
                .setIgnoreHeaderCase(true)
                .get();

        List<Partida> partidas = new ArrayList<>();

        try (CSVParser parser = CSVParser.parse(csv, formato)) {

            for (CSVRecord registro : parser) {

                if (registro.get("id_jogo").isBlank()
                        || registro.get("data").isBlank()
                        || registro.get("time_casa").isBlank()
                        || registro.get("time_fora").isBlank()) {
                    continue;
                }

                LocalDate data = converterData(registro.get("data"));
                boolean realizada = !registro.get("gols_casa").isBlank() && !registro.get("gols_fora").isBlank();

                int temporada = data.getYear();
                if (registro.isMapped("temporada") && !registro.get("temporada").isBlank()) {
                    temporada = converterInt(registro.get("temporada"));
                }

                Partida partida = new Partida(
                        registro.get("id_jogo").trim(),
                        data,
                        converterInt(registro.get("rodada")),
                        registro.get("competicao"),
                        registro.get("time_casa").trim(),
                        registro.get("time_fora").trim(),
                        converterInt(registro.get("gols_casa")),
                        converterInt(registro.get("gols_fora")),
                        converterInt(registro.get("saldo_casa")),
                        registro.get("resultado_casa"),
                        converterInt(registro.get("posse_casa_%")),
                        converterInt(registro.get("posse_fora_%")),
                        converterDouble(registro.get("xG_casa")),
                        converterDouble(registro.get("xG_fora")),
                        converterInt(registro.get("chutes_casa")),
                        converterInt(registro.get("chutes_fora")),
                        converterInt(registro.get("chutes_no_gol_casa")),
                        converterInt(registro.get("chutes_no_gol_fora")),
                        converterInt(registro.get("escanteios_casa")),
                        converterInt(registro.get("escanteios_fora")),
                        converterInt(registro.get("cartoes_amarelos_casa")),
                        converterInt(registro.get("cartoes_amarelos_fora")),
                        converterInt(registro.get("cartoes_vermelhos_casa")),
                        converterInt(registro.get("cartoes_vermelhos_fora")),
                        registro.get("tempo_jogado"),
                        registro.get("tempo_bola_rolando"),
                        converterDouble(registro.get("%_bola_rolando")),
                        converterInt(registro.get("quantidade_paralizacoes")),
                        registro.get("arbitro"),
                        registro.get("estádio"),
                        converterInt(registro.get("Público")),
                        converterDouble(registro.get("Renda")),
                        temporada,
                        realizada
                );

                partidas.add(partida);
            }

        } catch (IOException e) {
            throw new RuntimeException("Erro ao ler o CSV", e);
        }

        return partidas;
    }

    public List<Integer> listarTemporadas() {
        List<Integer> temporadas = new ArrayList<>();
        for (Partida p : listarPartidas()) {
            if (!temporadas.contains(p.getTemporada())) {
                temporadas.add(p.getTemporada());
            }
        }
        temporadas.sort(Collections.reverseOrder());
        return temporadas;
    }

    public int temporadaAtual() {
        int atual = 0;
        for (Partida p : listarPartidas()) {
            if (p.isRealizada()) {
                atual = Math.max(atual, p.getTemporada());
            }
        }
        if (atual == 0) {
            List<Integer> temporadas = listarTemporadas();
            atual = temporadas.isEmpty() ? LocalDate.now().getYear() : temporadas.get(0);
        }
        return atual;
    }

    public List<Partida> partidasDaTemporada(Integer temporada) {
        if (temporada != null && temporada == TODAS) {
            return listarPartidas();
        }

        int escolhida = temporada == null ? temporadaAtual() : temporada;
        List<Partida> resultado = new ArrayList<>();
        for (Partida p : listarPartidas()) {
            if (p.getTemporada() == escolhida) {
                resultado.add(p);
            }
        }
        return resultado;
    }

    public List<Partida> jogosRealizados(Integer temporada) {
        List<Partida> resultado = new ArrayList<>();
        for (Partida p : partidasDaTemporada(temporada)) {
            if (p.isRealizada()) {
                resultado.add(p);
            }
        }
        return resultado;
    }

    public Optional<Partida> buscarPorId(String id) {
        return listarPartidas().stream()
                .filter(partida -> partida.getIdJogo().equalsIgnoreCase(id))
                .findFirst();
    }
}