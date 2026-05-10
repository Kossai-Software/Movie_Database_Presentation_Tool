const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333/api';

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    let message = `Request failed: ${response.status}`;
    try {
      const errorData = await response.json();
      message = errorData.message || message;
    } catch {
      // ignore JSON parsing error
    }
    throw new Error(message);
  }

  return response.json();
}

export const api = {
  getMovies: (params = {}) => {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        query.append(key, value);
      }
    });

    return request(`/movies?${query.toString()}`);
  },

  getMovieById: (id) => request(`/movies/${id}`),

  getAnalytics: () => request('/movies/analytics'),

  getActors: (search = '') => request(`/actors?search=${encodeURIComponent(search)}`),

  getActorMovies: (name) => request(`/actors/${encodeURIComponent(name)}/movies`),

  getDirectors: (search = '') =>
    request(`/directors?search=${encodeURIComponent(search)}`),

  getDirectorMovies: (name) =>
    request(`/directors/${encodeURIComponent(name)}/movies`)
};