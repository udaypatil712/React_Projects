// index.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.module.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DisplayForm from "./components/DisplayForm.jsx";
import ShowPostList from "./components/ShowPostList.jsx";
import { addPostData } from "./components/DisplayForm.jsx";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        { index: "/", element: <ShowPostList /> },
        { path: "/show-form", element: <DisplayForm />, action: addPostData },
      ],
    },
  ],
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
