import EstadosService from '../services/estados.js'

const estados = new EstadosService()
const TEMP_MIN = 18
const TEMP_MAX = 30

export function iniciarSimulador(io, intervaloMs = 5000) {
  let ejecutando = false

  setInterval(async () => {
    if (ejecutando) return 
    ejecutando = true

    try {
      const sensores = await estados.obtenerSensoresActivos()

      for (const sensor of sensores) {
        const previo = parseFloat(sensor.valor_est) || 22
        const variacion = (Math.random() - 0.5) * 1.5
        const nueva = Math.min(TEMP_MAX, Math.max(TEMP_MIN, previo + variacion))
        const valor = Number(nueva.toFixed(1))

        const lectura = await estados.registrarLectura(sensor, valor, 'SIMULADOR')
        io.emit('nuevaLectura', lectura) 
      }
    } catch (error) {
      console.error('Error en el simulador:', error.message)
    } finally {
      ejecutando = false
    }
  }, intervaloMs)
}