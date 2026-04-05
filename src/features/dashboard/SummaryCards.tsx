import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react'
import { totals } from '../../lib/finance'
import { formatCurrency } from '../../lib/format'
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  CardValue,
} from '../../components/Card'
import type { Transaction } from '../../types'

export function SummaryCards({ transactions }: { transactions: Transaction[] }) {
  const { balance, income, expenses } = totals(transactions)

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Total Balance</CardTitle>
          <div className="rounded-lg bg-zinc-100 p-2 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            <Wallet className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardBody>
          <CardValue>{formatCurrency(balance)}</CardValue>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Net of all recorded transactions
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Income</CardTitle>
          <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardBody>
          <CardValue>{formatCurrency(income)}</CardValue>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Total inflow
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expenses</CardTitle>
          <div className="rounded-lg bg-rose-100 p-2 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200">
            <ArrowDownRight className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardBody>
          <CardValue>{formatCurrency(expenses)}</CardValue>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Total outflow
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
