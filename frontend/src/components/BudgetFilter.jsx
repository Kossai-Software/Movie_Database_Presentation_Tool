export default function BudgetFilter({ from, to, onFromChange, onToChange }) {
  return (
    <>
      <input
        className="filter-control"
        type="number"
        placeholder="Budget from"
        value={from}
        onChange={(e) => onFromChange(e.target.value)}
      />
      <input
        className="filter-control"
        type="number"
        placeholder="Budget to"
        value={to}
        onChange={(e) => onToChange(e.target.value)}
      />
    </>
  );
}