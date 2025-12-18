import style from "./Sidebar.module.css";
import { FaHome } from "react-icons/fa";
import { GrDocumentPerformance } from "react-icons/gr";
import { PiRainbowBold } from "react-icons/pi";
export function Sidebar() {
  return (
    <>
      <div className={style.container}>
        <div className={style.home}>
          <span>
            <FaHome />
          </span>
          <span>Dashboard</span>
        </div>
        <div className={style.anyltic}>
          <span id={style.name}>Anyltic</span>
          <div className={style.item1}>
            <span>
              <GrDocumentPerformance />
            </span>
            <span>Performance</span>
          </div>
          <div className={style.item2}>
            <span>
              <PiRainbowBold />
            </span>
            <span>Hotjar</span>
          </div>
        </div>
        <div className={style.anyltic}>
          <span id={style.name}>Anyltic</span>
          <div className={style.item1}>
            <span>
              <GrDocumentPerformance />
            </span>
            <span>Performance</span>
          </div>
          <div className={style.item2}>
            <span>
              <PiRainbowBold />
            </span>
            <span>Hotjar</span>
          </div>
          <div className={style.item2}>
            <span>
              <PiRainbowBold />
            </span>
            <span>Hotjar</span>
          </div>
        </div>
        <div className={style.anyltic}>
          <span id={style.name}>Anyltic</span>
          <div className={style.item1}>
            <span>
              <GrDocumentPerformance />
            </span>
            <span>Performance</span>
          </div>
          <div className={style.item2}>
            <span>
              <PiRainbowBold />
            </span>
            <span>Hotjar</span>
          </div>
          <div className={style.item2}>
            <span>
              <PiRainbowBold />
            </span>
            <span>Hotjar</span>
          </div>
        </div>
      </div>
    </>
  );
}
