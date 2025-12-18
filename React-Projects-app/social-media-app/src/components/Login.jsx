import styles from "./Login.module.css";

function Login() {
  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <h2 className={styles.title}>Login</h2>

        <label className={styles.label}>Email:</label>
        <input type="email" className={styles.input} />

        <label className={styles.label}>Password:</label>
        <input type="password" className={styles.input} />

        <button className={styles.btn}>Login</button>
      </form>
    </div>
  );
}

export default Login;
