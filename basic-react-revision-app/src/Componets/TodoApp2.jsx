import { useState } from "react";
import TodoApp from "./TodoApp";

function TodoApp2() {
  const itemsList = [
    { name: "Milk", date: new Date().toISOString().split("T")[0]},
    { name: "Butter", date: "2025-10-09" },
    { name: "Butter Milk", date: "2025-10-09" },
  ];
  return (
    <div>
      <TodoApp itemsList={itemsList} />
    </div>
  );
}

export default TodoApp2;
