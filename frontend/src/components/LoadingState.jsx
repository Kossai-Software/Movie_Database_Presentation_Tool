export default function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="card loading-state">
      <strong>{label}</strong>
    </div>
  );
}