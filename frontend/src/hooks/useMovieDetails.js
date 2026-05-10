import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function useMovieDetails(id) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadMovie() {
      try {
        setLoading(true);
        setError('');
        const response = await api.getMovieById(id);

        if (!ignore) {
          setMovie(response.result);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setMovie(null);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadMovie();

    return () => {
      ignore = true;
    };
  }, [id]);

  return { movie, loading, error };
}