import { useNavigate } from 'react-router-dom'

import {
    RiHeartFill,
    RiStarFill,
    RiTimeLine
} from "@remixicon/react";

import Button from "../common/Button";
import Separator from "../common/Separator";

export default function RecipeCard({ recipe }) {
    const navigate = useNavigate();

    const {
        id,
        name,
        image,
        cuisine,
        mealType,
        rating,
        reviewCount,
        prepTimeMinutes,
        difficulty
    } = recipe;

    return (
        <div className="recipeCard">
            <div className="card-header">
                <span className="cuisine">{cuisine}</span>

                <Button cls="favorite" type="button">
                    <RiHeartFill className="icon" />
                </Button>

                <img
                    src={image}
                    alt={`${name} image`}
                    className="recipeImg"
                    loading="lazy"
                />
            </div>

            <div className="card-body">
                <div className="card-meta">
                    <span className="meal-type">
                        {mealType?.join(", ")}
                    </span>

                    <span className="rating">
                        <RiStarFill className="icon" />
                        <span>{rating}</span>

                        <span className="review-count">
                            ({reviewCount} review{reviewCount !== 1 ? "s" : ""})
                        </span>
                    </span>
                </div>

                <h2>{name}</h2>

                <Separator />

                <div className="card-info">
                    <span className="prep-time">
                        <RiTimeLine className="icon" />
                        {prepTimeMinutes} min
                    </span>

                    <span className={`difficulty ${difficulty?.toLowerCase()}`}>
                        {difficulty}
                    </span>
                </div>

                <Button onClick={() => { navigate(`/recipes/${id}`) }} cls="details" type="button">See Details</Button>
            </div>
        </div>
    );
}