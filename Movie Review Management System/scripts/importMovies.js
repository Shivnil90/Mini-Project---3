
const Movie = require('../models/Movie');
const { fetchMovieReviews } = require('../services/apiService');
const db = require('../config/db');

async function importMovies() {
    try {
        console.log('Fetching movie reviews from NYT API...');

        const reviews = await fetchMovieReviews();

        console.log(`Reviews available for import: ${reviews.length}`);

        let imported = 0;
        let skipped = 0;

        for (const article of reviews) {

            // Skip records without essential information
            if (!article._id || !article.headline?.main) {
                skipped++;
                continue;
            }

            const movie = {
                nyt_id: article._id,
                headline: article.headline.main,
                author: article.byline?.original || null,
                abstract: article.abstract || null,
                snippet: article.snippet || null,
                publication_date: article.pub_date
                    ? new Date(article.pub_date)
                        .toISOString()
                        .slice(0, 19)
                        .replace('T', ' ')
                    : null,
                section_name: article.section_name || null,
                article_type: article.type_of_material || null,
                review_url: article.web_url || null
            };

            try {
                await Movie.create(movie);
                imported++;
            } catch (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    skipped++;
                } else {
                    throw error;
                }
            }
        }

        console.log('--------------------------------');
        console.log('IMPORT COMPLETED');
        console.log('Successfully imported:', imported);
        console.log('Skipped records:', skipped);
        console.log('--------------------------------');

    } catch (error) {
        console.error('Import failed:', error.message);

    } finally {
        await db.end();
    }
}

importMovies();
