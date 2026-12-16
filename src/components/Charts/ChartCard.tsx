import type { ReactNode } from 'react'
import styles from './Charts.module.css'

interface ChartCardProps {
  title: string
  height?: number
  className?: string
  children: ReactNode
}

export function ChartCard({ title, height = 280, className, children }: ChartCardProps) {
  return (
    <section className={`${styles.card} ${className ?? ''}`}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.chartArea} style={{ height }}>
        {children}
      </div>
    </section>
  )
}