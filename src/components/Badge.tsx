import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

type Props = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'green' | 'red' | 'zinc' | 'violet'
}

export function Badge({ className, tone = 'zinc', ...props }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1',
        tone === 'zinc' &&
          'bg-zinc-100 text-zinc-700 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700',
        tone === 'green' &&
          'bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900/60',
        tone === 'red' &&
          'bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-900/60',
        tone === 'violet' &&
          'bg-violet-100 text-violet-700 ring-violet-200 dark:bg-violet-950/40 dark:text-violet-200 dark:ring-violet-900/60',
        className,
      )}
      {...props}
    />
  )
}
