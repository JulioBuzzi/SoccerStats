package com.julio.backend.model;

import java.time.LocalDate;

public class PontoEvolucao {
    private int jogo;
    private int rodada;
    private LocalDate data;
    private String adversario;
    private String resultado;
    private int pontos;
    private int posicao;

    public PontoEvolucao(int jogo, JogoDoTime j, int pontos, int posicao) {
        this.jogo = jogo;
        this.rodada = j.getRodada();
        this.data = j.getData();
        this.adversario = j.getAdversario();
        this.resultado = j.getResultado();
        this.pontos = pontos;
        this.posicao = posicao;
    }

    public int getJogo() { return jogo; }
    public int getRodada() { return rodada; }
    public LocalDate getData() { return data; }
    public String getAdversario() { return adversario; }
    public String getResultado() { return resultado; }
    public int getPontos() { return pontos; }
    public int getPosicao() { return posicao; }
}