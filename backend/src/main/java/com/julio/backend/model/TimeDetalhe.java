package com.julio.backend.model;

import java.util.List;

public class TimeDetalhe {
    private String nome;
    private String slug;
    private int posicao;
    private int totalTimes;

    private EstatisticasRecorte geral;
    private EstatisticasRecorte casa;
    private EstatisticasRecorte fora;
    private EstatisticasRecorte mediaLiga;

    private List<JogoDoTime> jogos;
    private List<PontoEvolucao> evolucao;

    private JogoDoTime maiorVitoria;
    private JogoDoTime maiorDerrota;

    private String sequenciaAtualTipo;
    private int sequenciaAtualQuantidade;
    private int invictoAtual;
    private int semVencerAtual;
    private int maiorSequenciaVitorias;
    private int maiorInvencibilidade;
    private int maiorSequenciaSemVencer;

    private double publicoMedioCasa;
    private int maiorPublicoCasa;
    private double rendaTotalCasa;

    // torcida nos jogos em casa (ticket médio, ocupação...) e a mesma conta pra liga toda
    private EstatisticasPublico torcida;
    private EstatisticasPublico torcidaLiga;

    // contra o G6, o meio e o Z4 da tabela atual
    private List<DesempenhoFaixa> faixas;

    // como o time foi com cada árbitro
    private List<ArbitroDoTime> arbitros;

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public int getPosicao() { return posicao; }
    public void setPosicao(int posicao) { this.posicao = posicao; }

    public int getTotalTimes() { return totalTimes; }
    public void setTotalTimes(int totalTimes) { this.totalTimes = totalTimes; }

    public EstatisticasRecorte getGeral() { return geral; }
    public void setGeral(EstatisticasRecorte geral) { this.geral = geral; }

    public EstatisticasRecorte getCasa() { return casa; }
    public void setCasa(EstatisticasRecorte casa) { this.casa = casa; }

    public EstatisticasRecorte getFora() { return fora; }
    public void setFora(EstatisticasRecorte fora) { this.fora = fora; }

    public EstatisticasRecorte getMediaLiga() { return mediaLiga; }
    public void setMediaLiga(EstatisticasRecorte mediaLiga) { this.mediaLiga = mediaLiga; }

    public List<JogoDoTime> getJogos() { return jogos; }
    public void setJogos(List<JogoDoTime> jogos) { this.jogos = jogos; }

    public List<PontoEvolucao> getEvolucao() { return evolucao; }
    public void setEvolucao(List<PontoEvolucao> evolucao) { this.evolucao = evolucao; }

    public JogoDoTime getMaiorVitoria() { return maiorVitoria; }
    public void setMaiorVitoria(JogoDoTime maiorVitoria) { this.maiorVitoria = maiorVitoria; }

    public JogoDoTime getMaiorDerrota() { return maiorDerrota; }
    public void setMaiorDerrota(JogoDoTime maiorDerrota) { this.maiorDerrota = maiorDerrota; }

    public String getSequenciaAtualTipo() { return sequenciaAtualTipo; }
    public void setSequenciaAtualTipo(String sequenciaAtualTipo) { this.sequenciaAtualTipo = sequenciaAtualTipo; }

    public int getSequenciaAtualQuantidade() { return sequenciaAtualQuantidade; }
    public void setSequenciaAtualQuantidade(int quantidade) { this.sequenciaAtualQuantidade = quantidade; }

    public int getInvictoAtual() { return invictoAtual; }
    public void setInvictoAtual(int invictoAtual) { this.invictoAtual = invictoAtual; }

    public int getSemVencerAtual() { return semVencerAtual; }
    public void setSemVencerAtual(int semVencerAtual) { this.semVencerAtual = semVencerAtual; }

    public int getMaiorSequenciaVitorias() { return maiorSequenciaVitorias; }
    public void setMaiorSequenciaVitorias(int valor) { this.maiorSequenciaVitorias = valor; }

    public int getMaiorInvencibilidade() { return maiorInvencibilidade; }
    public void setMaiorInvencibilidade(int valor) { this.maiorInvencibilidade = valor; }

    public int getMaiorSequenciaSemVencer() { return maiorSequenciaSemVencer; }
    public void setMaiorSequenciaSemVencer(int valor) { this.maiorSequenciaSemVencer = valor; }

    public double getPublicoMedioCasa() { return publicoMedioCasa; }
    public void setPublicoMedioCasa(double publicoMedioCasa) { this.publicoMedioCasa = publicoMedioCasa; }

    public int getMaiorPublicoCasa() { return maiorPublicoCasa; }
    public void setMaiorPublicoCasa(int maiorPublicoCasa) { this.maiorPublicoCasa = maiorPublicoCasa; }

    public double getRendaTotalCasa() { return rendaTotalCasa; }
    public void setRendaTotalCasa(double rendaTotalCasa) { this.rendaTotalCasa = rendaTotalCasa; }

    public EstatisticasPublico getTorcida() { return torcida; }
    public void setTorcida(EstatisticasPublico torcida) { this.torcida = torcida; }

    public EstatisticasPublico getTorcidaLiga() { return torcidaLiga; }
    public void setTorcidaLiga(EstatisticasPublico torcidaLiga) { this.torcidaLiga = torcidaLiga; }

    public List<DesempenhoFaixa> getFaixas() { return faixas; }
    public void setFaixas(List<DesempenhoFaixa> faixas) { this.faixas = faixas; }

    public List<ArbitroDoTime> getArbitros() { return arbitros; }
    public void setArbitros(List<ArbitroDoTime> arbitros) { this.arbitros = arbitros; }
}