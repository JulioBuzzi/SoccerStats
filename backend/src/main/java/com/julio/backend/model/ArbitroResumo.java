package com.julio.backend.model;

public class ArbitroResumo {
    private String nome;
    private String slug;
    private EstatisticasArbitragem estatisticas;

    public ArbitroResumo(String nome, String slug, EstatisticasArbitragem estatisticas) {
        this.nome = nome;
        this.slug = slug;
        this.estatisticas = estatisticas;
    }

    public String getNome() { return nome; }
    public String getSlug() { return slug; }
    public EstatisticasArbitragem getEstatisticas() { return estatisticas; }
}