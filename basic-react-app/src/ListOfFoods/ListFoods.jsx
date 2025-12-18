import { useState } from "react";
import style from "./ListFoods.module.css";

function ListFoods({ listFoods, newItem, setNewItem, handleKeyDown }) {
  const [boughtItems, setBoughtItems] = useState([]);

  function showFoods(food) {
    if (!boughtItems.includes(food)) {
      setBoughtItems([...boughtItems, food]);
    }
  }

  return (
    <div id={style.main}>
      <h1>Healthy Food</h1>

      <input
        type="text"
        placeholder="Enter the Item"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <main id={style.items}>
        {listFoods.map((val, ind) => (
          <section
            key={ind}
            className={boughtItems.includes(val) ? style.bought : ""}
          >
            <span>{val}</span>
            <button id={style.buttons} onClick={() => showFoods(val)}>
              {/* /this will change text after clicking eg: buy , bought */}
              {boughtItems.includes(val) ? "Bought" : "Buy"} 
            </button>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ListFoods;
