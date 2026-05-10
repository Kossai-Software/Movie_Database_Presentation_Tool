export default function RevenueFilter({ from, to, onFromChange, onToChange }) {
  return (
    <>
      <input
        className="filter-control"
        type="number"
        placeholder="Revenue from"
        value={from}
        onChange={(e) => onFromChange(e.target.value)}
      />
      <input
        className="filter-control"
        type="number"
        placeholder="Revenue to"
        value={to}
        onChange={(e) => onToChange(e.target.value)}
      />
    </>
  );
}