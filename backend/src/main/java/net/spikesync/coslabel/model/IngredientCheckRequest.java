package net.spikesync.coslabel.model;

import java.util.List;

public class IngredientCheckRequest {
    private List<String> ingredients;

    public List<String> getIngredients() {
        return ingredients;
    }
    public void setIngredients(List<String> ingredients) {
        this.ingredients = ingredients;
    }
}
