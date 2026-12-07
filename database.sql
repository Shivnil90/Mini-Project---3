CREATE DATABASE movie_review_db;
USE movie_review_db;

CREATE TABLE movies (
    id INT AUTO_INCREMENT PRIMARY KEY,

    nyt_id VARCHAR(150) NOT NULL UNIQUE,
    headline VARCHAR(500) NOT NULL,
    author VARCHAR(255),
    abstract TEXT,
    snippet TEXT,
    publication_date DATETIME,
    section_name VARCHAR(100),
    article_type VARCHAR(100),
    review_url VARCHAR(1000),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);



DESCRIBE movies;


SELECT COUNT(*) AS total_records
FROM movies;





SELECT COUNT(*) AS total_reviews
FROM movies;

SELECT
    id,
    headline,
    author,
    publication_date,
    section_name,
    article_type
FROM movies;





SELECT COUNT(*) AS total_reviews
FROM movies;

SELECT id, headline, author, section_name, article_type
FROM movies
ORDER BY id;