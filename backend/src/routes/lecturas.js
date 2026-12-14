import express from 'express'
import EstadosService from '../services/estados.js'

const router = express.Router()
const estados = new EstadosService()

router.post('/', async (req, res) => {
  const clave = process.env.API_KEY_DISPOSITIVOS
  if (!clave || req.get('x-api-key') !== clave) {
    return res.status(401).json({ mensaje: 'No autorizado' })
  }

  const { codigo_dis, valor } = req.body
  const numero = Number(valor)

  if (!codigo_dis || !Number.isFinite(numero)) {
    return res.status(400).json({ mensaje: 'codigo_dis y valor numérico son obligatorios' })
  }

  const sensor = await estados.obtenerPorCodigo(codigo_dis)
  if (!sensor || sensor.tipo_dis !== 'TEMPERATURA' || !sensor.activo_dis) {
    return res.status(404).json({ mensaje: 'Sensor no encontrado o inactivo' })
  }

  const lectura = await estados.registrarLectura(sensor, numero, 'SENSOR')
  req.app.get('io').emit('nuevaLectura', lectura)

  res.status(201).json(lectura)
})

export default router