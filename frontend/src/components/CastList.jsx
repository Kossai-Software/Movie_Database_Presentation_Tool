export default function CastList({ cast = [] }) {
  if (!cast.length) return null;

  return (
    <section style={{ marginTop: 24 }}>
      <h2 className="section-title">Cast</h2>
      <div className="list">
        {cast.map((person, index) => (
          <div key={`${person.name}-${index}`} className="card person-card">
            <strong>{person.name}</strong>
            <div className="muted small">{person.character || 'Role not listed'}</div>
          </div>
        ))}
      </div>
    </section>
  );
}