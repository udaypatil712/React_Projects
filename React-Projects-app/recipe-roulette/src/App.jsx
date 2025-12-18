import { Link } from "react-router-dom";

function App() {
  return (
    <>
      <div className="contanier bg-blue-200 p-10 flex justify-between text-center">
        <Link className="p-3 bg-yellow-200 border " to="/addRecipe">
          Add Recipe
        </Link>
        <Link className="p-3 bg-yellow-200 border " to="/showRecipe">
          ShowRecipes
        </Link>
        <Link className="p-3 bg-yellow-200 border " to="/favoritesRecipe">
          Favorits
        </Link>
        <Link className="p-3 bg-yellow-200 border " to="/recents">
          Recents
        </Link>
      </div>
    </>
  );
}

export default App;
