package com.julio.backend.model;

// Estatísticas de um grupo de jogos. Usada pros árbitros (jogos que ele apitou),
// pros estádios (jogos naquele estádio) e pra média da liga.
public class EstatisticasArbitragem {
    private int jogos;
    private int amarelosCasa;
    private int amarelosFora;
    private int vermelhosCasa;
    private int vermelhosFora;
    private int jogosComVermelho;
    private int jogosComMaisDe45Cartoes;
    private int maximoCartoes;
    private int paralisacoes;
    private double somaPercentualBolaRolando;
    private int jogosComTempo;
    private long segundosBolaRolando;
    private long segundosJogados;
    private int vitoriasMandante;
    private int empates;
    private int vitoriasVisitante;
    private int gols;
    private int jogosComMaisDe25Gols;
    private int jogosAmbosMarcam;
    private int golsCasa;
    private int golsFora;
    private int jogosSemGols;
    private int maximoGols;
    private double xg;
    private int chutes;
    private int chutesNoGol;
    private int escanteios;

    public void registrar(JogoArbitrado j) {
        jogos++;
        amarelosCasa += j.getAmarelosCasa();
        amarelosFora += j.getAmarelosFora();
        vermelhosCasa += j.getVermelhosCasa();
        vermelhosFora += j.getVermelhosFora();

        if (j.getVermelhos() > 0) jogosComVermelho++;
        if (j.getCartoes() >= 5) jogosComMaisDe45Cartoes++;
        maximoCartoes = Math.max(maximoCartoes, j.getCartoes());

        paralisacoes += j.getParalisacoes();
        if (j.getSegundosJogados() > 0) {
            jogosComTempo++;
            somaPercentualBolaRolando += j.getPercentualBolaRolando();
            segundosBolaRolando += j.getSegundosBolaRolando();
            segundosJogados += j.getSegundosJogados();
        }

        if (j.getGolsCasa() > j.getGolsFora()) {
            vitoriasMandante++;
        } else if (j.getGolsCasa() == j.getGolsFora()) {
            empates++;
        } else {
            vitoriasVisitante++;
        }

        gols += j.getGols();
        if (j.getGols() > 2) jogosComMaisDe25Gols++;
        if (j.getGolsCasa() > 0 && j.getGolsFora() > 0) jogosAmbosMarcam++;
        golsCasa += j.getGolsCasa();
        golsFora += j.getGolsFora();
        if (j.getGols() == 0) jogosSemGols++;
        maximoGols = Math.max(maximoGols, j.getGols());
        xg += j.getXgCasa() + j.getXgFora();
        chutes += j.getChutesCasa() + j.getChutesFora();
        chutesNoGol += j.getNoGolCasa() + j.getNoGolFora();
        escanteios += j.getEscanteiosCasa() + j.getEscanteiosFora();
    }

    private double porJogo(double total) {
        return jogos == 0 ? 0 : total / jogos;
    }

    private double percentual(double parte) {
        return jogos == 0 ? 0 : parte / jogos * 100;
    }

    public int getJogos() { return jogos; }
    public int getAmarelos() { return amarelosCasa + amarelosFora; }
    public int getVermelhos() { return vermelhosCasa + vermelhosFora; }
    public int getCartoes() { return getAmarelos() + getVermelhos(); }
    public int getVermelhosCasa() { return vermelhosCasa; }
    public int getVermelhosFora() { return vermelhosFora; }
    public int getJogosComVermelho() { return jogosComVermelho; }
    public int getMaximoCartoes() { return maximoCartoes; }

    public double getMediaAmarelos() { return porJogo(getAmarelos()); }
    public double getMediaVermelhos() { return porJogo(getVermelhos()); }
    public double getMediaCartoes() { return porJogo(getCartoes()); }
    public double getMediaAmarelosCasa() { return porJogo(amarelosCasa); }
    public double getMediaAmarelosFora() { return porJogo(amarelosFora); }
    public double getMediaCartoesCasa() { return porJogo(amarelosCasa + vermelhosCasa); }
    public double getMediaCartoesFora() { return porJogo(amarelosFora + vermelhosFora); }

    public double getPercentualJogosComVermelho() { return percentual(jogosComVermelho); }
    public double getPercentualMaisDe45Cartoes() { return percentual(jogosComMaisDe45Cartoes); }

    public double getMediaParalisacoes() { return porJogo(paralisacoes); }
    public double getMediaPercentualBolaRolando() {
        return jogosComTempo == 0 ? 0 : somaPercentualBolaRolando / jogosComTempo;
    }
    public double getMediaSegundosBolaRolando() {
        return jogosComTempo == 0 ? 0 : (double) segundosBolaRolando / jogosComTempo;
    }
    public double getMediaSegundosJogados() {
        return jogosComTempo == 0 ? 0 : (double) segundosJogados / jogosComTempo;
    }

    public double getPercentualVitoriaMandante() { return percentual(vitoriasMandante); }
    public double getPercentualEmpate() { return percentual(empates); }
    public double getPercentualVitoriaVisitante() { return percentual(vitoriasVisitante); }

    public double getMediaGols() { return porJogo(gols); }
    public double getPercentualMaisDe25Gols() { return percentual(jogosComMaisDe25Gols); }
    public double getPercentualAmbosMarcam() { return percentual(jogosAmbosMarcam); }

    public int getGols() { return gols; }
    public double getMediaGolsCasa() { return porJogo(golsCasa); }
    public double getMediaGolsFora() { return porJogo(golsFora); }
    public double getPercentualSemGols() { return percentual(jogosSemGols); }
    public int getMaximoGols() { return maximoGols; }
    public double getMediaXg() { return porJogo(xg); }
    public double getMediaChutes() { return porJogo(chutes); }
    public double getMediaChutesNoGol() { return porJogo(chutesNoGol); }
    public double getMediaEscanteios() { return porJogo(escanteios); }
    public double getPrecisaoChutes() { return chutes == 0 ? 0 : chutesNoGol * 100.0 / chutes; }

    // quanto tempo passou dos 90 minutos, em média (acréscimos dos dois tempos somados)
    public double getMediaSegundosAcrescimo() {
        return jogosComTempo == 0 ? 0 : Math.max(0, getMediaSegundosJogados() - 90 * 60);
    }

    // segundos de bola parada por paralisação
    public double getSegundosPorParalisacao() {
        return paralisacoes == 0 ? 0 : (double) (segundosJogados - segundosBolaRolando) / paralisacoes;
    }
}