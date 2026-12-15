require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function seedAdmin() {
  const usuario = process.env.SEED_ADMIN_USER || 'admin';
  const passwordPlano = process.env.SEED_ADMIN_PASSWORD || 'Admin123*';
  const nombre = process.env.SEED_ADMIN_NAME || 'Administrador del Sistema';

  try {
    const [filas] = await pool.query(
      'SELECT id FROM usuarios_sistema WHERE usuario = ? LIMIT 1',
      [usuario]
    );

    if (filas.length > 0) {
      console.log(`El usuario "${usuario}" ya existe en usuarios_sistema.`);
      return;
    }

    const passwordHash = await bcrypt.hash(passwordPlano, 10);
    await pool.query(
      `INSERT INTO usuarios_sistema (usuario, password_hash, nombre, rol, activo)
       VALUES (?, ?, ?, 'ADMINISTRADOR', 1)`,
      [usuario, passwordHash, nombre]
    );

    console.log(`Usuario administrador "${usuario}" creado correctamente.`);
  } catch (error) {
    console.error('Error al crear usuario administrador:', error.message);
  } finally {
    await pool.end();
  }
}

seedAdmin();