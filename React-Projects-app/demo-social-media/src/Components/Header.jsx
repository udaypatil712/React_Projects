import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Blog</h1>
      <div className={styles.buttons}>
        <button className={styles.btn}>Profile</button>
        <button className={styles.btn}>Logout</button>
      </div>
    </header>
  );
}

export default Header;
