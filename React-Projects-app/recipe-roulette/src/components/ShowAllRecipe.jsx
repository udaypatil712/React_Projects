import { useState, useEffect } from "react";
import { FaRegStar } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { PiCookingPotDuotone } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

export default function ShowAllRecipe() {
  let [data, setData] = useState([]);
  let navigate = useNavigate();

  //check here if a item is present in localstorage then add that item else add []
  useEffect(() => {
    let savedData = JSON.parse(localStorage.getItem("recipes")) || [];
    setData(savedData);
  }, []);

  function deleteItem(index) {
    let updatedLists = data.filter((val, ind) => ind !== index);
    // console.log(updatedLists);
    setData(updatedLists);

    localStorage.setItem("recipes", JSON.stringify(updatedLists));
  }

  function addFavorites(index) {
    let recipe = data[index];

    let oldFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let newFavorite = oldFavorites.some((val) => val.name === recipe.name);

    if (!newFavorite) {
      oldFavorites.push(recipe);
      localStorage.setItem("favorites", JSON.stringify(oldFavorites));
    }

    return navigate("/favoritesRecipe");
  }

  function addRecent(index) {
    let recentRecipe = data[index];

    let recentsItems = JSON.parse(localStorage.getItem("recents")) || [];

    // REMOVE if already exists
    recentsItems = recentsItems.filter((val) => val.name !== recentRecipe.name);

    // ADD to top
    recentsItems.unshift(recentRecipe);

    // keep only last 5
    recentsItems = recentsItems.slice(0, 5);

    localStorage.setItem("recents", JSON.stringify(recentsItems));

    navigate("/recents");
  }

  return (
    <>
      <div className="bg-gray-100 flex-wrap flex h-screen gap-10">
        {data.length === 0 ? (
          <p className="text-gray-500 text-lg">No recipes added yet.</p>
        ) : (
          data.map((recipe, ind) => (
            <div
              key={ind}
              className="bg-white shadow-md rounded-lg ml-10 p-4 w-[300px] h-fit space-y-2"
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
                  <FaRegStar size={20} onClick={() => addFavorites(ind)} />
                </button>

                <button className="text-red-500 hover:scale-110 transition">
                  <MdDeleteOutline size={22} onClick={() => deleteItem(ind)} />
                </button>

                <button className="text-green-600 hover:scale-110 transition">
                  <PiCookingPotDuotone
                    size={22}
                    onClick={() => addRecent(ind)}
                  />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
