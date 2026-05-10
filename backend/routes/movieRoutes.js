const express = require('express');
const movieController = require('../controllers/movieController');
const validateQueryParams = require('../middleware/validateQueryParams');

const router = express.Router();

router.get('/analytics', movieController.getAnalytics);
router.get('/', validateQueryParams, movieController.getMovies);
router.get('/:id', movieController.getMovieById);

module.exports = router;