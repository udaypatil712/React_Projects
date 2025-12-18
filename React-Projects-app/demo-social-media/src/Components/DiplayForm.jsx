import styles from "./DisplayForm.module.css";

function DisplayForm() {
  return (
    <form className={styles.form}>
      <label className={styles.label}>User ID:</label>
      <input type="text" className={styles.input} />

      <label className={styles.label}>Title:</label>
      <input type="text" className={styles.input} />

      <label className={styles.label}>Content:</label>
      <textarea className={styles.textarea} rows="2"></textarea>

      <button className={styles.btn}>Post</button>
    </form>
  );
}

export default DisplayForm;
