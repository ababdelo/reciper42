import { useEffect, useState } from "react";
import { fetchAllRecipes } from "../api/recipes";

export default function useRecipes() {
    const [recipes, setRecipes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadRecipes() {
            try {
                const loadedRecipes = await fetchAllRecipes(controller.signal);
                setRecipes(loadedRecipes);
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Failed to fetch recipes:", error);
                    setError("Unable to load recipes. Please try again.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadRecipes();

        return () => controller.abort();
    }, []);

    return { recipes, isLoading, error };
}
