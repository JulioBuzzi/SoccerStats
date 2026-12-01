package com.julio.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.ResumoPartida;
import com.julio.backend.service.ResumoService;

@RestController
@RequestMapping("/partidas/{id}/resumo")
public class ResumoController {
    private final ResumoService resumoService;

    public ResumoController(ResumoService resumoService) {
        this.resumoService = resumoService;
    }

    @GetMapping
    public ResponseEntity<ResumoPartida> buscar(@PathVariable String id) {
        return resumoService.buscar(id)
                .map(texto -> ResponseEntity.ok(new ResumoPartida(id, texto)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResumoPartida gerar(@PathVariable String id) {
        String texto = resumoService.gerar(id);
        return new ResumoPartida(id, texto);
    }
}