export const INITIAL_RECIPE_FILTERS = {
    cuisine: "all",
    difficulty: "all",
    mealType: "all",
};

const normalizeText = value => String(value ?? "").trim().toLowerCase();
const getSortedUniqueValues = values => [...new Set(values.filter(Boolean))].sort();

export function getRecipeFilterOptions(recipes) {
    return [
        {
            key: "cuisine",
            label: "Cuisine",
            allLabel: "All Cuisines",
            items: getSortedUniqueValues(recipes.map(recipe => recipe.cuisine)),
        },
        {
            key: "difficulty",
            label: "Difficulty",
            allLabel: "All Difficulties",
            items: getSortedUniqueValues(recipes.map(recipe => recipe.difficulty)),
        },
        {
            key: "mealType",
            label: "Meal Type",
            allLabel: "All Meal Types",
            items: getSortedUniqueValues(recipes.flatMap(recipe => recipe.mealType ?? [])),
        },
    ];
}

export function filterRecipes(recipes, search, selectedFilters) {
    const normalizedSearch = normalizeText(search);

    return recipes.filter(recipe => {
        const searchableValues = [recipe.name, ...(recipe.ingredients ?? [])];
        const matchesSearch = !normalizedSearch || searchableValues.some(value => normalizeText(value).includes(normalizedSearch));
        const matchesCuisine = selectedFilters.cuisine === "all" || recipe.cuisine === selectedFilters.cuisine;
        const matchesDifficulty = selectedFilters.difficulty === "all" || recipe.difficulty === selectedFilters.difficulty;
        const matchesMealType = selectedFilters.mealType === "all" || recipe.mealType?.includes(selectedFilters.mealType);

        return matchesSearch && matchesCuisine && matchesDifficulty && matchesMealType;
    });
}
