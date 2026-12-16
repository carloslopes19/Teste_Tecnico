import { CircleAlert, RefreshCw, type LucideIcon } from 'lucide-react'
import styles from './ErrorState.module.css'

interface ErrorStateProps {
  title?: string
  message?: string
  icon?: LucideIcon
  onRetry?: () => void
  isRetrying?: boolean
}

export function ErrorState({
  title = 'Não foi possível carregar os dados.',
  message = 'Tente novamente mais tarde.',
  icon: Icon = CircleAlert,
  onRetry,
  isRetrying = false,
}: ErrorStateProps) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.icon}>
        <Icon size={32} aria-hidden />
      </div>

      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>

      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry} disabled={isRetrying}>
          <RefreshCw size={16} aria-hidden className={isRetrying ? styles.spinning : undefined} />
          {isRetrying ? 'Tentando...' : 'Tentar novamente'}
        </button>
      )}
    </div>
  )
}