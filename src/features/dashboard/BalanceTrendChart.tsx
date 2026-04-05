import { Card, CardBody, CardHeader, CardTitle } from '../../components/Card'
import type { Transaction } from '../../types'
import { monthlySeries } from '../../lib/finance'
import { formatCurrency } from '../../lib/format'
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function prettyMonth(ym: string) {
  const [y, m] = ym.split('-')
  return `${m}/${y?.slice(2)}`
}

export function BalanceTrendChart({ transactions }: { transactions: Transaction[] }) {
  const data = monthlySeries(transactions, 6)

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Balance Trend (6 months)</CardTitle>
      </CardHeader>
      <CardBody className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 10, right: 20, top: 10, bottom: 0 }}>
            <XAxis dataKey="month" tickFormatter={prettyMonth} stroke="currentColor" />
            <YAxis
              width={80}
              tickFormatter={(v) => formatCurrency(Number(v))}
              stroke="currentColor"
            />
            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              labelFormatter={(label) => `Month: ${label}`}
              contentStyle={{
                borderRadius: 12,
                border: '1px solid rgba(120,120,120,0.25)',
              }}
            />
            <Line
              type="monotone"
              dataKey="balance"
              strokeWidth={2}
              stroke="#7c3aed"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  )
}
