CREATE TABLE genres (
    genre_id SERIAL PRIMARY KEY,
    genre_name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE people (
    person_id SERIAL PRIMARY KEY,
    person_name VARCHAR(255) NOT NULL,
    profile_path TEXT
);

CREATE TABLE movies (
    movie_id INTEGER PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    overview TEXT,
    tagline TEXT,
    release_date DATE,
    release_year INTEGER,
    runtime INTEGER,
    budget BIGINT DEFAULT 0,
    revenue BIGINT DEFAULT 0,
    vote_average NUMERIC(3,1) DEFAULT 0,
    vote_count INTEGER DEFAULT 0,
    popularity NUMERIC(10,2) DEFAULT 0,
    poster_path TEXT,
    backdrop_path TEXT,
    status VARCHAR(100),
    original_language VARCHAR(10),
    imdb_id VARCHAR(20)
);

CREATE TABLE directors (
    movie_id INTEGER NOT NULL REFERENCES movies(movie_id) ON DELETE CASCADE,
    person_id INTEGER NOT NULL REFERENCES people(person_id) ON DELETE CASCADE,
    PRIMARY KEY (movie_id, person_id)
);

CREATE TABLE cast_members (
    movie_id INTEGER NOT NULL REFERENCES movies(movie_id) ON DELETE CASCADE,
    person_id INTEGER NOT NULL REFERENCES people(person_id) ON DELETE CASCADE,
    character_name TEXT,
    cast_order INTEGER,
    PRIMARY KEY (movie_id, person_id, cast_order)
);

CREATE TABLE movie_genres (
    movie_id INTEGER NOT NULL REFERENCES movies(movie_id) ON DELETE CASCADE,
    genre_id INTEGER NOT NULL REFERENCES genres(genre_id) ON DELETE CASCADE,
    PRIMARY KEY (movie_id, genre_id)
);

CREATE TABLE production_companies (
    company_id SERIAL PRIMARY KEY,
    company_name VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE movie_production_companies (
    movie_id INTEGER NOT NULL REFERENCES movies(movie_id) ON DELETE CASCADE,
    company_id INTEGER NOT NULL REFERENCES production_companies(company_id) ON DELETE CASCADE,
    PRIMARY KEY (movie_id, company_id)
);
