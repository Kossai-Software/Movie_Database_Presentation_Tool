import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/getImageUrl';

export default function MovieCard({ movie }) {
  const imageUrl = getImageUrl(movie.poster_path);

  return (
    <Link to={`/movies/${movie.movie_id}`} className="card movie-card">
      {imageUrl ? (
        <img className="poster" src={imageUrl} alt={movie.title} />
      ) : (
        <div className="poster-placeholder">No image</div>
      )}

      <div className="movie-card-content">
        <strong>{movie.title}</strong>

        <div className="meta" style={{ marginTop: 6 }}>
          <span>{movie.release_year || '—'}</span>
          <span>⭐ {movie.vote_average ?? '—'}</span>
        </div>
      </div>
    </Link>
  );
}