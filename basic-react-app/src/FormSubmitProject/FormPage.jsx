import { useState } from "react";
import style from "./FormPage.module.css";

function FormPage({ listOfUser, addUsers }) {
  const [addName, setAddName] = useState("");
  const [addEmail, setAddEmail] = useState("");
  const [addPassword, setAddPassword] = useState("");

  const newName = (Event) => {
    setAddName(Event.target.value);
  };

  const newEmail = (Event) => {
    setAddEmail(Event.target.value);
  };

  const newPassword = (Event) => {
    setAddPassword(Event.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    if (addName && addEmail && addPassword) {
      addUsers(addName, addEmail, addPassword);
      setAddName("");
      setAddEmail("");
      setAddPassword("");
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <>
      <div className={style.container}>
        <h1>Personal Details</h1>
        <form onSubmit={handleSubmit} method="post">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={addName}
            onChange={newName}
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={addEmail}
            onChange={newEmail}
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={addPassword}
            onChange={newPassword}
          />
          <button type="submit">Register</button>
        </form>
      </div>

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
    

    </>
  );
}

export default FormPage;
