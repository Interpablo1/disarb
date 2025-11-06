require('dotenv').config();
const pool = require('../config/db');

async function test() {
  try {
    const [rows] = await pool.execute('SELECT 1 + 1 AS result');
    console.log('DB connected, test query result:', rows[0]);
    process.exit(0);
  } catch (err) {
    console.error('DB connection test failed:', err.message || err);
    process.exit(1);
  }
}

test();
