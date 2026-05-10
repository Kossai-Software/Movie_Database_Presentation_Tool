export default function CrewList({ directors = [], productionCompanies = [] }) {
  return (
    <section style={{ marginTop: 24 }}>
      {!!directors.length && (
        <>
          <h2 className="section-title">Directors</h2>
          <div className="row wrap">
            {directors.map((name) => (
              <span key={name} className="tag">
                {name}
              </span>
            ))}
          </div>
        </>
      )}

      {!!productionCompanies.length && (
        <>
          <h2 className="section-title" style={{ marginTop: 20 }}>
            Production Companies
          </h2>
          <div className="row wrap">
            {productionCompanies.map((name) => (
              <span key={name} className="tag">
                {name}
              </span>
            ))}
          </div>
        </>
      )}
    </section>
  );
}