import { useParams } from 'react-router-dom';
import { useActorMovies } from '../hooks/useActorMovies';
import MovieList from '../components/MovieList';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function ActorPage() {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name);
  const { movies, loading, error } = useActorMovies(decodedName);

  return (
    <main className="container">
      <h1 className="page-title">Actor: {decodedName}</h1>

      {loading && <LoadingState label="Loading actor filmography..." />}
      {!loading && error && (
        <EmptyState title="Could not load actor movies" description={error} />
      )}
      {!loading && !error && movies.length === 0 && (
        <EmptyState
          title="No movies found"
          description="No matching actor filmography was returned."
        />
      )}
      {!loading && !error && movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}

