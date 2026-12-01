package com.julio.backend.model;

public class EstatisticasRecorte {
    private int jogos;
    private int vitorias;
    private int empates;
    private int derrotas;
    private int golsPro;
    private int golsContra;
    private double xgPro;
    private double xgContra;
    private int posseTotal;
    private int finalizacoes;
    private int finalizacoesContra;
    private int noGol;
    private int noGolContra;
    private int escanteios;
    private int escanteiosContra;
    private int amarelos;
    private int vermelhos;
    private int jogosSemSofrer;
    private int jogosSemMarcar;
    private int jogosMaisDe25Gols;
    private int jogosAmbosMarcam;

    public void registrar(JogoDoTime j) {
        jogos++;
        if (j.getGolsPro() > j.getGolsContra()) {
            vitorias++;
        } else if (j.getGolsPro() == j.getGolsContra()) {
            empates++;
        } else {
            derrotas++;
        }

        golsPro += j.getGolsPro();
        golsContra += j.getGolsContra();
        xgPro += j.getXgPro();
        xgContra += j.getXgContra();
        posseTotal += j.getPosse();
        finalizacoes += j.getFinalizacoes();
        finalizacoesContra += j.getFinalizacoesContra();
        noGol += j.getNoGol();
        noGolContra += j.getNoGolContra();
        escanteios += j.getEscanteios();
        escanteiosContra += j.getEscanteiosContra();
        amarelos += j.getAmarelos();
        vermelhos += j.getVermelhos();

        if (j.getGolsContra() == 0) jogosSemSofrer++;
        if (j.getGolsPro() == 0) jogosSemMarcar++;
        if (j.getGolsPro() + j.getGolsContra() > 2) jogosMaisDe25Gols++;
        if (j.getGolsPro() > 0 && j.getGolsContra() > 0) jogosAmbosMarcam++;
    }

    private double porJogo(double total) {
        return jogos == 0 ? 0 : total / jogos;
    }

    private double percentual(double parte, double total) {
        return total == 0 ? 0 : parte / total * 100;
    }

    public int getJogos() { return jogos; }
    public int getVitorias() { return vitorias; }
    public int getEmpates() { return empates; }
    public int getDerrotas() { return derrotas; }
    public int getGolsPro() { return golsPro; }
    public int getGolsContra() { return golsContra; }
    public int getSaldo() { return golsPro - golsContra; }
    public int getPontos() { return vitorias * 3 + empates; }
    public int getVermelhos() { return vermelhos; }
    public int getJogosSemSofrer() { return jogosSemSofrer; }

    public double getAproveitamento() { return percentual(getPontos(), jogos * 3.0); }
    public double getPontosPorJogo() { return porJogo(getPontos()); }

    public double getXgPro() { return xgPro; }
    public double getXgContra() { return xgContra; }
    public double getGolsMenosXg() { return golsPro - xgPro; }
    public double getGolsSofridosMenosXgContra() { return golsContra - xgContra; }

    public double getMediaGolsPro() { return porJogo(golsPro); }
    public double getMediaGolsContra() { return porJogo(golsContra); }
    public double getMediaXgPro() { return porJogo(xgPro); }
    public double getMediaXgContra() { return porJogo(xgContra); }
    public double getMediaFinalizacoes() { return porJogo(finalizacoes); }
    public double getMediaFinalizacoesContra() { return porJogo(finalizacoesContra); }
    public double getMediaNoGol() { return porJogo(noGol); }
    public double getMediaNoGolContra() { return porJogo(noGolContra); }
    public double getMediaPosse() { return porJogo(posseTotal); }
    public double getMediaEscanteios() { return porJogo(escanteios); }
    public double getMediaEscanteiosContra() { return porJogo(escanteiosContra); }
    public double getMediaAmarelos() { return porJogo(amarelos); }
    public double getMediaVermelhos() { return porJogo(vermelhos); }

    public double getPrecisaoFinalizacoes() { return percentual(noGol, finalizacoes); }
    public double getConversao() { return percentual(golsPro, finalizacoes); }
    public double getXgPorFinalizacao() { return finalizacoes == 0 ? 0 : xgPro / finalizacoes; }

    public double getPercentualSemSofrer() { return percentual(jogosSemSofrer, jogos); }
    public double getPercentualSemMarcar() { return percentual(jogosSemMarcar, jogos); }
    public double getPercentualMaisDe25Gols() { return percentual(jogosMaisDe25Gols, jogos); }
    public double getPercentualAmbosMarcam() { return percentual(jogosAmbosMarcam, jogos); }
}