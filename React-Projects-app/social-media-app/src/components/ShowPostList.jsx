import { useContext, useEffect } from "react";
import ShowPost from "./ShowPost";
import { PostListData } from "../Store/Post-list-Provider";
import style from './ShowPost.module.css';

function ShowPostList() {
  const { postList, addPost } = useContext(PostListData);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        // DummyJSON returns { posts: [...] }
        data.posts.forEach((post) => addPost(post));
      });
  }, []); // run once on mount

  return (
    <>
      <div className={style.showPostsListData}>
        {postList.map((val, ind) => (
          <ShowPost key={ind} post={val} />
        ))}
      </div>
    </>
  );
}

export default ShowPostList;
