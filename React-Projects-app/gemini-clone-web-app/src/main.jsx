import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ProvideAll } from "./Provider/ProviderContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProvideAll>
      <App />
    </ProvideAll>
  </StrictMode>
);
