import { RiArrowUpLine } from "@remixicon/react";

import PageHeader from "../../components/common/PageHeader";
import RecipeCard from "../../components/recipes/RecipeCard";
import RecipeResultsCount from "../../components/recipes/RecipeResultsCount";
import SkeletonLoader from "../../components/recipes/SkeletonLoader";

import useRecipeFilters from "../../hooks/useRecipeFilters";
import useRecipes from "../../hooks/useRecipes";
import useScrollToTop from "../../hooks/useScrollToTop";

export default function RecipeList() {
    const { recipes, isLoading, error } = useRecipes();
    const { search, setSearch, filters, filteredRecipes } = useRecipeFilters(recipes);
    const { targetRef, showScrollTop, scrollToTop } = useScrollToTop();

    return (
        <>
            <PageHeader
                title="Discover Your Next Dish"
                description="Browse different hand-picked recipes from around the globe."
                filters={filters}
                searchValue={search}
                onSearchChange={event => setSearch(event.target.value)}
                showSearchBar
                showFilters
            >
                {!isLoading && !error && (
                    <RecipeResultsCount
                        shownCount={filteredRecipes.length}
                        totalCount={recipes.length}
                    />
                )}
            </PageHeader>

            <div className="recipesList" ref={targetRef}>
                {isLoading && <SkeletonLoader />}
                {error && <p role="alert">Error: {error}</p>}

                {!isLoading && !error && filteredRecipes.length === 0 && (
                    <p>
                        {recipes.length === 0
                            ? "No recipes found."
                            : "No recipes match your search or filters."}
                    </p>
                )}

                {!isLoading && !error && filteredRecipes.map(recipe => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>

            {showScrollTop && (
                <button
                    className="scroll-top"
                    type="button"
                    onClick={scrollToTop}
                    aria-label="Scroll to top of recipes"
                    title="Back to top"
                >
                    <RiArrowUpLine className="icon" />
                </button>
            )}
        </>
    );
}
