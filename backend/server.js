require('dotenv').config();

const app = require('./app');
const { pool } = require('./config/db');

const PORT = process.env.PORT || 3333;

async function startServer() {
  try {
    await pool.query('SELECT NOW()');

    app.listen(PORT, () => {
      console.log(`CineVault backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();