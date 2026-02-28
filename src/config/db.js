// Load env variables
require('dotenv').config();

// PG module import
const { Pool } = require('pg');

// DB pool create
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Test connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error('DB connection error:', err);
  }
  console.log('DB connected successfully!');
  release();
});

module.exports = pool;