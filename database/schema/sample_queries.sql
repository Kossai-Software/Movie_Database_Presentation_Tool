-- Top rated movies with enough votes
SELECT title, vote_average, vote_count
FROM movies
WHERE vote_count >= 500
ORDER BY vote_average DESC, vote_count DESC
LIMIT 10;

-- Highest revenue films
SELECT title, revenue
FROM movies
WHERE revenue > 0
ORDER BY revenue DESC
LIMIT 10;

-- Movies by director name
SELECT m.movie_id, m.title, m.release_year
FROM movies m
JOIN directors d ON d.movie_id = m.movie_id
JOIN people p ON p.person_id = d.person_id
WHERE p.person_name ILIKE '%Christopher Nolan%'
ORDER BY m.release_year DESC;

-- Movies by actor name
SELECT DISTINCT m.movie_id, m.title, m.release_year
FROM movies m
JOIN cast_members cm ON cm.movie_id = m.movie_id
JOIN people p ON p.person_id = cm.person_id
WHERE p.person_name ILIKE '%Tom Hanks%'
ORDER BY m.release_year DESC;
