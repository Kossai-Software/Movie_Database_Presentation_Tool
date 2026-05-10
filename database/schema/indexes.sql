CREATE INDEX idx_movies_title ON movies USING gin (to_tsvector('english', title));
CREATE INDEX idx_movies_release_year ON movies(release_year);
CREATE INDEX idx_movies_vote_average ON movies(vote_average DESC);
CREATE INDEX idx_movies_revenue ON movies(revenue DESC);
CREATE INDEX idx_movies_budget ON movies(budget DESC);
CREATE INDEX idx_movies_language ON movies(original_language);
CREATE INDEX idx_people_name ON people(person_name);
CREATE INDEX idx_cast_movie ON cast_members(movie_id);
CREATE INDEX idx_directors_movie ON directors(movie_id);
