const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const { Pool } = require('pg');

const isProduction = Boolean(process.env.DATABASE_URL);

const pool = isProduction
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    });

pool.query('SELECT NOW()')
  .then(() =>
    console.log(
      isProduction
        ? 'PostgreSQL Connected successfully to Supabase Cloud!'
        : `PostgreSQL Connected successfully to local "${process.env.DB_NAME}"`
    )
  )
  .catch((err) => console.error('PostgreSQL Connection Error:', err.message));

module.exports = pool;
