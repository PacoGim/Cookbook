import { Link } from "react-router-dom"
import type { RecipeType } from "../../types/recipe.type"
import "./RecipeListItem.css"
import parseTime from "../../fonctions/parseTime.fn"
import parseServedWith from "../../fonctions/parseServeWith.fn"

export default function RecipeListItem(data: RecipeType) {
    return (
        <>
            <Link to={`/recipe/${data.id}`}>
                <div className="recipeListItem">
                    <div className="recipeImage">
                        <img src={`https://raw.githubusercontent.com/PacoGim/Cookbook_Recipes/refs/heads/main/assets/${data.id}_icon_medium.webp`} alt="" />
                    </div>
                    <span className="details">
                        <span className="name">{data.name}</span>
                        <span className="totalTime">Temp total: {parseTime(data.totalTime)}</span>

                        {data.serveWith && (
                            <div className="serveWith">
                                Servir avec:&nbsp;
                                <span className="serveWithValue" > {parseServedWith(data.serveWith)} </span>
                            </div>
                        )}
                    </span>
                </div>
            </Link>
        </>
    )
}