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

        await estados.guardarEstado(sensor.id_dispositivo, String(valor))
        await estados.registrarEvento({
          id_dispositivo: sensor.id_dispositivo,
          tipo: 'LECTURA_TEMP',
          previo: sensor.valor_est,
          nuevo: String(valor),
          numero: valor,
          origen: 'SIMULADOR',
        })

        io.emit('nuevaLectura', {
          id_dispositivo: sensor.id_dispositivo,
          valor,
          fecha: new Date().toISOString(),
        })
      }
    } catch (error) {
      console.error('Error en el simulador:', error.message)
    } finally {
      ejecutando = false
    }
  }, intervaloMs)
}