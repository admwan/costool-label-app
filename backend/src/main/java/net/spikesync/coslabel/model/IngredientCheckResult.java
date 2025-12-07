package net.spikesync.coslabel.model;

import java.util.List;

public class IngredientCheckResult {

    private List<String> known;
    private List<String> unknown;

    public IngredientCheckResult(List<String> known, List<String> unknown) {
        this.known = known;
        this.unknown = unknown;
    }

    public List<String> getKnown() {
        return known;
    }

    public List<String> getUnknown() {
        return unknown;
    }
}
