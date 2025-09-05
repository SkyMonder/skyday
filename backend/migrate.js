/**
 * Simple migration runner that executes init SQL.
 * Usage: node migrate.js
 */
const fs = require('fs');
const { Pool } = require('pg');
require('dotenv').config();

(async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL || 'postgresql://localhost/skyday' });
  const sql = fs.readFileSync(__dirname + '/migrations/init.sql', 'utf8');
  try {
    await pool.query(sql);
    console.log("Migration applied.");
  } catch (e) {
    console.error("Migration failed:", e);
  } finally {
    await pool.end();
  }
})();
