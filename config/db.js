const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const DB_NAME = process.env.DB_NAME2 ;
const DB_USER = process.env.DB_USER2 ;
const DB_PASS = process.env.DB_PASS2;
const DB_HOST = process.env.DB_HOST2;
const DB_PORT = process.env.DB_PORT2 ? parseInt(process.env.DB_PORT2, 10) : undefined;
const DB_SSL_CA_PATH = process.env.DB_SSL_CA_PATH || path.join(__dirname, 'ca.pem');

// Build pool options and include SSL CA if present
const poolOptions = {
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

if (DB_PORT) {
  poolOptions.port = DB_PORT;
}

// If an SSL CA file exists, attach it to the connection options so the client uses TLS
try {
  if (DB_SSL_CA_PATH && fs.existsSync(DB_SSL_CA_PATH)) {
    const ca = fs.readFileSync(DB_SSL_CA_PATH, 'utf8');
    poolOptions.ssl = { ca };
  }
} catch (err) {
  // If reading the cert fails, log and continue without ssl (connection may still fail).
  console.error('No se pudo leer el certificado SSL en', DB_SSL_CA_PATH, err.message);
}

const pool = mysql.createPool(poolOptions);

module.exports = pool;
