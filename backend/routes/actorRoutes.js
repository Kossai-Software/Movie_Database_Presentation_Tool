const express = require('express');
const actorController = require('../controllers/actorController');

const router = express.Router();

router.get('/', actorController.getActors);
router.get('/:name/movies', actorController.getActorMovies);

module.exports = router;