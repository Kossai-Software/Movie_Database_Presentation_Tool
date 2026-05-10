export default function YearFilter({ from, to, onFromChange, onToChange }) {
  return (
    <>
      <input
        className="filter-control"
        type="number"
        placeholder="Year from"
        value={from}
        onChange={(e) => onFromChange(e.target.value)}
      />
      <input
        className="filter-control"
        type="number"
        placeholder="Year to"
        value={to}
        onChange={(e) => onToChange(e.target.value)}
      />
    </>
  );
}