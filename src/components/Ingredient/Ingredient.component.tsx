import type { IngredientType } from "../../types/recipe.type"
import "./Ingredient.css"

type IngredientProps = IngredientType & {
    servings: number
    originalServings: number
}

export default function Ingredient({
    name,
    qty,
    unit,
    detail,
    servings,
    originalServings
}: IngredientProps) {
    const adjustedQty = qty
        ? qty * (servings / originalServings)
        : undefined
    return (
        <div className="ingredientItem">
            <div className="main">
                <span className="name">{name}</span>

                {adjustedQty &&
                    <div className="qty">
                        <span>{adjustedQty}</span>
                        <span>{updateUnit(unit)}</span>
                    </div>
                }
            </div>
            {detail &&
                <span className="detail">{detail}</span>
            }
        </div>
    )
}

function updateUnit(value: string | undefined): string {
    if (value === undefined)
        return ""
    if (value === "tbsp")
        return " c. à s."
    if (value === "tsp")
        return " c. à c."
    return value
}