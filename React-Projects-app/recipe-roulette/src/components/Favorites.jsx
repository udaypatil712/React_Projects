import { useEffect, useState } from "react";
import { FaRegStar } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { PiCookingPotDuotone } from "react-icons/pi";

export default function Favorites() {
  let [favorite, setFavorite] = useState([]);

  useEffect(() => {
    let showFavorite = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorite(showFavorite);
  }, []);

  function removeFavorites(index) {
    let updatedLists = favorite.filter((val, ind) => ind !== index);
    setFavorite(updatedLists);
    localStorage.setItem("favorites", JSON.stringify(updatedLists));
  }

  return (
    <>
      <div className="bg-gray-100 flex  h-screen gap-2">
        {favorite.length === 0 ? (
          <p className="text-gray-500 text-lg">No recipes added yet.</p>
        ) : (
          favorite.map((recipe, ind) => (
            <div
              key={ind}
              className="bg-white shadow-md rounded-lg p-4 w-[300px] h-fit space-y-2"
            >
              <h3 className="text-lg font-bold text-gray-800">{recipe.name}</h3>

              <p className="text-sm text-gray-600">
                <span className="font-semibold">
                  Ingredients: {recipe.ingredients}
                </span>
              </p>

              <p className="text-sm text-gray-600">
                <span className="font-semibold">Time: {recipe.time}</span> min
              </p>

              <p className="text-sm text-gray-600">
                <span className="font-semibold">
                  Difficulty: {recipe.difficulty}
                </span>{" "}
              </p>

              <p className="text-sm text-gray-600">
                <span className="font-semibold">
                  Category: {recipe.categories.join(", ")}
                </span>{" "}
              </p>

              <div className="flex justify-between items-center pt-3 border-t mt-3">
                <button className="text-yellow-500 hover:scale-110 transition">
                  <FaRegStar size={20} onClick={() => removeFavorites(ind)} />
                </button>

                <button className="text-green-600 hover:scale-110 transition">
                  <PiCookingPotDuotone size={22} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
