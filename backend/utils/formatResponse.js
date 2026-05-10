module.exports = ({
  results,
  page = 1,
  limit = 20,
  total = results.length
}) => {
  return {
    success: true,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    count: results.length,
    results
  };
};