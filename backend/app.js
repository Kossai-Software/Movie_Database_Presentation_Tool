require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const movieRoutes = require('./routes/movieRoutes');
const actorRoutes = require('./routes/actorRoutes');
const directorRoutes = require('./routes/directorRoutes');

const notFoundHandler = require('./middleware/notFoundHandler');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'CineVault API is running'
  });
});

app.use('/api/movies', movieRoutes);
app.use('/api/actors', actorRoutes);
app.use('/api/directors', directorRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;