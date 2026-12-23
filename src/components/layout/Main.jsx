
import { Routes, Route } from "react-router-dom"

import Home from "../pages/Home"
import RecipeList from "../pages/RecipeList"
import RecipeDetails from "../pages/RecipeDetails"
import Favorites from "../pages/Favorites"
import NotFound from "../pages/NotFound"
import TermsOfUse from "../pages/TermsOfUse"
import PrivacyPolicy from "../pages/PrivacyPolicies"
import FAQ from "../pages/FAQ"
import Recipes from "../pages/Recipes"

export default function Main() {
    return (
        <main className="app-main">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/recipes" element={<Recipes />}>
                    <Route index element={<RecipeList />} />
                    <Route path=":id" element={<RecipeDetails />} />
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
