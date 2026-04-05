/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import { readJson, writeJson } from '../lib/storage'
import type { Role, Transaction, TransactionsFilter } from '../types'
import { demoTransactions } from './demoData'

const STORAGE_KEY = 'finance-dashboard:v1'

type AppState = {
  role: Role
  transactions: Transaction[]
  filter: TransactionsFilter
}

type Action =
  | { type: 'role/set'; role: Role }
  | { type: 'transactions/set'; transactions: Transaction[] }
  | { type: 'transactions/add'; transaction: Transaction }
  | { type: 'transactions/update'; transaction: Transaction }
  | { type: 'transactions/remove'; id: string }
  | { type: 'filter/set'; filter: Partial<TransactionsFilter> }
  | { type: 'reset/demo' }

const defaultState: AppState = {
  role: 'viewer',
  transactions: demoTransactions,
  filter: {
    search: '',
    type: 'all',
    category: 'all',
    sortKey: 'date',
    sortDirection: 'desc',
  },
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'role/set':
      return { ...state, role: action.role }
    case 'transactions/set':
      return { ...state, transactions: action.transactions }
    case 'transactions/add':
      return { ...state, transactions: [action.transaction, ...state.transactions] }
    case 'transactions/update':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.transaction.id ? action.transaction : t,
        ),
      }
    case 'transactions/remove':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.id),
      }
    case 'filter/set':
      return { ...state, filter: { ...state.filter, ...action.filter } }
    case 'reset/demo':
      return defaultState
    default:
      return state
  }
}

type StoredState = Pick<AppState, 'role' | 'transactions'>

function loadInitialState(): AppState {
  const saved = readJson<StoredState>(STORAGE_KEY)
  if (!saved) return defaultState
  return { ...defaultState, ...saved }
}

const AppStateContext = createContext<AppState | null>(null)
const AppDispatchContext = createContext<React.Dispatch<Action> | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState)

  useEffect(() => {
    const toStore: StoredState = { role: state.role, transactions: state.transactions }
    writeJson(STORAGE_KEY, toStore)
  }, [state.role, state.transactions])

  const stateValue = useMemo(() => state, [state])

  return (
    <AppStateContext.Provider value={stateValue}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}

export function useAppDispatch() {
  const ctx = useContext(AppDispatchContext)
  if (!ctx) throw new Error('useAppDispatch must be used within AppStateProvider')
  return ctx
}
