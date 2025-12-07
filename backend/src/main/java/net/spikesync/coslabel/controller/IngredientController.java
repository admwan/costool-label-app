package net.spikesync.coslabel.controller;

import net.spikesync.coslabel.model.IngredientCheckRequest;
import net.spikesync.coslabel.model.IngredientCheckResult;
import net.spikesync.coslabel.service.IngredientService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ingredients")
public class IngredientController {

    private final IngredientService ingredientService;

    public IngredientController(IngredientService ingredientService) {
        this.ingredientService = ingredientService;
    }

    @PostMapping("/check")
    public IngredientCheckResult check(@RequestBody IngredientCheckRequest req) {
        return ingredientService.validateIngredients(req);
    }
}
