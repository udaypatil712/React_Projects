import { Form, redirect } from "react-router-dom";

export async function FormAction({ request }) {
  let data = await request.formData();

  let newRecipe = {
    name: data.get("name"),
    ingredients: data.get("ingredients"),
    time: data.get("time"),
    difficulty: data.get("difficulty"),
    categories: data.getAll("category[]"),
  };

  // 1. Get existing recipes from localStorage
  let oldRecipes = JSON.parse(localStorage.getItem("recipes")) || [];

  //   let oldRecipes;

  // if (localStorage.getItem("recipes")) {
  //   oldRecipes = JSON.parse(localStorage.getItem("recipes"));
  // } else {
  //   oldRecipes = [];
  // }

  // 2. Add new recipe to array
  oldRecipes.push(newRecipe);

  //3. Save back to localStorage
  localStorage.setItem("recipes", JSON.stringify(oldRecipes));

  return redirect("/showRecipe");
}

export default function AddRecipe() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-[320px]">
        <h2 className="text-xl font-bold text-center mb-4">Add Recipe</h2>

        <Form method="post" className="space-y-3">
          <div>
            <label className="font-semibold">Name:</label>
            <input
              type="text"
              name="name"
              required
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="font-semibold">Ingredients:</label>
            <textarea
              name="ingredients"
              rows="3"
              required
              className="w-full border p-2 rounded resize-none"
            ></textarea>
          </div>

          <div>
            <label className="font-semibold">Time (minutes):</label>
            <input
              type="number"
              name="time"
              required
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="font-semibold">Difficulty:</label>
            <div className="flex gap-3 mt-1">
              <label className="flex items-center gap-1">
                <input type="radio" name="difficulty" value="Easy" /> Easy
              </label>
              <label className="flex items-center gap-1">
                <input type="radio" name="difficulty" value="Medium" /> Medium
              </label>
              <label className="flex items-center gap-1">
                <input type="radio" name="difficulty" value="Hard" /> Hard
              </label>
            </div>
          </div>

          <div>
            <label className="font-semibold">Category:</label>
            <div className="flex gap-3 mt-1">
              <label className="flex items-center gap-1">
                <input type="checkbox" name="category[]" value="Veg" /> Veg
              </label>
              <label className="flex items-center gap-1">
                <input type="checkbox" name="category[]" value="Non-Veg" />{" "}
                Non-Veg
              </label>
              <label className="flex items-center gap-1">
                <input type="checkbox" name="category[]" value="Dessert" />{" "}
                Dessert
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Save
          </button>
        </Form>
      </div>
    </div>
  );
}
