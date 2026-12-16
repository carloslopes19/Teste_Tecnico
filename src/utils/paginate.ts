export const PAGE_SIZE = 30

export interface PaginationResult<T> {
  items: T[]
  currentPage: number
  totalPages: number
  start: number
  end: number
}

export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE): PaginationResult<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))

  // Se a URL tiver ?page=99 ou ?page=-1, corrige para uma página que existe
  const currentPage = Math.min(Math.max(1, page), totalPages)

  const startIndex = (currentPage - 1) * pageSize
  const pageItems = items.slice(startIndex, startIndex + pageSize)

  return {
    items: pageItems,
    currentPage,
    totalPages,
    start: items.length === 0 ? 0 : startIndex + 1,
    end: startIndex + pageItems.length,
  }
}