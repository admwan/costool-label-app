package net.spikesync.coslabel.controller;

import net.spikesync.coslabel.model.ProductSummary;
import net.spikesync.coslabel.service.LabelService;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/label")
public class LabelController {

    private final LabelService labelService;

    public LabelController(LabelService labelService) {
        this.labelService = labelService;
    }

    @PostMapping("/generate")
    public Map<String, String> generate(@RequestBody ProductSummary summary) {
        String svg = labelService.generateSvg(summary);
        return Map.of("svg", svg);
    }
}
