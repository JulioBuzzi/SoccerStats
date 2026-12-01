package com.julio.backend.service;

import java.io.File;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.julio.backend.client.GeminiClient;
import com.julio.backend.model.Partida;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

@Service
public class ResumoService {
    private static final DateTimeFormatter FORMATO_DATA = DateTimeFormatter.ofPattern("dd/MM/yyyy");
    private static final Locale PT_BR = Locale.forLanguageTag("pt-BR");

    private static final String INSTRUCOES = """
            Você é um jornalista esportivo brasileiro que escreve para um site de estatísticas do Brasileirão.
            Escreva um resumo da partida em português do Brasil, com 2 parágrafos curtos (no máximo 130 palavras no total).
            Use SOMENTE os dados fornecidos. Não invente nomes de jogadores, autores de gols, minutos, lances ou qualquer contexto que não esteja nos dados.
            Compare o placar com o xG e com as finalizações para dizer se o resultado foi justo, e comente posse de bola, cartões e público quando forem relevantes.
            Tom leve e direto, sem exageros. Não use título, listas nem markdown.
            """;

    private final PartidaService partidaService;
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper = JsonMapper.builder().build();
    private final File arquivo;
    private final Map<String, String> resumos;

    public ResumoService(PartidaService partidaService, GeminiClient geminiClient,
            @Value("${resumos.arquivo:resumos.json}") String caminhoArquivo) {
        this.partidaService = partidaService;
        this.geminiClient = geminiClient;
        this.arquivo = new File(caminhoArquivo);
        this.resumos = carregarArquivo();
    }

    public synchronized Optional<String> buscar(String idJogo) {
        return Optional.ofNullable(resumos.get(idJogo.toUpperCase()));
    }

    public synchronized String gerar(String idJogo) {
        Partida partida = partidaService.buscarPorId(idJogo)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Partida não encontrada"));

        if (!partida.isRealizada()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Esse jogo ainda não aconteceu.");
        }

        String texto = geminiClient.gerarTexto(INSTRUCOES, montarDados(partida));

        resumos.put(partida.getIdJogo().toUpperCase(), texto);
        salvarArquivo();

        return texto;
    }

    private Map<String, String> carregarArquivo() {
        if (!arquivo.exists()) {
            return new HashMap<>();
        }
        try {
            return new HashMap<>(jsonMapper.readValue(arquivo, new TypeReference<Map<String, String>>() {}));
        } catch (RuntimeException e) {
            System.out.println("resumos.json em formato diferente ou inválido. Começando do zero.");
            return new HashMap<>();
        }
    }

    private void salvarArquivo() {
        jsonMapper.writerWithDefaultPrettyPrinter().writeValue(arquivo, resumos);
    }

    private String montarDados(Partida p) {
        String publico = p.getPublico() > 0 ? String.format(PT_BR, "%,d pessoas", p.getPublico()) : "não informado";

        return String.format(PT_BR, """
                Competição: %s, rodada %d
                Data: %s
                Estádio: %s
                Árbitro: %s
                Placar: %s %d x %d %s
                Posse de bola: %d%% x %d%%
                xG (gols esperados): %.2f x %.2f
                Finalizações: %d x %d
                Finalizações no gol: %d x %d
                Escanteios: %d x %d
                Cartões amarelos: %d x %d
                Cartões vermelhos: %d x %d
                Bola rolando: %.1f%% do tempo
                Público: %s
                """,
                p.getCompeticao(), p.getRodada(),
                p.getData().format(FORMATO_DATA),
                p.getEstadio(),
                p.getArbitro(),
                p.getTimeCasa(), p.getGolsCasa(), p.getGolsFora(), p.getTimeFora(),
                p.getPosseCasa(), p.getPosseFora(),
                p.getXgCasa(), p.getXgFora(),
                p.getChutesCasa(), p.getChutesFora(),
                p.getChutesNoGolCasa(), p.getChutesNoGolFora(),
                p.getEscanteiosCasa(), p.getEscanteiosFora(),
                p.getAmarelosCasa(), p.getAmarelosFora(),
                p.getVermelhosCasa(), p.getVermelhosFora(),
                p.getPercentualBolaRolando(),
                publico);
    }
}