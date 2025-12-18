import { FaEye } from "react-icons/fa";
import style from "./Post.module.css";

function Post({ post }) {
  return (
    <div className={style.container}>
      <div className={style.header}>
        <h4>{post.title}</h4>
        <span><FaEye /></span>
        <span>{post.views}</span>
      </div>

      <div className={style.body}>
        <p>{post.body}</p>
      </div>

      <div className={style.tags}>
        {post.tags.map((tag, i) => (
          <button key={i}>{tag}</button>
        ))}
      </div>

      <div className={style.reactions}>
        <span>{post.reactions.likes}</span>
        <p>likes</p>
        <span>{post.reactions.dislikes}</span>
        <p>Dislikes</p>
      </div>
    </div>
  );
}

export default Post;

