import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import EmptyState from '../components/EmptyState';
import { getImageUrl } from '../utils/getImageUrl';

export default function FavouritesPage() {
  const [favourites, setFavourites] = useLocalStorage('cinevault-favourites', []);
  const [recentlyViewed] = useLocalStorage('cinevault-recently-viewed', []);

  const removeFavourite = (movieId) => {
    setFavourites((prev) => prev.filter((item) => item.movie_id !== movieId));
  };

  return (
    <main className="container">
      <h1 className="page-title">Favourites</h1>

      {favourites.length === 0 ? (
        <EmptyState
          title="No favourites yet"
          description="Open a movie and add it to favourites."
        />
      ) : (
        <>
          <div className="movies-grid">
            {favourites.map((movie) => (
              <div key={movie.movie_id} className="card movie-card">
                <Link to={`/movies/${movie.movie_id}`}>
                  {movie.poster_path ? (
                    <img
                      className="poster"
                      src={getImageUrl(movie.poster_path)}
                      alt={movie.title}
                    />
                  ) : (
                    <div className="poster-placeholder">No image</div>
                  )}
                </Link>

                <div className="movie-card-content">
                  <strong>{movie.title}</strong>
                  <div className="meta" style={{ marginTop: 6 }}>
                    <span>{movie.release_year || '—'}</span>
                    <span>⭐ {movie.vote_average ?? '—'}</span>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <button
                      className="button danger"
                      onClick={() => removeFavourite(movie.movie_id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!!recentlyViewed.length && (
            <section style={{ marginTop: 28 }}>
              <h2 className="section-title">Recently Viewed</h2>
              <div className="movies-grid">
                {recentlyViewed.map((movie) => (
                  <Link key={movie.movie_id} to={`/movies/${movie.movie_id}`} className="card movie-card">
                    {movie.poster_path ? (
                      <img
                        className="poster"
                        src={getImageUrl(movie.poster_path)}
                        alt={movie.title}
                      />
                    ) : (
                      <div className="poster-placeholder">No image</div>
                    )}
                    <div className="movie-card-content">
                      <strong>{movie.title}</strong>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}