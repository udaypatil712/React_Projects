import style from "./TodoApp.module.css";
import React, { useState } from "react";

function TodoApp({ itemsList, addItem, deleteItem }) {
  const [todoName, setTodoName] = useState("");
  const [todoDate, setTodoDate] = useState("");

  const addName = (Event) => {
    setTodoName(Event.target.value);
  };

  const addDate = (Event) => {
    setTodoDate(Event.target.value);
  };

  const addItems = () => {
    todoName === "" || todoDate === "" ? "" : addItem(todoName, todoDate);
    setTodoName("");
    setTodoDate("");
  };

  return (
    <div className={style.Container}>
      <h1 id={style.heading}>Todo App</h1>

      <div className={style.enterItems}>
        <input
          placeholder="Enter Todo here"
          type="text"
          value={todoName}
          onChange={addName}
        />
        <input type="date" value={todoDate} onChange={addDate} />
        <button onClick={addItems} style={{ backgroundColor: "orange" }}>
          Add
        </button>
      </div>

      {/*Loop through itemsList */}
      {itemsList.map((val, index) => (
        <div className={style.items} key={index}>
          <p>{val.name}</p>
          <p>{val.date}</p>
          <button
            onClick={() => deleteItem(val.name)}
            style={{ backgroundColor: "brown" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;
