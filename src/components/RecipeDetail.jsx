import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    FaClock,
    FaFire,
    FaLeaf,
    FaUtensils,
    FaArrowLeft,
    FaListOl,
    FaCheckCircle,
    FaHeart,
    FaGlobeAmericas
} from 'react-icons/fa';

function RecipeDetail() {
    const { recipeId } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRecipeDetails = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://127.0.0.1:8000/recipes/${recipeId}`);
                if (!response.ok) {
                    throw new Error('Recipe not found');
                }
                const data = await response.json();
                setRecipe(data.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipeDetails();
    }, [recipeId]);

    const getDifficultyLabel = (difficulty) => {
        switch (difficulty?.toLowerCase()) {
            case 'easy': return '🟢 Easy';
            case 'medium': return '🟡 Medium';
            case 'hard': return '🔴 Hard';
            default: return difficulty;
        }
    };

    if (loading) {
        return (
            <div className="recipe-detail-page">
                <div className="loading-container">
                    <div className="cooking-animation">
                        <FaUtensils className="utensil-icon" />
                    </div>
                    <p>Loading recipe...</p>
                </div>
            </div>
        );
    }

    if (error || !recipe) {
        return (
            <div className="recipe-detail-page">
                <div className="error-container">
                    <h2>Recipe Not Found</h2>
                    <p>{error}</p>
                    <button className="back-btn" onClick={() => navigate('/')}>
                        <FaArrowLeft /> Back to Home
                    </button>
                </div>
            </div>
        );
    }

    // Directions - already parsed
    const directions = Array.isArray(recipe.directions) ? recipe.directions : [];

    // Ingredients
    let ingredients = recipe.ingredients || [];
    if (typeof ingredients === 'string') {
        try {
            ingredients = JSON.parse(ingredients.replace(/'/g, '"'));
        } catch {
            ingredients = [ingredients];
        }
    }

    // Tastes
    let tastes = recipe.tastes || [];
    if (typeof tastes === 'string') {
        try {
            tastes = JSON.parse(tastes.replace(/'/g, '"'));
        } catch {
            tastes = [];
        }
    }

    // Cuisine
    let cuisines = recipe.cuisine_list || [];
    if (typeof cuisines === 'string') {
        try {
            cuisines = JSON.parse(cuisines.replace(/'/g, '"'));
        } catch {
            cuisines = [];
        }
    }

    // Dietary profile
    let dietaryTags = recipe.dietary_profile || [];
    if (typeof dietaryTags === 'string') {
        try {
            dietaryTags = JSON.parse(dietaryTags.replace(/'/g, '"'));
        } catch {
            dietaryTags = [];
        }
    }

    return (
        <div className="recipe-detail-page">
            {/* Back Button */}
            <button className="back-btn" onClick={() => navigate('/')}>
                <FaArrowLeft /> Back to Recipes
            </button>

            {/* Recipe Card */}
            <div className="recipe-detail-card">
                {/* Title */}
                <div className="detail-header">
                    <h1 className="detail-title">{recipe.recipe_title}</h1>

                    {/* Description */}
                    {recipe.description && (
                        <p className="detail-description">{recipe.description}</p>
                    )}
                </div>

                {/* Meta Info */}
                <div className="detail-meta">
                    {recipe.difficulty && (
                        <div className="meta-badge difficulty">
                            {getDifficultyLabel(recipe.difficulty)}
                        </div>
                    )}
                    {recipe.est_prep_time_min && (
                        <div className="meta-badge prep">
                            <FaClock /> {recipe.est_prep_time_min} min prep
                        </div>
                    )}
                    {recipe.est_cook_time_min && (
                        <div className="meta-badge cook">
                            <FaFire /> {recipe.est_cook_time_min} min cook
                        </div>
                    )}
                    {recipe.health_level && (
                        <div className="meta-badge health">
                            <FaHeart /> {recipe.health_level === 'healthy' ? 'Healthy' :
                                recipe.health_level === 'moderate' ? 'Moderate' : 'Indulgent'}
                        </div>
                    )}
                </div>

                {/* Special Tags (Halal, Vegan, etc.) */}
                <div className="special-tags">
                    {recipe.is_halal && <span className="special-tag halal">☪️ Halal</span>}
                    {recipe.is_kosher && <span className="special-tag kosher">✡️ Kosher</span>}
                    {recipe.is_vegan && <span className="special-tag vegan">🌱 Vegan</span>}
                    {recipe.is_vegetarian && <span className="special-tag vegetarian">🥬 Vegetarian</span>}
                    {recipe.is_gluten_free && <span className="special-tag gluten-free">🌾 Gluten-Free</span>}
                    {recipe.is_dairy_free && <span className="special-tag dairy-free">🥛 Dairy-Free</span>}
                    {recipe.is_nut_free && <span className="special-tag nut-free">🥜 Nut-Free</span>}
                </div>

                {/* Cuisine Type */}
                {cuisines.length > 0 && (
                    <div className="detail-cuisines">
                        <h3><FaGlobeAmericas /> Cuisine</h3>
                        <div className="cuisine-list">
                            {cuisines.slice(0, 5).map((cuisine, i) => (
                                <span key={i} className="cuisine-item">{cuisine}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Taste Profile */}
                {tastes.length > 0 && (
                    <div className="detail-tastes">
                        <h3>🍽️ Taste Profile</h3>
                        <div className="taste-list">
                            {tastes.map((taste, i) => (
                                <span key={i} className="taste-item">
                                    {taste === 'spicy' ? '🌶️ Spicy' :
                                        taste === 'sweet' ? '🍯 Sweet' :
                                            taste === 'savory' ? '🧂 Savory' :
                                                taste === 'sour' ? '🍋 Sour' :
                                                    taste === 'umami' ? '🍜 Umami' :
                                                        taste === 'bitter' ? '☕ Bitter' : taste}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Ingredients */}
                <div className="detail-section ingredients">
                    <h3><FaLeaf /> Ingredients ({ingredients.length})</h3>
                    <ul className="ingredients-detail-list">
                        {ingredients.map((ingredient, i) => (
                            <li key={i}>
                                <FaCheckCircle className="check-icon" />
                                <span>{ingredient}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Directions - HOW TO MAKE */}
                {directions.length > 0 && (
                    <div className="detail-section directions">
                        <h3><FaListOl /> 📖 How to Make ({directions.length} steps)</h3>
                        <ol className="directions-detail-list">
                            {directions.map((step, i) => (
                                <li key={i}>
                                    <div className="step-header">
                                        <span className="step-num">{i + 1}</span>
                                        <span className="step-label">Step {i + 1}</span>
                                    </div>
                                    <p className="step-content">{step}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                )}

                {/* Dietary Info */}
                {dietaryTags.length > 0 && (
                    <div className="detail-dietary">
                        <h3>🥗 Dietary Information</h3>
                        <div className="dietary-list">
                            {dietaryTags.map((tag, i) => (
                                <span key={i} className="dietary-item">
                                    {tag === 'vegan' ? '🌱 Vegan' :
                                        tag === 'vegetarian' ? '🥬 Vegetarian' :
                                            tag === 'gluten_free' ? '🌾 Gluten-Free' :
                                                tag === 'dairy_free' ? '🥛 Dairy-Free' :
                                                    tag === 'nut_free' ? '🥜 Nut-Free' :
                                                        tag === 'halal' ? '☪️ Halal' :
                                                            tag === 'kosher' ? '✡️ Kosher' : tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecipeDetail;
