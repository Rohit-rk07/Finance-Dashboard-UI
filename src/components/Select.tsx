import type { SelectHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

type Props = SelectHTMLAttributes<HTMLSelectElement>

export function Select({ className, ...props }: Props) {
  return (
    <select
      className={cn(
        'h-10 w-full rounded-lg bg-white px-3 text-sm text-zinc-900 shadow-sm ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:bg-zinc-900 dark:text-zinc-50 dark:ring-zinc-800 dark:focus:ring-zinc-600',
        className,
      )}
      {...props}
    />
  )
}
