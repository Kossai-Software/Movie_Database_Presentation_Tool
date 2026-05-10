DROP TABLE IF EXISTS staging_movies_metadata;
DROP TABLE IF EXISTS staging_credits;
DROP TABLE IF EXISTS staging_keywords;

CREATE TABLE staging_movies_metadata (
    adult TEXT,
    belongs_to_collection TEXT,
    budget TEXT,
    genres TEXT,
    homepage TEXT,
    id TEXT,
    imdb_id TEXT,
    original_language TEXT,
    original_title TEXT,
    overview TEXT,
    popularity TEXT,
    poster_path TEXT,
    production_companies TEXT,
    production_countries TEXT,
    release_date TEXT,
    revenue TEXT,
    runtime TEXT,
    spoken_languages TEXT,
    status TEXT,
    tagline TEXT,
    title TEXT,
    video TEXT,
    vote_average TEXT,
    vote_count TEXT
);

CREATE TABLE staging_credits (
    cast_json TEXT,
    crew_json TEXT,
    movie_id TEXT,
    title TEXT
);

CREATE TABLE staging_keywords (
    keywords_json TEXT,
    movie_id TEXT
);
