import { Routes, Route } from "react-router-dom"
import Recipe from "./pages/Recipe/Recipe.page"
import App from "./App"

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/recipe/:id" element={<Recipe />} />
        </Routes>
    )
}