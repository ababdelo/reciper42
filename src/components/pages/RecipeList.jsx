
import { useState, useEffect } from 'react'

import RecipeCard from '../ui/RecipeCard'
import SkeletonLoader from '../ui/SkeletonLoader'

import { fetchAllRecipes } from "../../api/recipes";

export default function RecipeList() {
    const [recipes, setRecipes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCancelled = false;

        const loadRecipes = async () => {
            try {
                const loadedRecipes = await fetchAllRecipes();
                if (!isCancelled) {
                    setRecipes(loadedRecipes);
                }
            } catch (error) {
                if (!isCancelled && error?.code !== "ERR_CANCELED") {
                    console.error("Failed to fetch recipes:", error);
                    setError("Unable to load recipes. Please try again.");
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        };

        loadRecipes();

        return () => {
            isCancelled = true;
        };
    }, []);

    return (
        <main className="recipesList">
            {isLoading && <SkeletonLoader />}
            {error && <p>Error: {error}</p>}
            {recipes.length === 0 && !isLoading && !error && <p>No recipes found.</p>}
            {recipes.map(recipe => (
                <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                />
            ))}
        </main>
    );
}
