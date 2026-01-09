import { useState } from "react";
import {
  FaSearch,
  FaSeedling,
  FaTachometerAlt,
  FaLeaf,
  FaSpinner,
  FaConciergeBell,
  FaClock,
  FaGlobeAmericas,
  FaFire,
  FaDrumstickBite,
  FaHeartbeat,
  FaBolt
} from 'react-icons/fa';

function RecommendationForm({ onSubmit, loading }) {
  const [ingredients, setIngredients] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [dietary, setDietary] = useState("");
  const [maxPrepTime, setMaxPrepTime] = useState("");
  const [maxCookTime, setMaxCookTime] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [taste, setTaste] = useState("");
  const [mainIngredient, setMainIngredient] = useState("");
  const [healthLevel, setHealthLevel] = useState("");
  const [cookSpeed, setCookSpeed] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const request = {
      ingredients: ingredients.split(",").map(i => i.trim()).filter(i => i),
      difficulty: difficulty || null,
      dietary_restrictions: dietary
        ? dietary.split(",").map(d => d.trim())
        : [],
      max_prep_time: maxPrepTime ? parseInt(maxPrepTime) : null,
      max_cook_time: maxCookTime ? parseInt(maxCookTime) : null,
      cuisine: cuisine || null,
      taste: taste || null,
      main_ingredient: mainIngredient || null,
      health_level: healthLevel || null,
      cook_speed: cookSpeed || null
    };

    onSubmit(request);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="form-title">
        <FaSearch />
        Recipe Search
      </h2>

      {/* Ingredients */}
      <div className="form-group">
        <label className="form-label">
          <FaSeedling className="label-icon" />
          Ingredients
        </label>
        <input
          type="text"
          className="form-input"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="chicken, garlic, onion (comma separated)"
          required
        />
        <small style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.5rem', display: 'block' }}>
          Enter ingredients separated by commas (e.g., chicken, tomato, cheese)
        </small>
      </div>

      {/* Two Column Grid */}
      <div className="form-grid">
        {/* Difficulty Level */}
        <div className="form-group">
          <label className="form-label">
            <FaTachometerAlt className="label-icon" />
            Difficulty
          </label>
          <select
            className="form-select"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="">Any</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        {/* Cooking Speed */}
        <div className="form-group">
          <label className="form-label">
            <FaBolt className="label-icon" />
            Cooking Speed
          </label>
          <select
            className="form-select"
            value={cookSpeed}
            onChange={(e) => setCookSpeed(e.target.value)}
          >
            <option value="">Any</option>
            <option value="fast">Fast</option>
            <option value="medium">Medium</option>
            <option value="slow">Slow</option>
          </select>
        </div>

        {/* Max Prep Time */}
        <div className="form-group">
          <label className="form-label">
            <FaClock className="label-icon" />
            Max Prep Time
          </label>
          <select
            className="form-select"
            value={maxPrepTime}
            onChange={(e) => setMaxPrepTime(e.target.value)}
          >
            <option value="">Any</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </div>

        {/* Max Cook Time */}
        <div className="form-group">
          <label className="form-label">
            <FaClock className="label-icon" />
            Max Cook Time
          </label>
          <select
            className="form-select"
            value={maxCookTime}
            onChange={(e) => setMaxCookTime(e.target.value)}
          >
            <option value="">Any</option>
            <option value="30">30 minutes</option>
            <option value="60">60 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
            <option value="180">180 minutes</option>
          </select>
        </div>

        {/* Cuisine Type */}
        <div className="form-group">
          <label className="form-label">
            <FaGlobeAmericas className="label-icon" />
            Cuisine
          </label>
          <select
            className="form-select"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          >
            <option value="">Any</option>
            <option value="american">American</option>
            <option value="asian">Asian</option>
            <option value="european">European</option>
            <option value="mediterranean">Mediterranean</option>
            <option value="mexican">Mexican</option>
            <option value="chinese">Chinese</option>
            <option value="japanese">Japanese</option>
            <option value="indian">Indian</option>
            <option value="italian">Italian</option>
            <option value="greek">Greek</option>
            <option value="middle_eastern">Middle Eastern</option>
          </select>
        </div>

        {/* Taste Profile */}
        <div className="form-group">
          <label className="form-label">
            <FaFire className="label-icon" />
            Taste
          </label>
          <select
            className="form-select"
            value={taste}
            onChange={(e) => setTaste(e.target.value)}
          >
            <option value="">Any</option>
            <option value="savory">Savory</option>
            <option value="sweet">Sweet</option>
            <option value="spicy">Spicy</option>
            <option value="sour">Sour</option>
            <option value="bitter">Bitter</option>
            <option value="umami">Umami</option>
          </select>
        </div>

        {/* Main Ingredient */}
        <div className="form-group">
          <label className="form-label">
            <FaDrumstickBite className="label-icon" />
            Main Ingredient
          </label>
          <select
            className="form-select"
            value={mainIngredient}
            onChange={(e) => setMainIngredient(e.target.value)}
          >
            <option value="">Any</option>
            <option value="poultry">Poultry</option>
            <option value="red_meat">Red Meat</option>
            <option value="seafood">Seafood</option>
            <option value="egg_dairy">Egg/Dairy</option>
            <option value="plant">Plant-Based</option>
          </select>
        </div>

        {/* Health Level */}
        <div className="form-group">
          <label className="form-label">
            <FaHeartbeat className="label-icon" />
            Health Level
          </label>
          <select
            className="form-select"
            value={healthLevel}
            onChange={(e) => setHealthLevel(e.target.value)}
          >
            <option value="">Any</option>
            <option value="healthy">Healthy</option>
            <option value="moderate">Moderate</option>
            <option value="unhealthy">Indulgent</option>
          </select>
        </div>
      </div>

      {/* Dietary Preferences */}
      <div className="form-group">
        <label className="form-label">
          <FaLeaf className="label-icon" />
          Dietary Preferences
        </label>
        <input
          type="text"
          className="form-input"
          value={dietary}
          onChange={(e) => setDietary(e.target.value)}
          placeholder="vegan, gluten_free, nut_free (comma separated)"
        />
        <small style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.5rem', display: 'block' }}>
          Options: vegan, vegetarian, gluten_free, dairy_free, nut_free, kosher, halal
        </small>
      </div>

      <button
        type="submit"
        className="submit-btn"
        disabled={loading || !ingredients.trim()}
      >
        {loading ? (
          <span className="loading-spinner">
            <FaSpinner className="spinner" style={{ marginRight: '0.5rem' }} />
            Searching Recipes...
          </span>
        ) : (
          <span>
            <FaConciergeBell style={{ marginRight: '0.5rem' }} />
            Find Recipes
          </span>
        )}
      </button>
    </form>
  );
}

export default RecommendationForm;