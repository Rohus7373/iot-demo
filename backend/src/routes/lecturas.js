import express from 'express'
import EstadosService from '../services/estados.js'
import { evaluarReglas } from '../reglas/reglas.js'

const router = express.Router()
const estados = new EstadosService()

const TIPOS_SENSOR = ['TEMPERATURA', 'HUMEDAD']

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
  if (!sensor || !TIPOS_SENSOR.includes(sensor.tipo_dis) || !sensor.activo_dis) {
    return res.status(404).json({ mensaje: 'Sensor no encontrado o inactivo' })
  }

  if (sensor.tipo_dis === 'HUMEDAD' && (numero < 0 || numero > 100)) {
    return res.status(400).json({ mensaje: 'La humedad debe estar entre 0 y 100' })
  }

  const lectura = await estados.registrarLectura(sensor, numero, 'SENSOR')
  const io = req.app.get('io')
  io.emit('nuevaLectura', lectura)

  await evaluarReglas(
    {
      id_dispositivo: sensor.id_dispositivo,
      tipo: sensor.tipo_dis,
      nombre: sensor.nombre_dis,
      unidad: sensor.unidad_dis,
      valor: numero,
    },
    io
  )

  res.status(201).json(lectura)
})

export default router