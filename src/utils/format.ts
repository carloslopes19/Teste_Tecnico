import type { Gender, User } from '@/types/user'

export function getFullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

const genderLabels: Record<Gender, string> = {
  male: 'Masculino',
  female: 'Feminino',
}

export function formatGender(gender: Gender): string {
  return genderLabels[gender]
}
