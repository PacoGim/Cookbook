export type RecipeType = {
    id: string
    name: string
    prepTime?: number
    cookTime?: number
    totalTime: number
    servings?: number
    serveWith?: string[]
    ingredients: IngredientType[]
    steps: string[]
}

export type IngredientType = {
    name: string
    qty?: number
    unit?: UnitType
    detail?: string
}

type UnitType =
    | "g"
    | "kg"
    | "ml"
    | "l"
    | "tsp"
    | "tbsp"