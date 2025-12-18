import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FormPage, { AddNewUser } from "./ComponetsForm/FormPage.jsx";

let router = createBrowserRouter(
  [{ path: "/", element: <App />, action: AddNewUser }],
  {
    future: {
      v7_startTransition: true, // ✅ optional but recommended to remove warning
    },
  }
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
