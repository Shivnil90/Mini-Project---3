
const db = require('./config/db');

async function testConnection() {
    try {
        const connection = await db.getConnection();

        console.log('MySQL Connected Successfully!');

        const [rows] = await connection.query(
            'SELECT DATABASE() AS database_name'
        );

        console.log('Connected Database:', rows[0].database_name);

        connection.release();
        await db.end();
    } catch (error) {
        console.error('MySQL Connection Failed:', error.message);
        process.exitCode = 1;
        await db.end();
    }
}

testConnection();
