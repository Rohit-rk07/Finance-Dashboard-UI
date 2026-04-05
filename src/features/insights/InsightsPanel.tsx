import { format, parseISO, startOfMonth, subMonths } from 'date-fns'
import { Lightbulb, TrendingDown, TrendingUp } from 'lucide-react'
import { Card, CardBody, CardHeader, CardTitle } from '../../components/Card'
import { monthExpense, monthIncome, maxExpenseCategory, totals } from '../../lib/finance'
import { formatCurrency } from '../../lib/format'
import type { Transaction } from '../../types'

function pctChange(current: number, prev: number) {
  if (prev === 0) return null
  return ((current - prev) / prev) * 100
}

export function InsightsPanel({ transactions }: { transactions: Transaction[] }) {
  const now = new Date()
  const currentYm = format(startOfMonth(now), 'yyyy-MM')
  const prevYm = format(startOfMonth(subMonths(now, 1)), 'yyyy-MM')

  const currentExpenses = monthExpense(transactions, currentYm)
  const prevExpenses = monthExpense(transactions, prevYm)
  const currentIncome = monthIncome(transactions, currentYm)

  const expenseDelta = pctChange(currentExpenses, prevExpenses)
  const top = maxExpenseCategory(transactions)
  const { income, expenses } = totals(transactions)
  const savingRate = income > 0 ? ((income - expenses) / income) * 100 : null

  const lastDate = transactions
    .map((t) => t.date)
    .sort((a, b) => (a < b ? 1 : -1))[0]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Insights</CardTitle>
      </CardHeader>
      <CardBody className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-violet-100 p-2 text-violet-700 dark:bg-violet-950/40 dark:text-violet-200">
            <Lightbulb className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-medium">Highest spending category</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              {top ? `${top.category} • ${formatCurrency(top.amount)}` : 'No expense transactions yet.'}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-zinc-100 p-2 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            {expenseDelta != null && expenseDelta <= 0 ? (
              <TrendingDown className="h-4 w-4" />
            ) : (
              <TrendingUp className="h-4 w-4" />
            )}
          </div>
          <div>
            <div className="text-sm font-medium">Monthly comparison</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              {expenseDelta == null
                ? `Not enough data to compare ${prevYm} → ${currentYm}.`
                : `Expenses are ${expenseDelta.toFixed(1)}% vs last month.`}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-medium">This month so far</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              Income: {formatCurrency(currentIncome)} • Expenses: {formatCurrency(currentExpenses)}
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-zinc-50 p-3 text-sm text-zinc-700 ring-1 ring-zinc-200 dark:bg-zinc-950/40 dark:text-zinc-200 dark:ring-zinc-800">
          {savingRate == null ? (
            <>Add an income transaction to see a savings rate.</>
          ) : (
            <>Savings rate across all data: {savingRate.toFixed(1)}%.</>
          )}{' '}
          {lastDate ? <>Last update: {format(parseISO(lastDate), 'dd MMM yyyy')}.</> : null}
        </div>
      </CardBody>
    </Card>
  )
}
