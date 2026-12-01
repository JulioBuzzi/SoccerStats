package com.julio.backend.model;

// Como um time se saiu nos jogos apitados por um árbitro
public class ArbitroDoTime {
    private String nome;
    private String slug;
    private int jogos;
    private int vitorias;
    private int empates;
    private int derrotas;
    private int amarelos;
    private int vermelhos;

    public ArbitroDoTime(String nome, String slug) {
        this.nome = nome;
        this.slug = slug;
    }

    public void registrar(JogoDoTime j) {
        jogos++;
        amarelos += j.getAmarelos();
        vermelhos += j.getVermelhos();
        if (j.getGolsPro() > j.getGolsContra()) vitorias++;
        else if (j.getGolsPro() == j.getGolsContra()) empates++;
        else derrotas++;
    }

    public String getNome() { return nome; }
    public String getSlug() { return slug; }
    public int getJogos() { return jogos; }
    public int getVitorias() { return vitorias; }
    public int getEmpates() { return empates; }
    public int getDerrotas() { return derrotas; }
    public int getAmarelos() { return amarelos; }
    public int getVermelhos() { return vermelhos; }
    public int getPontos() { return vitorias * 3 + empates; }
    public double getAproveitamento() { return jogos == 0 ? 0 : getPontos() * 100.0 / (jogos * 3); }
    public double getMediaCartoes() { return jogos == 0 ? 0 : (amarelos + vermelhos) / (double) jogos; }
}