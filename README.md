# 🍳 Smart Recipe Recommendation System

An intelligent recipe recommendation system that uses machine learning to suggest recipes based on your available ingredients and preferences.

## 🏗️ Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   React Frontend │ ──► │   Java Backend   │ ──► │  Python ML API   │
│   (Port 3000)   │     │   (Port 8080)    │     │   (Port 8000)    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

## 📁 Project Structure

```
RecipeRecommendation/
├── react-frontend/    # React web application
├── backend_java/      # Java Spring Boot backend
└── python_ml/         # Python FastAPI ML service
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16+)
- **Java 17+** (JDK)
- **Python 3.9+**

### 1. Start Python ML Service

```bash
cd python_ml
python -m venv .venv
.\.venv\Scripts\activate  # Windows
# source .venv/bin/activate  # Linux/Mac

pip install -r requirements.txt
python main.py
```
✅ Runs on http://127.0.0.1:8000

### 2. Start Java Backend

```bash
cd backend_java
.\mvnw.cmd spring-boot:run  # Windows
# ./mvnw spring-boot:run     # Linux/Mac
```
✅ Runs on http://localhost:8080

### 3. Start React Frontend

```bash
cd react-frontend
npm install
npm start
```
✅ Opens at http://localhost:3000

## 🔧 Features

| Feature | Description |
|---------|-------------|
| 🔍 Ingredient Search | Find recipes by ingredients |
| ⚡ Smart Filters | Difficulty, cuisine, taste, health level |
| ⏱️ Time-based Filters | Max prep & cook time |
| 🥗 Dietary Options | Vegan, halal, gluten-free, etc. |
| 📖 Full Recipes | Ingredients + step-by-step directions |
| 🎨 Modern Dark UI | Sleek gray-blue theme |

## 📊 Dataset

- **25,000+ recipes** from `recipes_extended.csv`
- Includes: ingredients, directions, cuisine, difficulty, prep/cook times

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, React Router, React Icons |
| Backend | Java 17, Spring Boot |
| ML Service | Python, FastAPI, scikit-learn |
| Algorithm | TF-IDF, Cosine Similarity |

## 📝 API Endpoints

### Python ML Service (Port 8000)
- `GET /` - Health check
- `POST /recommend` - Get recipe recommendations
- `GET /recipes/{id}` - Get recipe details

### Java Backend (Port 8080)
- `GET /api/recommendations/health` - Backend health
- `POST /api/recommendations` - Forward to ML service

## 🎯 Usage

1. Log in or register
2. Enter ingredients (e.g., `chicken, garlic, tomato`)
3. Select filters (difficulty, cuisine, etc.)
4. Click "Find Recipes"
5. Click any recipe to see full details & directions

## 📄 License

MIT License
