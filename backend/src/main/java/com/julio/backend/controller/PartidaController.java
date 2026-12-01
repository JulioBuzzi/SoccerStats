package com.julio.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.julio.backend.model.Partida;
import com.julio.backend.service.PartidaService;

@RestController
@RequestMapping("/partidas")
public class PartidaController {
    private final PartidaService partidaService;

    public PartidaController(PartidaService partidaService) {
        this.partidaService = partidaService;
    }

    @GetMapping
    public List<Partida> listar(@RequestParam(required = false) Integer temporada) {
        return partidaService.partidasDaTemporada(temporada);
    }

    @GetMapping("/temporadas")
    public Map<String, Object> temporadas() {
        return Map.of(
                "temporadas", partidaService.listarTemporadas(),
                "atual", partidaService.temporadaAtual());
    }

    @GetMapping("/atualizar")
    public String atualizar() {
        partidaService.limparCache();
        int total = partidaService.listarPartidas().size();
        return "Planilha recarregada: " + total + " partidas.";
    }

    @GetMapping("/{id}")
    public ResponseEntity<Partida> buscar(@PathVariable String id) {
        return partidaService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}