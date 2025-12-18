import { useEffect, useState } from "react";
import { Header } from "./Components/Header";
import { Weather } from "./Components/Weather";
import { TbComet } from "react-icons/tb";

function App() {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    document.body.className = (("dark" === mode) ? "darkMode" : "lightMode");
  }, [mode]);

  return (  
    <>
      <Header mode={mode} setMode={setMode}></Header>
      <Weather> </Weather>
      
    </>
  );
}

export default App;
