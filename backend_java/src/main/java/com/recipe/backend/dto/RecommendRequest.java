package com.recipe.backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class RecommendRequest {

    private List<String> ingredients;
    private String difficulty;

    @JsonProperty("dietary_restrictions")
    private List<String> dietaryRestrictions;

    @JsonProperty("max_prep_time")
    private Integer maxPrepTime;

    @JsonProperty("max_cook_time")
    private Integer maxCookTime;

    private String cuisine;
    private String taste;

    @JsonProperty("main_ingredient")
    private String mainIngredient;

    @JsonProperty("health_level")
    private String healthLevel;

    @JsonProperty("cook_speed")
    private String cookSpeed;

    // Getters and Setters
    public List<String> getIngredients() {
        return ingredients;
    }

    public void setIngredients(List<String> ingredients) {
        this.ingredients = ingredients;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public List<String> getDietaryRestrictions() {
        return dietaryRestrictions;
    }

    public void setDietaryRestrictions(List<String> dietaryRestrictions) {
        this.dietaryRestrictions = dietaryRestrictions;
    }

    public Integer getMaxPrepTime() {
        return maxPrepTime;
    }

    public void setMaxPrepTime(Integer maxPrepTime) {
        this.maxPrepTime = maxPrepTime;
    }

    public Integer getMaxCookTime() {
        return maxCookTime;
    }

    public void setMaxCookTime(Integer maxCookTime) {
        this.maxCookTime = maxCookTime;
    }

    public String getCuisine() {
        return cuisine;
    }

    public void setCuisine(String cuisine) {
        this.cuisine = cuisine;
    }

    public String getTaste() {
        return taste;
    }

    public void setTaste(String taste) {
        this.taste = taste;
    }

    public String getMainIngredient() {
        return mainIngredient;
    }

    public void setMainIngredient(String mainIngredient) {
        this.mainIngredient = mainIngredient;
    }

    public String getHealthLevel() {
        return healthLevel;
    }

    public void setHealthLevel(String healthLevel) {
        this.healthLevel = healthLevel;
    }

    public String getCookSpeed() {
        return cookSpeed;
    }

    public void setCookSpeed(String cookSpeed) {
        this.cookSpeed = cookSpeed;
    }
}
