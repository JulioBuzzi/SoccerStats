package com.julio.backend.model;

// Vitórias, empates e derrotas de alguém (um time, um estádio, um árbitro...) num grupo de jogos.
// O "ponto de vista" é quem chama registrar: golsPro são os gols "a favor" dele.
public class Retrospecto {
    private String nome;
    private String slug;
    private int jogos;
    private int vitorias;
    private int empates;
    private int derrotas;
    private int golsPro;
    private int golsContra;

    public Retrospecto(String nome, String slug) {
        this.nome = nome;
        this.slug = slug;
    }

    public void registrar(int golsPro, int golsContra) {
        jogos++;
        this.golsPro += golsPro;
        this.golsContra += golsContra;
        if (golsPro > golsContra) vitorias++;
        else if (golsPro == golsContra) empates++;
        else derrotas++;
    }

    public String getNome() { return nome; }
    public String getSlug() { return slug; }
    public int getJogos() { return jogos; }
    public int getVitorias() { return vitorias; }
    public int getEmpates() { return empates; }
    public int getDerrotas() { return derrotas; }
    public int getGolsPro() { return golsPro; }
    public int getGolsContra() { return golsContra; }
    public int getPontos() { return vitorias * 3 + empates; }
    public double getAproveitamento() { return jogos == 0 ? 0 : getPontos() * 100.0 / (jogos * 3); }
}