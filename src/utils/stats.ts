import type { User } from '@/types/user'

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