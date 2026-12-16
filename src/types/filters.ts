export const GENDERS = ['male', 'female'] as const
export const SORT_FIELDS = ['name', 'age', 'company', 'city'] as const
export const SORT_ORDERS = ['asc', 'desc'] as const

export type SortField = (typeof SORT_FIELDS)[number]
export type SortOrder = (typeof SORT_ORDERS)[number]

export interface UserFilters {
  q: string
  gender: (typeof GENDERS)[number] | null
  minAge: number | null
  maxAge: number | null
  company: string
  state: string
  sort: SortField
  order: SortOrder
}