import style from "./Sidebar.module.css";
import { LuListCollapse } from "react-icons/lu";
import { CiSearch } from "react-icons/ci";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { useProvider } from "../../Provider/ProviderContext";
import { FaPlus } from "react-icons/fa";

export function Sidebar() {
  let { open, handleChange, mode, onsent, prevPromts, setShowResult } =
    useProvider();

  const footerItems = [
    { icon: <IoMdHelpCircleOutline />, label: "Help & Support" },
    { icon: <IoSettingsOutline />, label: "Settings" },
    { icon: <IoSettingsOutline />, label: "About" },
  ];

  return (
    <div
      className={`${style.container} ${
        mode === "light" ? style.lightContainer : ""
      }`}
    >
      {/* Header */}
      <div className={style.header}>
        <span className={style.iconButton} onClick={handleChange}>
          <LuListCollapse />
        </span>
        <div
          className={`${style.newChat} ${
            mode === "light" ? style.newChatLight : ""
          }`}
        >
          <span>
            <FaPlus />
          </span>
          {open ? <span>New Chat</span> : ""}
        </div>
      </div>

      {/* Show Recent */}

      {open ? (
        <div className={style.showRecent}>
          <span>Recent</span>
          {prevPromts.map((val, ind) => {
            return <p key={ind}>{val.slice(0, 30)} ...</p>;
          })}
        </div>
      ) : (
        ""
      )}

      {/* Footer */}
      <div className={style.footer}>
        {footerItems.map((item, i) => (
          <div key={i} className={style.footerItem}>
            <span className={style.icon}>{item.icon}</span>
            {open ? <span className={style.label}>{item.label}</span> : ""}
          </div>
        ))}
      </div>
    </div>
  );
}
