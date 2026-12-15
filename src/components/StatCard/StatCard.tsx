import type { LucideIcon } from 'lucide-react'
import styles from './StatCard.module.css'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  detail?: string
}

export function StatCard({ icon: Icon, label, value, detail }: StatCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        <Icon size={22} aria-hidden />
      </div>

      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <strong className={styles.value}>{value}</strong>
        {detail && <span className={styles.detail}>{detail}</span>}
      </div>
    </article>
  )
}