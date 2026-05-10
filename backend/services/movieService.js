const movieModel = require('../models/movieModel');
const buildMovieFilters = require('../utils/buildMovieFilters');

exports.getMovies = async (query) => {
  const filters = buildMovieFilters(query);

  const [results, total] = await Promise.all([
    movieModel.getMovies(filters),
    movieModel.countMovies(filters)
  ]);

  return {
    results,
    page: filters.page,
    limit: filters.limit,
    total
  };
};

exports.getMovieById = async (id) => {
  return movieModel.getMovieById(id);
};

exports.getAnalytics = async () => {
  const [topGenres, topRated, topRevenue, topBudget] = await Promise.all([
    movieModel.getTopGenres(),
    movieModel.getTopRatedMovies(),
    movieModel.getTopRevenueMovies(),
    movieModel.getTopBudgetMovies()
  ]);

  return {
    topGenres,
    topRated,
    topRevenue,
    topBudget
  };
};