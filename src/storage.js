// src/storage.js
const KEY_POSTS = "my_posts";
const KEY_DELETED = "my_deleted_post_ids";

// get local posts (user-created or edited posts)
export function getStoredPosts() {
  const saved = localStorage.getItem(KEY_POSTS);
  return saved ? JSON.parse(saved) : [];
}

export function savePosts(posts) {
  localStorage.setItem(KEY_POSTS, JSON.stringify(posts));
  // notify app that posts changed
  window.dispatchEvent(new CustomEvent("posts-updated"));
}

export function getDeletedIds() {
  const saved = localStorage.getItem(KEY_DELETED);
  return saved ? JSON.parse(saved) : [];
}

export function saveDeletedIds(ids) {
  localStorage.setItem(KEY_DELETED, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent("posts-updated"));
}

// mark a post id as deleted (works for local and API posts)
export function markDeleted(postId) {
  // remove from local posts if present
  const posts = getStoredPosts().filter(p => p.id !== postId);
  savePosts(posts);

  // add to deleted ids so API posts also disappear
  const deleted = getDeletedIds();
  if (!deleted.includes(postId)) {
    deleted.unshift(postId);
    saveDeletedIds(deleted);
  }
}
