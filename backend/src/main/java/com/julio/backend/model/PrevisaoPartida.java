package com.julio.backend.model;

// Previsão simples de um jogo que ainda não aconteceu, feita com o xG médio dos dois times
public class PrevisaoPartida {
    private String idJogo;
    private double golsEsperadosCasa;
    private double golsEsperadosFora;
    private double chanceCasa;
    private double chanceEmpate;
    private double chanceFora;
    private int placarProvavelCasa;
    private int placarProvavelFora;
    private double chancePlacarProvavel;

    public PrevisaoPartida(String idJogo, double golsEsperadosCasa, double golsEsperadosFora) {
        this.idJogo = idJogo;
        this.golsEsperadosCasa = golsEsperadosCasa;
        this.golsEsperadosFora = golsEsperadosFora;
        calcular();
    }

    // Distribuição de Poisson: chance de um time fazer exatamente k gols
    // quando a média esperada é "media"
    private static double poisson(int k, double media) {
        double resultado = Math.exp(-media);
        for (int i = 1; i <= k; i++) {
            resultado = resultado * media / i;
        }
        return resultado;
    }

    // Testa todos os placares de 0x0 até 10x10 e soma as chances
    private void calcular() {
        double maiorChance = -1;
        for (int golsCasa = 0; golsCasa <= 10; golsCasa++) {
            for (int golsFora = 0; golsFora <= 10; golsFora++) {
                double chance = poisson(golsCasa, golsEsperadosCasa) * poisson(golsFora, golsEsperadosFora);

                if (golsCasa > golsFora) chanceCasa += chance;
                else if (golsCasa == golsFora) chanceEmpate += chance;
                else chanceFora += chance;

                if (chance > maiorChance) {
                    maiorChance = chance;
                    placarProvavelCasa = golsCasa;
                    placarProvavelFora = golsFora;
                }
            }
        }

        // transforma em porcentagem
        double total = chanceCasa + chanceEmpate + chanceFora;
        chanceCasa = chanceCasa / total * 100;
        chanceEmpate = chanceEmpate / total * 100;
        chanceFora = chanceFora / total * 100;
        chancePlacarProvavel = maiorChance / total * 100;
    }

    public String getIdJogo() { return idJogo; }
    public double getGolsEsperadosCasa() { return golsEsperadosCasa; }
    public double getGolsEsperadosFora() { return golsEsperadosFora; }
    public double getChanceCasa() { return chanceCasa; }
    public double getChanceEmpate() { return chanceEmpate; }
    public double getChanceFora() { return chanceFora; }
    public int getPlacarProvavelCasa() { return placarProvavelCasa; }
    public int getPlacarProvavelFora() { return placarProvavelFora; }
    public double getChancePlacarProvavel() { return chancePlacarProvavel; }
}