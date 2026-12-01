package com.julio.backend.model;

import java.time.LocalDate;

public class JogoDoTime {
    private String idJogo;
    private LocalDate data;
    private int rodada;
    private String adversario;
    private boolean mandante;
    private int golsPro;
    private int golsContra;
    private double xgPro;
    private double xgContra;
    private int posse;
    private int finalizacoes;
    private int finalizacoesContra;
    private int noGol;
    private int noGolContra;
    private int escanteios;
    private int escanteiosContra;
    private int amarelos;
    private int vermelhos;
    private int publico;
    private double renda;

    public static JogoDoTime doPontoDeVista(Partida p, String time) {
        boolean casa = p.getTimeCasa().equals(time);
        JogoDoTime j = new JogoDoTime();

        j.idJogo = p.getIdJogo();
        j.data = p.getData();
        j.rodada = p.getRodada();
        j.mandante = casa;
        j.adversario = casa ? p.getTimeFora() : p.getTimeCasa();
        j.golsPro = casa ? p.getGolsCasa() : p.getGolsFora();
        j.golsContra = casa ? p.getGolsFora() : p.getGolsCasa();
        j.xgPro = casa ? p.getXgCasa() : p.getXgFora();
        j.xgContra = casa ? p.getXgFora() : p.getXgCasa();
        j.posse = casa ? p.getPosseCasa() : p.getPosseFora();
        j.finalizacoes = casa ? p.getChutesCasa() : p.getChutesFora();
        j.finalizacoesContra = casa ? p.getChutesFora() : p.getChutesCasa();
        j.noGol = casa ? p.getChutesNoGolCasa() : p.getChutesNoGolFora();
        j.noGolContra = casa ? p.getChutesNoGolFora() : p.getChutesNoGolCasa();
        j.escanteios = casa ? p.getEscanteiosCasa() : p.getEscanteiosFora();
        j.escanteiosContra = casa ? p.getEscanteiosFora() : p.getEscanteiosCasa();
        j.amarelos = casa ? p.getAmarelosCasa() : p.getAmarelosFora();
        j.vermelhos = casa ? p.getVermelhosCasa() : p.getVermelhosFora();
        j.publico = p.getPublico();
        j.renda = p.getRenda();

        return j;
    }

    public String getResultado() {
        if (golsPro > golsContra) return "V";
        if (golsPro == golsContra) return "E";
        return "D";
    }

    public int getPontos() {
        if (golsPro > golsContra) return 3;
        if (golsPro == golsContra) return 1;
        return 0;
    }

    public int getSaldo() {
        return golsPro - golsContra;
    }

    public String getIdJogo() { return idJogo; }
    public LocalDate getData() { return data; }
    public int getRodada() { return rodada; }
    public String getAdversario() { return adversario; }
    public boolean isMandante() { return mandante; }
    public int getGolsPro() { return golsPro; }
    public int getGolsContra() { return golsContra; }
    public double getXgPro() { return xgPro; }
    public double getXgContra() { return xgContra; }
    public int getPosse() { return posse; }
    public int getFinalizacoes() { return finalizacoes; }
    public int getFinalizacoesContra() { return finalizacoesContra; }
    public int getNoGol() { return noGol; }
    public int getNoGolContra() { return noGolContra; }
    public int getEscanteios() { return escanteios; }
    public int getEscanteiosContra() { return escanteiosContra; }
    public int getAmarelos() { return amarelos; }
    public int getVermelhos() { return vermelhos; }
    public int getPublico() { return publico; }
    public double getRenda() { return renda; }
}