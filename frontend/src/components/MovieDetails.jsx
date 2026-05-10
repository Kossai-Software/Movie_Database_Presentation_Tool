import { getImageUrl } from '../utils/getImageUrl';
import { formatCurrency } from '../utils/formatCurrency';
import CastList from './CastList';
import CrewList from './CrewList';

export default function MovieDetails({
  movie,
  favourites,
  onToggleFavourite
}) {
  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const isFavourite = favourites.some((item) => item.movie_id === movie.movie_id);

  return (
    <section className="card" style={{ padding: 20 }}>
      <div className="details-layout">
        <div>
          {posterUrl ? (
            <img className="details-poster" src={posterUrl} alt={movie.title} />
          ) : (
            <div className="poster-placeholder">No image</div>
          )}
        </div>

        <div>
          <h1 className="page-title">{movie.title}</h1>
          <p className="muted">{movie.tagline || movie.overview || 'No overview available.'}</p>

          <div className="row wrap" style={{ marginTop: 14 }}>
            {(movie.genres || []).map((genre) => (
              <span key={genre} className="tag">
                {genre}
              </span>
            ))}
          </div>

          <div className="stats-grid">
            <div className="card stat-card">
              <div className="stat-label">Release Year</div>
              <div className="stat-value">{movie.release_year || '—'}</div>
            </div>

            <div className="card stat-card">
              <div className="stat-label">Rating</div>
              <div className="stat-value">⭐ {movie.vote_average ?? '—'}</div>
            </div>

            <div className="card stat-card">
              <div className="stat-label">Votes</div>
              <div className="stat-value">{movie.vote_count ?? '—'}</div>
            </div>

            <div className="card stat-card">
              <div className="stat-label">Runtime</div>
              <div className="stat-value">
                {movie.runtime ? `${movie.runtime} min` : '—'}
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-label">Budget</div>
              <div className="stat-value">{formatCurrency(movie.budget)}</div>
            </div>

            <div className="card stat-card">
              <div className="stat-label">Revenue</div>
              <div className="stat-value">{formatCurrency(movie.revenue)}</div>
            </div>
          </div>

          <div className="row wrap" style={{ marginTop: 20 }}>
            <button className="button" onClick={() => onToggleFavourite(movie)}>
              {isFavourite ? 'Remove Favourite' : 'Add to Favourites'}
            </button>

            {movie.imdb_id ? (
              <a
                className="button secondary"
                href={`https://www.imdb.com/title/${movie.imdb_id}/`}
                target="_blank"
                rel="noreferrer"
              >
                View on IMDb
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <h2 className="section-title">Overview</h2>
        <p className="muted">{movie.overview || 'No overview available.'}</p>
      </div>

      <CastList cast={movie.cast} />
      <CrewList
        directors={movie.directors}
        productionCompanies={movie.production_companies}
      />
    </section>
  );
}