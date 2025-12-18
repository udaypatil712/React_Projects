import { useEffect, useState } from "react";
import axios from "axios";
export default function useEffectQuestion() {
  let [users, setData] = useState([]);

  //   useEffect(() => {
  //     fetch("https://dummyjson.com/users")
  //       .then((res) => res.json())
  //       .then((data) => setData(data.users))
  //       .catch((err) => console.log(err));
  //   }, []);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    let res = await axios.get("https://dummyjson.com/users");
    console.log(res.data.users);

    // setTimeout(() => {
    //   setData(res.data.users);
    // }, 2000);

     setData(res.data.users);
  }

  return (
    <>
      {users.map((val, ind) => (
        <p key={ind}>{val.firstName}</p>
      ))}
    </>
  );
}
