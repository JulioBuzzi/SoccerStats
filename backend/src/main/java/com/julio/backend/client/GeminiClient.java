package com.julio.backend.client;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Component
public class GeminiClient {
    private static final String URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models/";

    private final RestClient restClient = RestClient.create();

    @Value("${gemini.api.key:}")
    private String apiKey;

    @Value("${gemini.modelo}")
    private String modelo;

    public String gerarTexto(String instrucoes, String pergunta) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Chave do Gemini não configurada. Defina a variável de ambiente GEMINI_API_KEY.");
        }

        Requisicao requisicao = new Requisicao(
                new ConteudoEnvio(List.of(new ParteEnvio(instrucoes))),
                List.of(new ConteudoEnvio(List.of(new ParteEnvio(pergunta)))));

        try {
            Resposta resposta = restClient.post()
                    .uri(URL_BASE + modelo + ":generateContent")
                    .header("x-goog-api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requisicao)
                    .retrieve()
                    .body(Resposta.class);

            return extrairTexto(resposta);
        } catch (HttpClientErrorException e) {
            int status = e.getStatusCode().value();
            if (status == 429) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                        "Limite grátis do Gemini atingido. Tenta de novo mais tarde.");
            }
            if (status == 400 || status == 401 || status == 403) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                        "O Gemini recusou o pedido. Confere se a chave está certa.");
            }
            if (status == 404) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                        "Modelo do Gemini não encontrado. Confere o gemini.modelo no application.properties.");
            }
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Erro ao chamar o Gemini.", e);
        } catch (RestClientException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Não foi possível falar com o Gemini.", e);
        }
    }

    private String extrairTexto(Resposta resposta) {
        StringBuilder texto = new StringBuilder();

        if (resposta != null && resposta.candidates() != null && !resposta.candidates().isEmpty()) {
            Candidato candidato = resposta.candidates().get(0);
            if (candidato.content() != null && candidato.content().parts() != null) {
                for (ParteResposta parte : candidato.content().parts()) {
                    boolean ehPensamento = Boolean.TRUE.equals(parte.thought());
                    if (parte.text() != null && !ehPensamento) {
                        texto.append(parte.text());
                    }
                }
            }
        }

        if (texto.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "O Gemini não devolveu nenhum texto.");
        }

        return texto.toString().trim();
    }

    public record ParteEnvio(String text) {}

    public record ConteudoEnvio(List<ParteEnvio> parts) {}

    public record Requisicao(ConteudoEnvio systemInstruction, List<ConteudoEnvio> contents) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Resposta(List<Candidato> candidates) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Candidato(ConteudoResposta content) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record ConteudoResposta(List<ParteResposta> parts) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record ParteResposta(String text, Boolean thought) {}
}