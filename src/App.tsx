import "./App.css"
import { useEffect, useState } from "react"
import type { RecipeType } from "./types/recipe.type"
import RecipeListItem from "./components/RecipeListItem/RecipeListItem.component"

export default function App() {

  const [recipeList, setRecipeList] = useState<RecipeType[]>([])

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/PacoGim/Cookbook_Recipes/refs/heads/main/index.json")
      .then(res => res.json())
      .then(data => {
        setRecipeList(data)
      })
  }, [])

  return (
    <>
      {
        recipeList.map(recipe => (
          <>
            <RecipeListItem key={recipe.id} {...recipe} />
            <RecipeListItem key={recipe.id + 1} {...recipe} />
            <RecipeListItem key={recipe.id} {...recipe} />
            <RecipeListItem key={recipe.id} {...recipe} />
          </>
        ))

      }
    </>
  )
}