package com.julio.backend.model;

// Desempenho de um time contra uma faixa da tabela (G6, meio, Z4)
public class DesempenhoFaixa {
    private String nome;
    private String descricao;
    private int jogos;
    private int vitorias;
    private int empates;
    private int derrotas;
    private int golsPro;
    private int golsContra;

    public DesempenhoFaixa(String nome, String descricao) {
        this.nome = nome;
        this.descricao = descricao;
    }

    public void registrar(JogoDoTime j) {
        jogos++;
        golsPro += j.getGolsPro();
        golsContra += j.getGolsContra();
        if (j.getGolsPro() > j.getGolsContra()) vitorias++;
        else if (j.getGolsPro() == j.getGolsContra()) empates++;
        else derrotas++;
    }

    public String getNome() { return nome; }
    public String getDescricao() { return descricao; }
    public int getJogos() { return jogos; }
    public int getVitorias() { return vitorias; }
    public int getEmpates() { return empates; }
    public int getDerrotas() { return derrotas; }
    public int getGolsPro() { return golsPro; }
    public int getGolsContra() { return golsContra; }
    public int getPontos() { return vitorias * 3 + empates; }
    public double getAproveitamento() { return jogos == 0 ? 0 : getPontos() * 100.0 / (jogos * 3); }
}