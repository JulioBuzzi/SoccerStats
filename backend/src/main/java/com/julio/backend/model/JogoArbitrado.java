package com.julio.backend.model;

import java.time.LocalDate;

import com.julio.backend.util.Tempo;

public class JogoArbitrado {
    private String idJogo;
    private LocalDate data;
    private int rodada;
    private String estadio;
    private String arbitro;
    private String timeCasa;
    private String timeFora;
    private int golsCasa;
    private int golsFora;
    private int amarelosCasa;
    private int amarelosFora;
    private int vermelhosCasa;
    private int vermelhosFora;
    private int paralisacoes;
    private double percentualBolaRolando;
    private int segundosBolaRolando;
    private int segundosJogados;
    private double xgCasa;
    private double xgFora;
    private int chutesCasa;
    private int chutesFora;
    private int noGolCasa;
    private int noGolFora;
    private int escanteiosCasa;
    private int escanteiosFora;
    private int publico;
    private double renda;

    public JogoArbitrado(Partida p) {
        this.idJogo = p.getIdJogo();
        this.data = p.getData();
        this.rodada = p.getRodada();
        this.estadio = p.getEstadio();
        this.arbitro = p.getArbitro();
        this.timeCasa = p.getTimeCasa();
        this.timeFora = p.getTimeFora();
        this.golsCasa = p.getGolsCasa();
        this.golsFora = p.getGolsFora();
        this.amarelosCasa = p.getAmarelosCasa();
        this.amarelosFora = p.getAmarelosFora();
        this.vermelhosCasa = p.getVermelhosCasa();
        this.vermelhosFora = p.getVermelhosFora();
        this.paralisacoes = p.getParalisacoes();
        this.percentualBolaRolando = p.getPercentualBolaRolando();
        this.segundosBolaRolando = Tempo.paraSegundos(p.getTempoBolaRolando());
        this.segundosJogados = Tempo.paraSegundos(p.getTempoJogado());
        this.xgCasa = p.getXgCasa();
        this.xgFora = p.getXgFora();
        this.chutesCasa = p.getChutesCasa();
        this.chutesFora = p.getChutesFora();
        this.noGolCasa = p.getChutesNoGolCasa();
        this.noGolFora = p.getChutesNoGolFora();
        this.escanteiosCasa = p.getEscanteiosCasa();
        this.escanteiosFora = p.getEscanteiosFora();
        this.publico = p.getPublico();
        this.renda = p.getRenda();
    }

    public int getAmarelos() { return amarelosCasa + amarelosFora; }
    public int getVermelhos() { return vermelhosCasa + vermelhosFora; }
    public int getCartoes() { return getAmarelos() + getVermelhos(); }
    public int getGols() { return golsCasa + golsFora; }

    public String getIdJogo() { return idJogo; }
    public LocalDate getData() { return data; }
    public int getRodada() { return rodada; }
    public String getEstadio() { return estadio; }
    public String getArbitro() { return arbitro; }
    public double getXgCasa() { return xgCasa; }
    public double getXgFora() { return xgFora; }
    public int getChutesCasa() { return chutesCasa; }
    public int getChutesFora() { return chutesFora; }
    public int getNoGolCasa() { return noGolCasa; }
    public int getNoGolFora() { return noGolFora; }
    public int getEscanteiosCasa() { return escanteiosCasa; }
    public int getEscanteiosFora() { return escanteiosFora; }
    public int getPublico() { return publico; }
    public double getRenda() { return renda; }
    public int getSaldoAbsoluto() { return Math.abs(golsCasa - golsFora); }
    public String getTimeCasa() { return timeCasa; }
    public String getTimeFora() { return timeFora; }
    public int getGolsCasa() { return golsCasa; }
    public int getGolsFora() { return golsFora; }
    public int getAmarelosCasa() { return amarelosCasa; }
    public int getAmarelosFora() { return amarelosFora; }
    public int getVermelhosCasa() { return vermelhosCasa; }
    public int getVermelhosFora() { return vermelhosFora; }
    public int getParalisacoes() { return paralisacoes; }
    public double getPercentualBolaRolando() { return percentualBolaRolando; }
    public int getSegundosBolaRolando() { return segundosBolaRolando; }
    public int getSegundosJogados() { return segundosJogados; }
}