import MovieCard from './MovieCard';

export default function MovieList({ movies }) {
  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.movie_id} movie={movie} />
      ))}
    </div>
  );
}