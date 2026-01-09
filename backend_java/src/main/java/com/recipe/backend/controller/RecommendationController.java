package com.recipe.backend.controller;

import com.recipe.backend.dto.RecommendRequest;
import com.recipe.backend.dto.RecommendResponse;
import com.recipe.backend.service.RecommendationService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = { "http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000",
        "http://127.0.0.1:3001" })
public class RecommendationController {

    private final RecommendationService service;

    public RecommendationController(RecommendationService service) {
        this.service = service;
    }

    @GetMapping("/health")
    public Map<String, Object> healthCheck() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "backend_java");
        response.put("timestamp", System.currentTimeMillis());
        return response;
    }

    @GetMapping("/ml/info")
    public Map<String, Object> getMLInfo() {
        return service.getMLSystemInfo();
    }

    @PostMapping
    public RecommendResponse recommend(
            @RequestBody RecommendRequest request) {
        return service.recommend(request);
    }

    @GetMapping("/{id}")
    public String getRecipe(@PathVariable int id) {
        return service.getRecipeById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteRecipe(@PathVariable int id) {
        return service.deleteRecipe(id);
    }

    @PutMapping("/{id}")
    public String updateDifficulty(
            @PathVariable int id,
            @RequestParam String difficulty) {
        return service.updateDifficulty(id, difficulty);
    }
}
