package com.julio.backend.model;

import java.util.List;

public class ArbitroDetalhe {
    private String nome;
    private String slug;
    private EstatisticasArbitragem estatisticas;
    private EstatisticasArbitragem mediaLiga;

    private int posicaoRankingCartoes;
    private int totalArbitrosRanking;
    private int minimoJogosRanking;

    private List<JogoArbitrado> jogos;
    private List<TimeComArbitro> times;
    private List<Retrospecto> estadios;

    private JogoArbitrado jogoMaisCartoes;
    private JogoArbitrado jogoMaisBolaRolando;
    private JogoArbitrado jogoMenosBolaRolando;

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public EstatisticasArbitragem getEstatisticas() { return estatisticas; }
    public void setEstatisticas(EstatisticasArbitragem estatisticas) { this.estatisticas = estatisticas; }

    public EstatisticasArbitragem getMediaLiga() { return mediaLiga; }
    public void setMediaLiga(EstatisticasArbitragem mediaLiga) { this.mediaLiga = mediaLiga; }

    public int getPosicaoRankingCartoes() { return posicaoRankingCartoes; }
    public void setPosicaoRankingCartoes(int posicao) { this.posicaoRankingCartoes = posicao; }

    public int getTotalArbitrosRanking() { return totalArbitrosRanking; }
    public void setTotalArbitrosRanking(int total) { this.totalArbitrosRanking = total; }

    public int getMinimoJogosRanking() { return minimoJogosRanking; }
    public void setMinimoJogosRanking(int minimo) { this.minimoJogosRanking = minimo; }

    public List<JogoArbitrado> getJogos() { return jogos; }
    public void setJogos(List<JogoArbitrado> jogos) { this.jogos = jogos; }

    public List<TimeComArbitro> getTimes() { return times; }
    public void setTimes(List<TimeComArbitro> times) { this.times = times; }

    public JogoArbitrado getJogoMaisCartoes() { return jogoMaisCartoes; }
    public void setJogoMaisCartoes(JogoArbitrado jogo) { this.jogoMaisCartoes = jogo; }

    public JogoArbitrado getJogoMaisBolaRolando() { return jogoMaisBolaRolando; }
    public void setJogoMaisBolaRolando(JogoArbitrado jogo) { this.jogoMaisBolaRolando = jogo; }

    public JogoArbitrado getJogoMenosBolaRolando() { return jogoMenosBolaRolando; }
    public void setJogoMenosBolaRolando(JogoArbitrado jogo) { this.jogoMenosBolaRolando = jogo; }

    public List<Retrospecto> getEstadios() { return estadios; }
    public void setEstadios(List<Retrospecto> estadios) { this.estadios = estadios; }
}