import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import AddRecipe, { FormAction } from "./components/AddRecipe.jsx";
import ShowAllRecipe from "./components/ShowAllRecipe.jsx";
import Favorites from "./components/Favorites.jsx";
import RecentsAdd from "./components/RecentsAdd.jsx";
let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/addRecipe",
    element: <AddRecipe />,
    action: FormAction,
  },
  {
    path: "/showRecipe",
    element: <ShowAllRecipe />,
  },
  {
    path: "/favoritesRecipe",
    element: <Favorites />,
  },
  {
    path: "/recents",
    element: <RecentsAdd />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
