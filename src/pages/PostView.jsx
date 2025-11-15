// src/pages/PostView.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getStoredPosts } from "../storage";

export default function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function load() {
      const local = getStoredPosts();
      const found = local.find(p => String(p.id) === String(id));
      if (found) {
        setPost(found);
        return;
      }

      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!res.ok) {
          setPost(null);
          return;
        }
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [id]);

  if (!post) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div
      className="p-4 rounded my-4"
      style={{ backgroundColor: "#1c1c1c", border: "1px solid #444" }}
    >
      <h2>{post.title}</h2>
      <p style={{ color: "#ccc", lineHeight: "1.6" }}>
        {post.body}
      </p>
    </div>
  );
}
