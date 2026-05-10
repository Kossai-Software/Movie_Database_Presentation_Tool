const movieModel = require('../models/movieModel');

exports.getActors = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const actors = await movieModel.getActors(search);

    return res.status(200).json({
      success: true,
      count: actors.length,
      results: actors
    });
  } catch (error) {
    return next(error);
  }
};

exports.getActorMovies = async (req, res, next) => {
  try {
    const actorName = decodeURIComponent(req.params.name);
    const movies = await movieModel.getMoviesByActor(actorName);

    return res.status(200).json({
      success: true,
      actor: actorName,
      count: movies.length,
      results: movies
    });
  } catch (error) {
    return next(error);
  }
};