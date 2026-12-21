import type { ReactNode } from 'react'

import { cn } from './cn'

/**
 * The one label style used above titles across the site: a short green line and the label
 * in sentence case. Use tone="dark" on photos or dark backgrounds.
 */
export const Eyebrow = ({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) => (
  <span
    className={cn(
      'inline-flex items-center gap-2.5 text-sm font-semibold',
      tone === 'light' ? 'text-brand-green-dark' : 'text-surface/90',
      className,
    )}
  >
    <span aria-hidden className="h-0.5 w-6 shrink-0 rounded-full bg-brand-green" />
    {children}
  </span>
)
