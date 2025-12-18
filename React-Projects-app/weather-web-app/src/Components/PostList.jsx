import { useState, useEffect } from "react";
import Post from "./Post";
import style from "./PostList.module.css";

function PostList() {
  const [postLists, setPostLists] = useState([]);

  // useEffect(() => {
  //   fetch("https://dummyjson.com/posts")
  //     .then((res) => res.json())
  //     .then((data) => setPostLists(data.posts));
  // }, []);


  const handleOnChange = () => {     
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => setPostLists(data.posts));
  };

  return (
    <>
      <button onClick={handleOnChange}>Show Posts</button>
      {postLists && (
        <div className={style.container}>
          {postLists.map((val) => (
            <Post post={val} key={val.id}></Post>
          ))}
        </div>
      )}
    </>
  );
}

export default PostList;
