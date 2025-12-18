import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import "./CalculatorProject/Calculator.module.css";
// import "./ListOfFoods/ListFoods.module.css";
// import "./TodoAppProject/TodoApp.module.css";
// import "./FormSubmitProject/FormPage.module.css";

import "./index.css";
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
