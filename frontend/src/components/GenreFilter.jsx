export default function GenreFilter({ value, onChange }) {
  return (
    <input
      className="filter-control"
      type="text"
      placeholder="Genre"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}