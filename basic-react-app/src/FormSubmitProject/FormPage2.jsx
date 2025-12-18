import { useState } from "react";
import FormPage from "./FormPage";

function FormPage2() {
  const [listOfUser, setListOfUser] = useState([
    { name: "Uday", email: "uday@123", password: "1234" },
    { name: "Vivek", email: "vivek@123", password: "233" },
    { name: "Vivek", email: "vivek@123", password: "233" },
  ]);

  const addUsers = (name, email, password) => {
    const newUser={name,email,password};
    setListOfUser([...listOfUser,newUser]);
  };

  return (
    <>
      <FormPage listOfUser={listOfUser} addUsers={addUsers}></FormPage>
    </>
  );
}

export default FormPage2;
