// lib/db.js
// ─────────────────────────────────────────────────────────────────────────────
// MySQL connection pool using mysql2/promise.
// Works with local XAMPP and cloud MySQL (Railway, PlanetScale, Aiven…)
// Set DB_SSL=true in Vercel environment variables when using a cloud database.
// ─────────────────────────────────────────────────────────────────────────────

import mysql from 'mysql2/promise';

let pool;

function getPool() {
  if (!pool) {
    const useSSL = process.env.DB_SSL === 'true';

    pool = mysql.createPool({
      host:     process.env.DB_HOST     || 'localhost',
      port:     parseInt(process.env.DB_PORT || '3306', 10),
      user:     process.env.DB_USER     || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME     || 'smart_routine',
      waitForConnections: true,
      connectionLimit:    10,
      queueLimit:         0,
      // SSL required for most cloud MySQL providers (Railway, Aiven, etc.)
      ...(useSSL && {
        ssl: { rejectUnauthorized: false },
      }),
    });
  }
  return pool;
}

/**
 * Execute a parameterised query and return the rows.
 * @param {string} sql    — SQL with ? placeholders
 * @param {Array}  params — Values for the placeholders
 * @returns {Promise<Array>}
 */
export async function query(sql, params = []) {
  const connection = getPool();
  const [rows] = await connection.execute(sql, params);
  return rows;
}
