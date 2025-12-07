package net.spikesync.coslabel.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ClaimsService {

    public List<String> generateClaims(List<String> ingredients) {
        List<String> claims = new ArrayList<>();
        List<String> lower = ingredients.stream().map(String::toLowerCase).toList();

        if (lower.contains("retinol"))
            claims.add("Helps reduce the appearance of wrinkles");

        if (lower.contains("niacinamide"))
            claims.add("Improves skin brightness");

        if (lower.contains("hyaluronic acid"))
            claims.add("Improves skin hydration");

        if (lower.contains("panthenol"))
            claims.add("Helps soothe irritated skin");

        if (lower.contains("tocopherol"))
            claims.add("Provides antioxidant protection");

        return claims;
    }
}
