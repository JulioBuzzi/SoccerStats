package com.julio.backend.util;

import java.text.Normalizer;

public class Slug {

    public static String gerar(String texto) {
        if (texto == null) {
            return "";
        }
        return Normalizer.normalize(texto, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase()
                .trim()
                .replaceAll("\\s+", "-");
    }
}