import { RotateCcw, UserCog } from 'lucide-react'
import { Button } from './components/Button'
import { Select } from './components/Select'
import { useTheme } from './hooks/useTheme'
import { useAppDispatch, useAppState } from './state/appState'
import type { Role } from './types'

function App() {
  const { role } = useAppState()
  const dispatch = useAppDispatch()
  const { theme, setTheme } = useTheme()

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

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <div className="text-base font-semibold">Dashboard</div>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Next commits add summary cards, charts, transactions and insights.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
