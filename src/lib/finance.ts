import { compareDesc, format, parseISO, startOfMonth, subMonths } from 'date-fns'
import type { Transaction, TransactionCategory, TransactionType } from '../types'

export function signedAmount(t: Pick<Transaction, 'type' | 'amount'>) {
  return t.type === 'income' ? t.amount : -t.amount
}

export function totals(transactions: Transaction[]) {
  let income = 0
  let expenses = 0
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount
    else expenses += t.amount
  }
  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

export function expenseByCategory(transactions: Transaction[]) {
  const map = new Map<TransactionCategory, number>()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }
  return Array.from(map.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}

export function monthlySeries(transactions: Transaction[], months = 6) {
  const now = new Date()
  const buckets = new Map<string, number>()

  for (let i = months - 1; i >= 0; i -= 1) {
    const month = startOfMonth(subMonths(now, i))
    buckets.set(format(month, 'yyyy-MM'), 0)
  }

  const monthKeys = Array.from(buckets.keys())
  for (const t of transactions) {
    const key = format(parseISO(t.date), 'yyyy-MM')
    if (!buckets.has(key)) continue
    buckets.set(key, (buckets.get(key) ?? 0) + signedAmount(t))
  }

  let running = 0
  return monthKeys.map((key) => {
    running += buckets.get(key) ?? 0
    return { month: key, balance: running }
  })
}

export function latestTransactions(transactions: Transaction[], count = 8) {
  return [...transactions]
    .sort((a, b) => compareDesc(parseISO(a.date), parseISO(b.date)))
    .slice(0, count)
}

export function maxExpenseCategory(transactions: Transaction[]) {
  const grouped = expenseByCategory(transactions)
  return grouped[0] ?? null
}

export function monthExpense(transactions: Transaction[], ym: string) {
  let amount = 0
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    if (format(parseISO(t.date), 'yyyy-MM') !== ym) continue
    amount += t.amount
  }
  return amount
}

export function monthIncome(transactions: Transaction[], ym: string) {
  let amount = 0
  for (const t of transactions) {
    if (t.type !== 'income') continue
    if (format(parseISO(t.date), 'yyyy-MM') !== ym) continue
    amount += t.amount
  }
  return amount
}

export function uniqueCategories(transactions: Transaction[]) {
  const set = new Set<TransactionCategory>()
  for (const t of transactions) set.add(t.category)
  return Array.from(set.values()).sort()
}

export function uniqueTypes(transactions: Transaction[]) {
  const set = new Set<TransactionType>()
  for (const t of transactions) set.add(t.type)
  return Array.from(set.values()).sort()
}
