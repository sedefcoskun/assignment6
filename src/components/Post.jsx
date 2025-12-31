export default function Post({ title, body }) {
  return (
    <article style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}
