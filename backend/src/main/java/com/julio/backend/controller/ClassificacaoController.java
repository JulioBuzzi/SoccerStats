package com.julio.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.TimeClassificacao;
import com.julio.backend.service.ClassificacaoService;

@RestController
@RequestMapping("/classificacao")
public class ClassificacaoController {
    private final ClassificacaoService classificacaoService;

    public ClassificacaoController(ClassificacaoService classificacaoService) {
        this.classificacaoService = classificacaoService;
    }

    @GetMapping
    public List<TimeClassificacao> calcularClassificacao(@RequestParam(required = false) Integer temporada,
                                                         @RequestParam(required = false) String recorte) {
        return classificacaoService.calcularClassificacao(temporada, recorte);
    }
}