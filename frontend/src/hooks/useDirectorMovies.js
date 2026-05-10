import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function useDirectorMovies(name) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const response = await api.getDirectorMovies(name);

        if (!ignore) {
          setMovies(response.results || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setMovies([]);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    if (name) load();

    return () => {
      ignore = true;
    };
  }, [name]);

  return { movies, loading, error };
}