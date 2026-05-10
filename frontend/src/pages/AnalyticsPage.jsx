import { Link } from 'react-router-dom';
import { useAnalytics } from '../hooks/useAnalytics';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/formatCurrency';
import { getImageUrl } from '../utils/getImageUrl';

export default function AnalyticsPage() {
  const { analytics, loading, error } = useAnalytics();

  if (loading) {
    return (
      <main className="container">
        <LoadingState label="Loading analytics..." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <EmptyState title="Could not load analytics" description={error} />
      </main>
    );
  }

  return (
    <main className="container">
      <h1 className="page-title">Analytics</h1>

      <div className="analytics-grid">
        <section className="card simple-card">
          <h2 className="section-title">Top Genres</h2>
          <div className="list">
            {analytics.topGenres.map((item) => (
              <div key={item.genre} className="analytics-list-item">
                <div style={{ flex: 1 }}>
                  <strong>{item.genre}</strong>
                </div>
                <span className="muted">{item.total}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card simple-card">
          <h2 className="section-title">Top Rated</h2>
          {analytics.topRated.map((movie) => (
            <Link
              key={movie.movie_id}
              to={`/movies/${movie.movie_id}`}
              className="analytics-list-item"
            >
              {movie.poster_path ? (
                <img
                  className="thumb"
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                />
              ) : (
                <div className="thumb" />
              )}
              <div style={{ flex: 1 }}>
                <strong>{movie.title}</strong>
                <div className="muted small">
                  ⭐ {movie.vote_average} · {movie.vote_count} votes
                </div>
              </div>
            </Link>
          ))}
        </section>

        <section className="card simple-card">
          <h2 className="section-title">Highest Revenue</h2>
          {analytics.topRevenue.map((movie) => (
            <Link
              key={movie.movie_id}
              to={`/movies/${movie.movie_id}`}
              className="analytics-list-item"
            >
              {movie.poster_path ? (
                <img
                  className="thumb"
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                />
              ) : (
                <div className="thumb" />
              )}
              <div style={{ flex: 1 }}>
                <strong>{movie.title}</strong>
                <div className="muted small">{formatCurrency(movie.revenue)}</div>
              </div>
            </Link>
          ))}
        </section>

        <section className="card simple-card">
          <h2 className="section-title">Highest Budget</h2>
          {analytics.topBudget.map((movie) => (
            <Link
              key={movie.movie_id}
              to={`/movies/${movie.movie_id}`}
              className="analytics-list-item"
            >
              {movie.poster_path ? (
                <img
                  className="thumb"
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                />
              ) : (
                <div className="thumb" />
              )}
              <div style={{ flex: 1 }}>
                <strong>{movie.title}</strong>
                <div className="muted small">{formatCurrency(movie.budget)}</div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}