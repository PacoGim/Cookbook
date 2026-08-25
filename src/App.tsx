import "./App.css"
import { useEffect, useState, type ChangeEvent } from "react"
import type { RecipeType } from "./types/recipe.type"
import RecipeListItem from "./components/RecipeListItem/RecipeListItem.component"

export default function App() {

  let recipeBackup: RecipeType[] = []
  const [recipeList, setRecipeList] = useState<RecipeType[]>([])

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/PacoGim/Cookbook_Recipes/refs/heads/main/index.json")
      .then(res => res.json())
      .then(data => {
        setRecipeList(data)
        recipeBackup = data
      })
  }, [])

  function handleSearchChange(e: ChangeEvent) {
    const result = recipeBackup.filter(recipe => {
      const element = e.target as HTMLInputElement
      return recipe.name.toLocaleLowerCase().includes(element.value.toLocaleLowerCase())
    })

    setRecipeList(result)
  }

  return (
    <>
    <div className="recipeFilter">
      <p>Search Recipe</p>
      <input className="filter" type="text" onChange={handleSearchChange} />
    </div>
      <div className="recipeList">
        {
          recipeList.map(recipe => (
            <RecipeListItem key={recipe.id} {...recipe} />
          ))

        }
      </div>
    </>
  )
}