import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js'

// O Chart.js só inclui no bundle o que é registrado aqui (tree-shaking)
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

ChartJS.defaults.font.family =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
ChartJS.defaults.color = '#6b7280'

// O canvas não consegue ler variáveis CSS, então repetimos as cores do index.css aqui.
export const chartColors = {
  blue: '#2563eb',
  blueLight: '#dbeafe',
  green: '#16a34a',
  border: '#e5e7eb',
}