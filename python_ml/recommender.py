from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd
from typing import List, Optional


class RecipeRecommender:
    def __init__(self, df: pd.DataFrame):
        self.df = df
        # Silinenleri işaretlemek için yeni bir sütun ekle (Soft Delete)
        self.df['is_deleted'] = False
        self.vectorizer = TfidfVectorizer(stop_words='english')
        self.tfidf_matrix = None

    def update_difficulty(self, recipe_index: int, new_difficulty: str):
        """PUT isteği için: Tarifin zorluğunu günceller."""
        if recipe_index in self.df.index:
            self.df.at[recipe_index, 'difficulty'] = new_difficulty.lower()
            return True
        return False

    def delete_recipe(self, recipe_index: int):
        """DELETE isteği için: Tarifi silinmiş olarak işaretler."""
        if recipe_index in self.df.index:
            self.df.at[recipe_index, 'is_deleted'] = True
            return True
        return False

    def get_recipe(self, recipe_index: int):
        """GET isteği için: Tek bir tarifin detaylarını döner."""
        if recipe_index in self.df.index and not self.df.at[recipe_index, 'is_deleted']:
            row = self.df.loc[recipe_index]
            
            # Directions'ı parse et
            import ast
            directions = row.get('directions', [])
            if isinstance(directions, str):
                try:
                    directions = ast.literal_eval(directions)
                except:
                    directions = [directions] if directions else []
            
            return {
                "id": int(recipe_index),
                "recipe_title": row['recipe_title'],
                "description": row.get('description', ''),
                "ingredients": row['ingredients'],
                "directions": directions,
                "difficulty": row.get('difficulty', 'Unknown'),
                "dietary_profile": row.get('dietary_profile', []),
                "est_prep_time_min": int(row.get('est_prep_time_min', 0)) if row.get('est_prep_time_min') else None,
                "est_cook_time_min": int(row.get('est_cook_time_min', 0)) if row.get('est_cook_time_min') else None,
                "tastes": row.get('tastes', []),
                "health_level": row.get('health_level', ''),
                "main_ingredient": row.get('main_ingredient', ''),
                "cuisine_list": row.get('cuisine_list', []),
                "is_halal": bool(row.get('is_halal', False)),
                "is_kosher": bool(row.get('is_kosher', False)),
                "is_vegan": bool(row.get('is_vegan', False)),
                "is_vegetarian": bool(row.get('is_vegetarian', False)),
                "is_gluten_free": bool(row.get('is_gluten_free', False)),
                "is_dairy_free": bool(row.get('is_dairy_free', False)),
                "is_nut_free": bool(row.get('is_nut_free', False)),
            }
        return None

    def train_model(self):
        """
        TF-IDF modelini eğitir (Fit).
        Her tarifin malzeme listesini bir metin belgesi gibi düşünerek vektörize eder.
        """
        print("Model eğitimi başlıyor...")
        # 'clean_ingredients' varsa onu kullan, yoksa normal 'ingredients'
        # 'clean_ingredients' daha temiz (birimsiz) olduğu için eşleşme kalitesini artırır.
        target_col = 'clean_ingredients' if 'clean_ingredients' in self.df.columns else 'ingredients'

        # Malzeme listelerini stringe çeviriyoruz
        corpus = self.df[target_col].apply(
            lambda x: " ".join(x) if isinstance(x, list) else str(x)
        )

        self.tfidf_matrix = self.vectorizer.fit_transform(corpus)
        print(f"Model eğitildi! ({target_col} kullanıldı). Matris boyutu: {self.tfidf_matrix.shape}")

    def filter_recipes(self, difficulty: Optional[str] = None, dietary_restrictions: List[str] = None,
                        max_prep_time: Optional[int] = None, max_cook_time: Optional[int] = None,
                        cuisine: Optional[str] = None, taste: Optional[str] = None,
                        main_ingredient: Optional[str] = None, health_level: Optional[str] = None,
                        cook_speed: Optional[str] = None):
        """
        Zorluk ve diğer kriterlere göre veriyi filtreler (Hard Filter).
        """
        indices = self.df.index

        # Sadece silinmemişleri al
        indices = indices[~self.df.loc[indices, 'is_deleted']]

        # Zorluk derecesine göre
        if difficulty:
            indices = indices[self.df.loc[indices, 'difficulty'] == difficulty.lower()]

        # Diyet kısıtlamalarına göre
        if dietary_restrictions:
            for restriction in dietary_restrictions:
                restriction = restriction.lower()
                # Her bir dietary_profile listesi içinde restriction var mı?
                matches = self.df.loc[indices, 'dietary_profile'].apply(lambda tags: restriction in tags if isinstance(tags, list) else False)
                indices = indices[matches]

        # Maksimum hazırlık süresi
        if max_prep_time and 'est_prep_time_min' in self.df.columns:
            indices = indices[self.df.loc[indices, 'est_prep_time_min'] <= max_prep_time]

        # Maksimum pişirme süresi
        if max_cook_time and 'est_cook_time_min' in self.df.columns:
            indices = indices[self.df.loc[indices, 'est_cook_time_min'] <= max_cook_time]

        # Mutfak türüne göre
        if cuisine and 'cuisine_list' in self.df.columns:
            cuisine_lower = cuisine.lower()
            matches = self.df.loc[indices, 'cuisine_list'].apply(
                lambda x: cuisine_lower in x if isinstance(x, list) else False
            )
            indices = indices[matches]

        # Lezzet tercihine göre
        if taste and 'tastes' in self.df.columns:
            taste_lower = taste.lower()
            matches = self.df.loc[indices, 'tastes'].apply(
                lambda x: taste_lower in x if isinstance(x, list) else False
            )
            indices = indices[matches]

        # Ana malzemeye göre
        if main_ingredient and 'main_ingredient' in self.df.columns:
            indices = indices[self.df.loc[indices, 'main_ingredient'] == main_ingredient.lower()]

        # Sağlık seviyesine göre
        if health_level and 'health_level' in self.df.columns:
            indices = indices[self.df.loc[indices, 'health_level'] == health_level.lower()]

        # Pişirme hızına göre
        if cook_speed and 'cook_speed' in self.df.columns:
            indices = indices[self.df.loc[indices, 'cook_speed'] == cook_speed.lower()]

        return indices

    def recommend(self, ingredients: List[str], difficulty: str = None, dietary_restrictions: List[str] = None,
                  max_prep_time: int = None, max_cook_time: int = None, cuisine: str = None,
                  taste: str = None, main_ingredient: str = None, health_level: str = None,
                  cook_speed: str = None, top_k: int = 10):
        """
        Modeli kullanarak öneri yapar.
        """
        if self.tfidf_matrix is None:
            raise Exception("Model henüz eğitilmedi! Lütfen önce train_model() metodunu çalıştırın.")

        # 1. Filtreleme (Indices döner)
        filtered_indices = self.filter_recipes(
            difficulty=difficulty,
            dietary_restrictions=dietary_restrictions,
            max_prep_time=max_prep_time,
            max_cook_time=max_cook_time,
            cuisine=cuisine,
            taste=taste,
            main_ingredient=main_ingredient,
            health_level=health_level,
            cook_speed=cook_speed
        )

        if len(filtered_indices) == 0:
            return []

        # 2. Kullanıcı girdisini vektörleştir (Transform)
        user_input_str = " ".join(ingredients)
        user_vector = self.vectorizer.transform([user_input_str])

        # 3. Benzerlik Hesapla (Cosine Similarity)
        cosine_sim = cosine_similarity(user_vector, self.tfidf_matrix).flatten()

        # Filtrelenmiş DF'e skorları ata
        # (Önceki lojik: indexleri eşleştirme)
        filtered_df = self.df.loc[filtered_indices].copy()

        # Orijinal index -> Integer position dönüşümü
        # tfidf_matrix ile df indexleri 1-1 uyumlu olduğu varsayımıyla (train_model'de sıralama bozulmadıysa)
        # Ancak df.loc ile filtreleme yapınca, cosine_sim'in sadece ilgili kısımlarını almamız lazım.
        # En güvenli yol: cosine_sim skorlarını ana df'e koyup sonra filtrelemek
        # Ama perf için: sadece ilgili indexleri çekelim.

        # filtered_indices: Pandas Index objesi.
        # self.df.index.get_loc(idx) ile integer pozisyonları buluyoruz.

        # NOT: Eğer veri setinde silme yaptıysak (train_model sonrası), matris boyutu ile df boyutu tutmayabilir.
        # Bu yüzden train_model her startup'ta çalışıyor ve 'is_deleted' olanları filtreliyoruz AMA
        # train_model metodunda 'is_deleted' kontrolü yapmamıştık (index kaymaması için).
        # Bu durumda matrisin satır sayısı = df'in satır sayısıdır. Güvenli.

        valid_matrix_indices = [self.df.index.get_loc(idx) for idx in filtered_indices]
        filtered_df['score'] = cosine_sim[valid_matrix_indices]

        # 4. (YENİ) Kapsama Oranı (Match Count) Hesapla
        # TF-IDF bazen sadece 'domates' kelimesi çok geçtiği için o tarifi öne çıkarabiliyor.
        # Biz kullanıcının girdiği malzemelerin KAÇ TANESİNİN tarifte geçtiğine öncelik vermeliyiz.

        def calculate_match_count(recipe_ingredients):
            # recipe_ingredients: temizlenmiş veya normal liste
            # Kullanıcı girdilerini küçük harfe çevir
            query_set = set(k.lower() for k in ingredients)

            # Tarif malzemelerini string olarak birleştirip ara (substring match)
            # veya kelime bazlı bak. Substring daha güvenli (egg -> eggs bulsun diye)
            recipe_text = " ".join(recipe_ingredients).lower()

            count = 0
            for item in query_set:
                if item in recipe_text:
                    count += 1
            return count

        # 'clean_ingredients' varsa ondan, yoksa 'ingredients'ten say
        check_col = 'clean_ingredients' if 'clean_ingredients' in self.df.columns else 'ingredients'
        filtered_df['match_count'] = filtered_df[check_col].apply(calculate_match_count)

        # 5. Sıralama: Önce Eşleşme Sayısı (Azalan), Sonra Benzerlik Skoru (Azalan)
        recommendations = filtered_df.sort_values(by=['match_count', 'score'], ascending=[False, False]).head(top_k)

        results = []
        for _, row in recommendations.iterrows():
            # Directions'ı düzgün formata çevir
            directions = row.get('directions', [])
            if isinstance(directions, str):
                import ast
                try:
                    directions = ast.literal_eval(directions)
                except:
                    directions = [directions]
            
            results.append({
                "id": int(row.name),
                "title": row['recipe_title'],
                "score": float(row['score']),
                "match_count": int(row['match_count']),
                "ingredients": row['ingredients'],
                "directions": directions if isinstance(directions, list) else [],
                "description": row.get('description', ''),
                "difficulty": row.get('difficulty', 'Unknown'),
                "dietary_tags": row.get('dietary_profile', []),
                "prep_time": int(row.get('est_prep_time_min', 0)) if row.get('est_prep_time_min') else None,
                "cook_time": int(row.get('est_cook_time_min', 0)) if row.get('est_cook_time_min') else None,
                "tastes": row.get('tastes', []),
                "health_level": row.get('health_level', ''),
                "main_ingredient": row.get('main_ingredient', ''),
                "match_details": f"{int(row['match_count'])}/{len(ingredients)} Malzeme"
            })

        return results