package com.julio.backend.model;

import java.util.List;

// Tudo que aparece na página de um estádio
public class EstadioDetalhe {
    private String nome;
    private String slug;
    private int capacidade;

    private EstatisticasArbitragem estatisticas;
    private EstatisticasArbitragem mediaLiga;
    private EstatisticasPublico torcida;
    private EstatisticasPublico torcidaLiga;

    // posição do estádio entre todos, por público médio e por ocupação
    private int posicaoPublico;
    private int posicaoOcupacao;
    private int totalEstadios;

    private List<Retrospecto> mandantes;
    private List<Retrospecto> visitantes;
    private List<Retrospecto> arbitros;
    private List<JogoArbitrado> jogos;

    private JogoArbitrado jogoMaiorPublico;
    private JogoArbitrado jogoMenorPublico;
    private JogoArbitrado jogoMaisGols;
    private JogoArbitrado jogoMaiorGoleada;
    private JogoArbitrado jogoMaisCartoes;
    private JogoArbitrado jogoMaiorRenda;

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public int getCapacidade() { return capacidade; }
    public void setCapacidade(int capacidade) { this.capacidade = capacidade; }

    public EstatisticasArbitragem getEstatisticas() { return estatisticas; }
    public void setEstatisticas(EstatisticasArbitragem estatisticas) { this.estatisticas = estatisticas; }
    public EstatisticasArbitragem getMediaLiga() { return mediaLiga; }
    public void setMediaLiga(EstatisticasArbitragem mediaLiga) { this.mediaLiga = mediaLiga; }
    public EstatisticasPublico getTorcida() { return torcida; }
    public void setTorcida(EstatisticasPublico torcida) { this.torcida = torcida; }
    public EstatisticasPublico getTorcidaLiga() { return torcidaLiga; }
    public void setTorcidaLiga(EstatisticasPublico torcidaLiga) { this.torcidaLiga = torcidaLiga; }

    public int getPosicaoPublico() { return posicaoPublico; }
    public void setPosicaoPublico(int posicaoPublico) { this.posicaoPublico = posicaoPublico; }
    public int getPosicaoOcupacao() { return posicaoOcupacao; }
    public void setPosicaoOcupacao(int posicaoOcupacao) { this.posicaoOcupacao = posicaoOcupacao; }
    public int getTotalEstadios() { return totalEstadios; }
    public void setTotalEstadios(int totalEstadios) { this.totalEstadios = totalEstadios; }

    public List<Retrospecto> getMandantes() { return mandantes; }
    public void setMandantes(List<Retrospecto> mandantes) { this.mandantes = mandantes; }
    public List<Retrospecto> getVisitantes() { return visitantes; }
    public void setVisitantes(List<Retrospecto> visitantes) { this.visitantes = visitantes; }
    public List<Retrospecto> getArbitros() { return arbitros; }
    public void setArbitros(List<Retrospecto> arbitros) { this.arbitros = arbitros; }
    public List<JogoArbitrado> getJogos() { return jogos; }
    public void setJogos(List<JogoArbitrado> jogos) { this.jogos = jogos; }

    public JogoArbitrado getJogoMaiorPublico() { return jogoMaiorPublico; }
    public void setJogoMaiorPublico(JogoArbitrado j) { this.jogoMaiorPublico = j; }
    public JogoArbitrado getJogoMenorPublico() { return jogoMenorPublico; }
    public void setJogoMenorPublico(JogoArbitrado j) { this.jogoMenorPublico = j; }
    public JogoArbitrado getJogoMaisGols() { return jogoMaisGols; }
    public void setJogoMaisGols(JogoArbitrado j) { this.jogoMaisGols = j; }
    public JogoArbitrado getJogoMaiorGoleada() { return jogoMaiorGoleada; }
    public void setJogoMaiorGoleada(JogoArbitrado j) { this.jogoMaiorGoleada = j; }
    public JogoArbitrado getJogoMaisCartoes() { return jogoMaisCartoes; }
    public void setJogoMaisCartoes(JogoArbitrado j) { this.jogoMaisCartoes = j; }
    public JogoArbitrado getJogoMaiorRenda() { return jogoMaiorRenda; }
    public void setJogoMaiorRenda(JogoArbitrado j) { this.jogoMaiorRenda = j; }
}