
import { Routes, Route } from "react-router-dom"

import Home from "../../pages/Home"
import Favorites from "../../pages/Favorites"

import RecipesLayout from "../../layouts/RecipesLayout"
import RecipeList from "../../pages/recipes/RecipeList"
import RecipeDetails from "../../pages/recipes/RecipeDetails"
import AddRecipe from "../../pages/recipes/AddRecipe"
import UpdateRecipe from "../../pages/recipes/UpdateRecipe"

import NotFound from "../../pages/errors/NotFound"

import TermsOfUse from "../../pages/informations/TermsOfUse"
import PrivacyPolicy from "../../pages/informations/PrivacyPolicy"
import FAQ from "../../pages/informations/FAQ"

export default function Main() {
    return (
        <main className="app-main">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/recipes" element={<RecipesLayout />}>
                    <Route index element={<RecipeList />} />
                    <Route path=":id" element={<RecipeDetails />} />
                    <Route path="add" element={<AddRecipe />} />
                    <Route path="edit/:id" element={<UpdateRecipe />} />
                </Route>
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/terms-of-use" element={<TermsOfUse />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </main>
    )
}
