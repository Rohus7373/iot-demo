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

export default function GraficoLectura({ etiqueta, unidad, color, min, max, datos = [] }) {
  const data = {
    labels: datos.map((p) => formatearHora(p.fecha)), 
    datasets: [
      {
        label: `${etiqueta} (${unidad})`,
        data: datos.map((p) => p.valor), 
        borderColor: color,
        backgroundColor: color,
        tension: 0.3, 
      },
    ],
  }

  const options = {
    responsive: true,
    animation: false,
    scales: { y: { suggestedMin: min, suggestedMax: max } },
  }

  return <Line data={data} options={options} />
}