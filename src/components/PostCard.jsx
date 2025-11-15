// src/components/PostCard.jsx
import { Link, useNavigate } from "react-router-dom";
import { markDeleted } from "../storage";

export default function PostCard({ post }) {
  const navigate = useNavigate();

  function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    markDeleted(post.id);
    // optional: navigate("/")  // not needed because Home listens to updates
  }

  function handleEdit() {
    navigate(`/edit/${post.id}`);
  }

  return (
    <div
      className="p-4 mb-4 rounded"
      style={{ backgroundColor: "#1c1c1c", border: "1px solid #444" }}
    >
      <h3>{post.title}</h3>

      <p style={{ color: "#ccc" }}>
        {post.body && post.body.substring ? post.body.substring(0, 100) + "..." : post.body}
      </p>

      <Link to={`/post/${post.id}`} className="text-decoration-none">
        Read More
      </Link>

      <div className="float-end">
        <button onClick={handleEdit} className="btn btn-sm btn-outline-warning mx-1">
          Edit
        </button>

        <button onClick={handleDelete} className="btn btn-sm btn-outline-danger mx-1">
          Delete
        </button>
      </div>
    </div>
  );
}
