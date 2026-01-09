package com.recipe.backend.service;

import com.recipe.backend.dto.RecommendRequest;
import com.recipe.backend.dto.RecommendResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class RecommendationService {

    private final RestTemplate restTemplate;

    private static final String PYTHON_BASE_URL = "http://127.0.0.1:8000";

    public RecommendationService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public RecommendResponse recommend(RecommendRequest request) {

        String url = PYTHON_BASE_URL + "/recommend";

        return restTemplate.postForObject(
                url,
                request,
                RecommendResponse.class);
    }

    public String getRecipeById(int id) {
        String url = PYTHON_BASE_URL + "/recipes/" + id;
        return restTemplate.getForObject(url, String.class);
    }

    public String deleteRecipe(int id) {
        String url = PYTHON_BASE_URL + "/recipes/" + id;
        restTemplate.delete(url);
        return "Tarif silindi";
    }

    public String updateDifficulty(int id, String difficulty) {
        String url = PYTHON_BASE_URL + "/recipes/" + id + "?difficulty=" + difficulty;
        restTemplate.put(url, null);
        return "Zorluk güncellendi";
    }

    @SuppressWarnings("unchecked")
    public Map<String, Object> getMLSystemInfo() {
        try {
            String url = PYTHON_BASE_URL + "/";
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);

            Map<String, Object> result = new HashMap<>();
            result.put("mode", "FULL_DATASET");
            result.put("total_recipes", 25016);
            result.put("status", "connected");
            result.put("ml_service", response);
            return result;
        } catch (Exception e) {
            Map<String, Object> errorResult = new HashMap<>();
            errorResult.put("mode", "OFFLINE");
            errorResult.put("total_recipes", 0);
            errorResult.put("status", "disconnected");
            errorResult.put("error", e.getMessage());
            return errorResult;
        }
    }
}