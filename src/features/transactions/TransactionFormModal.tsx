import { useMemo, useState } from 'react'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Modal } from '../../components/Modal'
import { Select } from '../../components/Select'
import type { Transaction, TransactionCategory, TransactionType } from '../../types'

const CATEGORY_OPTIONS: TransactionCategory[] = [
  'Salary',
  'Freelance',
  'Food',
  'Transport',
  'Rent',
  'Shopping',
  'Bills',
  'Health',
  'Entertainment',
  'Other',
]

function uid() {
  return `t_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`
}

type Props = {
  open: boolean
  mode: 'create' | 'edit'
  initial?: Transaction | null
  onClose: () => void
  onSave: (t: Transaction) => void
}

export function TransactionFormModal({ open, mode, initial, onClose, onSave }: Props) {
  const seed = useMemo<Transaction>(() => {
    if (mode === 'edit' && initial) return initial
    const today = new Date()
    const yyyy = today.getFullYear()
    const mm = String(today.getMonth() + 1).padStart(2, '0')
    const dd = String(today.getDate()).padStart(2, '0')
    return {
      id: uid(),
      date: `${yyyy}-${mm}-${dd}`,
      description: '',
      category: 'Other',
      type: 'expense',
      amount: 0,
    }
  }, [initial, mode])

  const [date, setDate] = useState(seed.date)
  const [description, setDescription] = useState(seed.description)
  const [category, setCategory] = useState<TransactionCategory>(seed.category)
  const [type, setType] = useState<TransactionType>(seed.type)
  const [amount, setAmount] = useState(String(seed.amount || ''))

  const canSave =
    description.trim().length > 0 &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0 &&
    /^\d{4}-\d{2}-\d{2}$/.test(date)

  function handleSave() {
    if (!canSave) return
    onSave({
      id: seed.id,
      date,
      description: description.trim(),
      category,
      type,
      amount: Number(amount),
    })
    onClose()
  }

  return (
    <Modal
      open={open}
      title={mode === 'create' ? 'Add transaction' : 'Edit transaction'}
      description="Frontend-only; data is saved to browser storage."
      onClose={onClose}
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!canSave}>
            Save
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <div className="mb-1 text-sm font-medium">Date</div>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="sm:col-span-1">
          <div className="mb-1 text-sm font-medium">Type</div>
          <Select value={type} onChange={(e) => setType(e.target.value as TransactionType)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <div className="mb-1 text-sm font-medium">Description</div>
          <Input
            value={description}
            placeholder="Eg. Groceries, Salary, Netflix…"
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="sm:col-span-1">
          <div className="mb-1 text-sm font-medium">Category</div>
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value as TransactionCategory)}
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-1">
          <div className="mb-1 text-sm font-medium">Amount</div>
          <Input
            inputMode="decimal"
            value={amount}
            placeholder="Eg. 1200"
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
      </div>
    </Modal>
  )
}
