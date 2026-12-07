import express from 'express'
import EstadosService from '../services/estados.js'

const router = express.Router()
const estados = new EstadosService()

router.get('/', async (req, res) => {
  try {
    res.json(await estados.obtenerPanel())
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id/historial', async (req, res) => {
  try {
    res.json(await estados.obtenerHistorialTemperatura(req.params.id))
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router