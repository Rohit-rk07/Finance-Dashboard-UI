import { compareAsc, parseISO } from 'date-fns'
import type { Transaction, TransactionsFilter } from '../../types'

function includesText(haystack: string, needle: string) {
  return haystack.toLowerCase().includes(needle.toLowerCase())
}

export function applyTransactionsView(transactions: Transaction[], filter: TransactionsFilter) {
  let rows = [...transactions]

  const q = filter.search.trim()
  if (q) {
    rows = rows.filter(
      (t) =>
        includesText(t.description, q) ||
        includesText(t.category, q) ||
        includesText(t.type, q),
    )
  }

  if (filter.type !== 'all') rows = rows.filter((t) => t.type === filter.type)
  if (filter.category !== 'all') rows = rows.filter((t) => t.category === filter.category)

  rows.sort((a, b) => {
    const dir = filter.sortDirection === 'asc' ? 1 : -1

    if (filter.sortKey === 'date') {
      return dir * compareAsc(parseISO(a.date), parseISO(b.date))
    }

    if (filter.sortKey === 'amount') return dir * (a.amount - b.amount)
    return dir * a.category.localeCompare(b.category)
  })

  return rows
}
