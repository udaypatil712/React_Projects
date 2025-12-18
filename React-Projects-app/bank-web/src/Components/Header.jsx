import style from "./Header.module.css";
import { CiBank } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
export function Header() {
  return (
    <>
      <div className={style.container}>
        <div className={style.left}>
          <span>
            <CiBank />
          </span>
          <span>HBank</span>
        </div>
        <div className={style.right}>
          <span>
            <CgProfile />
          </span>
          <span>Uday Patil</span>
        </div>
      </div>
    </>
  );
}
