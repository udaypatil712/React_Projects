import style from "./Sidebar.module.css";

function Sidebar({ setShowFirst }) {
  return (
    <div className={style.sidebar}>
      <button
        className={style.sidebarBtn}
        onClick={() => {
          setShowFirst("Home");
        }}
      >
        Home
      </button>
      <button
        className={style.sidebarBtn}
        onClick={() => {
          setShowFirst("NewPost");
        }}
      >
        New Post
      </button>
    </div>
  );
}

export default Sidebar;
