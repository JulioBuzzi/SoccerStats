package com.julio.backend.model;

import java.text.Normalizer;
import java.time.LocalDate;

public class Partida {
    private String idJogo;
    private LocalDate data;
    private int rodada;
    private String competicao;
    private String timeCasa;
    private String timeFora;
    private int golsCasa;
    private int golsFora;
    private int saldoCasa;
    private String resultadoCasa;
    private int posseCasa;
    private int posseFora;
    private double xgCasa;
    private double xgFora;
    private int chutesCasa;
    private int chutesFora;
    private int chutesNoGolCasa;
    private int chutesNoGolFora;
    private int escanteiosCasa;
    private int escanteiosFora;
    private int amarelosCasa;
    private int amarelosFora;
    private int vermelhosCasa;
    private int vermelhosFora;
    private String tempoJogado;
    private String tempoBolaRolando;
    private double percentualBolaRolando;
    private int paralisacoes;
    private String arbitro;
    private String estadio;
    private int publico;
    private double renda;
    private int temporada;
    private boolean realizada;

    public Partida() {

    }

    public Partida(String idJogo, LocalDate data, int rodada, String competicao, String timeCasa, String timeFora, int golsCasa, int golsFora, int saldoCasa, String resultadoCasa, int posseCasa, int posseFora, double xgCasa, double xgFora, int chutesCasa, int chutesFora, int chutesNoGolCasa, int chutesNoGolFora, int escanteiosCasa, int escanteiosFora, int amarelosCasa, int amarelosFora, int vermelhosCasa, int vermelhosFora, String tempoJogado, String tempoBolaRolando, double percentualBolaRolando, int paralisacoes, String arbitro, String estadio, int publico, double renda, int temporada, boolean realizada) {
        this.idJogo = idJogo;
        this.data = data;
        this.rodada = rodada;
        this.competicao = competicao;
        this.timeCasa = timeCasa;
        this.timeFora = timeFora;
        this.golsCasa = golsCasa;
        this.golsFora = golsFora;
        this.saldoCasa = saldoCasa;
        this.resultadoCasa = resultadoCasa;
        this.posseCasa = posseCasa;
        this.posseFora = posseFora;
        this.xgCasa = xgCasa;
        this.xgFora = xgFora;
        this.chutesCasa = chutesCasa;
        this.chutesFora = chutesFora;
        this.chutesNoGolCasa = chutesNoGolCasa;
        this.chutesNoGolFora = chutesNoGolFora;
        this.escanteiosCasa = escanteiosCasa;
        this.escanteiosFora = escanteiosFora;
        this.amarelosCasa = amarelosCasa;
        this.amarelosFora = amarelosFora;
        this.vermelhosCasa = vermelhosCasa;
        this.vermelhosFora = vermelhosFora;
        this.tempoJogado = tempoJogado;
        this.tempoBolaRolando = tempoBolaRolando;
        this.percentualBolaRolando = percentualBolaRolando;
        this.paralisacoes = paralisacoes;
        this.arbitro = arbitro;
        this.estadio = estadio;
        this.publico = publico;
        this.renda = renda;
        this.temporada = temporada;
        this.realizada = realizada;
    }

    private String normalizar(String input) {
        if (input == null) {
            return "";
        }
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD);
        return normalized.replaceAll("[^\\p{ASCII}]", "").trim();
    }

    public String getIdJogo() {
        return idJogo;
    }

    public LocalDate getData() {
        return data;
    }

    public int getRodada() {
        return rodada;
    }

    public String getCompeticao() {
        return competicao;
    }

    public String getTimeCasa() {
        return timeCasa;
    }

    public String getTimeFora() {
        return timeFora;
    }

    public int getGolsCasa() {
        return golsCasa;
    }

    public int getGolsFora() {
        return golsFora;
    }

    public int getSaldoCasa() {
        return saldoCasa;
    }

    public int getSaldoFora() {
        return saldoCasa * -1;
    }

    public String getResultadoCasa() {
        return resultadoCasa;
    }

    public String getResultadoFora() {
        if (!realizada) {
            return "";
        }
        String resultadoFora = "";
        if (normalizar(resultadoCasa).equalsIgnoreCase("Vitoria")) {
            resultadoFora = "Derrota";
        } else if (normalizar(resultadoCasa).equalsIgnoreCase("Derrota")) {
            resultadoFora = "Vitória";
        } else resultadoFora = "Empate";

        return resultadoFora;
    }

    public int getPosseCasa() {
        return posseCasa;
    }

    public int getPosseFora() {
        return posseFora;
    }

    public double getXgCasa() {
        return xgCasa;
    }

    public double getXgFora() {
        return xgFora;
    }

    public int getChutesCasa() {
        return chutesCasa;
    }

    public int getChutesFora() {
        return chutesFora;
    }

    public int getChutesNoGolCasa() {
        return chutesNoGolCasa;
    }

    public int getChutesNoGolFora() {
        return chutesNoGolFora;
    }

    public int getEscanteiosCasa() {
        return escanteiosCasa;
    }

    public int getEscanteiosFora() {
        return escanteiosFora;
    }

    public int getAmarelosCasa() {
        return amarelosCasa;
    }

    public int getAmarelosFora() {
        return amarelosFora;
    }

    public int getVermelhosCasa() {
        return vermelhosCasa;
    }

    public int getVermelhosFora() {
        return vermelhosFora;
    }

    public String getTempoJogado() {
        return tempoJogado;
    }

    public String getTempoBolaRolando() {
        return tempoBolaRolando;
    }

    public double getPercentualBolaRolando() {
        return percentualBolaRolando;
    }

    public int getParalisacoes() {
        return paralisacoes;
    }

    public String getArbitro() {
        return arbitro;
    }

    public String getEstadio() {
        return estadio;
    }

    public int getPublico() {
        return publico;
    }

    public double getRenda() {
        return renda;
    }

    public int getTemporada() {
        return temporada;
    }

    public boolean isRealizada() {
        return realizada;
    }
}