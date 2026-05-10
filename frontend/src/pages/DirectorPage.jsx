import { useParams } from 'react-router-dom';
import { useDirectorMovies } from '../hooks/useDirectorMovies';
import MovieList from '../components/MovieList';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function DirectorPage() {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name);
  const { movies, loading, error } = useDirectorMovies(decodedName);

  return (
    <main className="container">
      <h1 className="page-title">Director: {decodedName}</h1>

      {loading && <LoadingState label="Loading director filmography..." />}
      {!loading && error && (
        <EmptyState title="Could not load director movies" description={error} />
      )}
      {!loading && !error && movies.length === 0 && (
        <EmptyState
          title="No movies found"
          description="No matching director filmography was returned."
        />
      )}
      {!loading && !error && movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}