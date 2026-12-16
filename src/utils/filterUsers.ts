import type { User } from '@/types/user'
import type { SortField, UserFilters } from '@/types/filters'
import { getFullName } from './format'

// "José" -> "jose": ignora acentos e maiúsculas na pesquisa
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function matchesSearch(user: User, search: string): boolean {
  const fields = [
    user.firstName,
    user.lastName,
    getFullName(user), // permite buscar "emily johnson" junto
    user.email,
    user.company.name,
  ]

  return fields.some((field) => normalize(field).includes(search))
}

// qual valor de cada usuário é usado em cada tipo de ordenação
const sortValues: Record<SortField, (user: User) => string | number> = {
  name: (user) => getFullName(user),
  age: (user) => user.age,
  company: (user) => user.company.name,
  city: (user) => user.address.city,
}

function compare(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }
  return String(a).localeCompare(String(b), 'pt-BR', { sensitivity: 'base' })
}

export function filterUsers(users: User[], filters: UserFilters): User[] {
  const search = normalize(filters.q)

  const result = users.filter((user) => {
    if (search && !matchesSearch(user, search)) return false
    if (filters.gender && user.gender !== filters.gender) return false
    if (filters.minAge !== null && user.age < filters.minAge) return false
    if (filters.maxAge !== null && user.age > filters.maxAge) return false
    if (filters.company && user.company.name !== filters.company) return false
    if (filters.state && user.address.state !== filters.state) return false
    return true
  })

  const getValue = sortValues[filters.sort]
  const direction = filters.order === 'asc' ? 1 : -1

  return result.sort((a, b) => compare(getValue(a), getValue(b)) * direction)
}

// lista sem repetição e em ordem alfabética, para as opções dos selects
export function getUniqueValues(users: User[], getValue: (user: User) => string): string[] {
  return [...new Set(users.map(getValue))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}