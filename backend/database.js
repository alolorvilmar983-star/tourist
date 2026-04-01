const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Use the promise-based wrapper
const promisePool = pool.promise();

async function initializeDatabase() {
    try {
        // LOCATION Table
        await promisePool.query(`CREATE TABLE IF NOT EXISTS LOCATION (
            location_id INT AUTO_INCREMENT PRIMARY KEY,
            country VARCHAR(255) NOT NULL,
            city VARCHAR(255) NOT NULL,
            address TEXT
        )`);

        // CATEGORY Table
        await promisePool.query(`CREATE TABLE IF NOT EXISTS CATEGORY (
            category_id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL UNIQUE
        )`);

        // USER Table
        await promisePool.query(`CREATE TABLE IF NOT EXISTS USER (
            user_id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) DEFAULT 'user'
        )`);

        // TOURIST_SPOT Table
        await promisePool.query(`CREATE TABLE IF NOT EXISTS TOURIST_SPOT (
            spot_id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT,
            location_id INT,
            category_id INT,
            created_by INT,
            image_url TEXT,
            FOREIGN KEY (location_id) REFERENCES LOCATION(location_id),
            FOREIGN KEY (category_id) REFERENCES CATEGORY(category_id),
            FOREIGN KEY (created_by) REFERENCES USER(user_id)
        )`);

        // Seed initial data
        const [categories] = await promisePool.query("SELECT COUNT(*) AS count FROM CATEGORY");
        if (categories[0].count === 0) {
            const initialCategories = [['Nature'], ['Culture'], ['Shopping'], ['Adventure'], ['Beach']];
            await promisePool.query("INSERT INTO CATEGORY (name) VALUES ?", [initialCategories]);
        }

        const [users] = await promisePool.query("SELECT COUNT(*) AS count FROM USER");
        if (users[0].count === 0) {
            await promisePool.query("INSERT INTO USER (name, email, password, role) VALUES ('Admin', 'admin@example.com', 'admin123', 'admin')");
        }

        console.log("Database initialized successfully");
    } catch (error) {
        console.error("Error initializing database:", error);
    }
}

// Call initialization
initializeDatabase();

module.exports = promisePool;
