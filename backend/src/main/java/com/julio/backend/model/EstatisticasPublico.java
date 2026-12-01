package com.julio.backend.model;

import com.julio.backend.util.Estadios;

// Junta os números de torcida dos jogos em casa de um time (ou da liga inteira)
public class EstatisticasPublico {
    private int jogos;
    private int jogosComPublico;
    private long somaPublico;
    private int maiorPublico;
    private double rendaTotal;

    // pro ticket médio só entram jogos com público E renda preenchidos
    private long publicoComRenda;
    private double rendaComPublico;

    // pra ocupação só entram jogos com público e com a capacidade do estádio conhecida
    private int jogosComOcupacao;
    private double somaOcupacao;

    public void registrar(Partida p) {
        jogos++;
        int publico = p.getPublico();
        double renda = p.getRenda();

        if (publico > 0) {
            jogosComPublico++;
            somaPublico += publico;
            maiorPublico = Math.max(maiorPublico, publico);

            int capacidade = Estadios.capacidade(p.getEstadio());
            if (capacidade > 0) {
                jogosComOcupacao++;
                somaOcupacao += (double) publico / capacidade * 100;
            }
        }

        if (renda > 0) {
            rendaTotal += renda;
        }

        if (publico > 0 && renda > 0) {
            publicoComRenda += publico;
            rendaComPublico += renda;
        }
    }

    public int getJogos() { return jogos; }
    public int getJogosComPublico() { return jogosComPublico; }
    public int getMaiorPublico() { return maiorPublico; }
    public double getRendaTotal() { return rendaTotal; }

    public double getPublicoMedio() {
        return jogosComPublico == 0 ? 0 : (double) somaPublico / jogosComPublico;
    }

    public double getRendaMedia() {
        return jogos == 0 ? 0 : rendaTotal / jogos;
    }

    public double getTicketMedio() {
        return publicoComRenda == 0 ? 0 : rendaComPublico / publicoComRenda;
    }

    public double getOcupacaoMedia() {
        return jogosComOcupacao == 0 ? 0 : somaOcupacao / jogosComOcupacao;
    }
}