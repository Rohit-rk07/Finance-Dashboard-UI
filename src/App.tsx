import { RotateCcw, UserCog } from 'lucide-react'
import { Button } from './components/Button'
import { Select } from './components/Select'
import { BalanceTrendChart } from './features/dashboard/BalanceTrendChart'
import { SpendingBreakdownChart } from './features/dashboard/SpendingBreakdownChart'
import { SummaryCards } from './features/dashboard/SummaryCards'
import { InsightsPanel } from './features/insights/InsightsPanel'
import { TransactionsTable } from './features/transactions/TransactionsTable'
import { useTheme } from './hooks/useTheme'
import { uniqueCategories } from './lib/finance'
import { useAppDispatch, useAppState } from './state/appState'
import type { Role } from './types'

function App() {
  const { role, transactions, filter } = useAppState()
  const dispatch = useAppDispatch()
  const { theme, setTheme } = useTheme()

  const categories = uniqueCategories(transactions)

  function setRole(next: Role) {
    dispatch({ type: 'role/set', role: next })
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur dark:bg-zinc-950/60">
        <div className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Finance Dashboard
            </div>
            <div className="truncate text-xs text-zinc-600 dark:text-zinc-400">
              Role + theme + persisted demo data
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 sm:flex">
              <UserCog className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              <Select
                value={role}
                className="w-40"
                onChange={(e) => setRole(e.target.value as Role)}
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </Select>
            </div>

            <Select
              value={theme}
              className="w-40"
              onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
              aria-label="Theme"
            >
              <option value="system">Theme: System</option>
              <option value="light">Theme: Light</option>
              <option value="dark">Theme: Dark</option>
            </Select>

            <Button
              variant="secondary"
              onClick={() => dispatch({ type: 'reset/demo' })}
              title="Reset demo data"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reset</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container-px mx-auto max-w-6xl py-6">
        <div className="mb-4 flex items-center justify-between sm:hidden">
          <div className="text-sm text-zinc-600 dark:text-zinc-400">Role</div>
          <Select
            value={role}
            className="w-40"
            onChange={(e) => setRole(e.target.value as Role)}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </Select>
        </div>

        <SummaryCards transactions={transactions} />

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BalanceTrendChart transactions={transactions} />
          </div>
          <SpendingBreakdownChart transactions={transactions} />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TransactionsTable
              role={role}
              transactions={transactions}
              filter={filter}
              categories={categories}
              onFilterChange={(next) => dispatch({ type: 'filter/set', filter: next })}
              onAdd={(t) => dispatch({ type: 'transactions/add', transaction: t })}
              onUpdate={(t) => dispatch({ type: 'transactions/update', transaction: t })}
              onRemove={(id) => dispatch({ type: 'transactions/remove', id })}
            />
          </div>
          <InsightsPanel transactions={transactions} />
        </div>

        <footer className="mt-8 border-t pt-4 text-xs text-zinc-500 dark:text-zinc-500">
          Tip: switch to <span className="font-medium text-zinc-700 dark:text-zinc-300">Admin</span>{' '}
          to add/edit transactions. Data is stored in your browser.
        </footer>
      </main>
    </div>
  )
}

export default App
