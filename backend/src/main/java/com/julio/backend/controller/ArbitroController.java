package com.julio.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.ArbitroDetalhe;
import com.julio.backend.model.ArbitroResumo;
import com.julio.backend.service.ArbitroService;

@RestController
@RequestMapping("/arbitros")
public class ArbitroController {
    private final ArbitroService arbitroService;

    public ArbitroController(ArbitroService arbitroService) {
        this.arbitroService = arbitroService;
    }

    @GetMapping
    public List<ArbitroResumo> listar(@RequestParam(required = false) Integer temporada) {
        return arbitroService.listar(temporada);
    }

    @GetMapping("/{slug}")
    public ArbitroDetalhe detalhar(@PathVariable String slug, @RequestParam(required = false) Integer temporada) {
        return arbitroService.detalhar(slug, temporada);
    }
}