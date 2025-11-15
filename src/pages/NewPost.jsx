// src/pages/NewPost.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStoredPosts, savePosts } from "../storage";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  function handleSave() {
    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const posts = getStoredPosts();

    const newPost = {
      id: Date.now(), // unique
      title: title,
      body: content
    };

    savePosts([newPost, ...posts]);
    navigate("/");
  }

  function handleClear() {
    setTitle("");
    setContent("");
  }

  return (
    <div
      className="p-4 rounded my-4"
      style={{ backgroundColor: "#1c1c1c", border: "1px solid #444" }}
    >
      <h4 className="mb-3">Create New Post</h4>

      <label>Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-control mb-3"
        style={{ backgroundColor: "#111", color: "white", border: "1px solid #555" }}
      />

      <label>Content</label>
      <textarea
        rows="5"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="form-control mb-4"
        style={{ backgroundColor: "#111", color: "white", border: "1px solid #555" }}
      />

      <div className="d-flex">
        <button onClick={handleSave} className="btn btn-outline-light me-3 px-4">
          Save
        </button>

        <button onClick={handleClear} className="btn btn-outline-light px-4">
          Clear
        </button>
      </div>
    </div>
  );
}
