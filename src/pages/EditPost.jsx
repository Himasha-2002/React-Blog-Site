// src/pages/EditPost.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStoredPosts, savePosts } from "../storage";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const localPosts = getStoredPosts();
        const found = localPosts.find(p => String(p.id) === String(id));
        if (found) {
          setTitle(found.title || "");
          setContent(found.body || "");
          setLoading(false);
          return;
        }

        // not found locally -> fetch from API
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!res.ok) {
          // No post found on API either
          setTitle("");
          setContent("");
          setLoading(false);
          return;
        }
        const data = await res.json();
        setTitle(data.title || "");
        setContent(data.body || "");
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  function handleSave() {
    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const posts = getStoredPosts();
    const exists = posts.some(p => String(p.id) === String(id));

    if (exists) {
      const updated = posts.map(p =>
        String(p.id) === String(id) ? { ...p, title: title, body: content } : p
      );
      savePosts(updated);
    } else {
      // add edited API post into local posts so it overrides API
      const newLocal = [{ id: Number(id), title, body: content }, ...posts];
      savePosts(newLocal);
    }

    navigate("/");
  }

  if (loading) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div
      className="p-4 rounded my-4"
      style={{ backgroundColor: "#1c1c1c", border: "1px solid #444" }}
    >
      <h4>Edit Post</h4>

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
        rows="6"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="form-control mb-3"
        style={{ backgroundColor: "#111", color: "white", border: "1px solid #555" }}
      />

      <button onClick={handleSave} className="btn btn-outline-light px-4">Save Changes</button>
    </div>
  );
}
