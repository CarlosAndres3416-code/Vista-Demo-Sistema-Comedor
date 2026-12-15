require('dotenv').config();
const app = require('./src/app');
const pool = require('./src/config/db');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    const conexion = await pool.getConnection();
    await conexion.ping();
    conexion.release();
    console.log('Conexión a MySQL (Comedor) verificada correctamente.');
  } catch (error) {
    console.warn(
      'Aviso: No se pudo conectar a MySQL al iniciar:',
      error.message || '(sin detalle)'
    );
    console.warn('El servidor iniciará en modo demostración sin base de datos.');
  }

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
}

iniciarServidor();