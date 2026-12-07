import { randomUUID } from 'node:crypto'
import EstadosService from '../services/estados.js'

const estados = new EstadosService()

export function iniciarSockets(io) {
  io.on('connection', (socket) => {
    socket.data.idSesion = randomUUID() 
    console.log('Cliente conectado:', socket.id)

    socket.on('controlLuz', async ({ id_dispositivo, encendida }) => {
      try {
        const luz = await estados.obtenerDispositivoConEstado(id_dispositivo)
        if (!luz || luz.tipo_dis !== 'LUZ' || !luz.activo_dis) return

        const nuevo = encendida ? 'ENCENDIDA' : 'APAGADA'
        if (luz.valor_est === nuevo) return

        await estados.guardarEstado(id_dispositivo, nuevo)
        await estados.registrarEvento({
          id_dispositivo,
          tipo: 'CONTROL_LUZ',
          previo: luz.valor_est,
          nuevo,
          origen: 'USUARIO',
          sesion: socket.data.idSesion,
        })

        io.emit('estadoActualizado', { id_dispositivo, valor_est: nuevo })
      } catch (error) {
        console.error('Error al controlar la luz:', error.message)
      }
    })

    socket.on('disconnect', () => {
      console.log('Cliente desconectado:', socket.id)
    })
  })
}