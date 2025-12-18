import styles from "./SignUp.module.css";

function SignUp() {
  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <h2 className={styles.title}>Sign Up</h2>

        <label className={styles.label}>Name:</label>
        <input type="text" className={styles.input} />

        <label className={styles.label}>Email:</label>
        <input type="email" className={styles.input} />

        <label className={styles.label}>Password:</label>
        <input type="password" className={styles.input} />

        <button className={styles.btn}>Sign Up</button>
      </form>
    </div>
  );
}

export default SignUp;
