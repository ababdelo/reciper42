import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"

import Home from "./components/pages/Home"
import RecipeList from "./components/pages/RecipeList"
import RecipeDetails from "./components/pages/RecipeDetails"
import Favorites from "./components/pages/Favorites"
import NotFound from "./components/pages/NotFound"
import TermsOfUse from "./components/pages/TermsOfUse"
import PrivacyPolicy from "./components/pages/PrivacyPolicies"
import FAQ from "./components/pages/FAQ"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="app-shell">
        <Header />
        <div className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<RecipeList />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/recipe/:id" element={<RecipeDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}
