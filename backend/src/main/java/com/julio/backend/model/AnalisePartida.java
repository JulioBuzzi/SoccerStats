package com.julio.backend.model;

// O que aparece embaixo do placar na página da partida:
// o confronto direto e, se o jogo ainda não aconteceu, a previsão
public class AnalisePartida {
    private ConfrontoDireto confronto;
    private PrevisaoPartida previsao;

    public AnalisePartida(ConfrontoDireto confronto, PrevisaoPartida previsao) {
        this.confronto = confronto;
        this.previsao = previsao;
    }

    public ConfrontoDireto getConfronto() { return confronto; }
    public PrevisaoPartida getPrevisao() { return previsao; }
}