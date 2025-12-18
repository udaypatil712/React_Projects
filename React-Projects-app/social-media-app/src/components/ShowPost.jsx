import { useContext } from "react";
import style from "./ShowPost.module.css";
import { AiOutlineDelete } from "react-icons/ai";
import { PostListData } from "../Store/Post-list-Provider";

function ShowPost({ post }) {
  const { deletePost } = useContext(PostListData);

  return (
    <div className={style.card}>
      <div className={style.cardBody}>
        <a
          href="#3"
          className={style.icon}
          onClick={() => {
            deletePost(post.id);
          }}
        >
          <AiOutlineDelete />
        </a>
        <h5 className={style.cardTitle}>{post.title}</h5>
        <p className={style.cardText}>{post.body}</p>
        {post.tags.map((val, ind) => (
          <a key={ind} href="#" className={style.cardBtn}>
            {val}
          </a>
        ))}
        <span className={style.reaction}>{post.reactions.likes}</span>
      </div>
    </div>
  );
}

export default ShowPost;
