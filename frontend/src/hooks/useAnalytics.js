import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function useAnalytics() {
  const [analytics, setAnalytics] = useState({
    topGenres: [],
    topRated: [],
    topRevenue: [],
    topBudget: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const response = await api.getAnalytics();

        if (!ignore) {
          setAnalytics({
            topGenres: response.topGenres || [],
            topRated: response.topRated || [],
            topRevenue: response.topRevenue || [],
            topBudget: response.topBudget || []
          });
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  return { analytics, loading, error };
}