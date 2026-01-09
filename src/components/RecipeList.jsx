import { useNavigate } from "react-router-dom";
import {
  FaUtensils,
  FaArrowRight,
  FaStar,
  FaClock
} from 'react-icons/fa';

function RecipeList({ recipes, loading, systemInfo }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="recipe-list loading-state">
        <div className="loading-container">
          <div className="cooking-animation">
            <FaUtensils className="utensil-icon" />
          </div>
          <p>Searching for delicious recipes...</p>
        </div>
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="recipe-list empty-state">
        <div className="empty-icon">🍽️</div>
        <h3>No recipes yet</h3>
        <p>Enter your ingredients to get recipe recommendations!</p>
        {systemInfo && (
          <p className="info-text">
            Total {systemInfo.total_recipes || systemInfo.recipe_count || 0} recipes in the system.
          </p>
        )}
      </div>
    );
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'hard': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getDifficultyLabel = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'Easy';
      case 'medium': return 'Medium';
      case 'hard': return 'Hard';
      default: return '';
    }
  };

  const handleRecipeClick = (recipeId) => {
    navigate(`/recipe/${recipeId}`);
  };

  return (
    <div className="recipe-list">
      <h2 className="results-title">
        <FaUtensils className="title-icon" />
        Recommended Recipes
        <span className="recipe-count">{recipes.length} recipes found</span>
      </h2>

      <div className="recipe-name-list">
        {recipes.map((recipe, index) => (
          <div
            key={recipe.id || index}
            className="recipe-name-card"
            onClick={() => handleRecipeClick(recipe.id)}
          >
            <div className="recipe-name-left">
              <span className="recipe-number">{index + 1}</span>
              <div className="recipe-info">
                <h3 className="recipe-name">{recipe.title}</h3>
                <div className="recipe-mini-meta">
                  {recipe.prep_time && (
                    <span className="mini-meta-item">
                      <FaClock /> {recipe.prep_time + (recipe.cook_time || 0)} min
                    </span>
                  )}
                  {recipe.difficulty && (
                    <span
                      className="mini-difficulty"
                      style={{ backgroundColor: getDifficultyColor(recipe.difficulty) }}
                    >
                      {getDifficultyLabel(recipe.difficulty)}
                    </span>
                  )}
                  <span className="match-info">
                    <FaStar /> {recipe.match_details}
                  </span>
                </div>
              </div>
            </div>
            <div className="recipe-name-right">
              <span className="view-recipe-btn">
                View Recipe <FaArrowRight />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeList;