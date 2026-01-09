package com.recipe.backend.dto;

import java.util.List;

public class RecipeDto {

    private int id;
    private String title;
    private double score;
    private int match_count;
    private List<String> ingredients;
    private String difficulty;
    private List<String> dietary_tags;
    private String match_details;

    // Getters
    public int getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public double getScore() {
        return score;
    }

    public int getMatch_count() {
        return match_count;
    }

    public List<String> getIngredients() {
        return ingredients;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public List<String> getDietary_tags() {
        return dietary_tags;
    }

    public String getMatch_details() {
        return match_details;
    }

    // Setters
    public void setId(int id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setScore(double score) {
        this.score = score;
    }

    public void setMatch_count(int match_count) {
        this.match_count = match_count;
    }

    public void setIngredients(List<String> ingredients) {
        this.ingredients = ingredients;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public void setDietary_tags(List<String> dietary_tags) {
        this.dietary_tags = dietary_tags;
    }

    public void setMatch_details(String match_details) {
        this.match_details = match_details;
    }
}
