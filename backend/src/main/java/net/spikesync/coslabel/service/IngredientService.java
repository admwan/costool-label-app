package net.spikesync.coslabel.service;

import net.spikesync.coslabel.model.IngredientCheckRequest;
import net.spikesync.coslabel.model.IngredientCheckResult;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.io.*;
import java.util.*;

@Service
public class IngredientService {

    private final Map<String, String> inciMap = new HashMap<>();

    @PostConstruct
    public void loadInciList() throws IOException {
        InputStream is = getClass().getResourceAsStream("/data/inci.csv");
        if (is == null) {
            throw new FileNotFoundException("Missing INCI file: /data/inci.csv");
        }

        try (BufferedReader br = new BufferedReader(new InputStreamReader(is))) {
            br.lines().forEach(line -> {
                String[] parts = line.split(",");
                if (parts.length >= 2) {
                    inciMap.put(parts[0].trim().toLowerCase(), parts[1].trim());
                }
            });
        }
    }

    public IngredientCheckResult validateIngredients(IngredientCheckRequest req) {
        List<String> known = new ArrayList<>();
        List<String> unknown = new ArrayList<>();

        for (String ing : req.getIngredients()) {
            String key = ing.toLowerCase().trim();
            if (inciMap.containsKey(key)) known.add(ing);
            else unknown.add(ing);
        }

        return new IngredientCheckResult(known, unknown);
    }
}
