package com.julio.backend.util;

public class Tempo {

    public static int paraSegundos(String texto) {
        if (texto == null || texto.isBlank()) {
            return 0;
        }
        String[] partes = texto.trim().split(":");
        int segundos = 0;
        for (String parte : partes) {
            segundos = segundos * 60 + Integer.parseInt(parte.trim());
        }
        return segundos;
    }
}