import { Skeleton } from '@/components/Skeleton/Skeleton'
import styles from './Dashboard.module.css'

export function DashboardSkeleton() {
  return (
    <main className={styles.page} aria-busy="true">
      <p className="sr-only" role="status">
        Carregando dados...
      </p>

      <Skeleton className={styles.title} width={180} height={32} />

      <div className={styles.grid}>
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} height={90} radius={12} />
        ))}
      </div>

      <div className={styles.listSection}>
        <Skeleton height={300} radius={12} />
      </div>

      <div className={`${styles.listSection} ${styles.skeletonRows}`}>
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} height={44} />
        ))}
      </div>
    </main>
  )
}