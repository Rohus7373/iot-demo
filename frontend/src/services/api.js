export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

async function pedir(ruta) {
  const res = await fetch(`${API_URL}${ruta}`)
  if (!res.ok) throw new Error(`Error ${res.status} al consultar ${ruta}`)
  return res.json()
}

export const obtenerPanel = () => pedir('/api/panel')
export const obtenerHistorial = (id) => pedir(`/api/panel/${id}/historial`)