TRUNCATE TABLE movie_production_companies RESTART IDENTITY CASCADE;
TRUNCATE TABLE production_companies RESTART IDENTITY CASCADE;
TRUNCATE TABLE directors RESTART IDENTITY CASCADE;
TRUNCATE TABLE cast_members RESTART IDENTITY CASCADE;
TRUNCATE TABLE movie_genres RESTART IDENTITY CASCADE;
TRUNCATE TABLE people RESTART IDENTITY CASCADE;
TRUNCATE TABLE genres RESTART IDENTITY CASCADE;
TRUNCATE TABLE movies RESTART IDENTITY CASCADE;

\copy movies(movie_id, title, overview, tagline, release_date, release_year, runtime, budget, revenue, vote_average, vote_count, popularity, poster_path, backdrop_path, status, original_language, imdb_id) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_movies.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy genres(genre_id, genre_name) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_genres.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy people(person_id, person_name, profile_path) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_people.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy movie_genres(movie_id, genre_id) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_movie_genres.csv'
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy cast_members(movie_id, person_id, character_name, cast_order) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_movie_cast.csv'
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy directors(movie_id, person_id) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_directors.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy production_companies(company_id, company_name) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_production_companies.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');

\copy movie_production_companies(movie_id, company_id) 
FROM 'C:/Users/Kossa/OneDrive - MMU/2nd semester/Thematic Project/cinevault-fullstack/database/cleaned_data/cleaned_movie_production_companies.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');