export default function FilterForm({ value, onChange }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="Filter by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </form>
  );
}
