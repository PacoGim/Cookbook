import "./Recipe.css"

//── Libs ──────────────────────────────────────────────────
import { Link, useParams } from "react-router-dom"
import { useEffect, useState } from "react"

//── Types ─────────────────────────────────────────────────
import type { RecipeType } from "../../types/recipe.type"

//── Functions ─────────────────────────────────────────────
import parseTime from "../../fonctions/parseTime.fn"
import parseServedWith from "../../fonctions/parseServeWith.fn"

//── Icons ─────────────────────────────────────────────────
import { ImFire, ImClock2 } from "react-icons/im"
import { IoAddOutline, IoRemoveOutline } from "react-icons/io5"

//── Components ────────────────────────────────────────────
import Ingredient from "../../components/Ingredient/Ingredient.component"

export default function Recipe() {
    const { id } = useParams()

    const [recipe, setRecipe] = useState<RecipeType>()
    const [servings, setServings] = useState<number>(1)

    useEffect(() => {
        fetch(
            `https://raw.githubusercontent.com/PacoGim/Cookbook_Recipes/refs/heads/main/recipes/${id}.json`
        )
            .then(res => res.json())
            .then(data => {
                setRecipe(data)
                setServings(data.servings ?? 1)
            })
    }, [id])

    return (
        <>
            <div className="recipe">
                <Link to="/">
                    <span className="return">&lt;</span>
                </Link>
                <div className="recipeImage">
                    <img
                        src={`https://raw.githubusercontent.com/PacoGim/Cookbook_Recipes/refs/heads/main/assets/${recipe?.id}_banner_medium.webp`}
                        alt=""
                    />
                </div>

                <div className="details">
                    <span className="name">
                        {recipe?.name}
                    </span>

                    <div className="time">
                        <span className="timeValue">
                            <ImClock2 className="inlineIcon" />
                            &nbsp;Préparation: {parseTime(recipe?.prepTime ?? 0)}
                        </span>

                        <span className="timeValue">
                            <ImFire className="inlineIcon" />
                            &nbsp;Cuisson: {parseTime(recipe?.cookTime ?? 0)}
                        </span>
                    </div>

                    {recipe?.serveWith && (
                        <>
                            <div className="separator" />
                            <div className="serveWith">
                                Servir avec:&nbsp;

                                <span className="serveWithValue">
                                    {parseServedWith(recipe.serveWith)}
                                </span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="preparation">
                <div className="servings">
                    <span
                        className="changePersons"
                        onClick={() =>
                            setServings(current =>
                                Math.max(1, current - 1)
                            )
                        }
                    >
                        <IoRemoveOutline className="inlineIcon" />
                    </span>

                    <div className="persons">
                        <span>{servings}</span>
                        <span>Personnes</span>
                    </div>

                    <span
                        className="changePersons"
                        onClick={() =>
                            setServings(current => current + 1)
                        }
                    >
                        <IoAddOutline className="inlineIcon" />
                    </span>
                </div>

                <div className="ingredients">
                    <div className="separator" />

                    <h1>Ingredients</h1>

                    <div className="separator" />

                    {recipe?.ingredients.map(ingredient => (
                        <Ingredient
                            key={ingredient.name}
                            {...ingredient}
                            servings={servings}
                            originalServings={recipe.servings ?? 1}
                        />
                    ))}
                </div>
            </div>
            <div className="steps">
                <div className="separator" />
                <h1>Étapes</h1>
                <div className="separator" />
                <div className="stepList">
                    {recipe?.steps.map((step, idx) => (
                        <div className="step">
                            <div className="stepIdx">
                                {idx + 1}
                            </div>
                            <div className="stepContent">
                                {step}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}