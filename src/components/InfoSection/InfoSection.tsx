import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import styles from './InfoSection.module.css'

export interface InfoItem {
  label: string
  value: ReactNode
}

interface InfoSectionProps {
  title: string
  icon: LucideIcon
  items: InfoItem[]
}

export function InfoSection({ title, icon: Icon, items }: InfoSectionProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        <Icon size={18} aria-hidden />
        {title}
      </h2>

      <dl className={styles.list}>
        {items.map((item) => (
          <div key={item.label} className={styles.item}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}