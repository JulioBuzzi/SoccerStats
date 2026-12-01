package com.julio.backend.model;

// Uma linha da aba "Comparativo": todos os números de um time numa temporada
public class TimeComparativo {
    private String nome;
    private String slug;
    private int posicao;
    private EstatisticasRecorte geral = new EstatisticasRecorte();
    private EstatisticasRecorte casa = new EstatisticasRecorte();
    private EstatisticasRecorte fora = new EstatisticasRecorte();
    private EstatisticasPublico torcida = new EstatisticasPublico();

    public TimeComparativo(String nome, String slug, int posicao) {
        this.nome = nome;
        this.slug = slug;
        this.posicao = posicao;
    }

    public String getNome() { return nome; }
    public String getSlug() { return slug; }
    public int getPosicao() { return posicao; }
    public EstatisticasRecorte getGeral() { return geral; }
    public EstatisticasRecorte getCasa() { return casa; }
    public EstatisticasRecorte getFora() { return fora; }
    public EstatisticasPublico getTorcida() { return torcida; }
}