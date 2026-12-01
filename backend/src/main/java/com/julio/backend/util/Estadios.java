package com.julio.backend.util;

import java.util.HashMap;
import java.util.Map;

// Capacidade de cada estádio, usada pra calcular a % de ocupação.
// A chave é o slug do nome que está na planilha (sem acento, minúsculo, com hífen).
// Fonte: Wikipedia (List of football stadiums in Brazil). Se algum número estiver
// desatualizado, é só trocar aqui.
public class Estadios {
    private static final Map<String, Integer> CAPACIDADES = new HashMap<>();

    static {
        CAPACIDADES.put("maracana", 73193);
        CAPACIDADES.put("vila-belmiro", 17872);
        CAPACIDADES.put("cicero-de-souza-marques", 12000); // casa provisória do Bragantino desde maio/2025
        CAPACIDADES.put("nabi-abi-chedid", 17128); // estádio antigo do Bragantino (demolido em 2025)
        CAPACIDADES.put("couto-pereira", 40502);
        CAPACIDADES.put("beira-rio", 49055);
        CAPACIDADES.put("maiao", 15000);
        CAPACIDADES.put("fonte-nova", 47915);
        CAPACIDADES.put("mineirao", 66658);
        CAPACIDADES.put("neo-quimica-arena", 47252);
        CAPACIDADES.put("arena-mrv", 44892);
        CAPACIDADES.put("barradao", 35000);
        CAPACIDADES.put("arena-conda", 15765);
        CAPACIDADES.put("nilton-santos", 45000);
        CAPACIDADES.put("arena-do-gremio", 55662);
        CAPACIDADES.put("arena-da-baixada", 42372);
        CAPACIDADES.put("mangueirao", 53635);
        CAPACIDADES.put("sao-januario", 24584);
        CAPACIDADES.put("morumbi", 66435);
        CAPACIDADES.put("nubank-parque", 43713);
        CAPACIDADES.put("arena-barueri", 31452);
        CAPACIDADES.put("caninde", 22375);
        CAPACIDADES.put("baenao", 12000);
        CAPACIDADES.put("mane-garrincha", 69910);
        CAPACIDADES.put("brinco-de-ouro-da-princesa", 32000);

        // estádios dos times de 2025
        CAPACIDADES.put("ilha-do-retiro", 32983);
        CAPACIDADES.put("arena-pernambuco", 45440);
        CAPACIDADES.put("castelao", 57876);
        CAPACIDADES.put("arena-castelao", 57876);
        CAPACIDADES.put("presidente-vargas", 20262);
        CAPACIDADES.put("alfredo-jaconi", 19924);
        CAPACIDADES.put("parque-do-sabia", 39990);
    }

    // devolve 0 quando o estádio não está na lista
    public static int capacidade(String estadio) {
        return CAPACIDADES.getOrDefault(Slug.gerar(estadio), 0);
    }
}