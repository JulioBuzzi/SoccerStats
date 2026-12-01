package com.julio.backend.model;

import java.util.ArrayList;
import java.util.List;

// Histórico entre dois times. "timeA" é o mandante do jogo que está sendo visto.
public class ConfrontoDireto {
    private String timeA;
    private String timeB;
    private int vitoriasA;
    private int empates;
    private int vitoriasB;
    private int golsA;
    private int golsB;
    private List<Partida> jogos = new ArrayList<>();

    public ConfrontoDireto(String timeA, String timeB) {
        this.timeA = timeA;
        this.timeB = timeB;
    }

    public void registrar(Partida p) {
        jogos.add(p);
        boolean aEmCasa = p.getTimeCasa().equals(timeA);
        int golsDoA = aEmCasa ? p.getGolsCasa() : p.getGolsFora();
        int golsDoB = aEmCasa ? p.getGolsFora() : p.getGolsCasa();

        golsA += golsDoA;
        golsB += golsDoB;
        if (golsDoA > golsDoB) vitoriasA++;
        else if (golsDoA == golsDoB) empates++;
        else vitoriasB++;
    }

    public String getTimeA() { return timeA; }
    public String getTimeB() { return timeB; }
    public int getVitoriasA() { return vitoriasA; }
    public int getEmpates() { return empates; }
    public int getVitoriasB() { return vitoriasB; }
    public int getGolsA() { return golsA; }
    public int getGolsB() { return golsB; }
    public int getTotalJogos() { return jogos.size(); }
    public List<Partida> getJogos() { return jogos; }
}