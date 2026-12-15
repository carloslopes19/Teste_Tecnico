import { useMemo } from 'react'
import { Baby, Hourglass, Mars, Sigma, Users, Venus } from 'lucide-react'
import { useUsers } from '@/hooks/useUsers'
import { getUserStats } from '@/utils/stats'
import { getFullName } from '@/utils/format'
import { StatCard } from '@/components/StatCard/StatCard'
import styles from './Dashboard.module.css'
import { UsersTable } from '@/components/UsersTable/UsersTable'

export default function Dashboard() {
  const { data: users, isLoading, isError } = useUsers()

  const stats = useMemo(() => getUserStats(users ?? []), [users])

  if (isLoading) {
    return <p className={styles.message}>Carregando...</p>
  }

  if (isError) {
    return (
      <p className={styles.message}>
        Não foi possível carregar os dados. Tente novamente mais tarde.
      </p>
    )
  }

  const averageAge = stats.averageAge.toLocaleString('pt-BR', {
    maximumFractionDigits: 1,
  })

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Dashboard</h1>

      <section className={styles.grid} aria-label="Indicadores">
        <StatCard icon={Users} label="Total de usuários" value={stats.total} />
        <StatCard icon={Mars} label="Homens" value={stats.male} />
        <StatCard icon={Venus} label="Mulheres" value={stats.female} />
        <StatCard icon={Sigma} label="Média de idade" value={`${averageAge} anos`} />
        <StatCard
          icon={Hourglass}
          label="Usuário mais velho"
          value={stats.oldest ? getFullName(stats.oldest) : '-'}
          detail={stats.oldest ? `${stats.oldest.age} anos` : undefined}
        />
        <StatCard
          icon={Baby}
          label="Usuário mais novo"
          value={stats.youngest ? getFullName(stats.youngest) : '-'}
          detail={stats.youngest ? `${stats.youngest.age} anos` : undefined}
        />
      </section>
      <section className={styles.listSection}>
        <h2 className={styles.subtitle}>Funcionários</h2>
        <UsersTable users={users ?? []} />
      </section>
    </main>
  )
}