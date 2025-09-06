const pkg = require('pg');
const { Pool } = pkg;

const pool = new Pool({
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

pool.on('connect', () => {
    console.log('Connected to the database');
});

module.exports = pool;