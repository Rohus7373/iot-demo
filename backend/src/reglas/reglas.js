import ReglasService from '../services/reglas.js'
import EstadosService from '../services/estados.js'

const reglasService = new ReglasService()
const estados = new EstadosService()

const ENFRIAMIENTO_MS = 60_000

const CONDICIONES = {
  MAYOR_QUE: (valor, umbral) => valor > umbral,
  MENOR_QUE: (valor, umbral) => valor < umbral,
}

const ACCIONES = {
  ALERTA: async (regla, lectura, umbral, io) => {
    const unidad = lectura.unidad ? ` ${lectura.unidad}` : ''

    await estados.registrarEvento({
      id_dispositivo: lectura.id_dispositivo,
      tipo: 'EMERGENCIA',
      nuevo: regla.nombre_reg,
      numero: lectura.valor,
      origen: 'REGLA_AUTOMATICA',
    })

    io.emit('alerta', {
      regla: regla.nombre_reg,
      mensaje: `${regla.nombre_reg}: ${lectura.nombre} marca ${lectura.valor}${unidad} (umbral ${umbral}${unidad})`,
      id_dispositivo: lectura.id_dispositivo,
      valor: lectura.valor,
      fecha: new Date().toISOString(),
    })
  },
}

const ultimaAlerta = new Map()

export async function evaluarReglas(lectura, io) {
  try {
    const reglas = await reglasService.obtenerReglasActivas(lectura.tipo)

    for (const regla of reglas) {
      try {
        const cumple = CONDICIONES[regla.tipo_condicion_reg]
        const accion = ACCIONES[regla.accion_reg]
        const umbral = Number(regla.umbral_reg) 

        if (!cumple || !accion || !cumple(lectura.valor, umbral)) continue

        const clave = `${regla.id_regla}:${lectura.id_dispositivo}`
        const ahora = Date.now()
        if (ahora - (ultimaAlerta.get(clave) ?? 0) < ENFRIAMIENTO_MS) continue
        ultimaAlerta.set(clave, ahora)

        await accion(regla, lectura, umbral, io)
        console.log(`[REGLA] ${regla.nombre_reg}: ${lectura.valor}`)
      } catch (error) {
        console.error(`Error en la regla ${regla.nombre_reg}:`, error.message)
      }
    }
  } catch (error) {
    console.error('Error al evaluar reglas:', error.message)
  }
}