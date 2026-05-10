import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function useMovies(filters) {
  const [data, setData] = useState({
    results: [],
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1,
    count: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadMovies() {
      try {
        setLoading(true);
        setError('');
        const response = await api.getMovies(filters);

        if (!ignore) {
          setData(response);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setData({
            results: [],
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 1,
            count: 0
          });
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadMovies();

    return () => {
      ignore = true;
    };
  }, [filters]);

  return { ...data, loading, error };
}