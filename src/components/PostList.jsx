import Post from "./Post";

export default function PostList({ posts }) {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {posts.map((post) => (
        <Post
          key={post.id}
          title={post.title}
          body={post.body}
        />
      ))}
    </div>
  );
}
