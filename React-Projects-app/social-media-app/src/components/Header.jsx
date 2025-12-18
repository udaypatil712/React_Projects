import { useState } from "react";
import style from "./Header.module.css";
import { MdOutlineDarkMode } from "react-icons/md";
function Header({ mode, setMode }) {
  let changeMode = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };

  return (
    <header className={style.header}>
      <>
        <nav className={style.nav}>
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
        </nav>
        <div className={style.buttons}>
          <button className={style.login}>Login</button>
          <button className={style.signup}>Sign Up</button>
          <span onClick={changeMode} className={style.mode}>
            <MdOutlineDarkMode />
          </span>
        </div>
      </>
    </header>
  );
}

export default Header;
