import { createContext, useReducer, useState } from "react";

export const PostListData = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
  toggleSidebar: () => {},
  isOpen: true,
});

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;

  if (action.type === "delete_post") {
    newPostList = currPostList.filter((p) => p.id !== action.payload);
  } else if (action.type === "add_post") {
    newPostList = [action.payload, ...currPostList];
  }
  return newPostList;
};

const default_postList = [
  {
    id: 1,
    title: "Cards",
    body: "text to build on the card title and make up the bulk of the card’s content.",
    reactions: 2,
    userId: "user-1",
    tags: ["vacation", "Mumbai"],
  },
  {
    id: 2,
    title: "College",
    body: "text to build on the card title and make up the bulk of the card’s content.",
    reactions: 3,
    userId: "user-2",
    tags: ["vacation", "Pune"],
  },
];

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, default_postList);
  

  const addPost = (post) => {
    dispatchPostList({
      type: "add_post",
      payload: post,
    });
  };

  const deletePost = (id) => {
    dispatchPostList({
      type: "delete_post",
      payload: id,
    });
  };

  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <PostListData.Provider
      value={{ postList, addPost, deletePost, toggleSidebar, isOpen }}
    >
      {children}
    </PostListData.Provider>
  );
};

export default PostListProvider;
