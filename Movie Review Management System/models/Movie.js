
const db = require('../config/db');

class Movie {

    // CREATE: Insert a movie review
    static async create(movie) {
        const sql = `
            INSERT INTO movies
            (nyt_id, headline, author, abstract, snippet,
             publication_date, section_name, article_type, review_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            movie.nyt_id,
            movie.headline,
            movie.author,
            movie.abstract,
            movie.snippet,
            movie.publication_date,
            movie.section_name,
            movie.article_type,
            movie.review_url
        ];

        const [result] = await db.execute(sql, values);
        return result;
    }

    // READ: Retrieve all movie reviews
    static async findAll() {
        const [rows] = await db.execute(
            'SELECT * FROM movies ORDER BY id DESC'
        );
        return rows;
    }

    // READ: Retrieve one movie review by ID
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM movies WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // UPDATE: Modify a movie review
    static async update(id, movie) {
        const sql = `
            UPDATE movies
            SET headline = ?, author = ?, abstract = ?,
                snippet = ?, publication_date = ?,
                section_name = ?, article_type = ?, review_url = ?
            WHERE id = ?
        `;

        const values = [
            movie.headline,
            movie.author,
            movie.abstract,
            movie.snippet,
            movie.publication_date,
            movie.section_name,
            movie.article_type,
            movie.review_url,
            id
        ];

        const [result] = await db.execute(sql, values);
        return result;
    }

    // DELETE: Remove a movie review
    static async delete(id) {
        const [result] = await db.execute(
            'DELETE FROM movies WHERE id = ?',
            [id]
        );
        return result;
    }
}

module.exports = Movie;
