import { useState } from "react";
import {
    filterRecipes,
    getRecipeFilterOptions,
    INITIAL_RECIPE_FILTERS,
} from "../utils/recipeFilters";

export default function useRecipeFilters(recipes) {
    const [search, setSearch] = useState("");
    const [selectedFilters, setSelectedFilters] = useState(INITIAL_RECIPE_FILTERS);

    const filters = getRecipeFilterOptions(recipes).map(filter => ({
        ...filter,
        value: selectedFilters[filter.key],
        onChange: event => {
            setSelectedFilters(currentFilters => ({
                ...currentFilters,
                [filter.key]: event.target.value,
            }));
        },
    }));

    const filteredRecipes = filterRecipes(recipes, search, selectedFilters);

    return {
        search,
        setSearch,
        filters,
        filteredRecipes,
    };
}
