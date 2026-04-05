import { useMemo, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Pencil, Search, Trash2 } from 'lucide-react'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Card, CardBody, CardHeader, CardTitle } from '../../components/Card'
import { Input } from '../../components/Input'
import { Select } from '../../components/Select'
import { formatCurrency } from '../../lib/format'
import type { Role, Transaction, TransactionCategory, TransactionsFilter } from '../../types'
import { TransactionFormModal } from './TransactionFormModal'
import { applyTransactionsView } from './transactionsView'

type Props = {
  role: Role
  transactions: Transaction[]
  filter: TransactionsFilter
  categories: TransactionCategory[]
  onFilterChange: (next: Partial<TransactionsFilter>) => void
  onAdd: (t: Transaction) => void
  onUpdate: (t: Transaction) => void
  onRemove: (id: string) => void
}

export function TransactionsTable({
  role,
  transactions,
  filter,
  categories,
  onFilterChange,
  onAdd,
  onUpdate,
  onRemove,
}: Props) {
  const [createOpen, setCreateOpen] = useState(false)
  const [edit, setEdit] = useState<Transaction | null>(null)

  const rows = useMemo(() => applyTransactionsView(transactions, filter), [transactions, filter])

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Transactions</CardTitle>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Search, filter and sort your transactions.
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <Input
              className="pl-9"
              value={filter.search}
              placeholder="Search description, category…"
              onChange={(e) => onFilterChange({ search: e.target.value })}
            />
          </div>
          <Button onClick={() => setCreateOpen(true)} disabled={role !== 'admin'}>
            Add
          </Button>
        </div>
      </CardHeader>

      <CardBody>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
          <div>
            <div className="mb-1 text-sm font-medium">Type</div>
            <Select
              value={filter.type}
              onChange={(e) =>
                onFilterChange({ type: e.target.value as TransactionsFilter['type'] })
              }
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Select>
          </div>

          <div>
            <div className="mb-1 text-sm font-medium">Category</div>
            <Select
              value={filter.category}
              onChange={(e) =>
                onFilterChange({
                  category: e.target.value as TransactionsFilter['category'],
                })
              }
            >
              <option value="all">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <div className="mb-1 text-sm font-medium">Sort by</div>
            <Select
              value={filter.sortKey}
              onChange={(e) =>
                onFilterChange({ sortKey: e.target.value as TransactionsFilter['sortKey'] })
              }
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="category">Category</option>
            </Select>
          </div>

          <div>
            <div className="mb-1 text-sm font-medium">Direction</div>
            <Select
              value={filter.sortDirection}
              onChange={(e) =>
                onFilterChange({
                  sortDirection: e.target.value as TransactionsFilter['sortDirection'],
                })
              }
            >
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </Select>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-zinc-200 dark:ring-zinc-800">
          {rows.length === 0 ? (
            <div className="p-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
              {transactions.length === 0
                ? 'No transactions yet. Switch to Admin to add one, or hit Reset to restore demo data.'
                : 'No transactions match your filters.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="bg-zinc-50 text-zinc-600 dark:bg-zinc-950/40 dark:text-zinc-400">
                  <tr>
                    <th className="whitespace-nowrap px-4 py-3 font-medium">Date</th>
                    <th className="whitespace-nowrap px-4 py-3 font-medium">Description</th>
                    <th className="whitespace-nowrap px-4 py-3 font-medium">Category</th>
                    <th className="whitespace-nowrap px-4 py-3 font-medium">Type</th>
                    <th className="whitespace-nowrap px-4 py-3 text-right font-medium">Amount</th>
                    {role === 'admin' ? (
                      <th className="whitespace-nowrap px-4 py-3 text-right font-medium">
                        Actions
                      </th>
                    ) : null}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((t) => (
                    <tr
                      key={t.id}
                      className="border-t bg-white hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-900/60"
                    >
                      <td className="whitespace-nowrap px-4 py-3">
                        {format(parseISO(t.date), 'dd MMM yyyy')}
                      </td>
                      <td className="px-4 py-3">{t.description}</td>
                      <td className="whitespace-nowrap px-4 py-3">{t.category}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <Badge tone={t.type === 'income' ? 'green' : 'red'}>{t.type}</Badge>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                        <span
                          className={
                            t.type === 'income'
                              ? 'text-emerald-600 dark:text-emerald-300'
                              : 'text-rose-600 dark:text-rose-300'
                          }
                        >
                          {t.type === 'income' ? '+' : '-'}
                          {formatCurrency(t.amount)}
                        </span>
                      </td>
                      {role === 'admin' ? (
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setEdit(t)}
                              aria-label="Edit"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onRemove(t.id)}
                              aria-label="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <TransactionFormModal
          open={createOpen}
          mode="create"
          onClose={() => setCreateOpen(false)}
          onSave={onAdd}
        />

        <TransactionFormModal
          open={!!edit}
          mode="edit"
          initial={edit}
          onClose={() => setEdit(null)}
          onSave={onUpdate}
        />
      </CardBody>
    </Card>
  )
}
