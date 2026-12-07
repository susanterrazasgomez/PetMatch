const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PUERTO,
  user: process.env.DB_USUARIO,
  password: process.env.DB_CONTRASENA,
  database: process.env.DB_NOMBRE,
});

pool.query('SELECT NOW()')
  .then(() => console.log('Conexión a PostgreSQL establecida'))
  .catch((error) => console.error('Error al conectar a PostgreSQL:', error.message));

module.exports = pool;