import GenreFilter from './GenreFilter';
import YearFilter from './YearFilter';
import BudgetFilter from './BudgetFilter';
import RevenueFilter from './RevenueFilter';

export default function FilterPanel({ filters, onChange, onReset }) {
  const update = (patch) => {
    onChange((prev) => ({
      ...prev,
      ...patch,
      page: 1
    }));
  };

  return (
    <section className="card filter-panel">
      <div className="results-bar">
        <strong>Filters</strong>
        <button className="button secondary" onClick={onReset}>
          Reset
        </button>
      </div>

      <div className="filter-grid">
        <GenreFilter value={filters.genre} onChange={(genre) => update({ genre })} />

        <input
          className="filter-control"
          type="text"
          placeholder="Director"
          value={filters.director}
          onChange={(e) => update({ director: e.target.value })}
        />

        <input
          className="filter-control"
          type="text"
          placeholder="Actor"
          value={filters.actor}
          onChange={(e) => update({ actor: e.target.value })}
        />

        <YearFilter
          from={filters.yearFrom}
          to={filters.yearTo}
          onFromChange={(yearFrom) => update({ yearFrom })}
          onToChange={(yearTo) => update({ yearTo })}
        />

        <BudgetFilter
          from={filters.budgetFrom}
          to={filters.budgetTo}
          onFromChange={(budgetFrom) => update({ budgetFrom })}
          onToChange={(budgetTo) => update({ budgetTo })}
        />

        <RevenueFilter
          from={filters.revenueFrom}
          to={filters.revenueTo}
          onFromChange={(revenueFrom) => update({ revenueFrom })}
          onToChange={(revenueTo) => update({ revenueTo })}
        />

        <select
          className="filter-control"
          value={filters.minRating}
          onChange={(e) => update({ minRating: e.target.value })}
        >
          <option value="">Any rating</option>
          <option value="9">9+</option>
          <option value="8">8+</option>
          <option value="7">7+</option>
          <option value="6">6+</option>
          <option value="5">5+</option>
        </select>

        <select
          className="filter-control"
          value={filters.language}
          onChange={(e) => update({ language: e.target.value })}
        >
          <option value="">All languages</option>
          <option value="en">English</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="es">Spanish</option>
          <option value="it">Italian</option>
          <option value="ja">Japanese</option>
          <option value="ko">Korean</option>
        </select>

        <select
          className="filter-control"
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="popularity">Popularity</option>
          <option value="rating">Rating</option>
          <option value="year_desc">Newest</option>
          <option value="year_asc">Oldest</option>
          <option value="revenue">Revenue</option>
          <option value="budget">Budget</option>
          <option value="title">Title</option>
        </select>

        <select
          className="filter-control"
          value={filters.limit}
          onChange={(e) => update({ limit: e.target.value })}
        >
          <option value="12">12 per page</option>
          <option value="20">20 per page</option>
          <option value="30">30 per page</option>
          <option value="40">40 per page</option>
        </select>
      </div>
    </section>
  );
}