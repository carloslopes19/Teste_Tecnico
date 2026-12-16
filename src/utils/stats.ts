import type { Gender, User } from '@/types/user'

export interface UserStats {
  total: number
  male: number
  female: number
  averageAge: number
  oldest: User | null
  youngest: User | null
}

export function getUserStats(users: User[]): UserStats {
  if (users.length === 0) {
    return { total: 0, male: 0, female: 0, averageAge: 0, oldest: null, youngest: null }
  }

  const male = users.filter((user) => user.gender === 'male').length
  const female = users.filter((user) => user.gender === 'female').length

  const totalAge = users.reduce((sum, user) => sum + user.age, 0)

  const oldest = users.reduce((older, user) => (user.age > older.age ? user : older))
  const youngest = users.reduce((younger, user) => (user.age < younger.age ? user : younger))

  return {
    total: users.length,
    male,
    female,
    averageAge: totalAge / users.length,
    oldest,
    youngest,
  }
}

function averageAge(users: User[]): number {
  if (users.length === 0) return 0
  return users.reduce((sum, user) => sum + user.age, 0) / users.length
}

export function getAverageAgeByGender(users: User[]): Record<Gender, number> {
  return {
    male: averageAge(users.filter((user) => user.gender === 'male')),
    female: averageAge(users.filter((user) => user.gender === 'female')),
  }
}

export interface CompanyCount {
  company: string
  count: number
}

// As empresas com mais funcionários (a API tem 135 empresas; mostrar todas não é legível)
export function getTopCompanies(users: User[], limit = 10): CompanyCount[] {
  const counts = new Map<string, number>()

  for (const user of users) {
    const name = user.company.name
    counts.set(name, (counts.get(name) ?? 0) + 1)
  }

  return [...counts]
    .map(([company, count]) => ({ company, count }))
    .sort((a, b) => b.count - a.count || a.company.localeCompare(b.company, 'pt-BR'))
    .slice(0, limit)
}