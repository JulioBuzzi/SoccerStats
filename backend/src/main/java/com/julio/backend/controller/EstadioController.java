package com.julio.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.EstadioDetalhe;
import com.julio.backend.model.EstadioResumo;
import com.julio.backend.service.EstadioService;

@RestController
@RequestMapping("/estadios")
public class EstadioController {
    private final EstadioService estadioService;

    public EstadioController(EstadioService estadioService) {
        this.estadioService = estadioService;
    }

    @GetMapping
    public List<EstadioResumo> listar(@RequestParam(required = false) Integer temporada) {
        return estadioService.listar(temporada);
    }

    @GetMapping("/{slug}")
    public EstadioDetalhe detalhar(@PathVariable String slug, @RequestParam(required = false) Integer temporada) {
        return estadioService.detalhar(slug, temporada);
    }
}