import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs'
import { GENDERS, SORT_FIELDS, SORT_ORDERS } from '@/types/filters'

const filterParsers = {
  q: parseAsString.withDefault(''),
  gender: parseAsStringLiteral(GENDERS),
  minAge: parseAsInteger,
  maxAge: parseAsInteger,
  company: parseAsString.withDefault(''),
  state: parseAsString.withDefault(''),
  sort: parseAsStringLiteral(SORT_FIELDS).withDefault('name'),
  order: parseAsStringLiteral(SORT_ORDERS).withDefault('asc'),
  page: parseAsInteger.withDefault(1),
}

export function useUserFilters() {
  const [filters, setFilters] = useQueryStates(filterParsers)

  function clearFilters() {
    setFilters(null) // null remove todos os parâmetros da URL
  }

  return { filters, setFilters, clearFilters }
}