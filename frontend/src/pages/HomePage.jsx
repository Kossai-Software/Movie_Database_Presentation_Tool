import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import MovieList from '../components/MovieList';
import Pagination from '../components/Pagination';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import { useMovies } from '../hooks/useMovies';

const initialFilters = {
  search: '',
  genre: '',
  director: '',
  actor: '',
  yearFrom: '',
  yearTo: '',
  minRating: '',
  language: '',
  budgetFrom: '',
  budgetTo: '',
  revenueFrom: '',
  revenueTo: '',
  sort: 'popularity',
  page: 1,
  limit: 20
};

export default function HomePage() {
  const [filters, setFilters] = useState(initialFilters);

  const {
    results,
    page,
    totalPages,
    total,
    loading,
    error
  } = useMovies(filters);

  return (
    <main className="container">
      <section className="hero">
        <h1 className="page-title">Discover Cinema</h1>
        <p className="muted">
          Search, filter, and explore your CineVault PostgreSQL movie database.
        </p>
      </section>

      <SearchBar
        value={filters.search}
        onChange={(search) =>
          setFilters((prev) => ({
            ...prev,
            search,
            page: 1
          }))
        }
      />

      <FilterPanel
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(initialFilters)}
      />

      <div className="results-bar">
        <div className="muted">
          {loading ? 'Loading...' : `${total} total movies found`}
        </div>
      </div>

      {loading && <LoadingState label="Loading movies..." />}
      {!loading && error && (
        <EmptyState title="Could not load movies" description={error} />
      )}
      {!loading && !error && results.length === 0 && (
        <EmptyState
          title="No movies found"
          description="Try changing your filters or search."
        />
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <MovieList movies={results} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(newPage) =>
              setFilters((prev) => ({
                ...prev,
                page: newPage
              }))
            }
          />
        </>
      )}
    </main>
  );
}