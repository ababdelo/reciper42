
import { useState, useEffect, useRef } from 'react'
import { RiArrowUpLine } from "@remixicon/react"

import RecipeCard from '../../components/recipes/RecipeCard'
import PageHeader from '../../components/common/PageHeader'
import RecipeResultsCount from '../../components/recipes/RecipeResultsCount'
import SkeletonLoader from '../../components/recipes/SkeletonLoader'
import { fetchAllRecipes } from "../../api/recipes"

const getFilterItems = (values) => {
    return [...new Set(values.filter(Boolean))].sort()
}

export default function RecipeList() {
    const [recipes, setRecipes] = useState([])
    const [search, setSearch] = useState("")
    const [selectedFilters, setSelectedFilters] = useState({
        cuisine: "all",
        difficulty: "all",
        mealType: "all",
    })
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showScrollTop, setShowScrollTop] = useState(false)

    const recipesListRef = useRef(null)

    const filters = [
        {
            key: "cuisine",
            label: "Cuisine",
            allLabel: "All Cuisines",
            items: getFilterItems(recipes.map(recipe => recipe.cuisine)),
        },
        {
            key: "difficulty",
            label: "Difficulty",
            allLabel: "All Difficulties",
            items: getFilterItems(recipes.map(recipe => recipe.difficulty)),
        },
        {
            key: "mealType",
            label: "Meal Type",
            allLabel: "All Meal Types",
            items: getFilterItems(recipes.flatMap(recipe => recipe.mealType ?? [])),
        },
    ].map(filter => ({
        ...filter,
        value: selectedFilters[filter.key],
        onChange: event => {
            setSelectedFilters(current => ({
                ...current,
                [filter.key]: event.target.value,
            }))
        },
    }))

    const normalizedSearch = search.trim().toLowerCase()
    const filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = !normalizedSearch || recipe.name.toLowerCase().includes(normalizedSearch) || recipe.ingredients?.some(ingredient =>
            ingredient.toLowerCase().includes(normalizedSearch)
        )
        const matchesCuisine = selectedFilters.cuisine === "all"
            || recipe.cuisine === selectedFilters.cuisine
        const matchesDifficulty = selectedFilters.difficulty === "all"
            || recipe.difficulty === selectedFilters.difficulty
        const matchesMealType = selectedFilters.mealType === "all"
            || recipe.mealType?.includes(selectedFilters.mealType)

        return matchesSearch && matchesCuisine && matchesDifficulty && matchesMealType
    })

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
            <PageHeader
                title="Discover Your Next Dish"
                description="Browse different hand-picked recipes from around the globe."
                filters={filters}
                searchValue={search}
                onSearchChange={event => setSearch(event.target.value)}
                showSearchBar>
                {!isLoading && !error && (
                    <RecipeResultsCount
                        shownCount={filteredRecipes.length}
                        totalCount={recipes.length}
                    />
                )}
            </PageHeader>
            <div className="recipesList" ref={recipesListRef}>
                {isLoading && <SkeletonLoader />}
                {error && <p>Error: {error}</p>}
                {filteredRecipes.length === 0 && !isLoading && !error && (
                    <p>{recipes.length === 0
                        ? "No recipes found."
                        : "No recipes match your search or filters."}</p>
                )}

                {filteredRecipes.map(recipe => (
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
                    <RiArrowUpLine className="icon" />
                </button>
            )}
        </>
    )
}
