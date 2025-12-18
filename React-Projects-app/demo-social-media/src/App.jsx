import Sidebar from "./Components/Sidebar";
import Header from "./Components/Header";
import Post from "./Components/Post";
import DisplayForm from "./Components/DiplayForm";
import { useState } from "react";

function App() {
  const [showFirst, setShowFirst] = useState("Home");

  return (
    <>
      <div className="contanier">
        <Sidebar setShowFirst={setShowFirst}></Sidebar>
        <div className="content">
          <Header></Header>
          {showFirst === "Home" ? <Post></Post> : <DisplayForm></DisplayForm>}
        </div>
      </div>
    </>
  );
}

export default App;
