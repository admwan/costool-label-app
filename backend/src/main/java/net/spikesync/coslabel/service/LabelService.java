package net.spikesync.coslabel.service;

import net.spikesync.coslabel.model.ProductSummary;
import org.springframework.stereotype.Service;

@Service
public class LabelService {

	public String generateSvg(ProductSummary summary) {
	    String name = escapeForFormat(summary.getProductName());
	    String ingredients = escapeForFormat(String.join(", ", summary.getIngredients()));
	    String claims = escapeForFormat(String.join(", ", summary.getClaims()));
	    String recycling = escapeForFormat(summary.getRecycling());
	    String price = escapeForFormat(String.valueOf(summary.getPrice()));


	    String template = """
	        <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
	            <text x="10" y="30" font-size="20">Product: %s</text>
	            <text x="10" y="60" font-size="16">Ingredients: %s</text>
	            <text x="10" y="90" font-size="16">Claims: %s</text>
	            <text x="10" y="120" font-size="16">Recycling: %s</text>
	            <text x="10" y="150" font-size="16">Price: %s</text>
	        </svg>
	        """;

	    return template.formatted(name, ingredients, claims, recycling, price);
	}

	private String escapeForFormat(String input) {
	    if (input == null) return "";
	    return input.replace("%", "%%");
	}
}

	/*
    public String generateSvg(ProductSummary p) {

        String claimsText = String.join(", ", p.getClaims());
        String ingredientsText = String.join(", ", p.getIngredients());

        return """
                <svg xmlns='http://www.w3.org/2000/svg' width='600' height='800'>
                    <rect width='100%' height='100%' fill='white' stroke='black'/>

                    <text x='40' y='60' font-size='28'>%s</text>

                    <text x='40' y='120' font-size='18'>Country: %s</text>
                    <text x='40' y='150' font-size='18'>Price: %s EUR</text>

                    <text x='40' y='210' font-size='18'>Ingredients:</text>
                    <text x='40' y='240' font-size='14'>%s</text>

                    <text x='40' y='330' font-size='18'>Claims:</text>
                    <text x='40' y='360' font-size='14'>%s</text>

                    <text x='40' y='450' font-size='18'>Recycling:</text>
                    <text x='40' y='480' font-size='18'>%s</text>
                </svg>
                """.formatted(
                p.getProductName(),
                p.getCountry(),
                p.getPrice(),
                ingredientsText,
                claimsText,
                p.getRecycling()
        );
    } */

