'use client'

import type { ReactNode } from 'react'

import { cn } from '../ui/cn'
import { type LeadFormKind, openLeadForm } from './events'

/** A button that opens the site survey (or water test) popup. Style it with className. */
export const LeadFormButton = ({
  kind = 'survey',
  className,
  children,
}: {
  kind?: LeadFormKind
  className?: string
  children: ReactNode
}) => (
  <button className={cn(className)} onClick={() => openLeadForm({ kind })} type="button">
    {children}
  </button>
)
