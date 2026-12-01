import pool from './db.js'

async function probar() {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS resultado')
    console.log('¡Conexión exitosa a MySQL!', rows)

    const [tablas] = await pool.query('SHOW TABLES')
    console.log('Tablas en', process.env.DB_NAME, ':', tablas)
  } catch (error) {
    console.error('Error de conexión:', error.code, '-', error.message)
  } finally {
    await pool.end()
  }
}

probar()