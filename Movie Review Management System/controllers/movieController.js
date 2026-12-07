
const Movie = require('../models/Movie');

// CREATE: Add a new movie review
exports.createMovie = async (req, res) => {
    try {
        const result = await Movie.create(req.body);

        res.status(201).json({
            message: 'Movie review created successfully',
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error creating movie review',
            error: error.message
        });
    }
};

// READ: Get all movie reviews
exports.getAllMovies = async (req, res) => {
    try {
        const movies = await Movie.findAll();

        res.status(200).json({
            total: movies.length,
            data: movies
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving movie reviews',
            error: error.message
        });
    }
};

// READ: Get a movie review by ID
exports.getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({
                message: 'Movie review not found'
            });
        }

        res.status(200).json(movie);

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving movie review',
            error: error.message
        });
    }
};

// UPDATE: Update a movie review
exports.updateMovie = async (req, res) => {
    try {
        const result = await Movie.update(req.params.id, req.body);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Movie review not found'
            });
        }

        res.status(200).json({
            message: 'Movie review updated successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error updating movie review',
            error: error.message
        });
    }
};

// DELETE: Delete a movie review
exports.deleteMovie = async (req, res) => {
    try {
        const result = await Movie.delete(req.params.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Movie review not found'
            });
        }

        res.status(200).json({
            message: 'Movie review deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting movie review',
            error: error.message
        });
    }
};
