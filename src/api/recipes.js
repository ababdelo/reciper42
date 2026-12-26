
import axios from "axios";

const RECIPES_URL = "https://dummyjson.com/recipes";

export async function fetchAllRecipes(signal) {
    const response = await axios.get(RECIPES_URL, { params: { limit: 0 }, signal });
    return response.data.recipes;
}

export async function fetchRecipeById(id) {
    const response = await axios.get(`${RECIPES_URL}/${id}`);
    return response.data;
}

export async function createRecipe(recipe) {
    const response = await axios.post(`${RECIPES_URL}/add`, recipe);
    return response.data;
}

export async function updateRecipe(id, recipe) {
    const response = await axios.put(`${RECIPES_URL}/${id}`, recipe);
    return response.data;
}

export async function deleteRecipe(id) {
    const response = await axios.delete(`${RECIPES_URL}/${id}`);
    return response.data;
}
