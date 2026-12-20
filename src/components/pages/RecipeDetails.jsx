
import { useParams } from "react-router-dom"

export default function RecipeDetails() {
  const params = useParams();
  return (
    <div>recipeDetails {params.id}</div>
  )
}
