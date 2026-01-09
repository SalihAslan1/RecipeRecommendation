package com.recipe.backend.dto;

import java.util.List;

public class RecommendResponse {

    private List<RecipeDto> data;

    public List<RecipeDto> getData() {
        return data;
    }

    public void setData(List<RecipeDto> data) {
        this.data = data;
    }
}

