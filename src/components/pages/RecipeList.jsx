
import { useState, useEffect } from 'react'
import axios from "axios"

import { RiHeartFill, RiStarFill, RiTimeLine } from "@remixicon/react"

import Button from '../ui/Button'
import Separator from '../ui/Separator';

export default function RecipeList() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const URL = 'https://dummyjson.com/recipes';

        const fetchData = async () => {
            try {
                const res = await axios.get(URL);
                setRecipes(res.data.recipes);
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
                            <div className="card-meta">
                                <span className="meal-type">{recipe.mealType.join(', ')}</span>
                                <span className="rating">
                                    <RiStarFill className="icon" />
                                    <span>{recipe.rating}</span>
                                    <span className="review-count">
                                        ({recipe.reviewCount} review{recipe.reviewCount !== 1 ? 's' : ''})
                                    </span>
                                </span>
                            </div>
                            <h2>{recipe.name}</h2>
                            <Separator />
                            <div className="card-info">
                                <span className="prep-time">
                                    <RiTimeLine className="icon" />
                                    {recipe.prepTimeMinutes} min
                                </span>
                                <span className={`difficulty ${recipe.difficulty.toLowerCase()}`}>
                                    {recipe.difficulty}
                                </span>
                            </div>
                            <Button cls="details" type="button">See Details</Button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
