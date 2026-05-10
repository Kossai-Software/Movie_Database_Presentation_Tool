CREATE OR REPLACE FUNCTION search_movies(
    q TEXT DEFAULT NULL,
    min_rating NUMERIC DEFAULT NULL,
    year_from INTEGER DEFAULT NULL,
    year_to INTEGER DEFAULT NULL,
    language_code TEXT DEFAULT NULL
)
RETURNS TABLE (
    movie_id INTEGER,
    title VARCHAR,
    release_year INTEGER,
    vote_average NUMERIC,
    original_language VARCHAR
)
AS $$
BEGIN
    RETURN QUERY
    SELECT m.movie_id, m.title, m.release_year, m.vote_average, m.original_language
    FROM movies m
    WHERE (q IS NULL OR m.title ILIKE '%' || q || '%' OR COALESCE(m.overview,'') ILIKE '%' || q || '%')
      AND (min_rating IS NULL OR m.vote_average >= min_rating)
      AND (year_from IS NULL OR m.release_year >= year_from)
      AND (year_to IS NULL OR m.release_year <= year_to)
      AND (language_code IS NULL OR m.original_language = language_code)
    ORDER BY m.popularity DESC;
END;
$$ LANGUAGE plpgsql;
