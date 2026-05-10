import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MovieDetails from '../components/MovieDetails';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import { useMovieDetails } from '../hooks/useMovieDetails';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function MovieDetailsPage() {
  const { id } = useParams();
  const { movie, loading, error } = useMovieDetails(id);

  const [favourites, setFavourites] = useLocalStorage('cinevault-favourites', []);
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage(
    'cinevault-recently-viewed',
    []
  );

  useEffect(() => {
    if (!movie) return;

    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.movie_id !== movie.movie_id);
      return [movie, ...filtered].slice(0, 8);
    });
  }, [movie, setRecentlyViewed]);

  const handleToggleFavourite = (selectedMovie) => {
    setFavourites((prev) => {
      const exists = prev.some((item) => item.movie_id === selectedMovie.movie_id);

      if (exists) {
        return prev.filter((item) => item.movie_id !== selectedMovie.movie_id);
      }

      return [selectedMovie, ...prev];
    });
  };

  if (loading) {
    return (
      <main className="container">
        <LoadingState label="Loading movie details..." />
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="container">
        <EmptyState
          title="Movie not found"
          description={error || 'No movie data returned.'}
        />
      </main>
    );
  }

  return (
    <main className="container">
      <MovieDetails
        movie={movie}
        favourites={favourites}
        onToggleFavourite={handleToggleFavourite}
      />
    </main>
  );
}