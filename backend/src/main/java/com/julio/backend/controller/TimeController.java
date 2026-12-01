package com.julio.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.TimeComparativo;
import com.julio.backend.model.TimeDetalhe;
import com.julio.backend.service.TimeService;

@RestController
@RequestMapping("/times")
public class TimeController {
    private final TimeService timeService;

    public TimeController(TimeService timeService) {
        this.timeService = timeService;
    }

    @GetMapping("/comparativo")
    public List<TimeComparativo> comparativo(@RequestParam(required = false) Integer temporada) {
        return timeService.comparativo(temporada);
    }

    @GetMapping("/{slug}")
    public TimeDetalhe detalhar(@PathVariable String slug, @RequestParam(required = false) Integer temporada) {
        return timeService.detalhar(slug, temporada);
    }
}