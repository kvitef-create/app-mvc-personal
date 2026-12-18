const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'admin_mvc',
    password: process.env.DB_PASSWORD || '123456',
    database: process.env.DB_NAME || 'bd_personal',
    port: process.env.DB_PORT || 3307
});

module.exports = pool;
