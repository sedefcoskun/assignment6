export async function fetchPosts(signal) {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    { signal }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await response.json();
  return data;
}
