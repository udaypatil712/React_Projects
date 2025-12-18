import styles from "./Post.module.css";

function Post() {
  return (
    <>
      <div className={styles.post}>
        <h2 className={styles.title}>First Post</h2>
        <p className={styles.info}>
          This is a short description of the post. It gives a quick idea about
          the content
        </p>
        <button className={styles.btn}>Read More</button>
      </div>
    </>
  );
}

export default Post;
