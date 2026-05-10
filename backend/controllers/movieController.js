const movieService = require('../services/movieService');
const formatResponse = require('../utils/formatResponse');

exports.getMovies = async (req, res, next) => {
  try {
    const data = await movieService.getMovies(req.query);

    return res.status(200).json(
      formatResponse({
        results: data.results,
        page: data.page,
        limit: data.limit,
        total: data.total
      })
    );
  } catch (error) {
    return next(error);
  }
};

exports.getMovieById = async (req, res, next) => {
  try {
    const movieId = Number(req.params.id);

    if (Number.isNaN(movieId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movie ID'
      });
    }

    const movie = await movieService.getMovieById(movieId);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }

    return res.status(200).json({
      success: true,
      result: movie
    });
  } catch (error) {
    return next(error);
  }
};

exports.getAnalytics = async (_req, res, next) => {
  try {
    const analytics = await movieService.getAnalytics();

    return res.status(200).json({
      success: true,
      ...analytics
    });
  } catch (error) {
    return next(error);
  }
};