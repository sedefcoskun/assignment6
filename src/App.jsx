import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi";
import { postsReducer, initialPostsState } from "./reducer/postsReducer";
import PostList from "./components/PostList";
import FilterForm from "./components/FilterForm";

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialPostsState);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      dispatch({ type: "FETCH_START" });

      try {
        const posts = await fetchPosts(controller.signal);
        dispatch({ type: "FETCH_SUCCESS", payload: posts });
      } catch (error) {
        if (error.name !== "AbortError") {
          dispatch({
            type: "FETCH_ERROR",
            payload: error.message,
          });
        }
      }
    }

    loadPosts();

    return () => {
      controller.abort();
    };
  }, []);

  // ✅ Derived state (filtering DURING render)
  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>Post Dashboard</h1>

      <FilterForm value={filter} onChange={setFilter} />

      {state.loading && <p>Loading posts...</p>}

      {!state.loading && state.error && (
        <p style={{ color: "red" }}>Error: {state.error}</p>
      )}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p>No posts found.</p>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </main>
  );
}

export default App;
