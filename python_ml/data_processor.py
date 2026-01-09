import pandas as pd
import ast


class DataProcessor:
    def __init__(self, file_path):
        self.file_path = file_path
        self.df = None

    def load_data(self):
        """Dataseti yükler ve gerekli ön işlemeleri yapar."""
        try:
            # CSV dosyasını okuyoruz. Eğer veri seti büyükse chunking kullanılabilir ama 64k satır için pandas yeterli.
            self.df = pd.read_csv(self.file_path)
            print("Veri seti başarıyla yüklendi.")
        except FileNotFoundError:
            raise FileNotFoundError(f"{self.file_path} dosyası bulunamadı. Lütfen dosya yolunu kontrol edin.")

    def clean_data(self):
        """Veri temizleme ve dönüştürme işlemlerini yapar."""
        if self.df is None:
            raise ValueError("Veri yüklenmedi. Önce load_data() çağırın.")

        # Gerekli sütunların varlığını kontrol et
        required_columns = ['recipe_title', 'ingredients', 'dietary_profile', 'difficulty', 'instructions']
        missing_columns = [col for col in required_columns if col not in self.df.columns]

        if missing_columns:
            print(
                f"Uyarı: {missing_columns} sütunları bulunamadı. Değişken isimlerini veri setine göre ayarlamanız gerekebilir.")

        # NaN değerleri temizle
        self.df.dropna(subset=['ingredients'], inplace=True)

        # 1. Tekrarlayan tarifleri sil (Aynı isim ve malzemeye sahip olanlar)
        # BURASI ÖNEMLİ: 'ingredients' henüz string (hashable) olduğu için burada yapıyoruz.
        initial_len = len(self.df)
        self.df.drop_duplicates(subset=['recipe_title', 'ingredients'], inplace=True)
        print(f"Tekrarlayan tarifler temizlendi. (Silinen: {initial_len - len(self.df)})")


        # String formatındaki listeleri Python listesine çevirme
        cols_to_parse = ['ingredients', 'dietary_profile', 'tastes', 'cuisine_list']
        for col in cols_to_parse:
            if col in self.df.columns:
                self.df[col] = self.df[col].apply(self._safe_literal_eval)

        # Metinleri küçük harfe çevirme
        if 'difficulty' in self.df.columns:
            self.df['difficulty'] = self.df['difficulty'].str.lower()

        if 'dietary_profile' in self.df.columns:
            self.df['dietary_profile'] = self.df['dietary_profile'].apply(
                lambda x: [tag.lower() for tag in x] if isinstance(x, list) else [])

        # 2. Malzemelerden ölçü birimlerini temizle (Örn: '1 cup sugar' -> 'sugar')
        import re
        def remove_units(ingredient_list):
            if not isinstance(ingredient_list, list): return ingredient_list
            cleaned_list = []
            # Kelime sınırları (\b) ekleyerek sadece bağımsız birimleri temizle
            # Böylece 'garlic' içindeki 'g' silinmez
            pattern = r'\b(\d+|\d+\/\d+|\d+\.\d+|cups?|teaspoons?|tablespoons?|tbsp|tsp|oz|ounces?|pounds?|lbs?|grams?|kilograms?|kg|ml|liters?|large|small|medium|cans?|packages?|slices?|cloves?)\b\s*'

            for item in ingredient_list:
                cleaned = re.sub(pattern, '', item, flags=re.IGNORECASE).strip()
                # Sadece sayıları da temizle
                cleaned = re.sub(r'^\d+[\s/]*\d*\s*', '', cleaned).strip()
                if len(cleaned) > 2:
                    cleaned_list.append(cleaned)
            return cleaned_list

        self.df['clean_ingredients'] = self.df['ingredients'].apply(remove_units)

        print("Veri temizleme tamamlandı.")
        return self.df

    def _safe_literal_eval(self, val):
        try:
            return ast.literal_eval(val)
        except (ValueError, SyntaxError):
            # Eğer zaten list tipindeyse veya parse edilemiyorsa olduğu gibi veya boş liste döndür
            return val if isinstance(val, list) else []