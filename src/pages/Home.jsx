// src/pages/Home.jsx
import { useEffect, useState, useCallback } from "react";
import PostCard from "../components/PostCard";
import { getStoredPosts, getDeletedIds } from "../storage";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      // fetch API posts (a few)
      const apiRes = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
      const apiPosts = await apiRes.json();

      const localPosts = getStoredPosts();
      const deleted = getDeletedIds();

      // filter out API posts that were deleted
      const filteredApi = apiPosts.filter(p => !deleted.includes(p.id));

      // Merge: local posts first (user-created/edited), then API posts
      setPosts([...localPosts, ...filteredApi]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();

    // listen for updates triggered by storage helpers
    function handler() {
      loadData();
    }
    window.addEventListener("posts-updated", handler);

    return () => {
      window.removeEventListener("posts-updated", handler);
    };
  }, [loadData]);

  if (loading) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div>
      {posts.length === 0 && <p style={{ color: "#ccc" }}>No posts yet.</p>}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
