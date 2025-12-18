import { useState } from "react";
import ListFoods from "./ListFoods";

function ListFoods1() {

  // State to store food list
  let [foodsItems, setNewItems] = useState([
    "Dal", "Green Vegetables", "Roti"
  ]);

  // State to store input text
  let [newItem, setNewItem] = useState("");

  // Handle Enter key press
  let handleKeyDown = (event) => {
    if (event.key === "Enter" && newItem.trim() !== "") {
      let newFoodItem = newItem.trim();
      let newItems = [...foodsItems, newFoodItem];
      setNewItems(newItems); // ✅ update full array (not single item)
      setNewItem(""); // clear input
    }
  };

  return (
    <div>
      <ListFoods
        listFoods={foodsItems}
        newItem={newItem}
        setNewItem={setNewItem}
        handleKeyDown={handleKeyDown}
      />
    </div>
  );
}

export default ListFoods1;
