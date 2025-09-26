const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL || 'postgres://app:app@localhost:5432/app';

const pool = new Pool({ connectionString });

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

module.exports = { pool, init };


