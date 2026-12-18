
import axios from "axios"

const RECIPES_URL = "https://dummyjson.com/recipes"

export async function fetchRecipes() {
    const response = await axios.get(RECIPES_URL)
    return response.data.recipes
}