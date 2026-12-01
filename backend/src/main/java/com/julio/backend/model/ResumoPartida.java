package com.julio.backend.model;

public class ResumoPartida {
    private String idJogo;
    private String texto;

    public ResumoPartida(String idJogo, String texto) {
        this.idJogo = idJogo;
        this.texto = texto;
    }

    public String getIdJogo() {
        return idJogo;
    }

    public String getTexto() {
        return texto;
    }
}