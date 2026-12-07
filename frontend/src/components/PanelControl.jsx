import { Badge, Card, Grid, Metric, Text } from './ui.jsx'
import GraficoTemperatura from './GraficoTemperatura.jsx'
import usePanel from '../hooks/usePanel.js'

export default function PanelControl() {
  const { dispositivos, historial, cargando, error, conectado, controlarLuz } = usePanel()

  if (cargando) return <p className="text-gray-500">Cargando panel...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const luces = dispositivos.filter((d) => d.tipo_dis === 'LUZ')
  const sensores = dispositivos.filter((d) => d.tipo_dis === 'TEMPERATURA')
  const emergencias = dispositivos.filter((d) => d.tipo_dis === 'EMERGENCIA')

  const lucesEncendidas = luces.filter((l) => l.valor_est === 'ENCENDIDA').length
  const temperaturas = sensores.map((s) => parseFloat(s.valor_est)).filter((n) => !Number.isNaN(n))
  const promedio = temperaturas.length
    ? (temperaturas.reduce((a, b) => a + b, 0) / temperaturas.length).toFixed(1)
    : '—'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Panel de control</h1>
        <Badge color={conectado ? 'green' : 'red'}>{conectado ? 'En vivo' : 'Sin conexión'}</Badge>
      </div>

      <Grid>
        <Card>
          <Text>Total dispositivos</Text>
          <Metric>{dispositivos.length}</Metric>
        </Card>
        <Card>
          <Text>Luces encendidas</Text>
          <Metric>
            {lucesEncendidas} / {luces.length}
          </Metric>
        </Card>
        <Card>
          <Text>Temperatura promedio</Text>
          <Metric>{promedio} °C</Metric>
        </Card>
      </Grid>

      <Grid>
        {luces.map((luz) => {
          const encendida = luz.valor_est === 'ENCENDIDA'
          return (
            <Card key={luz.id_dispositivo}>
              <Text>{luz.nombre_dis}</Text>
              <div className="mt-3 flex items-center justify-between">
                <Badge color={encendida ? 'green' : 'gray'}>{encendida ? 'Encendida' : 'Apagada'}</Badge>
                <button
                  type="button"
                  disabled={!conectado}
                  onClick={() => controlarLuz(luz.id_dispositivo, !encendida)}
                  className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-40"
                >
                  {encendida ? 'Apagar' : 'Encender'}
                </button>
              </div>
            </Card>
          )
        })}

        {emergencias.map((e) => (
          <Card key={e.id_dispositivo}>
            <Text>{e.nombre_dis}</Text>
            <div className="mt-3">
              <Badge color={e.valor_est === 'NORMAL' ? 'green' : 'red'}>
                {e.valor_est === 'NORMAL' ? 'Normal' : 'Alerta'}
              </Badge>
            </div>
          </Card>
        ))}
      </Grid>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {sensores.map((s) => (
          <Card key={s.id_dispositivo}>
            <Text>{s.nombre_dis}</Text>
            <Metric>
              {s.valor_est} {s.unidad_dis ?? '°C'}
            </Metric>
            <div className="mt-4">
              <GraficoTemperatura unidad={s.unidad_dis ?? '°C'} datos={historial[s.id_dispositivo]} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}