-- Run this after creating the staging tables in schema/staging_schema.sql
-- Update the absolute paths to match your machine.

\copy staging_movies_metadata FROM 'database/raw_data/movies_metadata.csv' WITH (FORMAT csv, HEADER true, QUOTE '"', ESCAPE '"');
\copy staging_credits(cast_json, crew_json, movie_id, title) FROM 'database/raw_data/credits.csv' WITH (FORMAT csv, HEADER true, QUOTE '"', ESCAPE '"');
\copy staging_keywords(keywords_json, movie_id) FROM 'database/raw_data/keywords.csv' WITH (FORMAT csv, HEADER true, QUOTE '"', ESCAPE '"');
