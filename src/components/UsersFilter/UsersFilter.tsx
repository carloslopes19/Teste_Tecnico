import { ArrowDownWideNarrow, ArrowUpNarrowWide, FilterX, Search } from 'lucide-react'
import type { UserFilters as Filters } from '@/types/filters'
import styles from './UsersFilter.module.css'

interface UserFiltersProps {
  filters: Filters
  onChange: (changes: Partial<Filters>) => void
  onClear: () => void
  companies: string[]
  states: string[]
}

// '' (campo vazio) vira null (sem filtro)
function toNumberOrNull(value: string): number | null {
  return value === '' ? null : Number(value)
}

export function UserFilters({ filters, onChange, onClear, companies, states }: UserFiltersProps) {
  const hasActiveFilters =
    filters.q !== '' ||
    filters.gender !== null ||
    filters.minAge !== null ||
    filters.maxAge !== null ||
    filters.company !== '' ||
    filters.state !== ''

  return (
    <div className={styles.container}>
      <div className={styles.search}>
        <Search size={18} aria-hidden />
        <input
          type="search"
          aria-label="Pesquisar"
          placeholder="Pesquisar por nome, sobrenome, e-mail ou empresa"
          value={filters.q}
          onChange={(e) => onChange({ q: e.target.value })}
        />
      </div>

      <div className={styles.grid}>
        <label className={styles.field}>
          Sexo
          <select
            value={filters.gender ?? ''}
            onChange={(e) =>
              onChange({ gender: e.target.value === '' ? null : (e.target.value as Filters['gender']) })
            }
          >
            <option value="">Todos</option>
            <option value="male">Masculino</option>
            <option value="female">Feminino</option>
          </select>
        </label>

        <div className={styles.field}>
          <span id="age-range-label">Faixa de idade</span>
          <div className={styles.range} role="group" aria-labelledby="age-range-label">
            <input
              type="number"
              min={0}
              placeholder="Mín."
              aria-label="Idade mínima"
              value={filters.minAge ?? ''}
              onChange={(e) => onChange({ minAge: toNumberOrNull(e.target.value) })}
            />
            <span aria-hidden>até</span>
            <input
              type="number"
              min={0}
              placeholder="Máx."
              aria-label="Idade máxima"
              value={filters.maxAge ?? ''}
              onChange={(e) => onChange({ maxAge: toNumberOrNull(e.target.value) })}
            />
          </div>
        </div>

        <label className={styles.field}>
          Empresa
          <select
            value={filters.company}
            onChange={(e) => onChange({ company: e.target.value })}
          >
            <option value="">Todas</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          Estado
          <select
            value={filters.state}
            onChange={(e) => onChange({ state: e.target.value })}
          >
            <option value="">Todos</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          Ordenar por
          <div className={styles.sort}>
            <select
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as Filters['sort'] })}
            >
              <option value="name">Nome</option>
              <option value="age">Idade</option>
              <option value="company">Empresa</option>
              <option value="city">Cidade</option>
            </select>
            <button
              type="button"
              className={styles.orderButton}
              onClick={() => onChange({ order: filters.order === 'asc' ? 'desc' : 'asc' })}
              aria-label={filters.order === 'asc' ? 'Ordem crescente' : 'Ordem decrescente'}
              title={filters.order === 'asc' ? 'Crescente' : 'Decrescente'}
            >
              {filters.order === 'asc' ? (
                <ArrowUpNarrowWide size={18} aria-hidden />
              ) : (
                <ArrowDownWideNarrow size={18} aria-hidden />
              )}
            </button>
          </div>
        </label>
      </div>

      {hasActiveFilters && (
        <button type="button" className={styles.clearButton} onClick={onClear}>
          <FilterX size={16} aria-hidden />
          Limpar filtros
        </button>
      )}
    </div>
  )
}