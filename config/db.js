const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'admin_mvc',
    password: '123456',
    database: 'bd_personal',
    port: 3307
});

module.exports = pool;