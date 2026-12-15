import type { User } from '@/types/user'

export function getFullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}
