const express = require('express');
const controller = require('../controllers/directorController');

const router = express.Router();

router.get('/', controller.getDirectors);
router.get('/:name/movies', controller.getDirectorMovies);

module.exports = router;
