import { useMemo, useRef } from 'react'
import { Baby, Hourglass, Mars, Sigma, Users, Venus } from 'lucide-react'
import { useUsers } from '@/hooks/useUsers'
import { getUserStats } from '@/utils/stats'
import { getFullName } from '@/utils/format'
import { StatCard } from '@/components/StatCard/StatCard'
import styles from './Dashboard.module.css'
import { UsersTable } from '@/components/UsersTable/UsersTable'
import { useUserFilters } from '@/hooks/useUserFilters'
import { filterUsers, getUniqueValues } from '@/utils/filterUsers'
import { UserFilters } from '@/components/UsersFilter/UsersFilter'
import { UserCharts } from '@/components/Charts/UserCharts'
import { ErrorState } from '@/components/ErrorState/ErrorState'
import { DashboardSkeleton } from './DashboardSkeleton'
import { useNavigate } from 'react-router'
import { LogOut } from 'lucide-react'
import { Pagination } from '@/components/Pagination/Pagination'
import { paginate } from '@/utils/paginate'
import type { UserFilters as Filters } from '@/types/filters'

export default function Dashboard() {

  const navigate = useNavigate()

  const { data: users, isLoading, isError, refetch, isFetching } = useUsers()

  const stats = useMemo(() => getUserStats(users ?? []), [users])  

  const { filters, setFilters, clearFilters } = useUserFilters()

  const filteredUsers = useMemo(() => filterUsers(users ?? [], filters), [users, filters])

  const companies = useMemo(
    () => getUniqueValues(users ?? [], (user) => user.company.name),
    [users],
  )
  const states = useMemo(
    () => getUniqueValues(users ?? [], (user) => user.address.state),
    [users],
  )

const listRef = useRef<HTMLElement>(null)

  const pagination = useMemo(
    () => paginate(filteredUsers, filters.page),
    [filteredUsers, filters.page],
  )

  // Qualquer mudança de filtro volta para a página 1
  function handleFilterChange(changes: Partial<Filters>) {
    setFilters({ ...changes, page: null })
  }

  // Troca de página e rola até o topo da tabela
  function handlePageChange(page: number) {
    setFilters({ page })
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (isLoading) {
    return <DashboardSkeleton />
  }
  
 if (isError) {
    return (
      <main className={styles.page}>
        <ErrorState onRetry={() => refetch()} isRetrying={isFetching} />
      </main>
    )
  }

  const averageAge = stats.averageAge.toLocaleString('pt-BR', {
    maximumFractionDigits: 1,
  })

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <button type="button" className={styles.logoutButton} onClick={() => navigate('/')}>
          <LogOut size={16} aria-hidden />
          Sair
        </button>
      </header>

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
        <h2 className={styles.subtitle}>Estatísticas</h2>
        <UserCharts users={users ?? []} />
      </section>
 <section className={styles.listSection} ref={listRef}>
        <h2 className={styles.subtitle}>Funcionários</h2>

        <UserFilters
          filters={filters}
          onChange={handleFilterChange}
          onClear={clearFilters}
          companies={companies}
          states={states}
        />

        <p className={styles.resultCount} aria-live="polite">
          {filteredUsers.length === 0
            ? 'Nenhum funcionário encontrado'
            : `Mostrando ${pagination.start}–${pagination.end} de ${filteredUsers.length} funcionários`}
        </p>

        <UsersTable users={pagination.items} />

        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={handlePageChange}
        />
      </section>
    </main>
  )
}