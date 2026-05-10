const db = require('../config/db');

function buildBaseMovieQueryParts(filters) {
  const params = [];
  const conditions = [];
  const joins = [
    'LEFT JOIN movie_genres mg ON mg.movie_id = m.movie_id',
    'LEFT JOIN genres g ON g.genre_id = mg.genre_id',
    'LEFT JOIN directors d ON d.movie_id = m.movie_id',
    'LEFT JOIN people dp ON dp.person_id = d.person_id'
  ];

  if (filters.actor) {
    joins.push('LEFT JOIN cast_members cm ON cm.movie_id = m.movie_id');
    joins.push('LEFT JOIN people ap ON ap.person_id = cm.person_id');
  }

  if (filters.search) {
    params.push(`%${filters.search}%`);
    conditions.push(
      `(m.title ILIKE $${params.length} OR COALESCE(m.overview, '') ILIKE $${params.length})`
    );
  }

  if (filters.genre) {
    params.push(`%${filters.genre}%`);
    conditions.push(`g.genre_name ILIKE $${params.length}`);
  }

  if (filters.director) {
    params.push(`%${filters.director}%`);
    conditions.push(`dp.person_name ILIKE $${params.length}`);
  }

  if (filters.actor) {
    params.push(`%${filters.actor}%`);
    conditions.push(`ap.person_name ILIKE $${params.length}`);
  }

  if (filters.yearFrom) {
    params.push(filters.yearFrom);
    conditions.push(`m.release_year >= $${params.length}`);
  }

  if (filters.yearTo) {
    params.push(filters.yearTo);
    conditions.push(`m.release_year <= $${params.length}`);
  }

  if (filters.minRating) {
    params.push(filters.minRating);
    conditions.push(`m.vote_average >= $${params.length}`);
  }

  if (filters.language) {
    params.push(filters.language);
    conditions.push(`m.original_language = $${params.length}`);
  }

  if (filters.budgetFrom !== null && filters.budgetFrom !== undefined) {
    params.push(filters.budgetFrom);
    conditions.push(`m.budget >= $${params.length}`);
  }

  if (filters.budgetTo !== null && filters.budgetTo !== undefined) {
    params.push(filters.budgetTo);
    conditions.push(`m.budget <= $${params.length}`);
  }

  if (filters.revenueFrom !== null && filters.revenueFrom !== undefined) {
    params.push(filters.revenueFrom);
    conditions.push(`m.revenue >= $${params.length}`);
  }

  if (filters.revenueTo !== null && filters.revenueTo !== undefined) {
    params.push(filters.revenueTo);
    conditions.push(`m.revenue <= $${params.length}`);
  }

  return { joins, conditions, params };
}

exports.getMovies = async (filters) => {
  const { joins, conditions, params } = buildBaseMovieQueryParts(filters);

  const sortMap = {
    popularity: 'm.popularity DESC NULLS LAST',
    rating: 'm.vote_average DESC NULLS LAST, m.vote_count DESC NULLS LAST',
    year_desc: 'm.release_year DESC NULLS LAST',
    year_asc: 'm.release_year ASC NULLS LAST',
    revenue: 'm.revenue DESC NULLS LAST',
    budget: 'm.budget DESC NULLS LAST',
    title: 'm.title ASC'
  };

  const orderBy = sortMap[filters.sort] || sortMap.popularity;

  params.push(filters.limit);
  const limitParam = params.length;

  params.push(filters.offset);
  const offsetParam = params.length;

  const sql = `
    SELECT DISTINCT
      m.movie_id,
      m.title,
      m.overview,
      m.tagline,
      m.release_date,
      m.release_year,
      m.runtime,
      m.budget,
      m.revenue,
      m.vote_average,
      m.vote_count,
      m.popularity,
      m.poster_path,
      m.backdrop_path,
      m.status,
      m.original_language,
      m.imdb_id
    FROM movies m
    ${joins.join('\n')}
    ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''}
    ORDER BY ${orderBy}
    LIMIT $${limitParam} OFFSET $${offsetParam};
  `;

  const { rows } = await db.query(sql, params);
  return rows;
};

exports.countMovies = async (filters) => {
  const { joins, conditions, params } = buildBaseMovieQueryParts(filters);

  const sql = `
    SELECT COUNT(DISTINCT m.movie_id)::int AS total
    FROM movies m
    ${joins.join('\n')}
    ${conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''};
  `;

  const { rows } = await db.query(sql, params);
  return rows[0]?.total || 0;
};

exports.getMovieById = async (id) => {
  const movieQuery = `
    SELECT
      movie_id,
      title,
      overview,
      tagline,
      release_date,
      release_year,
      runtime,
      budget,
      revenue,
      vote_average,
      vote_count,
      popularity,
      poster_path,
      backdrop_path,
      status,
      original_language,
      imdb_id
    FROM movies
    WHERE movie_id = $1
    LIMIT 1;
  `;

  const genresQuery = `
    SELECT g.genre_name
    FROM movie_genres mg
    JOIN genres g ON g.genre_id = mg.genre_id
    WHERE mg.movie_id = $1
    ORDER BY g.genre_name ASC;
  `;

  const castQuery = `
    SELECT
      p.person_name AS name,
      cm.character_name AS character,
      p.profile_path
    FROM cast_members cm
    JOIN people p ON p.person_id = cm.person_id
    WHERE cm.movie_id = $1
    ORDER BY cm.cast_order ASC NULLS LAST, p.person_name ASC
    LIMIT 15;
  `;

  const directorsQuery = `
    SELECT p.person_name AS name
    FROM directors d
    JOIN people p ON p.person_id = d.person_id
    WHERE d.movie_id = $1
    ORDER BY p.person_name ASC;
  `;

  const productionQuery = `
    SELECT pc.company_name
    FROM movie_production_companies mpc
    JOIN production_companies pc ON pc.company_id = mpc.company_id
    WHERE mpc.movie_id = $1
    ORDER BY pc.company_name ASC;
  `;

  const [movieResult, genresResult, castResult, directorsResult, productionResult] =
    await Promise.all([
      db.query(movieQuery, [id]),
      db.query(genresQuery, [id]),
      db.query(castQuery, [id]),
      db.query(directorsQuery, [id]),
      db.query(productionQuery, [id])
    ]);

  if (!movieResult.rows.length) {
    return null;
  }

  return {
    ...movieResult.rows[0],
    genres: genresResult.rows.map((row) => row.genre_name),
    cast: castResult.rows,
    directors: directorsResult.rows.map((row) => row.name),
    production_companies: productionResult.rows.map((row) => row.company_name)
  };
};

exports.getTopGenres = async () => {
  const sql = `
    SELECT
      g.genre_name AS genre,
      COUNT(*)::int AS total
    FROM movie_genres mg
    JOIN genres g ON g.genre_id = mg.genre_id
    GROUP BY g.genre_name
    ORDER BY total DESC, g.genre_name ASC
    LIMIT 10;
  `;

  const { rows } = await db.query(sql);
  return rows;
};

exports.getTopRatedMovies = async () => {
  const sql = `
    SELECT
      movie_id,
      title,
      vote_average,
      vote_count,
      poster_path
    FROM movies
    WHERE vote_count >= 100
    ORDER BY vote_average DESC NULLS LAST, vote_count DESC NULLS LAST
    LIMIT 10;
  `;

  const { rows } = await db.query(sql);
  return rows;
};

exports.getTopRevenueMovies = async () => {
  const sql = `
    SELECT
      movie_id,
      title,
      revenue,
      poster_path
    FROM movies
    WHERE revenue > 0
    ORDER BY revenue DESC NULLS LAST
    LIMIT 10;
  `;

  const { rows } = await db.query(sql);
  return rows;
};

exports.getTopBudgetMovies = async () => {
  const sql = `
    SELECT
      movie_id,
      title,
      budget,
      poster_path
    FROM movies
    WHERE budget > 0
    ORDER BY budget DESC NULLS LAST
    LIMIT 10;
  `;

  const { rows } = await db.query(sql);
  return rows;
};

exports.getActors = async (search = '') => {
  const sql = `
    SELECT DISTINCT
      p.person_id,
      p.person_name AS name,
      p.profile_path
    FROM cast_members cm
    JOIN people p ON p.person_id = cm.person_id
    WHERE p.person_name ILIKE $1
    ORDER BY p.person_name ASC
    LIMIT 25;
  `;

  const { rows } = await db.query(sql, [`%${search}%`]);
  return rows;
};

exports.getMoviesByActor = async (name) => {
  const sql = `
    SELECT DISTINCT
      m.movie_id,
      m.title,
      m.release_year,
      m.poster_path,
      m.vote_average
    FROM cast_members cm
    JOIN people p ON p.person_id = cm.person_id
    JOIN movies m ON m.movie_id = cm.movie_id
    WHERE p.person_name ILIKE $1
    ORDER BY m.release_year DESC NULLS LAST, m.title ASC;
  `;

  const { rows } = await db.query(sql, [`%${name}%`]);
  return rows;
};

exports.getDirectors = async (search = '') => {
  const sql = `
    SELECT DISTINCT
      p.person_id,
      p.person_name AS name,
      p.profile_path
    FROM directors d
    JOIN people p ON p.person_id = d.person_id
    WHERE p.person_name ILIKE $1
    ORDER BY p.person_name ASC
    LIMIT 25;
  `;

  const { rows } = await db.query(sql, [`%${search}%`]);
  return rows;
};

exports.getMoviesByDirector = async (name) => {
  const sql = `
    SELECT DISTINCT
      m.movie_id,
      m.title,
      m.release_year,
      m.poster_path,
      m.vote_average
    FROM directors d
    JOIN people p ON p.person_id = d.person_id
    JOIN movies m ON m.movie_id = d.movie_id
    WHERE p.person_name ILIKE $1
    ORDER BY m.release_year DESC NULLS LAST, m.title ASC;
  `;

  const { rows } = await db.query(sql, [`%${name}%`]);
  return rows;
};