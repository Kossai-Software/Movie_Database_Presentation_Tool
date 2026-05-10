const movieModel = require('../models/movieModel');

exports.getDirectors = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const directors = await movieModel.getDirectors(search);

    return res.status(200).json({
      success: true,
      count: directors.length,
      results: directors
    });
  } catch (error) {
    return next(error);
  }
};

exports.getDirectorMovies = async (req, res, next) => {
  try {
    const directorName = decodeURIComponent(req.params.name);
    const movies = await movieModel.getMoviesByDirector(directorName);

    return res.status(200).json({
      success: true,
      director: directorName,
      count: movies.length,
      results: movies
    });
  } catch (error) {
    return next(error);
  }
};