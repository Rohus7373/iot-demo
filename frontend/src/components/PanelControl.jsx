import { Badge, Card, Grid, Metric, Text } from './ui.jsx'
import GraficoLectura from './GraficoLectura.jsx'
import usePanel from '../hooks/usePanel.js'

const CONFIG_SENSOR = {
  TEMPERATURA: { etiqueta: 'Temperatura', unidad: '°C', color: 'rgb(75, 192, 192)', min: 15, max: 32 },
  HUMEDAD: { etiqueta: 'Humedad', unidad: '%', color: 'rgb(59, 130, 246)', min: 0, max: 100 },
}

function promediar(sensores) {
  const valores = sensores.map((s) => parseFloat(s.valor_est)).filter((n) => !Number.isNaN(n))
  if (!valores.length) return '—'
  return (valores.reduce((a, b) => a + b, 0) / valores.length).toFixed(1)
}

export default function PanelControl() {
  const { dispositivos, historial, cargando, error, conectado, controlarLuz, alertas, cerrarAlerta } = usePanel()

  if (cargando) return <p className="text-gray-500">Cargando panel...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const luces = dispositivos.filter((d) => d.tipo_dis === 'LUZ')
  const temperaturas = dispositivos.filter((d) => d.tipo_dis === 'TEMPERATURA')
  const humedades = dispositivos.filter((d) => d.tipo_dis === 'HUMEDAD')
  const emergencias = dispositivos.filter((d) => d.tipo_dis === 'EMERGENCIA')
  const sensores = [...temperaturas, ...humedades]

  const lucesEncendidas = luces.filter((l) => l.valor_est === 'ENCENDIDA').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Panel de control</h1>
        <Badge color={conectado ? 'green' : 'red'}>{conectado ? 'En vivo' : 'Sin conexión'}</Badge>
      </div>

      {alertas.length > 0 && (
        <div className="space-y-2">
          {alertas.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <span>
                <strong>Alerta:</strong> {a.mensaje}
              </span>
              <button type="button" onClick={() => cerrarAlerta(a.id)} className="font-medium hover:underline">
                Cerrar
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
          <Metric>{promediar(temperaturas)} °C</Metric>
        </Card>
        <Card>
          <Text>Humedad promedio</Text>
          <Metric>{promediar(humedades)} %</Metric>
        </Card>
      </div>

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
        {sensores.map((s) => {
          const config = CONFIG_SENSOR[s.tipo_dis]
          const unidad = s.unidad_dis ?? config.unidad
          return (
            <Card key={s.id_dispositivo}>
              <Text>{s.nombre_dis}</Text>
              <Metric>
                {s.valor_est} {unidad}
              </Metric>
              <div className="mt-4">
                <GraficoLectura
                  etiqueta={config.etiqueta}
                  unidad={unidad}
                  color={config.color}
                  min={config.min}
                  max={config.max}
                  datos={historial[s.id_dispositivo]}
                />
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}