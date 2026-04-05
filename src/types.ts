export type Role = 'viewer' | 'admin'

export type TransactionType = 'income' | 'expense'

export type TransactionCategory =
  | 'Salary'
  | 'Freelance'
  | 'Food'
  | 'Transport'
  | 'Rent'
  | 'Shopping'
  | 'Bills'
  | 'Health'
  | 'Entertainment'
  | 'Other'

export type Transaction = {
  id: string
  date: string // YYYY-MM-DD
  description: string
  category: TransactionCategory
  type: TransactionType
  amount: number // positive number; type determines sign in calculations
}

export type SortKey = 'date' | 'amount' | 'category'

export type SortDirection = 'asc' | 'desc'

export type TransactionsFilter = {
  search: string
  type: 'all' | TransactionType
  category: 'all' | TransactionCategory
  sortKey: SortKey
  sortDirection: SortDirection
}
