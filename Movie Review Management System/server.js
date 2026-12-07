
const express = require('express');
require('dotenv').config();

const movieRoutes = require('./routes/movieRoutes');

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Middleware to parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Movie Review Management System API',
        status: 'Running successfully'
    });
});

// Movie API routes
app.use('/api/movies', movieRoutes);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;
