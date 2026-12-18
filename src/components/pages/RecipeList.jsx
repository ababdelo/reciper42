
import { useState, useEffect } from 'react'
import { RiHeartFill, RiStarFill, RiTimeLine } from "@remixicon/react"

import Button from '../ui/Button'
import Separator from '../ui/Separator';

export default function RecipeList() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const URL = 'https://dummyjson.com/recipes';

        const fetchData = async () => {
            try {
                const res = await fetch(URL);
                if (!res.ok){
                    throw new Error("Error: Failed to fetch Data");
                }
                const data = await res.json();
                setRecipes(data.recipes);
            } catch (error) {
                console.log(error.msg);
            }
        }

        fetchData();
    }, []);
    return (
        <div className='recipesList'>
            {recipes.map(recipe => {
                return (
                    <div className="recipeCard" key={recipe.id}>
                        <div className="card-header">
                            <span className='cuisine'>{recipe.cuisine}</span>
                            <Button cls="favorite" type="button">
                                <RiHeartFill className='icon' />
                            </Button>
                            <img src={recipe.image} alt={`${recipe.name} image`} className='recipeImg' />
                        </div>
                        <div className="card-body">
                            <div>
                                <span>{recipe.mealType}</span>
                                <span className='rating'><RiStarFill /> {recipe.rating} ({recipe.reviewCount} review{recipe.reviewCount > 1 ? 's' : ''})</span>
                            </div>
                                <h2>{recipe.name}</h2>
                            <Separator />
                            <div>
                                <span>
                                    <RiTimeLine />
                                    {recipe.prepTimeMinutes} min
                                </span>
                                <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
                            </div>
                            <Button cls='details' type="button">See Details</Button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
