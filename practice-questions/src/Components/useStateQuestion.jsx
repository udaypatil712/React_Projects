import { useState } from "react";

export default function useStateQuestion() {
  let [count, setCount] = useState(0);

  let [mode, setMode] = useState("light");

  let [form, setForm] = useState({});
  let [input, setInput] = useState({ name: "", email: "" });
  function handleSubmit() {
    setForm({ ...form, ...input });
    setInput({ name: "", email: "" });
  }

  let [items, setItems] = useState([]);
  let [foodItem, setFoodItem] = useState("");
  function handleAddItem() {
    console.log();
    setItems([...items, foodItem]);
    setFoodItem("");
  }
  function handleDeleteItem(index) {
    setItems(items.filter((val, ind) => index !== ind));
  }

  let [change, setChange] = useState("");

  return (
    <>
      {/* <input
        type="text"   
        value={change}
        onChange={(e) => setChange(e.target.value)}
      />
      <p>{change}</p> */}

      <h1>{count}</h1>
      <button onClick={() => setCount((count) => count + 1)}>+</button>

      <button onClick={() => setCount(count - 1)}>-</button>

      {/* <div
        className="containner"
        style={{
          height: "100vh",
          width: "100vw", 
          backgroundColor: mode === "light" ? "yellow" : "red",
        }}
      >
        <button onClick={() => setMode(mode == "light" ? "dark" : "light")}>
          change Mode
        </button>
      </div> */}

      {/* <input
        type="text"
        value={input.name}
        onChange={(e) => setInput({ ...input, name: e.target.value })}
      />
      <input
        type="email"
        value={input.email}
        onChange={(e) => setInput({ ...input, email: e.target.value })}
      />
      <button onClick={handleSubmit}>submit</button>

      <p> 
        {form.name} , {form.email}
      </p> */}

      {/* <input
        type="text"
        value={foodItem}
        onChange={(e) => setFoodItem(e.target.value)}
      />
      <button onClick={handleAddItem}>Add Item</button>

      {items.map((val, ind) => (
        <div key={ind}>
          <span>{val}</span>
          <button onClick={() => handleDeleteItem(ind)}>delete</button>
        </div>
      ))} */}
    </>
  );
}
