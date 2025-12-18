import { useProvider } from "../../Provider/ProviderContext";
import style from "../Main/Information.module.css";
import { CiDark } from "react-icons/ci";

export function Header() {
  let { mode, handleModeChange } = useProvider();

  return (
    <>
      <header
        className={`${style.header} ${
          mode === "light" ? style.headerLight : ""
        }`}
      >
        <span id={style.heading}>Gemini</span>
        <div className={style.right}>
          <span id={style.mode}>
            <CiDark onClick={handleModeChange} />
          </span>
          <img
            src="https://i.pinimg.com/736x/bf/56/06/bf56061578649a2ebd77837abafd13d0.jpg"
            alt="User Avatar"
          />
        </div>
      </header>
    </>
  );
}
