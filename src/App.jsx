import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState("");

  // Fetch Indian meals
  async function fetchIndianMeals() {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian"
    );
    const data = await res.json();
    setRecipes(data.meals || []);
  }

  // Search meals
  async function searchRecipes(q) {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
  }

  useEffect(() => {
    fetchIndianMeals();
  }, []);

  return (
    <div className="container">
      <h1 style={{fontFamily : "cursive"}}>Recipe Finder🔥</h1>

      <div className="search">
        <input
          placeholder="Search Indian dishes (butter chicken, curry...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={() => searchRecipes(query)}>Search</button>
        <button onClick={fetchIndianMeals} >Show Indian</button>
      </div>

      <div className="grid">
        {recipes.map((meal) => (
          <div key={meal.idMeal} className="card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />

            <div className="card-body">
              <h3>{meal.strMeal}</h3>

              <a
                href={`https://www.themealdb.com/meal/${meal.idMeal}`}
                target="_blank"
                rel="noreferrer"
              >
                View Recipe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}