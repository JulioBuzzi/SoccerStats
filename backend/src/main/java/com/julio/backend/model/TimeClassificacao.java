package com.julio.backend.model;

import java.util.ArrayList;
import java.util.List;

public class TimeClassificacao {
    private String time;
    private int jogos;
    private int vitorias;
    private int empates;
    private int derrotas;
    private int golsPro;
    private int golsContra;
    private int amarelos;
    private int vermelhos;
    private List<String> resultados = new ArrayList<>();

    public TimeClassificacao(String time) {
        this.time = time;
    }

    public String getTime() {
        return time;
    }

    public int getJogos() {
        return jogos;
    }

    public int getVitorias() {
        return vitorias;
    }

    public int getEmpates() {
        return empates;
    }

    public int getDerrotas() {
        return derrotas;
    }

    public int getGolsPro() {
        return golsPro;
    }

    public int getGolsContra() {
        return golsContra;
    }

    public int getAmarelos() {
        return amarelos;
    }

    public int getVermelhos() {
        return vermelhos;
    }

    public int getPontos() {
        return this.vitorias * 3 + this.empates;
    }

    public int getSaldo() {
        return this.golsPro - this.golsContra;
    }

    public double getAproveitamento() {
        if (this.jogos == 0) {
            return 0;
        }
        return this.getPontos() / (this.jogos * 3.0) * 100;
    }

    public List<String> getUltimos5() {
        int inicio = Math.max(0, resultados.size() - 5);
        return new ArrayList<>(resultados.subList(inicio, resultados.size()));
    }

    public void registrarJogo(int golsFeitos, int golsSofridos, int amarelos, int vermelhos) {
        this.jogos++;
        this.golsPro += golsFeitos;
        this.golsContra += golsSofridos;
        this.amarelos += amarelos;
        this.vermelhos += vermelhos;

        if (golsFeitos > golsSofridos) {
            this.vitorias++;
            this.resultados.add("V");
        } else if (golsFeitos == golsSofridos) {
            this.empates++;
            this.resultados.add("E");
        } else {
            this.derrotas++;
            this.resultados.add("D");
        }
    }
}