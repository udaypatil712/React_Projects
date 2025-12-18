import { useRef, useState } from "react";
import style from "./FormPage.module.css";

function FormPage({ listOfUser, addUsers }) {
  const addName = useRef(null);
  const addEmail = useRef(null);
  const addPassword = useRef(null);

  const [mode, setMode] = useState("light"); // 🌗 current mode

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = addName.current.value;
    const email = addEmail.current.value;
    const password = addPassword.current.value;

    if (name && email && password) {
      addUsers({ name, email, password });

      addName.current.value = "";
      addEmail.current.value = "";
      addPassword.current.value = "";
    } else {
      alert("Please fill all fields!");
    }
  };

  const handleModeChange = (e) => {
    setMode(e.target.value); // update mode
  };

  return (
    <div className={`${style.container} ${mode === "dark" ? style.dark : style.light}`}>
      <h1>Personal Details</h1>

      <form onSubmit={handleSubmit} method="post">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" ref={addName} />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" ref={addEmail} />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" ref={addPassword} />

        <button type="submit">Register</button>
      </form>

      <div className={style.display}>
        <table border={1}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            {listOfUser.map((val, ind) => (
              <tr key={ind}>
                <td>{val.name}</td>
                <td>{val.email}</td>
                <td>{val.password}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={style.mode}>
        <label htmlFor="modes">Select Mode: </label>
        <select id="modes" onChange={handleModeChange}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </div>
  );
}

export default FormPage;
