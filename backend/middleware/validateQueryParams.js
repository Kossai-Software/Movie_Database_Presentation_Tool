module.exports = (req, _res, next) => {
  try {
    const allowedSorts = [
      'popularity',
      'rating',
      'year_desc',
      'year_asc',
      'revenue',
      'budget',
      'title'
    ];

    if (req.query.sort && !allowedSorts.includes(req.query.sort)) {
      const error = new Error(
        `Invalid sort parameter. Allowed values: ${allowedSorts.join(', ')}`
      );
      error.statusCode = 400;
      throw error;
    }

    const numericFields = [
      'page',
      'limit',
      'yearFrom',
      'yearTo',
      'minRating',
      'budgetFrom',
      'budgetTo',
      'revenueFrom',
      'revenueTo'
    ];

    for (const field of numericFields) {
      if (req.query[field] !== undefined && req.query[field] !== '') {
        const value = Number(req.query[field]);
        if (Number.isNaN(value)) {
          const error = new Error(`Invalid numeric query parameter: ${field}`);
          error.statusCode = 400;
          throw error;
        }
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};