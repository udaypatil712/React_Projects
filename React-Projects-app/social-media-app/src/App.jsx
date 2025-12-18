import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { useState, useEffect } from "react";
import PostListProvider from "./Store/Post-list-Provider";
import style from "./index.module.css";
import { Outlet } from "react-router-dom";

function App() {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    document.body.className =
      mode === "dark" ? style.darkMode : style.lightMode;
  }, [mode]);

  return (
    <PostListProvider>
      <div className={style.container}>
        <Sidebar />
        <div className={style.content}>
          <Header mode={mode} setMode={setMode} />
          
          {/* 👇 Dynamic route content goes here */}
          <Outlet />
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
