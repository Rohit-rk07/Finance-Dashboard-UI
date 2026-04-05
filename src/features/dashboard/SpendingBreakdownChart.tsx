import { Card, CardBody, CardHeader, CardTitle } from '../../components/Card'
import type { Transaction } from '../../types'
import { expenseByCategory } from '../../lib/finance'
import { formatCurrency } from '../../lib/format'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const COLORS = [
  '#0ea5e9',
  '#a855f7',
  '#f97316',
  '#22c55e',
  '#e11d48',
  '#eab308',
  '#14b8a6',
  '#64748b',
]

export function SpendingBreakdownChart({ transactions }: { transactions: Transaction[] }) {
  const grouped = expenseByCategory(transactions)
  const data = grouped.map((x) => ({ name: x.category, value: x.amount }))

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Spending Breakdown</CardTitle>
      </CardHeader>
      <CardBody className="h-56">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-zinc-600 dark:text-zinc-400">
            No expense data yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                formatter={(value) => formatCurrency(Number(value))}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid rgba(120,120,120,0.25)',
                }}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={80}
              >
                {data.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardBody>
    </Card>
  )
}
