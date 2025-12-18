import style from "./Header.module.css";
import { SiWearos } from "react-icons/si";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
export function Header({ mode, setMode }) {
  const toggleMode = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };

  return (
    <>
      <div className={style.container}>
        <div className={style.header}>
          <div className={style.left}>
            <span>
              <SiWearos />
            </span>
            <h3>Weather Now</h3>
          </div>
          <div className={style.modes}>
            <span onClick={toggleMode}>
              {mode === "dark" ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
            </span>
          </div>
        </div>
        <div className={style.heading}>
          <h1>How's the Sky looking like Today?</h1>
        </div>
      </div>
    </>
  );
}
