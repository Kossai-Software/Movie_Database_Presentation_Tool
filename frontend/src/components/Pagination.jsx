export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="pagination">
      <button
        className="button secondary"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>

      <span className="muted">
        Page {page} of {totalPages || 1}
      </span>

      <button
        className="button secondary"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}