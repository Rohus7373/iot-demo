import pool from '../config/db.js'

export default class ReglasService {
  async obtenerReglasActivas() {
    const [filas] = await pool.query("SELECT id_regla, nombre_reg, tipo_condicion_reg, umbral_reg, accion_reg FROM reglas WHERE activa_reg = 1")
    return filas
  }
}