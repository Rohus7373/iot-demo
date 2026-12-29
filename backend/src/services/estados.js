import pool from '../config/db.js'

const TIPO_EVENTO = {
  TEMPERATURA: 'LECTURA_TEMP',
  HUMEDAD: 'LECTURA_HUM',
}

const BASE = "SELECT d.id_dispositivo, d.codigo_dis, d.nombre_dis, d.tipo_dis, d.unidad_dis,d.ubicacion_dis, d.activo_dis, e.valor_est, e.conectado_est, e.actualizado_en_est FROM dispositivos d LEFT JOIN estados e ON e.id_dispositivo = d.id_dispositivo"

export default class EstadosService {
  async listar(where = '', params = []) {
    const [filas] = await pool.query(`${BASE} ${where} ORDER BY d.id_dispositivo`, params)
    return filas
  }

  obtenerPanel() {
    return this.listar()
  }

  async obtenerDispositivoConEstado(id) {
    const [dispositivo] = await this.listar("WHERE d.id_dispositivo = ?", [id])
    return dispositivo ?? null
  }

  async obtenerPorCodigo(codigo) {
    const [dispositivo] = await this.listar("WHERE d.codigo_dis = ?", [codigo])
    return dispositivo ?? null
  }

  obtenerSensoresActivos() {
    return this.listar("WHERE d.tipo_dis IN ('TEMPERATURA', 'HUMEDAD') AND d.activo_dis = 1")
  }

  async obtenerHistorial(id, limite = 20) {
    const [filas] = await pool.query("SELECT valor_num_eve AS valor, registrado_en_eve AS fecha FROM eventos WHERE id_dispositivo = ? AND tipo_eve IN ('LECTURA_TEMP', 'LECTURA_HUM') ORDER BY id_evento DESC LIMIT ?",
      [id, limite]
    )
    return filas.reverse().map((f) => ({ fecha: f.fecha, valor: Number(f.valor) }))
  }

  async guardarEstado(id, valor) {
    await pool.query("INSERT INTO estados (id_dispositivo, valor_est, conectado_est) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE valor_est = VALUES(valor_est), conectado_est = 1",
      [id, valor]
    )
  }

  async registrarEvento({ id_dispositivo, tipo, previo = null, nuevo, numero = null, origen, sesion = null }) {
    await pool.query("INSERT INTO eventos (id_dispositivo, tipo_eve, valor_previo_eve, valor_nuevo_eve, valor_num_eve, origen_eve, id_sesion_eve) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [id_dispositivo, tipo, previo, nuevo, numero, origen, sesion]
    )
  }

  async registrarLectura(sensor, valor, origen) {
    await this.guardarEstado(sensor.id_dispositivo, String(valor))
    await this.registrarEvento({
      id_dispositivo: sensor.id_dispositivo,
      tipo: TIPO_EVENTO[sensor.tipo_dis],
      previo: sensor.valor_est,
      nuevo: String(valor),
      numero: valor,
      origen,
    })
    return { id_dispositivo: sensor.id_dispositivo, valor, fecha: new Date().toISOString() }
  }
}