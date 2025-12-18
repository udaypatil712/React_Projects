import { useState } from "react";
import FormPage, { AddNewUser } from "./FormPage";

function FormPage2() {
  const [listOfUser, setListOfUser] = useState([
    { name: "Uday", email: "uday@123", password: "1234" },
    { name: "Vivek", email: "vivek@123", password: "233" },
    { name: "Vivek", email: "vivek@123", password: "233" },
  ]);

  return (
    <>
      <FormPage listOfUser={listOfUser}></FormPage>
    </>
  );
}

export default FormPage2;
