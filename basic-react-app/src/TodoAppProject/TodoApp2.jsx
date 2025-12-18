import { useState } from "react";
import TodoApp from "./TodoApp";

function TodoApp2() {
  // let date = new Date();

  const [itemsList, setItemsList] = useState([
    { name: "Milk", date: "2025-10-09" },
    { name: "Butter", date: "2025-10-09" },
    { name: "Butter Milk", date: "2025-10-09" },
  ]);

  let addItem = (name, date) => {
    const newItem = { name, date };
    setItemsList([...itemsList, newItem]);
  };

  let deleteItem = (name) => {
    const newItems = itemsList.filter((item) => item.name !== name);
    setItemsList(newItems);
  };
  return (
    <div>
      {/* Pass the whole list */}
      <TodoApp
        itemsList={itemsList}
        addItem={addItem}
        deleteItem={deleteItem}
      />
    </div>
  );
}

export default TodoApp2;
