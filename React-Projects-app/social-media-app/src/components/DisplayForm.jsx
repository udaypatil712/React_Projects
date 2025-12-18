import { useContext, useRef } from "react";
import style from "./DisplayForm.module.css";
import { AiOutlineDelete } from "react-icons/ai";
import { PostListData } from "../Store/Post-list-Provider";
import { redirect, useNavigate } from "react-router-dom";
import { Form } from "react-router-dom";

function DisplayForm() {
  // const { addPost } = useContext(PostListData);
  // let navigate = useNavigate();

  // const userIdElement = useRef();
  // const titleNameElement = useRef();
  // const contentElement = useRef();
  // const reactionsElement = useRef();
  // const tagsElement = useRef();

  // const handleSubmbit = (event) => {
  // event.preventDefault();
  // const userId = userIdElement.current.value;
  // const titleName = titleNameElement.current.value;
  // const content = contentElement.current.value;
  // const reactions = reactionsElement.current.value;
  // const tags = tagsElement.current.value.split(" ");
  // userIdElement.current.value = "";
  // titleNameElement.current.value = "";
  // contentElement.current.value = "";
  // reactionsElement.current.value = "";
  // tagsElement.current.value = "";
  // };

  return (
    <div className={style.formContainer}>
      {/* this <Form tag belong from react route*/}
      <Form method="POST" className={style.form}>
        <label htmlFor="User_id">User_id</label>
        <input type="text" name="userId" id="User_id" />
        {/* then you must give there name="ex:- title,name" for every inputs*/}

        <label htmlFor="name">Title Name</label>
        <input type="text" name="Title" id="name" />
        <label htmlFor="body">Content</label>
        <textarea
          rows={4}
          type="text"
          name="body"
          id="body"
          // ref={contentElement}
        />
        <label htmlFor="reactions">Reactions</label>
        <input
          type="number"
          name="reactions"
          id="reactions"
          // ref={reactionsElement}
        />
        <label htmlFor="Tags">Tags</label>
        <input type="text" name="tags" id="Tags" />
        <button type="submit">Post</button>
      </Form>
    </div>
  );
}

export async function addPostData(data) {
  let formData = await data.request.formData();
  let postData = Object.fromEntries(formData);
  postData.tags = postData.tags.split(" ");
  console.log(postData);

  fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  })
    .then((res) => res.json())
    .then((post) => {
      console.log(post);
    });

  return redirect("/");
}

export default DisplayForm;
