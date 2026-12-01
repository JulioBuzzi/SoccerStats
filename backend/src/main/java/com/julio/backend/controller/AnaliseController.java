package com.julio.backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.AnalisePartida;
import com.julio.backend.model.PrevisaoPartida;
import com.julio.backend.service.AnaliseService;

@RestController
@RequestMapping("/partidas")
public class AnaliseController {
    private final AnaliseService analiseService;

    public AnaliseController(AnaliseService analiseService) {
        this.analiseService = analiseService;
    }

    // previsão de todos os jogos que ainda vão acontecer na temporada
    @GetMapping("/previsoes")
    public Map<String, PrevisaoPartida> previsoes(@RequestParam(required = false) Integer temporada) {
        return analiseService.previsoesDaTemporada(temporada);
    }

    // confronto direto + previsão (se o jogo ainda não aconteceu)
    @GetMapping("/{id}/analise")
    public AnalisePartida analise(@PathVariable String id) {
        return analiseService.analisar(id);
    }
}