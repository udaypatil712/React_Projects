import { useState } from "react";
import style from "./Sidebar.module.css";
import { AiFillZhihuCircle } from "react-icons/ai";
import { useContext } from "react";
import { PostListData } from "../Store/Post-list-Provider";
import { Link } from "react-router-dom";

function Sidebar() {
  let { toggleSidebar, isOpen } = useContext(PostListData);

  return (
    <aside className={`${isOpen ? style.container : style.closed}`}>
      <span className={style.toggle} onClick={toggleSidebar}>
        =
      </span>
      {isOpen && (
        <nav className={style.navbar}>
          <Link to={"/"} className={style.link}>
            Home
          </Link>
          <Link to={"/show-form"} className={style.link}>Create Post</Link>
        </nav>
      )}
    </aside>
  );
}

export default Sidebar;
