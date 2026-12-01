package com.julio.backend.model;

import java.util.List;

public class EstadioResumo {
    private String nome;
    private String slug;
    private int capacidade;
    private List<String> mandantes;
    private EstatisticasArbitragem estatisticas;
    private EstatisticasPublico torcida;

    public EstadioResumo(String nome, String slug, int capacidade, List<String> mandantes,
                         EstatisticasArbitragem estatisticas, EstatisticasPublico torcida) {
        this.nome = nome;
        this.slug = slug;
        this.capacidade = capacidade;
        this.mandantes = mandantes;
        this.estatisticas = estatisticas;
        this.torcida = torcida;
    }

    public String getNome() { return nome; }
    public String getSlug() { return slug; }
    public int getCapacidade() { return capacidade; }
    public List<String> getMandantes() { return mandantes; }
    public EstatisticasArbitragem getEstatisticas() { return estatisticas; }
    public EstatisticasPublico getTorcida() { return torcida; }
}