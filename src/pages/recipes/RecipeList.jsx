
import { useState, useEffect, useRef } from 'react'
import { RiArrowUpLine } from "@remixicon/react"

import RecipeCard from '../../components/recipes/RecipeCard'
import SkeletonLoader from '../../components/recipes/SkeletonLoader'
import { fetchAllRecipes } from "../../api/recipes"

export default function RecipeList() {
    const [recipes, setRecipes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showScrollTop, setShowScrollTop] = useState(false)

    const recipesListRef = useRef(null)

    useEffect(() => {
        let isCancelled = false

        const loadRecipes = async () => {
            try {
                const loadedRecipes = await fetchAllRecipes()
                if (!isCancelled) {
                    setRecipes(loadedRecipes)
                }
            } catch (error) {
                if (!isCancelled && error?.code !== "ERR_CANCELED") {
                    console.error("Failed to fetch recipes:", error)
                    setError("Unable to load recipes. Please try again.")
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false)
                }
            }
        }

        loadRecipes()

        return () => {
            isCancelled = true
        }
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300)
        }

        window.addEventListener("scroll", handleScroll)
        handleScroll()

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])

    const scrollToTop = () => {
        recipesListRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    return (
        <>
            <div className="recipesList" ref={recipesListRef}>
                {isLoading && <SkeletonLoader />}
                {error && <p>Error: {error}</p>}
                {recipes.length === 0 && !isLoading && !error && (
                    <p>No recipes found.</p>
                )}

                {recipes.map(recipe => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>

            {showScrollTop && (
                <button
                    className="scroll-top"
                    type="button"
                    onClick={scrollToTop}
                    aria-label="Scroll to top of recipes"
                    title="Back to top">
                    <RiArrowUpLine className='icon' />
                </button>
            )}
        </>
    )
}
