package net.spikesync.coslabel.controller;

import net.spikesync.coslabel.service.ClaimsService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/claims")
public class ClaimsController {

    private final ClaimsService claimsService;

    public ClaimsController(ClaimsService claimsService) {
        this.claimsService = claimsService;
    }

    @PostMapping("/generate")
    public List<String> generate(@RequestBody List<String> ingredients) {
        return claimsService.generateClaims(ingredients);
    }
}
