import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip)

const formatearHora = (fecha) =>
  new Date(fecha).toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

export default function GraficoTemperatura({ unidad = '°C', datos = [] }) {
  const data = {
    labels: datos.map((p) => formatearHora(p.fecha)), 
    datasets: [
      {
        label: `Temperatura (${unidad})`,
        data: datos.map((p) => p.valor), 
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
        tension: 0.3, 
      },
    ],
  }

  const options = {
    responsive: true,
    animation: false, 
    scales: { y: { suggestedMin: 15, suggestedMax: 32 } },
  }

  return <Line data={data} options={options} />
}