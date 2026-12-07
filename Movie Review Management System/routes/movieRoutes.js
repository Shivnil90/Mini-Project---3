
const express = require('express');
const router = express.Router();

const movieController = require('../controllers/movieController');

// CREATE: Add a new movie review
router.post('/', movieController.createMovie);

// READ: Get all movie reviews
router.get('/', movieController.getAllMovies);

// READ: Get a movie review by ID
router.get('/:id', movieController.getMovieById);

// UPDATE: Update a movie review
router.put('/:id', movieController.updateMovie);

// DELETE: Delete a movie review
router.delete('/:id', movieController.deleteMovie);

module.exports = router;
