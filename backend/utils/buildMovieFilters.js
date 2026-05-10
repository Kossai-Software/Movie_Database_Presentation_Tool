module.exports = (query) => {
  const page = query.page ? Number(query.page) : 1;
  const limit = query.limit ? Number(query.limit) : 20;

  return {
    search: query.search?.trim() || '',
    genre: query.genre?.trim() || '',
    director: query.director?.trim() || '',
    actor: query.actor?.trim() || '',
    yearFrom: query.yearFrom ? Number(query.yearFrom) : null,
    yearTo: query.yearTo ? Number(query.yearTo) : null,
    minRating: query.minRating ? Number(query.minRating) : null,
    language: query.language?.trim() || '',
    budgetFrom: query.budgetFrom ? Number(query.budgetFrom) : null,
    budgetTo: query.budgetTo ? Number(query.budgetTo) : null,
    revenueFrom: query.revenueFrom ? Number(query.revenueFrom) : null,
    revenueTo: query.revenueTo ? Number(query.revenueTo) : null,
    sort: query.sort || 'popularity',
    page,
    limit,
    offset: (page - 1) * limit
  };
};