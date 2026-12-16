import { useMemo } from 'react'
import { Bar, Doughnut } from 'react-chartjs-2'
import type { ChartData, ChartOptions } from 'chart.js'
import type { User } from '@/types/user'
import { getAverageAgeByGender, getTopCompanies, getUserStats } from '@/utils/stats'
import { chartColors } from './chartSetup'
import { ChartCard } from './ChartCard'
import styles from './Charts.module.css'

interface UserChartsProps {
  users: User[]
}

function formatAge(age: number): string {
  return `${age.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} anos`
}

// Corta nomes longos no eixo; o nome completo aparece no tooltip.
function truncate(text: string, max = 22): string {
  return text.length > max ? `${text.slice(0, max)}…` : text
}

export function UserCharts({ users }: UserChartsProps) {
  const stats = useMemo(() => getUserStats(users), [users])
  const ageByGender = useMemo(() => getAverageAgeByGender(users), [users])
  const topCompanies = useMemo(() => getTopCompanies(users), [users])

  // --- Usuários por sexo (rosca) ---
  const genderData: ChartData<'doughnut'> = {
    labels: ['Masculino', 'Feminino'],
    datasets: [
      {
        data: [stats.male, stats.female],
        backgroundColor: [chartColors.blue, chartColors.green],
        borderWidth: 0,
      },
    ],
  }

  const genderOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: { position: 'bottom' },
    },
  }

  // --- Média de idade por sexo (barras) ---
  const ageData: ChartData<'bar'> = {
    labels: ['Masculino', 'Feminino'],
    datasets: [
      {
        label: 'Média de idade',
        data: [ageByGender.male, ageByGender.female],
        backgroundColor: [chartColors.blue, chartColors.green],
        borderRadius: 6,
        maxBarThickness: 80,
      },
    ],
  }

  const ageOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, grid: { color: chartColors.border } },
      x: { grid: { display: false } },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: { label: (context) => formatAge(context.parsed.y ?? 0) },
      },
    },
  }

  // --- Usuários por empresa (barras horizontais, top 10) ---
  const companyData: ChartData<'bar'> = {
    labels: topCompanies.map((item) => item.company),
    datasets: [
      {
        label: 'Funcionários',
        data: topCompanies.map((item) => item.count),
        backgroundColor: chartColors.blue,
        borderRadius: 4,
      },
    ],
  }

  const companyOptions: ChartOptions<'bar'> = {
    indexAxis: 'y', // deixa as barras na horizontal
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        beginAtZero: true,
        ticks: { precision: 0 }, // só números inteiros (não existe "2,5 funcionários")
        grid: { color: chartColors.border },
      },
      y: {
        grid: { display: false },
        ticks: {
          callback(value) {
            return truncate(this.getLabelForValue(Number(value)))
          },
        },
      },
    },
    plugins: {
      legend: { display: false },
    },
  }

  return (
    <div className={styles.grid}>
      <ChartCard title="Usuários por sexo">
        <Doughnut
          data={genderData}
          options={genderOptions}
          role="img"
          aria-label={`Usuários por sexo: ${stats.male} homens e ${stats.female} mulheres`}
        />
      </ChartCard>

      <ChartCard title="Média de idade por sexo">
        <Bar
          data={ageData}
          options={ageOptions}
          role="img"
          aria-label={`Média de idade: homens ${formatAge(ageByGender.male)}, mulheres ${formatAge(ageByGender.female)}`}
        />
      </ChartCard>

      <ChartCard title="Usuários por empresa (top 10)" height={380} className={styles.fullWidth}>
        <Bar
          data={companyData}
          options={companyOptions}
          role="img"
          aria-label={`Top 10 empresas por número de funcionários: ${topCompanies
            .map((item) => `${item.company}, ${item.count}`)
            .join('; ')}`}
        />
      </ChartCard>
    </div>
  )
}