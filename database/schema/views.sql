CREATE OR REPLACE VIEW v_movie_details AS
SELECT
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
    m.imdb_id,
    COALESCE(string_agg(DISTINCT g.genre_name, ', '), '') AS genres,
    COALESCE(
        string_agg(DISTINCT p.person_name, ', ') FILTER (WHERE d.person_id IS NOT NULL),
        ''
    ) AS directors
FROM movies m
LEFT JOIN movie_genres mg ON mg.movie_id = m.movie_id
LEFT JOIN genres g ON g.genre_id = mg.genre_id
LEFT JOIN directors d ON d.movie_id = m.movie_id
LEFT JOIN people p ON p.person_id = d.person_id
GROUP BY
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
    m.imdb_id;