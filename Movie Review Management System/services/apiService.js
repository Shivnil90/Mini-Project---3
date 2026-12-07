const axios = require('axios');
require('dotenv').config();

const API_URL =
    'https://api.nytimes.com/svc/search/v2/articlesearch.json';

async function fetchMovieReviews() {
    try {
        const response = await axios.get(API_URL, {
            params: {
                'api-key': process.env.NYT_API_KEY,
                q: 'movie review',
                page: 0
            }
        });

        const articles = response.data.response.docs;

        const reviews = articles.filter(article =>
            article.section_name === 'Movies' &&
            article.type_of_material === 'Review'
        );

        console.log('Articles fetched:', articles.length);
        console.log('Movie reviews found:', reviews.length);

        return reviews;

    } catch (error) {
        console.error('API Error:', error.message);
        throw error;
    }
}

module.exports = { fetchMovieReviews };