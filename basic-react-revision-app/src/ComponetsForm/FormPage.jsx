import style from "./FormPage.module.css";
import { Form, redirect } from "react-router-dom";

function FormPage({ listOfUser }) {
  return (
    <div className={style.container}>
      <h1>Personal Details</h1>

      <Form method="post">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="emailId" />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" />

        <button type="submit">Register</button>
      </Form>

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
        <select id="modes">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </div>
  );
}

export async function AddNewUser(data) {
  let formData = await data.request.formData();
  let postData = Object.fromEntries(formData);
  console.log(postData);

  return redirect("/");
}

export default FormPage;
