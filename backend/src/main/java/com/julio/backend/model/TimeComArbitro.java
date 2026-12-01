package com.julio.backend.model;

public class TimeComArbitro {
    private String time;
    private int jogos;
    private int vitorias;
    private int empates;
    private int derrotas;
    private int amarelos;
    private int vermelhos;

    public TimeComArbitro(String time) {
        this.time = time;
    }

    public void registrar(int golsFeitos, int golsSofridos, int amarelos, int vermelhos) {
        jogos++;
        this.amarelos += amarelos;
        this.vermelhos += vermelhos;

        if (golsFeitos > golsSofridos) {
            vitorias++;
        } else if (golsFeitos == golsSofridos) {
            empates++;
        } else {
            derrotas++;
        }
    }

    public String getTime() { return time; }
    public int getJogos() { return jogos; }
    public int getVitorias() { return vitorias; }
    public int getEmpates() { return empates; }
    public int getDerrotas() { return derrotas; }
    public int getAmarelos() { return amarelos; }
    public int getVermelhos() { return vermelhos; }

    public double getAproveitamento() {
        return jogos == 0 ? 0 : (vitorias * 3 + empates) / (jogos * 3.0) * 100;
    }

    public double getMediaCartoes() {
        return jogos == 0 ? 0 : (double) (amarelos + vermelhos) / jogos;
    }
}