from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from data_processor import DataProcessor
from recommender import RecipeRecommender
import os

app = FastAPI(title="Yemek Tarifi Öneri Sistemi")

# CORS - Tarayıcıdan doğrudan erişim için
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Veri setinin yolu
DATASET_PATH = "recipes_extended.csv"
processor = None
recommender = None


@app.on_event("startup")
def startup_event():
    """Uygulama başlatılırken veriyi yükler ve modeli eğitir."""
    global processor, recommender
    if not os.path.exists(DATASET_PATH):
        print(f"UYARI: {DATASET_PATH} bulunamadı! Lütfen veri setini indirin.")
        return

    processor = DataProcessor(DATASET_PATH)
    processor.load_data()
    df = processor.clean_data()

    recommender = RecipeRecommender(df)
    recommender.train_model()  # Modeli eğit (TF-IDF)
    print("Sistem hazır! (Veritabanı/Giriş Zorunluluğu Yoktur)")


class RecommendationRequest(BaseModel):
    ingredients: List[str]
    difficulty: Optional[str] = None
    dietary_restrictions: List[str] = []
    max_prep_time: Optional[int] = None  # Maximum prep time in minutes
    max_cook_time: Optional[int] = None  # Maximum cook time in minutes
    cuisine: Optional[str] = None  # Cuisine type (american, asian, european, etc.)
    taste: Optional[str] = None  # Taste preference (spicy, sweet, savory, etc.)
    main_ingredient: Optional[str] = None  # Main ingredient (poultry, beef, vegetables, etc.)
    health_level: Optional[str] = None  # Health level (healthy, moderate, indulgent)
    cook_speed: Optional[str] = None  # Cooking speed (fast, medium, slow)


@app.post("/recommend")
def get_recommendations(request: RecommendationRequest):
    if recommender is None:
        raise HTTPException(status_code=500, detail="Sistem yüklenemedi.")

    results = recommender.recommend(
        ingredients=request.ingredients,
        difficulty=request.difficulty,
        dietary_restrictions=request.dietary_restrictions,
        max_prep_time=request.max_prep_time,
        max_cook_time=request.max_cook_time,
        cuisine=request.cuisine,
        taste=request.taste,
        main_ingredient=request.main_ingredient,
        health_level=request.health_level,
        cook_speed=request.cook_speed
    )
    if not results:
        return {"message": "Kriterlere uygun tarif bulunamadı.", "data": []}
    return {"data": results}



@app.get("/recipes/{recipe_id}")
def get_recipe_details(recipe_id: int):
    recipe = recommender.get_recipe(recipe_id)
    if recipe is None:
        raise HTTPException(status_code=404, detail="Tarif bulunamadı.")
    return {"data": recipe}


@app.put("/recipes/{recipe_id}")
def update_recipe_difficulty(recipe_id: int, difficulty: str):
    valid_difficulties = ['easy', 'medium', 'hard']
    if difficulty.lower() not in valid_difficulties:
        raise HTTPException(status_code=400, detail=f"Geçersiz zorluk seviyesi. Seçenekler: {valid_difficulties}")

    success = recommender.update_difficulty(recipe_id, difficulty)
    if not success:
        raise HTTPException(status_code=404, detail="Tarif bulunamadı.")
    return {"message": f"Tarif (ID: {recipe_id}) güncellendi."}


@app.delete("/recipes/{recipe_id}")
def delete_recipe(recipe_id: int):
    success = recommender.delete_recipe(recipe_id)
    if not success:
        raise HTTPException(status_code=404, detail="Tarif bulunamadı.")
    return {"message": f"Tarif (ID: {recipe_id}) başarıyla silindi."}


@app.get("/")
def home():
    return {"message": "Yemek Öneri API'sine Hoşgeldiniz. /docs adresine giderek test edebilirsiniz. (Giriş gerekmez)"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000)