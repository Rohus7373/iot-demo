import { useCallback, useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { API_URL, obtenerHistorial, obtenerPanel } from '../services/api.js'

const MAX_PUNTOS = 20 

export default function usePanel() {
  const [dispositivos, setDispositivos] = useState([])
  const [historial, setHistorial] = useState({}) 
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [conectado, setConectado] = useState(false)
  const socketRef = useRef(null) 

  useEffect(() => {
    let cancelado = false 

    async function cargarDatos() {
      try {
        const lista = await obtenerPanel()
        const sensores = lista.filter((d) => d.tipo_dis === 'TEMPERATURA')
        const series = await Promise.all(sensores.map((s) => obtenerHistorial(s.id_dispositivo)))
        if (cancelado) return

        setDispositivos(lista)
        setHistorial(Object.fromEntries(sensores.map((s, i) => [s.id_dispositivo, series[i]])))
      } catch (err) {
        console.error(err)
        if (!cancelado) setError('No se pudo conectar con la API. ¿Está corriendo el backend en el puerto 3000?')
      } finally {
        if (!cancelado) setCargando(false)
      }
    }

    cargarDatos()

    const socket = io(API_URL)
    socketRef.current = socket

    const actualizarValor = (id, valor) =>
      setDispositivos((prev) =>
        prev.map((d) => (d.id_dispositivo === id ? { ...d, valor_est: String(valor), conectado_est: 1 } : d))
      )

    socket.on('connect', () => setConectado(true))
    socket.on('disconnect', () => setConectado(false))

    socket.on('nuevaLectura', ({ id_dispositivo, valor, fecha }) => {
      actualizarValor(id_dispositivo, valor)
      setHistorial((prev) => ({
        ...prev,
        [id_dispositivo]: [...(prev[id_dispositivo] ?? []), { fecha, valor }].slice(-MAX_PUNTOS),
      }))
    })

    socket.on('estadoActualizado', ({ id_dispositivo, valor_est }) => {
      actualizarValor(id_dispositivo, valor_est)
    })

    return () => {
      cancelado = true
      socket.disconnect()
    }
  }, [])

  const controlarLuz = useCallback((id_dispositivo, encendida) => {
    socketRef.current?.emit('controlLuz', { id_dispositivo, encendida })
  }, [])

  return { dispositivos, historial, cargando, error, conectado, controlarLuz }
}