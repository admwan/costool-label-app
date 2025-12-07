package net.spikesync.coslabel.model;

import java.util.List;

public class ProductSummary {

    private String country;
    private List<String> ingredients;
    private List<String> claims;
    private String recycling;
    private Double price;
    private String productName;

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public List<String> getIngredients() { return ingredients; }
    public void setIngredients(List<String> ingredients) { this.ingredients = ingredients; }

    public List<String> getClaims() { return claims; }
    public void setClaims(List<String> claims) { this.claims = claims; }

    public String getRecycling() { return recycling; }
    public void setRecycling(String recycling) { this.recycling = recycling; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
}
