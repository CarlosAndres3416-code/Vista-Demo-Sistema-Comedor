const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const pool = require('./config/db');

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      ok: true,
      db: 'conectada',
      sistema: 'Control de Acceso Comedor - Ciudad Olímpica',
    });
  } catch (error) {
    console.error('Error en healthcheck de BD:', error.message);
    res.status(500).json({
      ok: false,
      db: 'desconectada',
      error: 'No se pudo verificar la conexión con MySQL',
    });
  }
});


app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Recurso no encontrado' });
});

module.exports = app;