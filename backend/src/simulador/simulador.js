import EstadosService from '../services/estados.js'
import { evaluarReglas } from '../reglas/reglas.js'

const estados = new EstadosService()

const RANGOS = {
  TEMPERATURA: { min: 15, max: 35, paso: 1.5, inicial: 22 },
  HUMEDAD: { min: 10, max: 95, paso: 4, inicial: 50 },
}

export function iniciarSimulador(io, intervaloMs = 5000) {
  let ejecutando = false

  setInterval(async () => {
    if (ejecutando) return 
    ejecutando = true

    try {
      const sensores = await estados.obtenerSensoresActivos()

      for (const sensor of sensores) {
        const rango = RANGOS[sensor.tipo_dis]
        if (!rango) continue

        const previo = parseFloat(sensor.valor_est) || rango.inicial
        const variacion = (Math.random() - 0.5) * rango.paso
        const nueva = Math.min(rango.max, Math.max(rango.min, previo + variacion))
        const valor = Number(nueva.toFixed(1))
        const lectura = await estados.registrarLectura(sensor, valor, 'SIMULADOR')
        io.emit('nuevaLectura', lectura)

        await evaluarReglas(
          {
            id_dispositivo: sensor.id_dispositivo,
            tipo: sensor.tipo_dis,
            nombre: sensor.nombre_dis,
            unidad: sensor.unidad_dis,
            valor,
          },
          io
        )
      }
    } catch (error) {
      console.error('Error en el simulador:', error.message)
    } finally {
      ejecutando = false
    }
  }, intervaloMs)
}