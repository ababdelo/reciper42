export default function RecipeResultsCount({ shownCount, totalCount }) {
    return (
        <p className="recipeResultsCount" aria-live="polite">
            Showing <strong>{shownCount}</strong> of <strong>{totalCount}</strong> recipes
        </p>
    )
}
