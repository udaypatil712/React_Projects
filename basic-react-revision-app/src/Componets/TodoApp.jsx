import { useRef, useState } from "react";
import style from "./TodoApp.module.css";

function TodoApp({ itemsList }) {
  let [newItem, setNewItem] = useState(itemsList);

  let foodName = useRef();
  let foodDate = useRef();

  let addNewItem = () => {
    let newFoodItem = foodName.current.value;
    let newFoodDate = foodDate.current.value;

    if (newFoodItem.trim() === "" || newFoodDate === "") return;

    //create new object to pass your original Array by using spread ex[...nameOfArray]
    let newTodoItem = {
      name: newFoodItem,
      date: newFoodDate,
    };

    setNewItem([...newItem, newTodoItem]);

    foodName.current.value = "";
    foodDate.current.value = "";
  };

  let deleteItem = (deleteIndex) => {
    let updatedList = newItem.filter((val, index) => index !== deleteIndex);
    setNewItem(updatedList);
  };
  return (
    <div className={style.Container}>
      <h1 id={style.heading}>Todo App</h1>

      <div className={style.enterItems}>
        <input placeholder="Enter Todo here" type="text" ref={foodName} />
        <input type="date" ref={foodDate} />
        <button style={{ backgroundColor: "orange" }} onClick={addNewItem}>
          Add
        </button>
      </div>

      {/*Loop through itemsList */}
      {newItem.map((val, index) => (
        <div className={style.items} key={index}>
          <p>{val.name}</p>
          <p>{val.date}</p>
          <button
            style={{ backgroundColor: "brown" }}
            onClick={() => deleteItem(index)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;
